interface SectionHeadingProps {
  id: string;
  children: string;
}

/** Título de seção no estilo editorial: fio superior + marcador da marca. */
export function SectionHeading({ id, children }: SectionHeadingProps) {
  return (
    <div className="mb-6 flex items-center gap-3 border-t-2 border-ink pt-3">
      <span aria-hidden="true" className="size-3 bg-brand" />
      <h2 id={id} className="text-sm font-extrabold uppercase tracking-widest text-ink">
        {children}
      </h2>
    </div>
  );
}
