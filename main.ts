// Fastest Log Secret Redactor: mask API keys, emails, and card numbers
// in a log file with three regex passes, in the brief's order (keys,
// then emails, then cards), so each pass sees the previous pass's output.
// Everything that does not match is copied through byte for byte: no
// trimming, no line-ending changes, no added final newline.
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';

// grade-local hands over the directories through the environment; the
// grader mounts them at /input and /output.
const inDir = process.env.MAKEFUN_INPUT_DIR || '/input';
const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';

const name = readdirSync(inDir).find((f) => f.endsWith('.in'));
// Latin-1 maps each byte to one character, so the text is the raw bytes:
// every pattern only names ASCII, and bytes >= 0x80 are non-word
// characters just like the non-ASCII characters they encode, so matches
// are identical while skipping UTF-8 decode/encode keeps it fast and
// leaves multi-byte characters byte-for-byte intact.
const text = readFileSync(inDir + '/' + name, 'latin1');

const out = text
  .replace(/(sk|pk|mfk)_[A-Za-z0-9_-]{12,}/g, '[KEY]')
  .replace(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g, '[EMAIL]')
  .replace(/\b(?:\d{4}[- ]?){3}\d{4}\b/g, '[CARD]');

mkdirSync(outDir, { recursive: true });
writeFileSync(outDir + '/' + name.slice(0, -3) + '.out', out, 'latin1');
