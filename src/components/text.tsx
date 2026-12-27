/** Texte dont les mots composés (« Z-Box », « May-sur-Èvre ») ne sont pas coupés en fin de ligne. */
export function Text({ children }: { children: string }) {
  return children.split(/(\S+-\S+)/).map((part, i) =>
    i % 2 ? (
      <span key={i} className="whitespace-nowrap">
        {part}
      </span>
    ) : (
      part
    ),
  );
}
