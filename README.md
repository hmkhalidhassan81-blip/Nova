# NOVA AI 🤖

A personal AI assistant web app powered by Google's Gemini API.

## Features

- Responsive dark-themed chat interface
- Server-side Gemini integration
- API key kept in a private environment variable
- Basic request validation and friendly error messages

## Requirements

- Node.js 20 or newer
- A Gemini API key configured by the project administrator

## Run locally

1. Install dependencies:

   ```bash
   npm install
   ```

2. Copy `.env.example` to `.env` and add your private key:

   ```env
   GEMINI_API_KEY=your_private_key
   PORT=3000
   ```

3. Start the app:

   ```bash
   npm start
   ```

4. Open `http://localhost:3000`.

## Security

- Never put an API key in `index.html` or any browser-side JavaScript.
- Never commit the real `.env` file.
- Configure secrets in the hosting provider's environment-variable settings.
- Review provider usage limits and billing before enabling public access.

## Project status

The web interface and backend connection code are in place. A valid Gemini API key and server hosting are still required for live AI responses.
