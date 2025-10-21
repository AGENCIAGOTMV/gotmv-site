import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import {
  Target,
  TrendingUp,
  Megaphone,
  Palette,
  Users,
  Video,
  Rocket,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";

export default function Services() {
  const services = [
    {
      icon: Target,
      title: "Planejamento e Estratégia Comercial",
      shortDescription: "Diagnóstico completo, definição de metas, estruturação de canais e plano de execução.",
      howItWorks: "Realizamos diagnóstico completo do cenário atual, definimos metas claras e estruturamos canais de vendas com plano de execução detalhado.",
      deliverables: ["Planejamento estratégico", "Metas mensais", "Dashboards", "Relatórios de performance"],
      benefits: ["Clareza de objetivos", "Previsibilidade de resultados", "Aumento da produtividade"],
      idealFor: "Negócios que desejam transformar gestão comercial em performance real e mensurável.",
      differentials: "Integração com CRM, Fluxo+ e Asana. Metodologia exclusiva de Vendas por Dia Útil (VDU).",
      results: "Crescimento sustentável e maior assertividade nas decisões comerciais.",
    },
    {
      icon: TrendingUp,
      title: "Trade Marketing & Ativações em PDV",
      shortDescription: "Planejamento e execução de ações no ponto de venda — degustações, sampling, eventos e ativações.",
      howItWorks: "Planejamos e executamos ações estratégicas no ponto de venda, desde degustações até eventos promocionais completos.",
      deliverables: ["Cronogramas detalhados", "Relatórios fotográficos", "Check-ins em tempo real", "Dados de performance"],
      benefits: ["Maior visibilidade de marca", "Incremento direto de vendas", "Conexão com consumidor"],
      idealFor: "Indústrias, distribuidores e redes varejistas que buscam fortalecer presença no PDV.",
      differentials: "Gestão em tempo real com acompanhamento de resultados e relatórios completos.",
      results: "Engajamento do público e fortalecimento da presença de marca no mercado.",
    },
    {
      icon: Megaphone,
      title: "Marketing Digital & Tráfego Pago",
      shortDescription: "Gestão de campanhas em Meta Ads, Google Ads e CRM automatizado com foco em conversão.",
      howItWorks: "Criamos e gerenciamos campanhas de mídia paga otimizadas, com integração total a CRM e WhatsApp Business.",
      deliverables: ["Estratégia de mídia", "Anúncios otimizados", "Relatórios de ROI", "Dashboards de performance"],
      benefits: ["Geração de leads qualificados", "Previsibilidade de resultados", "Redução de CAC"],
      idealFor: "Empresas que buscam escalar vendas digitais com eficiência e retorno mensurável.",
      differentials: "Gestão full funnel com automação de atendimento e segmentação avançada.",
      results: "Redução do custo por lead e aumento significativo das conversões.",
    },
    {
      icon: Palette,
      title: "Branding e Comunicação Visual",
      shortDescription: "Desenvolvimento de identidade visual, key visuals e materiais institucionais completos.",
      howItWorks: "Desenvolvemos identidade visual completa, desde conceito até aplicação em todos os materiais da marca.",
      deliverables: ["Logos e variações", "Manuais da marca", "Apresentações comerciais", "Artes para redes sociais"],
      benefits: ["Fortalecimento da marca", "Comunicação consistente", "Profissionalização da imagem"],
      idealFor: "Empresas em fase de lançamento, expansão ou reposicionamento de mercado.",
      differentials: "Padrão visual aplicado de forma fiel e profissional em todos os pontos de contato.",
      results: "Posicionamento sólido e reconhecimento de marca no mercado.",
    },
    {
      icon: Users,
      title: "Consultoria e Operação Comercial",
      shortDescription: "Estruturação de times de vendas, metas, comissionamento e acompanhamento de performance.",
      howItWorks: "Estruturamos times e canais de vendas completos, desde definição de metas até gestão de performance.",
      deliverables: ["Plano comercial", "Indicadores de performance", "Relatórios gerenciais", "Treinamentos"],
      benefits: ["Eficiência operacional", "Controle de resultados", "Escalabilidade"],
      idealFor: "Negócios com equipes próprias ou canais parceiros que precisam de estruturação.",
      differentials: "Acompanhamento prático e gestão baseada em dados reais, não apenas teoria.",
      results: "Maior produtividade da equipe e crescimento escalável do negócio.",
    },
    {
      icon: Video,
      title: "Audiovisual e Produção de Conteúdo",
      shortDescription: "Captação e edição de vídeos institucionais, campanhas e registros de ações em campo.",
      howItWorks: "Realizamos captação profissional com drone e equipe especializada, com edição de padrão cinematográfico.",
      deliverables: ["Vídeos promocionais", "Registros de eventos", "Conteúdo para redes sociais", "Vídeos institucionais"],
      benefits: ["Conteúdo visual de impacto", "Alta qualidade profissional", "Engajamento ampliado"],
      idealFor: "Marcas que buscam reforçar sua presença digital e institucional com conteúdo de qualidade.",
      differentials: "Filmagens com drone DJI Mavic 4 Pro e padrão cinematográfico profissional.",
      results: "Engajamento ampliado nas redes sociais e comunicação profissional da marca.",
    },
    {
      icon: Rocket,
      title: "Desenvolvimento de Materiais e Plataformas",
      shortDescription: "Criação de apresentações, e-books, landing pages e dashboards com IA e automação.",
      howItWorks: "Criamos materiais profissionais e plataformas digitais utilizando ferramentas modernas e inteligência artificial.",
      deliverables: ["Apresentações profissionais", "E-books e manuais", "Landing pages", "Dashboards personalizados"],
      benefits: ["Agilidade na criação", "Padronização visual", "Autonomia para edição"],
      idealFor: "Empresas que precisam de comunicação integrada e materiais de alta qualidade.",
      differentials: "Uso de IA e ferramentas colaborativas (Gamma, Manus, Canva) para resultados rápidos.",
      results: "Comunicação moderna, escalável e alinhada com as melhores práticas do mercado.",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-gradient-to-br from-background via-background to-primary/5">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h1 className="text-4xl md:text-5xl font-bold">Nossos Serviços</h1>
            <p className="text-xl text-muted-foreground">
              Soluções completas para impulsionar sua marca e seus resultados comerciais
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20">
        <div className="container">
          <div className="space-y-20">
            {services.map((service, index) => (
              <div key={index} className="max-w-5xl mx-auto">
                <Card className="border-2 hover:border-primary transition-colors">
                  <CardHeader>
                    <div className="flex items-start gap-6">
                      <div className="w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <service.icon className="h-8 w-8 text-primary" />
                      </div>
                      <div className="flex-1">
                        <CardTitle className="text-2xl mb-2">{service.title}</CardTitle>
                        <CardDescription className="text-base">{service.shortDescription}</CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {/* Como Funciona */}
                    <div>
                      <h4 className="font-semibold text-lg mb-2 flex items-center gap-2">
                        <CheckCircle2 className="h-5 w-5 text-primary" />
                        Como Funciona
                      </h4>
                      <p className="text-muted-foreground">{service.howItWorks}</p>
                    </div>

                    {/* O que está incluído */}
                    <div>
                      <h4 className="font-semibold text-lg mb-3">O que está incluído:</h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                        {service.deliverables.map((item, i) => (
                          <div key={i} className="flex items-center gap-2">
                            <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0" />
                            <span className="text-sm text-muted-foreground">{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Benefícios */}
                    <div>
                      <h4 className="font-semibold text-lg mb-3">Benefícios:</h4>
                      <div className="flex flex-wrap gap-2">
                        {service.benefits.map((benefit, i) => (
                          <span key={i} className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm">
                            {benefit}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Para quem é indicado */}
                    <div className="bg-muted/50 p-4 rounded-lg">
                      <h4 className="font-semibold mb-2">Para quem é indicado:</h4>
                      <p className="text-sm text-muted-foreground">{service.idealFor}</p>
                    </div>

                    {/* Diferenciais */}
                    <div>
                      <h4 className="font-semibold text-lg mb-2">Diferenciais da GO TMV:</h4>
                      <p className="text-muted-foreground">{service.differentials}</p>
                    </div>

                    {/* Resultados Esperados */}
                    <div className="bg-primary/5 p-4 rounded-lg border-l-4 border-primary">
                      <h4 className="font-semibold mb-2">Resultados Esperados:</h4>
                      <p className="text-muted-foreground">{service.results}</p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-muted/30">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold">Pronto para Impulsionar seus Resultados?</h2>
            <p className="text-lg text-muted-foreground">
              Entre em contato e descubra como a GO TMV pode transformar sua estratégia em performance real.
            </p>
            <Link href="/contato">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
                Fale com um Especialista
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

