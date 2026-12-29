import Image from "next/image";
import Link from "next/link";

interface LogoProps {
  className?: string;
  /** Só o logo do header (acima da dobra) precisa de prioridade. */
  priority?: boolean;
}

export function Logo({
  className = "h-8 w-auto md:h-10",
  priority = false,
}: LogoProps) {
  return (
    <Link href="/" className="inline-flex min-h-11 items-center">
      <Image
        src="/img/jotalogo.svg"
        alt="JOTA, ir para a página inicial"
        width={107}
        height={40}
        priority={priority}
        className={className}
      />
    </Link>
  );
}
