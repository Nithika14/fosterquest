import React, { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Room, RoomEvent, Track } from 'livekit-client';
import { collection, addDoc } from 'firebase/firestore';
import { Button } from './ui/Button';
import { useAuth } from '../hooks/useAuth';
import { useAppData } from '../hooks/useAppData';
import { getLiveKitToken, WS_URL, DEFAULT_ROOM } from '../utils/livekit';
import { auth, db } from '../firebase';

const SOCIAL_KEYWORDS = {
  friend: ['friend', 'friends', 'play', 'playing', 'playground', 'playmate'],
  turn: ['turn', 'wait', 'waiting', 'interrupt', 'interrupting', 'share'],
  listen: ['listen', 'listening', 'hear', 'heard', 'remember', 'forgot'],
  feel: ['feel', 'feeling', 'sad', 'happy', 'angry', 'upset', 'worried', 'nervous'],
  talk: ['talk', 'talking', 'say', 'speak', 'conversation', 'chat'],
  game: ['game', 'games', 'rules', 'change', 'win', 'lose', 'fair']
};

const generateResponse = (message, socialScore, socialTips) => {
  const lower = message.toLowerCase();
  if (lower.match(/^(hi|hello|hey|hi there|hello there)/)) {
    return { text: "Hi! I'm your FosterQuest friend. I'm here to help you practice social skills. What's on your mind today?", suggestions: ['Tell me about a friend', 'I need help waiting my turn', 'How do I listen better?'] };
  }
  if (SOCIAL_KEYWORDS.friend.some(k => lower.includes(k))) {
    return { text: "Friends are great! When you're playing with a friend, try to take turns. If you want to say something, wait until they finish. You can also ask: 'Can I have a turn?' That's a friendly way to join in.", suggestions: ['How do I make friends?', 'What if they say no?'] };
  }
  if (SOCIAL_KEYWORDS.turn.some(k => lower.includes(k))) {
    return { text: "Waiting your turn can feel hard sometimes, and that's okay! Try counting to 5 in your head, or take a deep breath.", suggestions: ['What if I forget what I wanted to say?', 'How long should I wait?'] };
  }
  if (SOCIAL_KEYWORDS.listen.some(k => lower.includes(k))) {
    return { text: "Listening is like a superpower! When someone talks, try looking at their face. After they finish, you can repeat one thing they said.", suggestions: ['I forget what they said', 'What if I get distracted?'] };
  }
  if (SOCIAL_KEYWORDS.feel.some(k => lower.includes(k))) {
    if (lower.includes('sad') || lower.includes('upset') || lower.includes('angry')) {
      return { text: "It's okay to feel sad or upset sometimes. You can tell a grown-up or a friend how you feel. Taking deep breaths or counting to 10 can help too.", suggestions: ['How do I feel better?', 'What if I feel angry?'] };
    }
    return { text: "Feelings are important! It's okay to feel happy, sad, excited, or worried. Talking about feelings helps.", suggestions: ['How do I tell someone how I feel?', "What if they don't understand?"] };
  }
  if (SOCIAL_KEYWORDS.talk.some(k => lower.includes(k))) {
    return { text: "Talking with friends is fun! Try to ask one question about what they said. Remember to wait for your turn to talk.", suggestions: ["What if I don't know what to say?", 'How do I start a conversation?'] };
  }
  if (SOCIAL_KEYWORDS.game.some(k => lower.includes(k))) {
    return { text: "Games are more fun when everyone follows the rules! If the rules change, take a deep breath. You can ask: 'Can you explain the new rule?'", suggestions: ["What if I don't like the rules?", 'How do I suggest a new game?'] };
  }
  if (lower.includes('score') || lower.includes('social') || lower.includes('how am i doing')) {
    if (socialScore !== null) {
      return { text: `Your social skills score is ${socialScore}/100. ${socialTips.length > 0 ? `Tip: ${socialTips[0]}` : 'Keep practicing!'}`, suggestions: ['How can I improve?', 'What should I practice?'] };
    }
    return { text: "You can check your social skills score on the Social Skills page!", suggestions: ['Where do I find it?', 'What does it mean?'] };
  }
  if (lower.match(/help|what should|how do|can you help/)) {
    return { text: "I'm here to help! You can ask me about: making friends, taking turns, listening, or talking with others.", suggestions: ['Tell me about friends', 'Help with waiting', 'How to listen better'] };
  }
  return {
    text: "That's interesting! I'm here to help you practice social skills. What would you like to work on?",
    suggestions: ['Tell me about friends', 'I need help waiting', 'How do I listen better?']
  };
};

