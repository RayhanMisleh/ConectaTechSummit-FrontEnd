import Link from "next/link";
import { Button } from "./ui/button";
import { Logo } from "./logo";
import { MobileMenu } from "./mobile-menu";

const NAV_ITEMS = [
  { label: "Programa", href: "#programa" },
  { label: "Eventos", href: "/events" },
  { label: "FAQ", href: "#faq" },
  { label: "Contactos", href: "#contact" },
];

export const Header = () => {
  return (
    <div className="fixed z-50 pt-8 md:pt-14 top-0 left-0 w-full">
      <header className="flex items-center justify-between container">
        <Link href="/" className="flex items-center gap-2">
          <Logo className="w-12 md:w-14" />
          <div className="text-sm font-semibold tracking-[0.25em] uppercase text-foreground/80">
            ConectaTech
            <span className="block text-xs tracking-[0.4em]">Summit</span>
          </div>
        </Link>
        <nav className="flex max-lg:hidden absolute left-1/2 -translate-x-1/2 items-center justify-center gap-x-10">
          {NAV_ITEMS.map((item) => (
            <Link
              className="uppercase inline-block font-mono text-foreground/60 hover:text-foreground duration-150 transition-colors ease-out"
              href={item.href}
              key={item.label}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="hidden items-center gap-4 max-lg:flex-col lg:flex">
          <Link href="/events" className="uppercase font-mono text-[11px] tracking-[0.3em] text-foreground/60">
            Agenda
          </Link>
          <Button size="sm" variant="ghost" asChild>
            <Link href="/events">Ver eventos</Link>
          </Button>
          <Button size="sm" asChild>
            <Link href="/register">Criar conta</Link>
          </Button>
        </div>
        <MobileMenu />
      </header>
    </div>
  );
};
