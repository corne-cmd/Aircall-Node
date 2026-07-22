# ── Aircall credentials ──────────────────────────────────────────────
# Found in Aircall dashboard > Integrations & API > API Keys
AIRCALL_API_ID=your_api_id_here
AIRCALL_API_TOKEN=your_api_token_here

# ── Which Aircall phone number(s) this app manages ───────────────────
# Comma-separated list of Aircall Number IDs (find via GET /v1/numbers)
AIRCALL_NUMBER_IDS=260999,260123

# ── Public URL of THIS app once deployed ─────────────────────────────
# Must be a public HTTPS URL Aircall's servers can reach — used to build
# the welcome-message MP3 URLs handed to the Aircall API.
# Example: https://queue-announcer.onrender.com
PUBLIC_BASE_URL=https://your-deployed-domain.example.com

# ── Webhook protection ────────────────────────────────────────────────
# A random secret you invent. It's appended as a query param to the
# webhook URL you register in Aircall, so only real Aircall requests
# (or anyone who has this secret) can trigger updates.
# Generate one with: openssl rand -hex 24
WEBHOOK_SECRET=change_this_to_a_long_random_string

# ── App behavior ──────────────────────────────────────────────────────
PORT=3000

# Highest exact position to announce. Above this, callers hear a
# generic "several callers ahead" message instead (keeps the number of
# pre-generated MP3s manageable). 15-20 is a sensible default.
MAX_ANNOUNCED_POSITION=15

# ── Text-to-speech provider (only needed for scripts/generateAudio.js) ─
# Default script below uses OpenAI's TTS API. Swap this out for
# Amazon Polly / Google Cloud TTS / ElevenLabs if you prefer — see
# comments in scripts/generateAudio.js.
OPENAI_API_KEY=your_openai_key_here
