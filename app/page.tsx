'use client'

import { Hero } from "@/components/hero";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const highlights = [
  {
    title: "Experiências imersivas",
    description:
      "Talks, workshops e mentorias curadas para impulsionar carreiras em tecnologia.",
  },
  {
    title: "Ligação com o backstage",
    description:
      "Veja vagas disponíveis, confirme presença e receba alertas antecipados.",
  },
  {
    title: "Networking inteligente",
    description:
      "Construa a sua agenda personalizada e veja quem também estará nos eventos.",
  },
];

export default function Home() {
  return (
    <>
      <Hero />

      <section id="programa" className="container space-y-10 pb-20">
        <div className="space-y-4">
          <p className="font-mono text-sm text-primary">Programação</p>
          <h2 className="text-3xl font-sentient">Uma semana para quem respira tecnologia</h2>
          <p className="text-muted-foreground max-w-2xl">
            Escolha formatões presenciais ou remotos, acompanhe atualizações em tempo real e
            coordene a sua equipa com a mesma plataforma.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {highlights.map((item) => (
            <Card key={item.title} className="border-white/10 bg-white/5">
              <CardHeader>
                <CardTitle>{item.title}</CardTitle>
              </CardHeader>
              <CardContent className="text-muted-foreground">
                {item.description}
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section
        id="faq"
        className="container grid gap-10 border-t border-white/10 py-20 md:grid-cols-2"
      >
        <div>
          <p className="font-mono text-sm text-primary">FAQ</p>
          <h2 className="text-3xl font-sentient">Perguntas frequentes</h2>
          <p className="text-muted-foreground">
            Compilamos as principais dúvidas sobre inscrições, formas de pagamento e acesso ao
            dashboard.
          </p>
        </div>
        <div className="space-y-6">
          <Card className="border-white/10 bg-transparent">
            <CardHeader>
              <CardTitle>Preciso pagar para me inscrever?</CardTitle>
            </CardHeader>
            <CardContent className="text-muted-foreground">
              Os eventos oficiais do ConectaTech Summit são gratuitos. Alguns workshops premium
              podem exigir confirmação adicional.
            </CardContent>
          </Card>
          <Card className="border-white/10 bg-transparent">
            <CardHeader>
              <CardTitle>Como acesso a área &quot;Meus Eventos&quot;?</CardTitle>
            </CardHeader>
            <CardContent className="text-muted-foreground">
              Basta criar a sua conta e efetuar login. Todas as inscrições aprovadas ficam
              disponíveis no painel.
            </CardContent>
          </Card>
        </div>
      </section>

      <section id="contact" className="container flex flex-col gap-6 pb-32 text-center">
        <p className="font-mono text-sm text-primary">Contactos</p>
        <h2 className="text-3xl font-sentient">Quer levar o ConectaTech para a sua cidade?</h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Fale com a nossa equipa de parcerias e descubra como ativar a comunidade local.
        </p>
        <p className="text-sm font-mono text-foreground/70">
          <span className="font-semibold">Produção:</span> parcerias@conectatech.com
        </p>
        <p className="text-sm font-mono text-foreground/70">+55 (11) 99999-9999</p>
      </section>
    </>
  );
}
