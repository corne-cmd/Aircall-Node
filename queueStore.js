{
  "name": "aircall-queue-announcer",
  "version": "1.0.0",
  "description": "Middleware that announces live queue position to Aircall callers via dynamic welcome messages.",
  "main": "server.js",
  "type": "commonjs",
  "scripts": {
    "start": "node server.js",
    "generate-audio": "node scripts/generateAudio.js"
  },
  "dependencies": {
    "dotenv": "^16.4.5",
    "express": "^4.19.2"
  },
  "engines": {
    "node": ">=18.0.0"
  }
}
