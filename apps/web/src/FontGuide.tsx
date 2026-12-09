import * as Dialog from '@radix-ui/react-dialog';
import { CircleHelp, X } from 'lucide-react';
import { IconButton } from './ui';

const guide = [
  {
    name: 'Atkinson Hyperlegible Next',
    tag: 'Default',
    why: 'Designed by the Braille Institute so every letter and digit looks different from the others (I, l and 1, O and 0). Open, even shapes stay clear at very small sizes, and it still looks like a normal modern book font.',
    words: 'About the same words per sheet as Arial',
  },
  {
    name: 'Atkinson Hyperlegible Next Medium',
    tag: 'Weaker printers',
    why: 'The same design with slightly heavier strokes. Pick it if your printer is low resolution or the toner runs light, because thin strokes are what disappear first at tiny sizes.',
    words: 'About 3% fewer words per sheet than Arial',
  },
  {
    name: 'DejaVu Sans',
    tag: 'Largest letters',
    why: 'Tall lowercase letters and wide spacing, in the style of Verdana. The easiest to read of the four when you have room, and plain and professional.',
    words: 'About 13% fewer words per sheet than Arial',
  },
  {
    name: 'Charis SIL',
    tag: 'Serif',
    why: 'A sturdy book serif made for small print on ordinary printers. The thick strokes and sturdy serifs hold up where classic book serifs go thin. Pick it for a traditional printed-book look.',
    words: 'About 3% fewer words per sheet than Arial',
  },
  {
    name: 'Arial',
    tag: 'Familiar',
    why: 'The original stock default, rendered with the metrically compatible Arimo font. Keep it if you prefer the familiar compact sans-serif look.',
    words: 'Baseline for the sheet-density comparisons',
  },
];

export function FontGuide() {
  return (
    <Dialog.Root>
      <Dialog.Trigger asChild>
        <button type="button" className="tips-action font-guide-trigger" aria-label="About the print fonts">
          <CircleHelp size={15} aria-hidden="true" />
          <span>Why these fonts?</span>
        </button>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="tips-overlay" />
        <Dialog.Content className="tips-dialog" aria-describedby="font-guide-description">
          <header>
            <div>
              <Dialog.Title>Print fonts</Dialog.Title>
              <Dialog.Description id="font-guide-description">
                Five options, led by fonts picked for tiny-size legibility, plus the familiar stock Arial option.
              </Dialog.Description>
            </div>
            <Dialog.Close asChild>
              <IconButton label="Close font guide">
                <X size={20} />
              </IconButton>
            </Dialog.Close>
          </header>
          <div className="tips-content">
            {guide.map((g) => (
              <section key={g.name} className="font-guide-item">
                <h3>
                  {g.name} <small>{g.tag}</small>
                </h3>
                <p>{g.why}</p>
                <p>
                  <em>{g.words}</em>
                </p>
              </section>
            ))}
            <aside className="tips-callout">
              <strong>How they were chosen</strong>
              <span>
                Each font was printed at 6 px and checked at 150, 300 and 1200 dpi. Legibility came first, not how many
                words fit. The four newer picks are free, open-license fonts. Arial uses the metrically compatible Arimo
                fallback. Books already using another font (Times New Roman, Source Sans 3 and others) still print exactly
                as before; those fonts are just not offered for new choices.
              </span>
            </aside>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
