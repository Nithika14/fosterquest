# FosterQuest LiveKit token server

This server issues LiveKit access tokens so the frontend can connect to your LiveKit room. **Never put LIVEKIT_API_KEY or LIVEKIT_API_SECRET in the frontend.**

## Setup

1. **Create `.env` in the project root** (one folder up from `server/`):

   Copy from `.env.example` and set your real values:

   ```
   LIVEKIT_API_KEY=your_api_key_here
   LIVEKIT_API_SECRET=your_api_secret_here
   PORT=5000
   ```
   Use the same values from your LiveKit cloud project.

2. **Install and run** (from project root):

   ```bash
   npm install
   npm run server
   ```

   The token server will listen on http://localhost:5000.

3. **Keep the server running** while using the app. The frontend calls `http://localhost:5000/api/livekit-token?userId=...&room=...` to get a token.

## Room

Default room is `playground-bvbx-T647`. The frontend sends this in the `room` query param; your LiveKit agent should join the same room.
