/**
 * Generates the MP3 files this app serves at /audio/position-<n>.mp3.
 * Run once (and again any time you change wording/voice):
 *   node scripts/generateAudio.js
 *
 * Uses OpenAI's TTS endpoint by default. To use a different provider
 * (Amazon Polly, Google Cloud TTS, ElevenLabs), replace the body of
 * `synthesize()` below — everything else (file naming, looping over
 * positions) stays the same.
 */
require('dotenv').config();
const fs = require('fs');
const path = require('path');

const MAX_POSITION = parseInt(process.env.MAX_ANNOUNCED_POSITION || '15', 10);
const OUTPUT_DIR = path.join(__dirname, '..', 'audio');

function scriptFor(position) {
  if (position === 0) {
    return "Thank you for calling. You're next in line, an agent will be with you shortly.";
  }
  if (position === 'max') {
    return `Thank you for calling. There are several callers ahead of you. We appreciate your patience.`;
  }
  const callers = position === 1 ? 'caller' : 'callers';
  return `Thank you for calling. There ${position === 1 ? 'is' : 'are'} ${position} ${callers} ahead of you. Please stay on the line and an agent will be with you as soon as possible.`;
}

async function synthesize(text) {
  const res = await fetch('https://api.openai.com/v1/audio/speech', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model: 'tts-1',
      voice: 'alloy',
      input: text,
      response_format: 'mp3',
    }),
  });

  if (!res.ok) {
    const body = await res.text().catch(() => '');
    throw new Error(`TTS request failed: ${res.status} ${body}`);
  }

  const arrayBuffer = await res.arrayBuffer();
  return Buffer.from(arrayBuffer);
}

async function main() {
  if (!fs.existsSync(OUTPUT_DIR)) fs.mkdirSync(OUTPUT_DIR, { recursive: true });

  const jobs = [
    { name: 'position-0.mp3', text: scriptFor(0) },
    ...Array.from({ length: MAX_POSITION }, (_, i) => {
      const n = i + 1;
      return { name: `position-${n}.mp3`, text: scriptFor(n) };
    }),
    { name: 'position-max.mp3', text: scriptFor('max') },
  ];

  for (const job of jobs) {
    console.log(`Generating ${job.name}...`);
    const audio = await synthesize(job.text);
    fs.writeFileSync(path.join(OUTPUT_DIR, job.name), audio);
  }

  console.log(`Done. ${jobs.length} files written to ${OUTPUT_DIR}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
