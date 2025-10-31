import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "wouter";
import { useEffect } from "react";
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

  const wordCloudWords = [
    "ESTRATÉGIA", "MARKETING DIGITAL", "VENDAS", "TRADE MARKETING", "BRANDING",
    "PERFORMANCE", "RESULTADOS", "CONSULTORIA", "INOVAÇÃO", "CRESCIMENTO",
    "POSICIONAMENTO", "EXECUÇÃO", "SOLUÇÕES", "PARCERIA", "IMPACTO"
  ];

  useEffect(() => {
    const container = document.getElementById("word-cloud-background");
    if (!container) return;

    const createWord = (word) => {
      const span = document.createElement("span");
      span.className = "word-cloud-word";
      span.textContent = word;
      
      const size = Math.random() * (2.5 - 1) + 1; // 1rem to 2.5rem
      span.style.fontSize = `${size}rem`;
      span.style.animationDelay = `${Math.random() * 15}s`;
      span.style.left = `${Math.random() * 100}%`;
      span.style.top = `${Math.random() * 100}%`;
      span.style.setProperty("--x", `${(Math.random() - 0.5) * 200}px`); // -100px to 100px
      span.style.setProperty("--y", `${(Math.random() - 0.5) * 200}px`); // -100px to 100px

      container.appendChild(span);

      // Remove word after one animation cycle to prevent too many elements
      setTimeout(() => {
        span.remove();
      }, 15000);
    };

    // Initial population
    wordCloudWords.forEach(word => createWord(word));

    // Continuously add words
    const interval = setInterval(() => {
      const randomWord = wordCloudWords[Math.floor(Math.random() * wordCloudWords.length)];
      createWord(randomWord);
    }, 1000); // Add a new word every 1 second

    return () => clearInterval(interval);
  }, []);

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




      {/* Word Cloud Background Container */}
      <div className="relative overflow-hidden bg-gradient-to-br from-slate-800 via-slate-700 to-slate-900">
        <div className="absolute inset-0 z-0">
          {/* Placeholder for animated word cloud - CSS/JS will populate this */}
          <div id="word-cloud-background" className="absolute inset-0"></div>
        </div>

        {/* About Section */}
        <section className="py-20 relative z-10">

          <div className="container relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-12">
            <div className="space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold text-white">Sobre a GO TMV</h2>
              <p className="text-lg text-gray-200 leading-relaxed">
                O nome <span className="font-semibold text-primary">GO</span> representa movimento, ação e progresso — o impulso para fazer acontecer. 
                Já a sigla <span className="font-semibold text-primary">TMV</span> traduz a tríade estratégica que guia todas as entregas da agência: 
                <span className="font-semibold"> Trade, Marketing e Vendas</span>. São pilares integrados, não isolados, que trabalham em sinergia 
                para transformar presença de marca em performance de vendas.
              </p>
              <Link href="/sobre">
                <Button variant="outline" size="lg" className="border-white text-white hover:bg-white/10">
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
                    <div className="text-3xl md:text-4xl font-bold text-[#15CBE0]">{stat.value}</div>
                    <div className="text-sm text-gray-300">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>

                           {/* Values */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-8">
              {values.map((value, index) => (
                <Card key={index} className="border-2 hover:border-primary transition-colors bg-white/10 backdrop-blur-sm">
                  <CardHeader>
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 mx-auto">
                      <value.icon className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle className="text-center text-white">{value.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-center text-gray-300 text-sm">{value.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 relative z-10">

        <div className="container relative z-10">
          <div className="max-w-6xl mx-auto space-y-12">
            <div className="text-center space-y-4">
              <h2 className="text-3xl md:text-4xl font-bold text-white">Nossos Serviços</h2>
              <p className="text-lg text-gray-200">
                Soluções completas para impulsionar sua marca e seus resultados comerciais
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {services.map((service, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow bg-white/10 backdrop-blur-sm border-white/20">
                  <CardHeader>
                    <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                      <service.icon className="h-7 w-7 text-primary" />
                    </div>
                    <CardTitle className="text-xl text-white">{service.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-base text-gray-300">{service.description}</CardDescription>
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
      <section className="py-20 relative z-10">

        <div className="container relative z-10">
          <div className="max-w-4xl mx-auto">
            <Card className="border-2 border-primary/20 bg-white/10 backdrop-blur-sm">
              <CardHeader className="text-center space-y-4 pb-8">
                <CardTitle className="text-3xl md:text-4xl text-white">
                  Pronto para Impulsionar seus Resultados?
                </CardTitle>
                <CardDescription className="text-lg text-gray-200">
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

      <Footer />
      </div> {/* End Word Cloud Background Container */}

    </div>
  );
}

