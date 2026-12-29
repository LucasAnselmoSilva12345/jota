import { Logo } from "../atoms/Logo";
import { AuthActions } from "../molecules/AuthActions";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-neutral-200 bg-white/90 backdrop-blur supports-[backdrop-filter]:bg-white/75">
      <div aria-hidden="true" className="h-1 bg-brand" />
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2">
        <Logo priority />
        <nav aria-label="Conta">
          <AuthActions />
        </nav>
      </div>
    </header>
  );
}
