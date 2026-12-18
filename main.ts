// Fastest log secret redactor.
// The three masks run in the brief's exact order: keys, then emails, then
// cards, each pass seeing what the earlier pass wrote. Reading and writing
// as latin1 keeps every byte outside a match identical (all pattern
// characters are ASCII, and bytes >= 0x80 are never word characters), while
// skipping a UTF-8 decode/encode round trip on multi-megabyte logs.
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';

const name = readdirSync('/input').find((f) => f.endsWith('.in'));
const text = readFileSync('/input/' + name, 'latin1');

const clean = text
  .replace(/(sk|pk|mfk)_[A-Za-z0-9_-]{12,}/g, '[KEY]')
  .replace(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g, '[EMAIL]')
  .replace(/\b(?:\d{4}[- ]?){3}\d{4}\b/g, '[CARD]');

writeFileSync('/output/' + name.slice(0, -3) + '.out', clean, 'latin1');
