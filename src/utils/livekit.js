/**
 * LiveKit token and connection helpers.
 * Backend must expose GET /api/livekit-token?userId=xxx (and optionally room=xxx).
 * Keep LIVEKIT_API_KEY and LIVEKIT_API_SECRET only in backend .env.
 */
const API_URL = import.meta.env.VITE_LIVEKIT_API_URL || 'http://localhost:5000';
const WS_URL = import.meta.env.VITE_LIVEKIT_WS_URL || 'wss://lynx-4lvfbbw2.livekit.cloud';
const DEFAULT_ROOM = import.meta.env.VITE_LIVEKIT_ROOM || 'playground-bvbx-T647';

/**
 * Fetch LiveKit token from backend. Backend should add grant for the room.
 * @param {string} userId - Firebase UID or identity
 * @param {string} [roomName] - Room to join (default: playground-bvbx-T647)
 */
export async function getLiveKitToken(userId, roomName = DEFAULT_ROOM) {
  const params = new URLSearchParams({ userId });
  if (roomName) params.set('room', roomName);
  const url = `${API_URL}/api/livekit-token?${params}`;
  let res;
  try {
    res = await fetch(url);
  } catch (e) {
    throw new Error(
      'Could not reach the AI server. Make sure your backend is running (e.g. on ' +
      (API_URL || 'localhost') +
      '). You can still chat — I\'ll use local replies.'
    );
  }
  if (!res.ok) throw new Error('Could not get AI token. You can still chat — I\'ll use local replies.');
  const data = await res.json();
  return data.token;
}

export { WS_URL, DEFAULT_ROOM };
