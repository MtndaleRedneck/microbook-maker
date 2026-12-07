import { afterEach, describe, expect, it } from 'vitest';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { importDocument } from '../packages/core/src/import.ts';
// @ts-expect-error Small deterministic fixture writer is deliberately usable without TypeScript on a fresh host.
import { zip, syntheticEntries, xhtml } from '../tools/fixtures.mjs';

const temporary: string[] = [];
async function importEpub(entries = syntheticEntries) {
  const directory = await fs.mkdtemp(path.join(os.tmpdir(), 'mb-scene-'));
  temporary.push(directory);
  return importDocument(zip(entries), 'fixture.epub', 'fixture', directory);
}
afterEach(async () => {
  await Promise.all(temporary.splice(0).map((dir) => fs.rm(dir, { recursive: true, force: true })));
});

const ornament =
  '<svg xmlns="http://www.w3.org/2000/svg" width="60" height="10" viewBox="0 0 60 10"><rect width="60" height="2" y="4" fill="#999"/></svg>';
const withOrnament = {
  ...syntheticEntries,
  'OEBPS/book.opf': syntheticEntries['OEBPS/book.opf'].replace(
    '<item id="image"',
    '<item id="ornament" href="images/ornament.svg" media-type="image/svg+xml"/><item id="image"',
  ),
  'OEBPS/images/ornament.svg': ornament,
};

describe('scene-break detection', () => {
  it('turns divider-glyph text rows into scene-break separators and leaves prose alone', async () => {
    const doc = await importEpub({
      ...syntheticEntries,
      'OEBPS/text/two.xhtml': xhtml(
        '<h2 id="home">Home</h2><p>Before the break.</p><p>* * *</p><p>After the stars.</p><p>***</p><p>— — —</p><p>A sentence with a * star inside stays.</p><p>5 * 3 is arithmetic, not a divider.</p>',
      ),
    });
    const blocks = doc.blocks.filter((block) => block.sectionId !== 'cover');
    const sceneBreaks = blocks.filter((block) => block.sceneBreak);
    expect(sceneBreaks).toHaveLength(3);
    for (const block of sceneBreaks) {
      expect(block.kind).toBe('separator');
      expect(block.inlines).toHaveLength(0);
    }
    const texts = blocks
      .filter((block) => block.kind === 'paragraph')
      .map((block) => block.inlines.map((inline) => inline.text).join(''));
    expect(texts).toContain('A sentence with a * star inside stays.');
    expect(texts).toContain('5 * 3 is arithmetic, not a divider.');
  });

  it('turns a small repeated ornament image into scene-break separators', async () => {
    const doc = await importEpub({
      ...withOrnament,
      'OEBPS/text/two.xhtml': xhtml(
        '<h2 id="home">Home</h2><p>One.</p><p><img src="../images/ornament.svg"/></p><p>Two.</p><p><img src="../images/ornament.svg"/></p><p>Three.</p><p><img src="../images/ornament.svg"/></p><p>Four.</p>',
      ),
    });
    const sceneBreaks = doc.blocks.filter((block) => block.sceneBreak);
    expect(sceneBreaks).toHaveLength(3);
    for (const block of sceneBreaks) expect(block.kind).toBe('separator');
    expect(doc.blocks.filter((block) => block.kind === 'image')).toHaveLength(1);
  });

  it('keeps small images used only once or twice as illustrations', async () => {
    const doc = await importEpub({
      ...withOrnament,
      'OEBPS/text/two.xhtml': xhtml(
        '<h2 id="home">Home</h2><p>One.</p><p><img src="../images/ornament.svg"/></p><p>Two.</p><p><img src="../images/ornament.svg"/></p><p>Three.</p>',
      ),
    });
    expect(doc.blocks.filter((block) => block.sceneBreak)).toHaveLength(0);
    expect(doc.blocks.filter((block) => block.kind === 'image')).toHaveLength(3);
  });

  it('keeps large repeated artwork as illustrations', async () => {
    const big =
      '<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300" viewBox="0 0 400 300"><rect width="400" height="300" fill="#ddd"/></svg>';
    const doc = await importEpub({
      ...syntheticEntries,
      'OEBPS/book.opf': syntheticEntries['OEBPS/book.opf'].replace(
        '<item id="image"',
        '<item id="plate" href="images/plate.svg" media-type="image/svg+xml"/><item id="image"',
      ),
      'OEBPS/images/plate.svg': big,
      'OEBPS/text/two.xhtml': xhtml(
        '<h2 id="home">Home</h2><p>One.</p><p><img src="../images/plate.svg"/></p><p>Two.</p><p><img src="../images/plate.svg"/></p><p>Three.</p><p><img src="../images/plate.svg"/></p><p>Four.</p>',
      ),
    });
    expect(doc.blocks.filter((block) => block.sceneBreak)).toHaveLength(0);
    expect(doc.blocks.filter((block) => block.kind === 'image')).toHaveLength(4);
  });
});
