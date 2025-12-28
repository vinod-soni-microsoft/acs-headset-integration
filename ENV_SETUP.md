# Environment Setup

## One-Time Setup: Get Your ACS Connection String

To enable automatic token generation, you need to set up your Azure Communication Services connection string **once**.

### Steps:

1. **Go to Azure Portal**: https://portal.azure.com

2. **Navigate to your Communication Services resource**
   - If you don't have one, create it: Search "Communication Services" → Create

3. **Get the Connection String**:
   - Click on your Communication Services resource
   - Go to "Keys" in the left menu
   - Copy the **Primary connection string**

4. **Set the environment variable**:

   **Windows PowerShell:**
   ```powershell
   $env:ACS_CONNECTION_STRING="your-connection-string-here"
   ```

   **Windows CMD:**
   ```cmd
   set ACS_CONNECTION_STRING=your-connection-string-here
   ```

   **Linux/Mac:**
   ```bash
   export ACS_CONNECTION_STRING="your-connection-string-here"
   ```

5. **Restart the server**:
   ```bash
   cd acs-headset-tester/server
   npm run dev
   ```

6. **That's it!** Now you can use the "🚀 Start Testing" button in the app without going to Azure Portal each time.

## Alternative: Create .env file (Permanent)

Instead of setting the environment variable each time, create a `.env` file:

1. Copy `.env.example` to `.env` in the `acs-headset-tester/server` folder
2. Edit `.env` and add your connection string
3. Install dotenv: `npm install dotenv`
4. Update `index.ts` to load dotenv at the top:
   ```typescript
   import 'dotenv/config';
   ```
5. Restart the server

## Troubleshooting

- **"ACS_CONNECTION_STRING environment variable is not set"**: Follow the steps above to set it
- **Token generation fails**: Check that your connection string is correct
- **Server won't start**: Make sure you're in the server directory and ran `npm install`
