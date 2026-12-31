import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
const file = readdirSync('/input')[0];
writeFileSync('/output/' + file.slice(0, -2) + 'out', readFileSync('/input/' + file).map(b => b ^ 32 * ((b | 32) - 97 >>> 0 < 26)));
