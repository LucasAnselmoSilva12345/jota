import { Heart, LogIn, LogOut } from "lucide-react";
import { useAuthStore } from "@/store/auth.store";
import { Button } from "../atoms/Button";
import { ButtonLink } from "../atoms/ButtonLink";

export function AuthActions() {
  const hydrated = useAuthStore((s) => s.hydrated);
  const isLogged = useAuthStore((s) => s.token !== null);
  const count = useAuthStore((s) => s.favorites.length);
  const login = useAuthStore((s) => s.login);
  const logout = useAuthStore((s) => s.logout);

  // Reserva o espaço para evitar "flash" e layout shift antes de ler o localStorage.
  if (!hydrated) return <div className="h-11 w-32" aria-hidden="true" />;

  if (!isLogged) {
    return (
      <Button variant="outline" onClick={login}>
        <LogIn aria-hidden="true" className="size-4" />
        Simular login
      </Button>
    );
  }

  return (
    <div className="flex items-center gap-1 sm:gap-2">
      <ButtonLink href="/admin" variant="outline">
        <Heart aria-hidden="true" className="size-4 text-brand-strong" />
        Favoritos
        {count > 0 && (
          <span className="inline-flex min-w-5 items-center justify-center rounded-full bg-brand-strong px-1.5 text-xs font-bold text-white">
            {count}
            <span className="sr-only"> salvos</span>
          </span>
        )}
      </ButtonLink>
      <Button variant="ghost" onClick={logout}>
        <LogOut aria-hidden="true" className="size-4" />
        <span className="sr-only sm:not-sr-only">Sair</span>
      </Button>
    </div>
  );
}
