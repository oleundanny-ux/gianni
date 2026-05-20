# GIANNI Portal

Discord bot management portal with OAuth2 authentication, games, music player, and admin dashboard.

## Features

- 🔐 Discord OAuth2 login
- 🎮 Games (Among Us, UNO)
- 🎵 Music Player with playlist
- 🌐 Server Browser
- 🏆 Leaderboards
- ⚙️ Admin Bot Panel
- 📊 Charts & Analytics

## Deploy

### Railway (Recommended)

1. Fork this repo
2. Connect to Railway
3. Add environment variables (see below)
4. Deploy

### Environment Variables

```env
DISCORD_CLIENT_ID=your_discord_client_id
DISCORD_CLIENT_SECRET=your_discord_client_secret
DISCORD_BOT_TOKEN=your_bot_token
DISCORD_GUILD_ID=your_guild_id
BASE_URL=https://your-app-url.up.railway.app
SESSION_SECRET=random_string_here
ADMIN_IDS=123456789,987654321
```

### Discord OAuth Setup

1. Go to [Discord Developer Portal](https://discord.com/developers/applications)
2. Create New Application
3. Go to OAuth2 → General
4. Add Redirect URI: `https://your-app-url.up.railway.app/auth/discord/callback`
5. Copy Client ID and Client Secret

## Local Development

```bash
npm install
npm start
```

## Tech Stack

- Node.js 20
- Express.js
- Passport.js (Discord OAuth2)
- Chart.js
- Vanilla JS + CSS
