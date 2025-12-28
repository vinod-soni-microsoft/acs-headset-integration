# ACS Headset Tester

This solution tests call control for Poly/Plantronics headsets with Azure Communication Services (ACS).

## Features
- React front-end (Vite + TypeScript) with ACS Web Calling SDK
- Device settings panel for mic/speaker selection
- Headset button integration: WebHID and Poly Spokes (Hub) REST
- Test runner UI to validate answer/end/mute via headset buttons
- Event log display
- Node/Express backend for Poly Spokes REST integration

## Setup

### Prerequisites
- Node.js 18+
- npm 9+

### Install dependencies

```
cd acs-headset-tester
npm install
cd server
npm install
```

### Run the backend

```
cd acs-headset-tester/server
npm run dev
```

### Run the frontend

```
cd acs-headset-tester
npm run dev
```

Open http://localhost:5173 in your browser.

## Configuration
- The ACS endpoint is preconfigured: `https://azurecommservice-demo.unitedstates.communication.azure.com`
- Poly Spokes REST endpoint is proxied via `/api/poly-spokes` on the backend.

## Troubleshooting
- If you see CORS errors, ensure both frontend and backend are running.
- For WebHID, use Chrome and connect a supported Poly/Plantronics headset.
- Poly Spokes (Hub) must be installed and running for REST integration.
- If device selection fails, check browser permissions for microphone and speaker.
- For ACS issues, verify your network and endpoint configuration.

## Folder Structure
- `acs-headset-tester/` - React front-end
- `acs-headset-tester/server/` - Node/Express backend

---
For more help, see the Troubleshooting section above or contact your administrator.
