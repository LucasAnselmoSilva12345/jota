import { Logo } from '../atoms/Logo';

export function Footer() {
  return (
    <footer className="mt-16 border-t-4 border-brand bg-ink text-neutral-300">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-10 sm:flex-row sm:items-center sm:justify-between">
        <Logo className="h-8 w-auto" />
        <p className="text-sm">
          Projeto de demonstração. Os conteúdos são gerados automaticamente.
        </p>
      </div>
    </footer>
  );
}
