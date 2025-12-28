# ACS Headset Tester - Setup Guide

## Prerequisites
- Azure subscription
- Node.js installed
- Compatible headset (Poly/Plantronics recommended)

## Step 1: Create Azure Communication Services Resource

1. **Go to Azure Portal**: https://portal.azure.com
2. **Create a new resource**:
   - Search for "Communication Services"
   - Click "Create"
   - Fill in:
     - Resource group: Create new or use existing
     - Resource name: e.g., "my-acs-headset-test"
     - Data location: Choose your region
   - Click "Review + Create" then "Create"

3. **Get your Connection String**:
   - Go to your Communication Services resource
   - Navigate to "Keys" in the left menu
   - Copy the "Connection string"

## Step 2: Generate User Access Tokens

You have several options to generate tokens:

### Option A: Using Azure Portal (Quickest for Testing)

1. In your Communication Services resource, go to "Identities & User Access Tokens"
2. Click "Generate user and token"
3. Select scopes: Check "VoIP" 
4. Click "Generate"
5. Copy both:
   - **Identity (User ID)**: This is your user identifier (e.g., `8:acs:xxxxx_yyyyyy`)
   - **User Access Token**: This is the token to paste in the app

### Option B: Using Azure CLI

```bash
# Install Azure CLI if needed
# https://docs.microsoft.com/cli/azure/install-azure-cli

# Login
az login

# Create a user identity
az communication identity user create --connection-string "<YOUR_CONNECTION_STRING>"

# This returns a user ID like: 8:acs:xxxxx_yyyyyy

# Generate a token for that user
az communication identity token issue --connection-string "<YOUR_CONNECTION_STRING>" --scope voip --user-id "<USER_ID>"
```

### Option C: Using the Node.js Script (Included in this project)

```bash
cd acs-headset-tester/server
npm install

# Set your connection string
$env:ACS_CONNECTION_STRING="<YOUR_CONNECTION_STRING>"

# Run the token generation script (you'll need to create this)
node generateToken.js
```

## Step 3: Create Two Users for Testing

To test calling functionality, you need TWO users:

1. **User 1 (Caller)**: Generate a user and token using any method above
   - Copy the **User Access Token** → Paste in "ACS User Token" field in the app
   
2. **User 2 (Callee)**: Generate another user identity
   - Copy the **User ID** (just the ID, not the token) → Paste in "Callee User ID" field

## Step 4: Using the Application

1. **Start the application**:
   ```bash
   npm run dev
   ```

2. **In the browser** (http://localhost:5174):
   - Paste User 1's token in "ACS User Token"
   - Click "Init ACS" button
   - Paste User 2's User ID in "Callee User ID"
   - Click "Call" to start a call
   
3. **Connect your headset**:
   - Click "Connect Headset" in the WebHID Integration section
   - Allow browser permission when prompted
   - Your headset should now work with the call

4. **Test headset buttons**:
   - Click test buttons to verify headset integration
   - Watch the Event Log for headset button presses

## Troubleshooting

### "Init ACS" button disabled
- Make sure you've pasted a valid User Access Token

### "Call" button disabled
- Ensure you've clicked "Init ACS" first
- Make sure you've entered a valid Callee User ID

### WebHID errors
- Click "Connect Headset" button when ready (don't worry about initial errors)
- Ensure your headset is connected via USB
- Browser must support WebHID (Chrome/Edge)

### No audio devices showing
- Make sure you've clicked "Init ACS" first
- Check browser permissions for microphone/speaker access

## Example User IDs Format

- User ID format: `8:acs:xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx_yyyyyyyy-yyyy-yyyy-yyyy-yyyyyyyyyyyy`
- Token format: Long JWT string starting with `eyJ...`

## Testing Two-Way Calls

To properly test, you'll need either:
1. Two browser windows (use incognito for second user)
2. Two different devices
3. Use Azure Communication Services Calling SDK samples as the second endpoint

## Additional Resources

- [Azure Communication Services Documentation](https://docs.microsoft.com/azure/communication-services/)
- [ACS Calling SDK Quickstart](https://docs.microsoft.com/azure/communication-services/quickstarts/voice-video-calling/getting-started-with-calling)
- [WebHID API Documentation](https://developer.mozilla.org/en-US/docs/Web/API/WebHID_API)
