# 🚀 Super Simple Poly Headset Testing

## One-Time Setup (5 minutes)

### 1. Get Your Azure Connection String

1. Go to https://portal.azure.com
2. Create/Find your "Communication Services" resource
3. Go to **Keys** → Copy the **Connection String**

### 2. Set Environment Variable

Open PowerShell in the server directory and run:

```powershell
cd acs-headset-tester/server
$env:ACS_CONNECTION_STRING="paste-your-connection-string-here"
npm run dev
```

The server will start on http://localhost:3001

### 3. Start the App

In another terminal:

```powershell
npm run dev
```

The app will open on http://localhost:5174

## ✅ That's It! Now Testing is Super Simple:

1. **Open** http://localhost:5174 in your browser
2. **Click** the big "🚀 Start Testing" button
3. **Wait** a few seconds while it generates test users automatically
4. **Connect your headset** by clicking "Connect Headset"
5. **Test buttons**: Click a test button, then press the physical button on your headset
6. **Watch the Event Log** for headset button events

## No More:
- ❌ Going to Azure Portal every time
- ❌ Copying tokens manually
- ❌ Creating multiple users
- ❌ Managing two browser windows

## Just:
- ✅ One button click to start
- ✅ Automatic user generation
- ✅ Instant headset testing

## What's Happening Behind the Scenes?

When you click "Start Testing":
1. Server generates 2 test users (User 1 and User 2)
2. User 1's token is used to initialize your session
3. User 2's ID is set as the call target
4. You're ready to test!

## Notes

- The test call will timeout (no one answers) - this is expected
- Headset button testing works WITHOUT an active call
- Your Poly headset is auto-selected when available
- All credentials are generated fresh each time for security

## Advanced: Manual Credentials

Click "Advanced: Use your own ACS credentials" to use your own tokens if needed.
