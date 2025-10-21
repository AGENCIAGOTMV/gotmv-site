import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  TrendingUp,
  Heart,
  Award,
  Lightbulb,
  CheckCircle2,
  Users,
  Target,
  MapPin,
  BarChart3,
} from "lucide-react";

export default function About() {
  const values = [
    {
      icon: TrendingUp,
      title: "Movimento constante",
      description: "Mentalidade de crescimento contínuo.",
    },
    {
      icon: Heart,
      title: "Transparência e parceria",
      description: "Relações de longo prazo baseadas em confiança.",
    },
    {
      icon: Award,
      title: "Excelência na execução",
      description: "Atenção aos detalhes em cada projeto.",
    },
    {
      icon: Lightbulb,
      title: "Inovação aplicada",
      description: "Tecnologia a serviço da prática, não apenas teoria.",
    },
    {
      icon: CheckCircle2,
      title: "Resultados mensuráveis",
      description: "Impacto real e sustentável.",
    },
  ];

  const timeline = [
    { year: "2019", event: "Início das operações com foco em Trade e ações promocionais" },
    { year: "2021", event: "Ampliação dos serviços e projetos integrados de marketing" },
    { year: "2023", event: "Estruturação oficial da marca GO TMV como agência 360°" },
    { year: "2024", event: "Expansão com núcleo de planejamento e mídia digital" },
    { year: "2025", event: "Consolidação da sede em Nova Friburgo (RJ) e base operacional em Sumaré (SP), com abrangência nacional" },
  ];

  const stats = [
    { icon: Award, value: "+10 anos", label: "de experiência" },
    { icon: Target, value: "+80", label: "projetos entregues" },
    { icon: MapPin, value: "+20", label: "cidades atendidas" },
    { icon: BarChart3, value: "+90%", label: "satisfação de clientes" },
  ];

  const certifications = [
    "Certificação em Meta Ads",
    "Google Marketing Fundamentals",
    "Especialização em Planejamento Comercial",
    "Especialização em Trade Marketing",
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-gradient-to-br from-background via-background to-primary/5">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h1 className="text-4xl md:text-5xl font-bold">Sobre a GO TMV</h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              A GO TMV nasceu com o propósito de integrar Trade, Marketing e Vendas em uma única estrutura estratégica.
            </p>
            <p className="text-lg text-muted-foreground">
              Com metodologia prática e orientada a resultados, transformamos planejamento em execução e ideias em performance, conectando marcas ao consumidor com eficiência e propósito.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-muted/30">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center space-y-2">
                <div className="w-12 h-12 mx-auto rounded-full bg-primary/10 flex items-center justify-center">
                  <stat.icon className="h-6 w-6 text-primary" />
                </div>
                <div className="text-3xl md:text-4xl font-bold text-primary">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* História Section */}
      <section className="py-20">
        <div className="container">
          <div className="max-w-4xl mx-auto space-y-12">
            <div className="space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold text-center">Nossa História</h2>
              <p className="text-lg text-muted-foreground text-center">
                A GO TMV surgiu a partir da experiência prática de profissionais que viveram o dia a dia das marcas e entenderam que o verdadeiro diferencial está na execução com propósito.
              </p>
              <p className="text-lg text-muted-foreground text-center">
                O foco é unir visão estratégica e agilidade operacional, entregando soluções completas que impulsionam negócios e fortalecem marcas.
              </p>
            </div>

            {/* Timeline */}
            <div className="space-y-8">
              <h3 className="text-2xl font-bold text-center">Linha do Tempo</h3>
              <div className="space-y-6">
                {timeline.map((item, index) => (
                  <div key={index} className="flex gap-6 items-start">
                    <div className="flex-shrink-0 w-20 text-right">
                      <span className="text-2xl font-bold text-primary">{item.year}</span>
                    </div>
                    <div className="flex-shrink-0 w-px h-full bg-border relative">
                      <div className="absolute top-2 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-primary"></div>
                    </div>
                    <div className="flex-1 pt-1">
                      <p className="text-muted-foreground">{item.event}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Valores Section */}
      <section className="py-20 bg-muted/30">
        <div className="container">
          <div className="max-w-4xl mx-auto space-y-12">
            <h2 className="text-3xl md:text-4xl font-bold text-center">Valores que nos Guiam</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {values.map((value, index) => (
                <Card key={index} className="border-2 hover:border-primary transition-colors">
                  <CardHeader>
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                      <value.icon className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle className="text-xl">{value.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{value.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Certificações Section */}
      <section className="py-20">
        <div className="container">
          <div className="max-w-4xl mx-auto space-y-12">
            <h2 className="text-3xl md:text-4xl font-bold text-center">Certificações e Parcerias</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {certifications.map((cert, index) => (
                <Card key={index}>
                  <CardContent className="pt-6">
                    <div className="flex items-center gap-4">
                      <CheckCircle2 className="h-6 w-6 text-primary flex-shrink-0" />
                      <span className="text-lg">{cert}</span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
            <div className="text-center space-y-4 pt-8">
              <p className="text-lg text-muted-foreground">
                Parcerias estratégicas com fornecedores e consultores regionais
              </p>
              <p className="text-lg text-muted-foreground">
                Experiência consolidada em campanhas locais e nacionais
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Identidade Visual Section */}
      <section className="py-20">
        <div className="container">
          <div className="max-w-6xl mx-auto space-y-12">
            <div className="text-center space-y-4">
              <h2 className="text-3xl md:text-4xl font-bold">Identidade Visual GO TMV</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Nossa marca reflete movimento, estratégia e resultados. Conheça algumas aplicações da identidade visual GO TMV.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <img src="/mockups/mockup(1).jpg" alt="Mockup GO TMV 1" className="w-full h-64 object-cover rounded-lg shadow-lg hover:shadow-xl transition-shadow" />
              <img src="/mockups/mockup(2).jpg" alt="Mockup GO TMV 2" className="w-full h-64 object-cover rounded-lg shadow-lg hover:shadow-xl transition-shadow" />
              <img src="/mockups/mockup(3).jpg" alt="Mockup GO TMV 3" className="w-full h-64 object-cover rounded-lg shadow-lg hover:shadow-xl transition-shadow" />
              <img src="/mockups/mockup(4).jpg" alt="Mockup GO TMV 4" className="w-full h-64 object-cover rounded-lg shadow-lg hover:shadow-xl transition-shadow" />
              <img src="/mockups/mockup(5).jpg" alt="Mockup GO TMV 5" className="w-full h-64 object-cover rounded-lg shadow-lg hover:shadow-xl transition-shadow" />
              <img src="/mockups/camisa.jpg" alt="Uniforme GO TMV" className="w-full h-64 object-cover rounded-lg shadow-lg hover:shadow-xl transition-shadow" />
            </div>
          </div>
        </div>
      </section>

      {/* Clientes Atendidos Section */}
      <section className="py-20 bg-muted/30">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <h2 className="text-3xl md:text-4xl font-bold">Clientes que Confiam na GO TMV</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                { icon: Users, title: "Telecomunicações", description: "Operadoras e provedores regionais" },
                { icon: Target, title: "Varejo e Distribuição", description: "Redes e distribuidores" },
                { icon: Award, title: "Indústria de Bens de Consumo", description: "Marcas e fabricantes" },
                { icon: Lightbulb, title: "Serviços e Consultoria", description: "Empresas de diversos portes" },
              ].map((sector, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-4 mx-auto">
                      <sector.icon className="h-7 w-7 text-primary" />
                    </div>
                    <CardTitle className="text-center">{sector.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-center text-muted-foreground">{sector.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