export const FloatingAssistant = () => {
  const { user } = useAuth();
  const { socialScore, socialTips } = useAppData();
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      role: 'assistant',
      text: "Hi! I'm your FosterQuest friend. I'm here to help you practice social skills. What would you like to talk about?",
      suggestions: ['Tell me about friends', 'I need help waiting', 'How do I listen better?']
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [liveKitStatus, setLiveKitStatus] = useState('disconnected'); // 'disconnected' | 'connecting' | 'connected' | 'error'
  const [connectionError, setConnectionError] = useState(null);
  const [voiceOn, setVoiceOn] = useState(false);
  const [micError, setMicError] = useState(null);
  const [agentSpeaking, setAgentSpeaking] = useState(false);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);
  const roomRef = useRef(null);
  const remoteAudioElementsRef = useRef([]);

  const isStudent = user?.role === 'student';

  useEffect(() => {
    if (open && inputRef.current) inputRef.current.focus();
  }, [open]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const connectToLiveKit = useCallback(async () => {
    const firebaseUser = auth.currentUser;
    const userId = firebaseUser?.uid ?? user?.id;
    if (!userId) {
      setConnectionError('Please sign in to use the AI assistant.');
      return null;
    }
    setConnectionError(null);
    try {
      setLiveKitStatus('connecting');
      const token = await getLiveKitToken(userId, DEFAULT_ROOM);
      const room = new Room();
      await room.connect(WS_URL, token);
      roomRef.current = room;
      setLiveKitStatus('connected');

      room.on('dataReceived', (payload) => {
        const message = new TextDecoder().decode(payload);
        let text = message;
        let suggestions = null;
        try {
          const parsed = JSON.parse(message);
          text = parsed.text ?? parsed.message ?? message;
          suggestions = parsed.suggestions ?? null;
        } catch {
          // plain text
        }
        setMessages((prev) => [
          ...prev,
          { id: Date.now(), role: 'assistant', text, suggestions }
        ]);
        setIsTyping(false);

        if (userId && db) {
          addDoc(collection(db, 'conversations', userId, 'messages'), {
            role: 'assistant',
            text,
            timestamp: new Date()
          }).catch(() => {});
        }
      });

      // Subscribe to remote audio (e.g. AI agent voice) and play
      room.on(RoomEvent.TrackSubscribed, (track, publication, participant) => {
        if (track.kind === Track.Kind.Audio) {
          const el = track.attach();
          remoteAudioElementsRef.current.push({ track, el });
          document.body.appendChild(el);
          el.play().catch((e) => console.warn('Remote audio play failed:', e));
        }
      });
      room.on(RoomEvent.TrackUnsubscribed, (track, publication, participant) => {
        track.detach();
        remoteAudioElementsRef.current = remoteAudioElementsRef.current.filter((x) => x.track !== track);
      });
      room.on(RoomEvent.ActiveSpeakersChanged, (speakers) => {
        const localIdentity = room.localParticipant?.identity;
        const remoteSpeaking = speakers.some((p) => p.identity !== localIdentity);
        setAgentSpeaking(!!remoteSpeaking);
      });

      return room;
    } catch (err) {
      console.error('LiveKit connect error:', err);
      setLiveKitStatus('error');
      const msg = err?.message || 'Could not connect to AI.';
      setConnectionError(
        msg.includes('local replies') ? msg : msg + ' You can still chat — I\'ll use local replies.'
      );
      return null;
    }
  }, [user?.id]);

  useEffect(() => {
    if (!open || !isStudent) return;
    connectToLiveKit();
    return () => {
      const room = roomRef.current;
      if (room) {
        room.localParticipant.setMicrophoneEnabled(false).catch(() => {});
        remoteAudioElementsRef.current.forEach(({ track, el }) => {
          track.detach(el);
          el.remove?.();
        });
        remoteAudioElementsRef.current = [];
        room.disconnect();
        roomRef.current = null;
      }
      setLiveKitStatus('disconnected');
      setConnectionError(null);
      setVoiceOn(false);
      setMicError(null);
      setAgentSpeaking(false);
    };
  }, [open, isStudent, connectToLiveKit]);

  const sendMessageToRoom = useCallback(async (text) => {
    const room = roomRef.current;
    if (!room) return false;
    try {
      await room.localParticipant.publishData(
        new TextEncoder().encode(text),
        { reliable: true }
      );
      return true;
    } catch {
      return false;
    }
  }, []);

  const handleSend = useCallback((text = input) => {
    if (!text.trim() || isTyping) return;

    const userMessage = { id: Date.now(), role: 'user', text: text.trim() };
    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    const tryLiveKit = liveKitStatus === 'connected' && roomRef.current;
    if (tryLiveKit) {
      sendMessageToRoom(text.trim()).then((sent) => {
        if (!sent) {
          const response = generateResponse(text, socialScore, socialTips);
          setMessages((prev) => [...prev, { id: Date.now() + 1, role: 'assistant', ...response }]);
          setIsTyping(false);
        }
      });
    } else {
      setTimeout(() => {
        const response = generateResponse(text, socialScore, socialTips);
        setMessages((prev) => [...prev, { id: Date.now() + 1, role: 'assistant', ...response }]);
        setIsTyping(false);
      }, 800);
    }
  }, [input, isTyping, liveKitStatus, sendMessageToRoom, socialScore, socialTips]);

  const handleSuggestion = (suggestion) => {
    handleSend(suggestion);
  };

  const toggleVoice = useCallback(async () => {
    const room = roomRef.current;
    if (!room || liveKitStatus !== 'connected') return;
    setMicError(null);
    const next = !voiceOn;
    try {
      await room.localParticipant.setMicrophoneEnabled(next);
      setVoiceOn(next);
    } catch (err) {
      console.error('Microphone error:', err);
      setMicError(err?.message || 'Could not access microphone.');
      setVoiceOn(false);
    }
  }, [voiceOn, liveKitStatus]);

  if (!isStudent) return null;

  return (
    <>
      <button
        aria-label="Open AI Assistant"
        className="fixed bottom-5 right-5 z-40 rounded-full bg-gradient-to-tr from-foster-pink via-foster-purple to-foster-teal p-0.5 shadow-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foster-teal/80"
        onClick={() => setOpen(true)}
      >
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-slate-950/95 text-2xl">
          💬
        </div>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-40 flex items-end justify-center bg-slate-950/60 px-3 pb-5 md:items-center md:px-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={(e) => { if (e.target === e.currentTarget) setOpen(false); }}
          >
            <motion.div
              className="w-full max-w-md rounded-3xl bg-slate-900/95 border border-slate-700/70 shadow-soft p-5 space-y-4 flex flex-col max-h-[80vh]"
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 40, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="inline-flex items-center gap-2 rounded-full bg-foster-teal/15 px-3 py-1 text-xs font-semibold text-foster-teal">
                    FosterQuest Social Skills Helper
                  </div>
                  <h2 className="mt-2 font-display text-xl font-semibold">
                    Let's talk about social skills!
                  </h2>
                  <p className="mt-1 text-xs text-slate-300">
                    {liveKitStatus === 'connected' && 'Live AI connected.'}
                    {liveKitStatus === 'connecting' && 'Connecting to AI…'}
                    {liveKitStatus === 'disconnected' && !connectionError && "I'm here to help you practice making friends, taking turns, and listening. Ask me anything!"}
                    {connectionError && <span className="text-foster-pink/90">{connectionError}</span>}
                  </p>
                  {liveKitStatus === 'connected' && (
                    <div className="mt-3 flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={toggleVoice}
                        className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition ${
                          voiceOn
                            ? 'bg-foster-teal/25 text-foster-teal border border-foster-teal/50'
                            : 'bg-slate-800/80 text-slate-400 border border-slate-600 hover:bg-slate-700/80'
                        }`}
                        title={voiceOn ? 'Turn off voice' : 'Turn on voice chat'}
                      >
                        <span>{voiceOn ? '🎤' : '🎤'}</span>
                        {voiceOn ? 'Voice on' : 'Voice chat'}
                      </button>
                      {agentSpeaking && (
                        <span className="text-[10px] text-foster-teal/90">Agent speaking…</span>
                      )}
                      {micError && (
                        <span className="text-[10px] text-foster-pink/90">{micError}</span>
                      )}
                    </div>
                  )}
                </div>
                <button
                  onClick={() => setOpen(false)}
                  className="rounded-full bg-slate-800/90 px-2 py-1 text-xs text-slate-300 hover:bg-slate-700/90"
                >
                  ✕
                </button>
              </div>

              <div className="flex-1 overflow-y-auto rounded-2xl bg-slate-950/70 border border-slate-800/80 p-3 space-y-3 min-h-[200px] max-h-[300px]">
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex flex-col gap-1 ${msg.role === 'user' ? 'items-end' : 'items-start'}`}
                  >
                    <div
                      className={`rounded-2xl px-3 py-2 text-xs max-w-[80%] ${
                        msg.role === 'user' ? 'bg-foster-teal/20 text-slate-100' : 'bg-slate-800/80 text-slate-200'
                      }`}
                    >
                      {msg.text}
                    </div>
                    {msg.suggestions && msg.role === 'assistant' && (
                      <div className="flex flex-wrap gap-1.5 mt-1">
                        {msg.suggestions.map((suggestion, idx) => (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => handleSuggestion(suggestion)}
                            className="rounded-full bg-foster-purple/20 border border-foster-purple/40 px-2 py-1 text-[10px] text-foster-purple hover:bg-foster-purple/30 transition"
                          >
                            {suggestion}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
                {isTyping && (
                  <div className="flex items-start gap-1">
                    <div className="rounded-2xl bg-slate-800/80 px-3 py-2 text-xs text-slate-300">
                      <span className="inline-block animate-pulse">Thinking...</span>
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>

              <div className="flex items-center gap-2">
                <input
                  ref={inputRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      handleSend();
                    }
                  }}
                  className="flex-1 rounded-2xl bg-slate-950/60 border border-slate-800/90 px-3 py-2 text-xs text-slate-100 placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-foster-teal"
                  placeholder="Type your message..."
                  disabled={isTyping}
                />
                <Button
                  onClick={() => handleSend()}
                  disabled={!input.trim() || isTyping}
                  variant="secondary"
                  className="text-xs"
                >
                  Send
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
