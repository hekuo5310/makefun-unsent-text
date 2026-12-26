// Still Your Emergency Contact — entry for u-nenkmaulana98-ops-one-sentence-the-text-message-you-3bfe30ad.
// The unsent text dresses lingering care up as mere logistics.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const entry = "I know we don't talk anymore, but you're still my emergency contact, so please don't die before I find someone else who answers on the first ring.";

// Check the one-line limit first, so a bad edit fails loudly.
const cap = 240;
if ([...entry].length > cap || entry.includes('\n')) {
  throw new Error(`entry breaks the ${cap}-character cap`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), entry, 'utf8');
