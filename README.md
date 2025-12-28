# 🎧 Poly Headset Tester with Azure Communication Services

A comprehensive testing solution for validating Poly/Plantronics headset integration with Azure Communication Services (ACS). This application enables real-time testing of headset buttons, audio devices, and live transcription capabilities in a web-based environment.

## 🌟 Features

### Core Capabilities
- **🔄 Automated Test User Generation**: Backend service automatically generates ACS test users with VoIP tokens
- **🎯 WebHID Integration**: Direct browser-based headset button detection (Answer, End Call, Mute)
- **🎤 Real-Time Transcription**: Live speech-to-text using Web Speech API
- **🔊 Device Auto-Selection**: Automatically detects and selects Poly headsets as audio devices
- **📝 Comprehensive Event Logging**: Tracks all headset events with byte-level signatures
- **🧪 Interactive Button Testing**: Test individual headset buttons with visual feedback

### Supported Hardware
- Poly BT700 Series Headsets
- Other Poly/Plantronics USB/Bluetooth headsets with HID support

## 🏗️ Architecture

### Frontend
- **React 19** with TypeScript
- **Vite 7** for fast development and building
- **Azure Communication Services Calling SDK**
- **Web Speech API** for transcription
- **WebHID API** for headset button detection

### Backend
- **Node.js + Express** server
- **Azure Communication Services Identity SDK**
- **TypeScript** with tsx runtime
- Automatic token generation endpoint

## 📸 Application Interface

The application provides an intuitive interface with the following sections:

### Main Features
- **Device Settings Panel**: Auto-selects Poly headsets for microphone and speaker
- **Live Transcript Panel**: Real-time speech-to-text with start/stop controls
- **Call Controls**: Start and end test calls with automatic user generation
- **WebHID Integration**: Connect your headset for button detection
- **Event Log**: Comprehensive logging of all events with byte-level signatures

### Button Testing
- Click a test button (Answer Call, End Call, Mute/Unmute)
- Press the corresponding button on your physical headset
- View real-time detection with byte signatures in the event log

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ and npm
- Azure Communication Services resource
- Chrome or Edge browser (for WebHID support)
- Poly/Plantronics headset

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd acs-headset-integration
   ```

2. **Install frontend dependencies**
   ```bash
   npm install
   ```

3. **Install backend dependencies**
   ```bash
   cd acs-headset-tester/server
   npm install
   cd ../..
   ```

4. **Configure Azure Connection String**
   
   Create `.env` file in `acs-headset-tester/server/`:
   ```env
   ACS_CONNECTION_STRING=endpoint=https://your-acs-resource.communication.azure.com/;accesskey=YOUR_ACCESS_KEY
   ```
   
   > **Note**: Get your connection string from Azure Portal → Communication Services → Keys

### Running the Application

1. **Start the backend server** (Terminal 1)
   ```bash
   cd acs-headset-tester/server
   npm run dev
   ```
   Server runs on `http://localhost:3001`

2. **Start the frontend** (Terminal 2)
   ```bash
   npm run dev
   ```
   Application runs on `http://localhost:5174`

3. **Open in browser**
   - Navigate to `http://localhost:5174`
   - **Important**: Close Microsoft Teams before testing (Teams intercepts headset buttons)

## 📖 Usage Workflow

### 1. Initialize Testing
1. Click **"🚀 Start Testing"** button
2. Application automatically:
   - Generates two test users (caller and callee)
   - Initializes Azure Communication Services
   - Selects your Poly headset as the default audio device

### 2. Test Audio with Live Transcript
1. Click **"▶️ Start Transcript"** in the Live Transcript section
2. Speak into your headset
3. View real-time transcription to verify microphone is working

### 3. Connect Headset for Button Testing
1. In the **WebHID Integration** panel, click **"Connect Headset"**
2. Select your Poly device from the browser dialog
3. Grant permission for HID access

### 4. Test Headset Buttons
1. Click one of the test buttons:
   - **Answer Call (Headset Button)**
   - **End Call (Headset Button)**
   - **Mute/Unmute (Headset Button)**
2. Press any button on your physical headset
3. Test completes automatically with:
   - ✅ Success message
   - Byte signature in event log
   - Button resets for next test

### 5. Make a Test Call (Optional)
1. Click **"📞 Start Call"** to initiate a call
2. Call will timeout (expected - no one answers)
3. Use this to test call-related headset buttons in active call state

