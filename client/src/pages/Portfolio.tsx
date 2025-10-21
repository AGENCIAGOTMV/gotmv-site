import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import {
  TrendingUp,
  Users,
  Target,
  BarChart3,
  CheckCircle2,
  ArrowRight,
  Calendar,
  Building2,
} from "lucide-react";

export default function Portfolio() {
  const cases = [
    {
      title: "Reestruturação Comercial - Setor de Telecom",
      client: "Operadora regional de telecomunicações",
      challenge: "Baixa produtividade da equipe comercial e falta de padronização nos processos de venda.",
      solution: [
        "Diagnóstico comercial completo",
        "Implementação de metodologia VDU (Vendas por Dia Útil)",
        "Estruturação de CRM e dashboards de acompanhamento",
        "Treinamento da equipe comercial",
        "Definição de metas e comissionamento",
      ],
      results: [
        { icon: TrendingUp, value: "+35%", label: "aumento na produtividade" },
        { icon: BarChart3, value: "+28%", label: "crescimento em vendas" },
        { icon: Target, value: "-40%", label: "redução no tempo de fechamento" },
        { icon: CheckCircle2, value: "100%", label: "processos padronizados" },
      ],
      services: ["Planejamento Estratégico", "Consultoria Comercial"],
      duration: "6 meses",
      sector: "Telecomunicações",
    },
    {
      title: "Campanha de Ativação em PDV - Varejo",
      client: "Rede de supermercados com 15 lojas",
      challenge: "Lançamento de nova linha de produtos com baixa visibilidade no ponto de venda.",
      solution: [
        "Planejamento de ativações em 15 PDVs",
        "Criação de materiais promocionais e displays",
        "Execução de degustações e sampling durante 30 dias",
        "Treinamento de promotoras",
        "Relatórios fotográficos e check-ins em tempo real",
      ],
      results: [
        { icon: TrendingUp, value: "+180%", label: "aumento nas vendas" },
        { icon: Users, value: "+12.000", label: "consumidores impactados" },
        { icon: Target, value: "65%", label: "conversão em compra" },
        { icon: CheckCircle2, value: "100%", label: "cobertura das lojas" },
      ],
      services: ["Trade Marketing", "Ativações em PDV"],
      duration: "2 meses",
      sector: "Varejo",
    },
    {
      title: "Rebranding e Posicionamento Digital - Indústria",
      client: "Indústria de bens de consumo em expansão",
      challenge: "Identidade visual desatualizada e ausência de presença digital estruturada.",
      solution: [
        "Desenvolvimento de nova identidade visual completa",
        "Criação de manual da marca",
        "Estruturação de presença digital (site + redes sociais)",
        "Campanhas de tráfego pago (Meta Ads + Google Ads)",
        "Produção de conteúdo audiovisual institucional",
      ],
      results: [
        { icon: TrendingUp, value: "+250%", label: "reconhecimento de marca" },
        { icon: Target, value: "+3.500", label: "leads qualificados" },
        { icon: BarChart3, value: "-45%", label: "redução no CAC" },
        { icon: Users, value: "+15.000", label: "seguidores nas redes" },
      ],
      services: ["Branding", "Marketing Digital", "Audiovisual"],
      duration: "5 meses",
      sector: "Indústria",
    },
  ];

  const sectors = [
    { icon: Building2, title: "Telecomunicações", description: "Operadoras e provedores regionais" },
    { icon: Target, title: "Varejo e Distribuição", description: "Redes e distribuidores" },
    { icon: BarChart3, title: "Indústria de Bens de Consumo", description: "Marcas e fabricantes" },
    { icon: Users, title: "Serviços e Consultoria", description: "Empresas de diversos portes" },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-gradient-to-br from-background via-background to-primary/5">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h1 className="text-4xl md:text-5xl font-bold">Portfólio & Cases</h1>
            <p className="text-xl text-muted-foreground">
              Conheça alguns dos projetos que transformaram estratégia em resultados reais
            </p>
          </div>
        </div>
      </section>

      {/* Cases Section */}
      <section className="py-20">
        <div className="container">
          <div className="space-y-16">
            {cases.map((caseItem, index) => (
              <div key={index} className="max-w-5xl mx-auto">
                <Card className="border-2 hover:border-primary transition-colors">
                  <CardHeader>
                    <div className="flex flex-wrap gap-2 mb-4">
                      <Badge variant="outline" className="text-primary border-primary">
                        {caseItem.sector}
                      </Badge>
                      <Badge variant="outline" className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {caseItem.duration}
                      </Badge>
                    </div>
                    <CardTitle className="text-2xl md:text-3xl mb-2">{caseItem.title}</CardTitle>
                    <CardDescription className="text-base">{caseItem.client}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-8">
                    {/* Desafio */}
                    <div>
                      <h4 className="font-semibold text-lg mb-3 text-destructive">Desafio:</h4>
                      <p className="text-muted-foreground">{caseItem.challenge}</p>
                    </div>

                    {/* Solução */}
                    <div>
                      <h4 className="font-semibold text-lg mb-3">Solução GO TMV:</h4>
                      <div className="space-y-2">
                        {caseItem.solution.map((item, i) => (
                          <div key={i} className="flex items-start gap-2">
                            <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                            <span className="text-muted-foreground">{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Resultados */}
                    <div>
                      <h4 className="font-semibold text-lg mb-4">Resultados Alcançados:</h4>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {caseItem.results.map((result, i) => (
                          <div key={i} className="text-center p-4 bg-muted/50 rounded-lg">
                            <result.icon className="h-6 w-6 text-primary mx-auto mb-2" />
                            <div className="text-2xl font-bold text-primary mb-1">{result.value}</div>
                            <div className="text-xs text-muted-foreground">{result.label}</div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Serviços Utilizados */}
                    <div>
                      <h4 className="font-semibold text-sm mb-2 text-muted-foreground">Serviços Utilizados:</h4>
                      <div className="flex flex-wrap gap-2">
                        {caseItem.services.map((service, i) => (
                          <Badge key={i} className="bg-primary/10 text-primary hover:bg-primary/20">
                            {service}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Setores Atendidos */}
      <section className="py-20 bg-muted/30">
        <div className="container">
          <div className="max-w-5xl mx-auto space-y-12">
            <div className="text-center space-y-4">
              <h2 className="text-3xl md:text-4xl font-bold">Setores Atendidos</h2>
              <p className="text-lg text-muted-foreground">
                Experiência consolidada em diversos segmentos de mercado
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {sectors.map((sector, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow text-center">
                  <CardHeader>
                    <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-4 mx-auto">
                      <sector.icon className="h-7 w-7 text-primary" />
                    </div>
                    <CardTitle className="text-lg">{sector.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">{sector.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold">Vamos Criar seu Próximo Case de Sucesso?</h2>
            <p className="text-lg text-muted-foreground">
              Entre em contato e descubra como a GO TMV pode transformar seus desafios em resultados.
            </p>
            <Link href="/contato">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
                Fale com Nossa Equipe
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

