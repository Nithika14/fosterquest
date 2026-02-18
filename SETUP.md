# FosterQuest – Fix "npm is not recognized"

This error means **Node.js** (which includes `npm`) is not installed or not on your system PATH.

## Fix (Windows)

### 1. Install Node.js

1. Go to **https://nodejs.org**
2. Download the **LTS** version (e.g. "22.x.x LTS")
3. Run the installer
4. **Important:** Leave **"Add to PATH"** checked (default)
5. Complete the install and **close all terminals and Cursor**

### 2. Open a new terminal

- Close the current terminal in Cursor
- Open a new one (Terminal → New Terminal, or `` Ctrl+` ``)
- Go to the project folder:
  ```powershell
  cd "C:\Users\bhara\AppData\Local\Programs\Fosterquest"
  ```

### 3. Check Node and npm

```powershell
node -v
npm -v
```

You should see version numbers (e.g. `v22.x.x` and `10.x.x`). If you still see "not recognized", restart your computer and try again.

### 4. Install dependencies and run the app

```powershell
npm install
npm run dev
```

Then open **http://localhost:5173** in your browser.

---

**If Node.js is already installed** (e.g. you use nvm or installed it elsewhere), make sure the folder containing `node.exe` and `npm.cmd` is in your **System PATH** environment variable.
