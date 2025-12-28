# 🚀 Quick Start Guide - Testing Your Poly Headset

## How to Test Your Headset (Simple Steps)

### Step 1: Get Your Credentials
You need TWO things from Azure Portal:

1. **Go to Azure Portal**: https://portal.azure.com
2. **Find/Create Communication Services Resource**
3. **Go to**: "Identities & User Access Tokens" (in left menu)
4. **Generate User 1 (YOU)**:
   - Click "Generate user and token"
   - Check "VoIP" scope
   - Copy the **User Access Token** (long string starting with eyJ...)
   - Keep this page open!

5. **Generate User 2 (TEST PARTNER)**:
   - Click "Generate user and token" AGAIN
   - Check "VoIP" scope
   - Copy ONLY the **Identity** (looks like: `8:acs:xxxxx...`)
   - This is your test partner

### Step 2: Start a Test Call

1. **In the app** (http://localhost:5174):
   - Paste User 1's **token** in the "ACS User Token" field
   - Wait for "✓ Ready to make calls" message
   
2. **Make the call**:
   - Paste User 2's **Identity** in "Callee User ID" 
   - Click "📞 Start Call"
   - You'll see "Calling..." in the log

### Step 3: Test Your Headset

Once the call is active:

1. **Connect your Poly headset via USB**

2. **Click "Connect Headset"** in the WebHID Integration section

3. **Test the buttons**:
   - Click "Answer Call (Headset Button)" 
   - Press your headset's answer button
   - Watch the Event Log for the button press event
   
   - Click "Mute/Unmute (Headset Button)"
   - Press your headset's mute button
   - Watch for mute events in the log

4. **Audio Test**:
   - Your Poly headset should be auto-selected
   - Speak into the microphone
   - Listen through the headset speakers

### Step 4: End the Test

- Click "❌ End Call" when done testing

## Testing Two-Way Audio

For proper two-way audio testing, you need a second endpoint:

**Option 1: Two Browser Windows**
- Open a second browser window in Incognito/Private mode
- Use User 2's token in that window
- When User 1 calls, User 2 can answer

**Option 2: Mobile Device**
- Use Azure Communication Services sample apps on mobile
- Call from your PC to your phone

**Option 3: Another Computer**
- Open the same app on another computer
- Use different user tokens

## Troubleshooting

### "✓ Ready to make calls" doesn't appear
- Check the Event Log for error messages
- Verify your token is valid (they expire after 24 hours)
- Try refreshing the page and pasting token again

### No Poly devices showing
- Make sure your Poly headset is connected via USB
- Grant browser permission for microphone/speaker
- Refresh the page after connecting headset

### Headset buttons not responding
- Click "Connect Headset" first
- Allow browser permission when prompted
- Make sure you're in an active call
- Try clicking a test button, then press the physical button

### Call doesn't connect
- Verify both User IDs are from the SAME Communication Services resource
- Make sure the Callee User ID format is correct: `8:acs:xxxxx...`
- Check that both tokens are not expired

## What You're Testing

✅ **Headset Call Control**: Answer/End call buttons
✅ **Headset Mute Control**: Mute/Unmute button
✅ **Audio Routing**: Call audio through headset speakers
✅ **Microphone**: Voice input from headset mic
✅ **Integration**: WebHID API working with Poly devices

## Notes

- **Poly Spokes REST Integration**: This is optional and requires Poly Hub software. You can ignore it for basic testing.
- **Event Log**: Shows all events - connection status, call state, button presses, etc.
- **Device Settings**: Shows all available audio devices. Poly devices are marked with 🎧
