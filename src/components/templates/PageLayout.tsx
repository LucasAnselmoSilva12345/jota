import type { ReactNode } from "react";
import { SkipLink } from "../atoms/SkipLink";
import { Footer } from "../organisms/Footer";
import { Header } from "../organisms/Header";

export function PageLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col">
      <SkipLink targetId="conteudo" />
      <Header />
      <main
        id="conteudo"
        tabIndex={-1}
        className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 focus:outline-none md:py-10"
      >
        {children}
      </main>
      <Footer />
    </div>
  );
}
