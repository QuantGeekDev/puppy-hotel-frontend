# Manual Setup Instructions

If you prefer to run commands manually:

## 1. Navigate to the project
```bash
cd puppy-hotel
```

## 2. Initialize Git Repository
```bash
git init
git add .
git commit -m "Initial commit: Puppy Hotel landing page"
```

## 3. Install Dependencies
```bash
npm install
```

## 4. Install ngrok (if not already installed)
```bash
npm install -g ngrok
```

## 5. Start Development Server
```bash
npm run dev
```

## 6. Create Public Tunnel (in another terminal)
```bash
ngrok http 3000
# OR use the npm script:
npm run tunnel
```

## 7. Access Your Site
- **Local**: http://localhost:3000
- **Public**: Use the ngrok URL (will be displayed in terminal)

---

## Quick Start Options

**Option A - Auto Script:**
```bash
chmod +x quick-start.sh
./quick-start.sh
```

**Option B - Windows:**
```cmd
quick-start.bat
```

**Option C - Manual commands above**