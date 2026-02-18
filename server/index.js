/**
 * LiveKit token server for FosterQuest.
 * Run from project root: node server/index.js
 * Requires .env in project root with LIVEKIT_API_KEY and LIVEKIT_API_SECRET.
 */
import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { AccessToken } from 'livekit-server-sdk';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.join(__dirname, '..', '.env') });

const PORT = process.env.PORT || 5000;
const LIVEKIT_API_KEY = process.env.LIVEKIT_API_KEY;
const LIVEKIT_API_SECRET = process.env.LIVEKIT_API_SECRET;

if (!LIVEKIT_API_KEY || !LIVEKIT_API_SECRET) {
  console.error('Missing LIVEKIT_API_KEY or LIVEKIT_API_SECRET in .env');
  process.exit(1);
}

const app = express();
app.use(cors());
app.use(express.json());

app.get('/api/livekit-token', async (req, res) => {
  const userId = req.query.userId;
  const room = req.query.room || 'playground-bvbx-T647';

  if (!userId || typeof userId !== 'string' || !userId.trim()) {
    return res.status(400).json({ error: 'userId is required' });
  }

  try {
    const at = new AccessToken(LIVEKIT_API_KEY, LIVEKIT_API_SECRET, {
      identity: userId.trim(),
      ttl: '6h'
    });
    at.addGrant({ roomJoin: true, room: room.trim() });
    const token = await at.toJwt();
    console.log('Token issued for userId:', userId.trim(), 'room:', room);
    return res.json({ token });
  } catch (err) {
    console.error('LiveKit token error:', err);
    return res.status(500).json({ error: 'Failed to create token' });
  }
});

app.listen(PORT, () => {
  console.log(`FosterQuest token server running at http://localhost:${PORT}`);
  console.log('Waiting for token requests (open the chat in the app to test). Press Ctrl+C to stop.');
});
