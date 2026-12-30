/**
 * Bild links, Text rechts — für hochformatige Screenshots, etwa ein Formular,
 * neben dem die Erklärung der Felder steht.
 *
 *     <BildText>
 *
 *     ![Rechtliche Angaben einer Privatperson](/img/seite/02.png)
 *
 *     Text, Listen, Hinweise …
 *
 *     </BildText>
 *
 * Der erste Block ist das Bild, alles danach der Text. Das Bild bleibt mit
 * Absicht ein gewöhnliches Markdown-Bild und kein Attribut: Nur so findet
 * `scripts/localizeImages.ts` es und setzt die Sprachvariante (`02_EN.png`)
 * ein, und nur so prüft der Build den Pfad (`onBrokenMarkdownImages`).
 *
 * Mit `<BildText bildRechts>` tauschen die Spalten: Text links, Bild rechts.
 * Im Markdown bleibt das Bild trotzdem der erste Block.
 *
 * Die Leerzeilen um Bild und Text sind nötig, sonst liest MDX den Inhalt nicht
 * als Markdown. Auf schmalen Bildschirmen steht das Bild über dem Text.
 */
import React from 'react';
import clsx from 'clsx';
import styles from './styles.module.css';

type BildTextProps = {
  /** Bild in der rechten Spalte statt in der linken. */
  bildRechts?: boolean;
  children: React.ReactNode;
};

export default function BildText({bildRechts, children}: BildTextProps): React.ReactElement {
  const [bild, ...text] = React.Children.toArray(children);
  return (
    <div className={clsx(styles.bildText, bildRechts && styles.bildRechts)}>
      <div className={styles.bild}>{bild}</div>
      <div className={styles.text}>{text}</div>
    </div>
  );
}
