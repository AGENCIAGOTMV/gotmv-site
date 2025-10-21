import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "wouter";
import {
  Target,
  TrendingUp,
  Megaphone,
  Palette,
  Users,
  Video,
  Rocket,
  ArrowRight,
  Award,
  MapPin,
  BarChart3,
  CheckCircle2,
} from "lucide-react";

export default function Home() {
  const stats = [
    { icon: Award, value: "+10 anos", label: "de experiência" },
    { icon: Target, value: "+80", label: "projetos executados" },
    { icon: MapPin, value: "+20", label: "cidades atendidas" },
    { icon: BarChart3, value: "+90%", label: "satisfação" },
  ];

  const services = [
    {
      icon: Target,
      title: "Planejamento Estratégico",
      description: "Diagnóstico completo, metas claras e execução estruturada para crescimento sustentável.",
    },
    {
      icon: TrendingUp,
      title: "Trade Marketing & PDV",
      description: "Ativações, degustações e ações promocionais que geram resultados no ponto de venda.",
    },
    {
      icon: Megaphone,
      title: "Marketing Digital",
      description: "Campanhas de tráfego pago otimizadas para geração de leads qualificados.",
    },
    {
      icon: Palette,
      title: "Branding",
      description: "Identidade visual completa e comunicação consistente para fortalecer sua marca.",
    },
    {
      icon: Users,
      title: "Consultoria Comercial",
      description: "Estruturação de times, processos e indicadores para máxima produtividade.",
    },
    {
      icon: Video,
      title: "Audiovisual",
      description: "Produção de conteúdo profissional com drone e padrão cinematográfico.",
    },
  ];

  const values = [
    { icon: TrendingUp, title: "Movimento constante", description: "Mentalidade de crescimento" },
    { icon: CheckCircle2, title: "Transparência", description: "Parcerias de longo prazo" },
    { icon: Award, title: "Excelência", description: "Atenção aos detalhes" },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* Hero Section com Vídeo */}
      <section className="relative pt-32 pb-20 min-h-[90vh] flex items-center overflow-hidden">
        {/* Vídeo de Fundo */}
        <div className="absolute inset-0 z-0">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="absolute inset-0 w-full h-full object-cover"
          >
            <source src="https://cdn.pixabay.com/video/2023/06/26/168888-840231224_large.mp4" type="video/mp4" />
          </video>
          {/* Overlay Suave para Legibilidade */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-black/30 to-black/40" />
        </div>

        {/* Conteúdo */}
        <div className="container relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-white drop-shadow-lg">
                  Conectando Estratégias,{" "}
                  <span className="text-[#15CBE0]">movimentando resultados</span>
                </h1>
                <p className="text-xl text-gray-200 drop-shadow-lg">
                  Agência 360° especializada em Trade, Marketing e Vendas, com foco em performance, 
                  posicionamento de marca e execução de alto impacto em campo.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/contato">
                  <Button size="lg" className="bg-[#15CBE0] hover:bg-[#00AABC] text-white shadow-2xl shadow-[#15CBE0]/50">
                    Fale com um Especialista
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Link href="/servicos">
                  <Button size="lg" variant="outline" className="border-2 border-white text-white hover:bg-white/10 backdrop-blur-sm">
                    Conheça Nossos Serviços
                  </Button>
                </Link>
              </div>
            </div>
            <div className="flex justify-center items-center">
              <img
                src="/logo-horizontal-tag.png"
                alt="GO TMV - Trade, Marketing & Vendas"
                className="w-auto h-auto max-w-full max-h-80 object-contain drop-shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>


      {/* About Section */}
      <section className="py-20 relative overflow-hidden">
        {/* Vídeo de Fundo */}
        <div className="absolute inset-0 z-0">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="absolute inset-0 w-full h-full object-cover"
          >
            <source src="https://cdn.pixabay.com/video/2024/05/27/211592-945759718_large.mp4" type="video/mp4" />
          </video>
          {/* Overlay Suave para Legibilidade */}
          <div className="absolute inset-0 bg-white/90" />
        </div>
        <div className="container">
          <div className="max-w-4xl mx-auto text-center space-y-12">
            <div className="space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold">Sobre a GO TMV</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                O nome <span className="font-semibold text-primary">GO</span> representa movimento, ação e progresso — o impulso para fazer acontecer. 
                Já a sigla <span className="font-semibold text-primary">TMV</span> traduz a tríade estratégica que guia todas as entregas da agência: 
                <span className="font-semibold"> Trade, Marketing e Vendas</span>. São pilares integrados, não isolados, que trabalham em sinergia 
                para transformar presença de marca em performance de vendas.
              </p>
              <Link href="/sobre">
                <Button variant="outline" size="lg">
                  Conheça Nossa História
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </div>

            {/* Stats Section moved here */}
            <div className="py-16">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                {stats.map((stat, index) => (
                  <div key={index} className="text-center space-y-2">
                    <div className="w-12 h-12 mx-auto rounded-full bg-primary/10 flex items-center justify-center mb-4">
                      <stat.icon className="h-6 w-6 text-primary" />
                    </div>
                    <div className="text-3xl md:text-4xl font-bold text-primary">{stat.value}</div>
                    <div className="text-sm text-muted-foreground">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>

                           {/* Values */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-8">
              {values.map((value, index) => (
                <Card key={index} className="border-2 hover:border-primary transition-colors">
                  <CardHeader>
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 mx-auto">
                      <value.icon className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle className="text-center">{value.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-center text-muted-foreground text-sm">{value.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-muted/30 relative overflow-hidden">
        {/* Vídeo de Fundo */}
        <div className="absolute inset-0 z-0">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="absolute inset-0 w-full h-full object-cover"
          >
            <source src="https://cdn.pixabay.com/video/2024/05/27/211592-945759718_large.mp4" type="video/mp4" />
          </video>
          {/* Overlay Suave para Legibilidade */}
          <div className="absolute inset-0 bg-white/90" />
        </div>
        <div className="container">
          <div className="max-w-6xl mx-auto space-y-12">
            <div className="text-center space-y-4">
              <h2 className="text-3xl md:text-4xl font-bold">Nossos Serviços</h2>
              <p className="text-lg text-muted-foreground">
                Soluções completas para impulsionar sua marca e seus resultados comerciais
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {services.map((service, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                      <service.icon className="h-7 w-7 text-primary" />
                    </div>
                    <CardTitle className="text-xl">{service.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-base">{service.description}</CardDescription>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="text-center pt-8">
              <Link href="/servicos">
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
                  Ver Todos os Serviços
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <Card className="border-2 border-primary/20 bg-gradient-to-br from-primary/5 to-background">
              <CardHeader className="text-center space-y-4 pb-8">
                <CardTitle className="text-3xl md:text-4xl">
                  Pronto para Impulsionar seus Resultados?
                </CardTitle>
                <CardDescription className="text-lg">
                  Entre em contato e descubra como a GO TMV pode transformar sua estratégia em performance real.
                </CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/contato">
                  <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
                    Fale Conosco
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Link href="/portfolio">
                  <Button size="lg" variant="outline" className="border-2">
                    Ver Cases de Sucesso
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <Footer className="relative overflow-hidden">
        {/* Vídeo de Fundo */}
        <div className="absolute inset-0 z-0">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="absolute inset-0 w-full h-full object-cover"
          >
            <source src="https://cdn.pixabay.com/video/2024/05/27/211592-945759718_large.mp4" type="video/mp4" />
          </video>
          {/* Overlay Suave para Legibilidade */}
          <div className="absolute inset-0 bg-black/50" />
        </div>
      </Footer>
    </div>
  );
}

