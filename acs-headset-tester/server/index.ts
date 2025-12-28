import express from 'express';
import cors from 'cors';
import { CommunicationIdentityClient } from '@azure/communication-identity';

const app = express();
const port = 3001;

app.use(cors());
app.use(express.json());

// Azure Communication Services token generation
app.post('/api/generate-tokens', async (req, res) => {
  try {
    const connectionString = process.env.ACS_CONNECTION_STRING;
    
    if (!connectionString) {
      return res.status(400).json({ 
        error: 'ACS_CONNECTION_STRING environment variable is not set. Please set it to your Azure Communication Services connection string.' 
      });
    }

    const identityClient = new CommunicationIdentityClient(connectionString);
    
    // Generate User 1 (caller)
    const user1 = await identityClient.createUser();
    const user1Token = await identityClient.getToken(user1, ['voip']);
    
    // Generate User 2 (callee)
    const user2 = await identityClient.createUser();
    const user2Token = await identityClient.getToken(user2, ['voip']);
    
    res.json({
      user1: {
        userId: user1.communicationUserId,
        token: user1Token.token
      },
      user2: {
        userId: user2.communicationUserId,
        token: user2Token.token
      }
    });
  } catch (error: any) {
    console.error('Error generating tokens:', error);
    res.status(500).json({ 
      error: 'Failed to generate tokens: ' + error.message 
    });
  }
});

// Poly Spokes (Hub) REST integration endpoint placeholder

// Simulate Poly Spokes REST integration: return random headset button events for demo/testing
let lastEvent = null;
const events = [
  { type: 'answer', label: 'Headset Answer Button Pressed' },
  { type: 'end', label: 'Headset End Button Pressed' },
  { type: 'mute', label: 'Headset Mute Button Pressed' },
  { type: 'unmute', label: 'Headset Unmute Button Pressed' }
];

app.post('/api/poly-spokes', (req, res) => {
  // In real use, poll Poly Hub REST API for events
  // Here, simulate a random event every few polls
  if (Math.random() < 0.3) {
    lastEvent = events[Math.floor(Math.random() * events.length)];
  } else {
    lastEvent = null;
  }
  res.json({ status: 'Poly Spokes polled', event: lastEvent, data: req.body });
});

app.listen(port, () => {
  console.log(`Server listening at http://localhost:${port}`);
});
