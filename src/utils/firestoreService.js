import { doc, setDoc, getDoc, updateDoc } from 'firebase/firestore';
import { db } from '../firebase';

/**
 * Save or merge student progress in Firestore.
 * Structure: progress/{userId} — lessonsCompleted, attentionScore, rewardPoints, weeklyMinutes, gamesPlayed, etc.
 */
export async function saveProgress(userId, data) {
  if (!userId) return;
  const ref = doc(db, 'progress', userId);
  await setDoc(ref, data, { merge: true });
}

/**
 * Load student progress from Firestore. Returns null if not found.
 */
export async function loadProgress(userId) {
  if (!userId) return null;
  const snap = await getDoc(doc(db, 'progress', userId));
  return snap.exists() ? snap.data() : null;
}

/**
 * Append attention score for ADHD analytics.
 * Structure: attentionHistory/{userId} — field by date: { [date]: { score, source } }
 */
export async function saveAttentionHistory(userId, score, source = 'lesson') {
  if (!userId) return;
  const date = new Date().toISOString().slice(0, 10); // YYYY-MM-DD
  const ref = doc(db, 'attentionHistory', userId);
  await setDoc(ref, {
    [date]: { score, source, updatedAt: new Date() }
  }, { merge: true });
}
