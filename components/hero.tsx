"use client";

import Link from "next/link";
import { GL } from "./gl";
import { Pill } from "./pill";
import { Button } from "./ui/button";
import { useState } from "react";

export function Hero() {
  const [hovering, setHovering] = useState(false);
  const handleHover = (state: boolean) => setHovering(state);

  const heroStats = [
    {
      label: "Dias intensos",
      value: "4",
      description: "Sessões ao vivo no Palco Conecta e mais de 60 palestras gravadas.",
    },
    {
      label: "Networking",
      value: "+3.000",
      description: "Mentorias, talks e happy hours com equipas de tecnologia.",
    },
    {
      label: "Workshops",
      value: "12",
      description: "Laboratórios hands-on com ferramentas emergentes e licenças gratuitas.",
    },
  ];

  return (
    <div className="relative flex flex-col h-svh justify-between overflow-hidden">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <GL hovering={hovering} />
      </div>

      <div className="pb-16 mt-auto text-center relative">
        <Pill className="mb-6">Edição 2025 · ConectaTech Summit</Pill>
        <h1 className="text-5xl sm:text-6xl md:text-7xl font-sentient">
          Tecnologia que <br />
          <i className="font-light">conecta</i> pessoas e ideias
        </h1>
        <p className="font-mono text-sm sm:text-base text-foreground/60 text-balance mt-8 max-w-[560px] mx-auto">
          Crie a sua conta, explore eventos exclusivos e acompanhe as inscrições num único
          dashboard.
        </p>

        <div className="mt-14 flex flex-wrap items-center justify-center gap-4">
          <Link href="/events">
            <Button
              onMouseEnter={() => handleHover(true)}
              onMouseLeave={() => handleHover(false)}
              className="min-w-40"
            >
              Ver eventos
            </Button>
          </Link>
          <Link href="/register">
            <Button
              variant="outline"
              onMouseEnter={() => handleHover(true)}
              onMouseLeave={() => handleHover(false)}
              className="min-w-40 border-primary text-primary hover:bg-primary/10"
            >
              Criar conta
            </Button>
          </Link>
        </div>

        <div className="mt-16 grid gap-6 text-left sm:grid-cols-3">
          {heroStats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-lg border border-white/10 bg-white/5 p-6 text-foreground/80"
            >
              <p className="text-xs font-mono uppercase tracking-[0.4em] text-primary">
                {stat.label}
              </p>
              <p className="mt-2 text-3xl font-semibold text-foreground">{stat.value}</p>
              <p className="mt-3 text-sm text-muted-foreground">{stat.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