## 🔧 Technical Details

### WebHID Button Detection
The application uses the WebHID API to detect button presses directly from USB HID devices. Each button press generates a unique byte signature:

- **Detection Method**: Monitors HID input reports
- **Byte Analysis**: First 10 bytes logged for pattern recognition
- **Format**: `[byte0, byte1, byte2, ...]`
- **Button Press**: Typically `byte[0] === 1`

### Event Log Information
The event log captures:
- 🔄 User generation status
- ⏳ ACS initialization progress
- 🎯 Headset button presses with byte signatures
- 🗣️ Transcription events (optional)
- ✅ Test completion status

### API Endpoints

**Backend Server** (`http://localhost:3001`)

- `POST /api/generate-tokens`
  - Generates two ACS users with VoIP tokens
  - Returns: `{ user1: {userId, token}, user2: {userId, token} }`

## 🛠️ Configuration

### Environment Variables

**Server Configuration** (`acs-headset-tester/server/.env`)
```env
ACS_CONNECTION_STRING=endpoint=https://[resource-name].communication.azure.com/;accesskey=[key]
```

### Browser Requirements
- **Chrome 89+** or **Edge 89+** (WebHID support)
- **Microphone permissions** enabled
- **HID device access** permissions

## 📁 Project Structure

```
acs-headset-integration/
├── acs-headset-tester/
│   ├── src/
│   │   ├── App.tsx                    # Main application component
│   │   ├── TranscriptPanel.tsx        # Live transcription UI
│   │   ├── WebHIDPanel.tsx            # Headset button detection
│   │   ├── DeviceSettingsPanel.tsx    # Audio device selection
│   │   ├── TestRunner.tsx             # Button test controls
│   │   └── LogPanel.tsx               # Event logging
│   └── server/
│       ├── index.ts                   # Express server + token generation
│       └── package.json               # Server dependencies
├── src/                               # Root app (entry point)
├── docs/images/                       # Screenshots and documentation
└── README.md                          # This file
```

## 🔐 Security Best Practices

- ⚠️ **Never commit** `.env` files with actual connection strings
- 🔒 Store Azure keys in **Azure Key Vault** for production
- 🛡️ Use **environment variables** for sensitive configuration
- 🔑 Rotate access keys regularly in Azure Portal
- 🚫 Add `.env` to `.gitignore` (already configured)

## 🐛 Troubleshooting

### Issue: "Failed to fetch" when clicking Start Testing
**Solution**: Ensure backend server is running on port 3001
```bash
cd acs-headset-tester/server
npm run dev
```

### Issue: WebHID not detecting buttons
**Solutions**:
- Close Microsoft Teams (it intercepts headset buttons)
- Click "Connect Headset" and select your device
- Try reconnecting the headset USB/Bluetooth

### Issue: Transcription not working
**Solutions**:
- Verify microphone permissions in browser
- Ensure Poly headset is selected in Device Settings
- Chrome/Edge only (Web Speech API required)

### Issue: "Call to yourself is not supported"
**Solution**: Use the automatic token generation (Start Testing button) - it creates two different users

## 📋 Dependencies

### Frontend
- `@azure/communication-calling`: ^1.40.1
- `@azure/communication-common`: ^2.4.0
- `react`: ^19.2.0
- `vite`: ^7.2.5
- `typescript`: ^5.9.3

### Backend
- `@azure/communication-identity`: ^1.3.1
- `express`: ^4.18.2
- `tsx`: ^4.x
- `cors`: ^2.8.5

## 🤝 Contributing

Contributions are welcome! Areas for enhancement:
- 🔍 Improved button signature detection for different Poly models
- 🌐 Support for additional headset brands
- 📊 Analytics and test reporting
- 🎨 UI/UX improvements
- 🧪 Automated testing suite

## 📄 License

MIT License - feel free to use this solution in your projects.

## 👤 Author

Built for testing Poly headset integration with Azure Communication Services.

## 🔗 Resources

- [Azure Communication Services Documentation](https://learn.microsoft.com/azure/communication-services/)
- [WebHID API Specification](https://developer.mozilla.org/en-US/docs/Web/API/WebHID_API)
- [Poly Developer Resources](https://www.poly.com/us/en/solutions/platform/developer)
- [Web Speech API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Speech_API)

---

**⚡ Ready to test your Poly headsets with Azure Communication Services!**
