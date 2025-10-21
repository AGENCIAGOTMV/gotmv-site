import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { MessageCircle, Mail, ArrowRight } from "lucide-react";

export default function FAQ() {
  // Componente para renderizar HTML com segurança
  const HtmlContent = ({ html }: { html: string }) => (
    <div dangerouslySetInnerHTML={{ __html: html }} />
  );

  const faqs = [
    {
      question: "O que significa GO TMV?",
      answer: "GO TMV é a sigla para Trade, Marketing & Vendas. O \"GO\" representa movimento e ação — o impulso de fazer acontecer. Somos uma agência 360° que conecta estratégia, criatividade e execução para gerar resultados reais.",
    },
    {
      question: "A GO TMV atende empresas de quais segmentos?",
      answer: "Atendemos diversos segmentos, incluindo telecomunicações, indústria, varejo e serviços. Nosso foco é adaptar estratégias conforme o perfil de cada negócio, sempre com o objetivo de fortalecer a marca e impulsionar vendas.",
    },
    {
      question: "A GO TMV atua apenas no Rio de Janeiro e São Paulo?",
      answer: "Não. Apesar de termos bases operacionais em Nova Friburgo (RJ) e Sumaré (SP), a abrangência da GO TMV é nacional. A agência atende projetos em qualquer região do Brasil, tanto de forma remota quanto presencial, conforme o escopo da operação.",
    },
    {
      question: "Quais são os principais serviços da GO TMV?",
      answer: "Oferecemos soluções completas em Planejamento Comercial, Trade Marketing, Marketing Digital, Branding, Produção de Conteúdo e Consultoria de Vendas. Nosso diferencial está em integrar todas essas frentes em uma única estratégia.",
    },
    {
      question: "A GO TMV também faz campanhas digitais e tráfego pago?",
      answer: "Sim. Gerenciamos campanhas em Meta Ads, Google Ads e CRM, com foco em geração de leads qualificados e integração total com o processo comercial. Nosso objetivo é transformar investimento em retorno real e mensurável.",
    },
    {
      question: "O que diferencia a GO TMV de outras agências?",
      answer: "Somos uma agência de execução com visão estratégica. Não apenas planejamos, mas também colocamos a mão na prática, acompanhando resultados em campo e no digital. Entregamos relatórios, indicadores e performance com base em dados reais.",
    },
    {
      question: "Como funciona o processo de contratação da GO TMV?",
      answer: "Após o primeiro contato, realizamos um diagnóstico gratuito para entender o cenário da marca, objetivos e desafios. Em seguida, apresentamos uma proposta personalizada, com escopo, prazos e indicadores claros.",
    },
    {
      question: "A GO TMV oferece relatórios e métricas de resultados?",
      answer: "Sim. Todas as ações e campanhas são acompanhadas com indicadores de performance (KPIs). Utilizamos ferramentas como Asana, Fluxo+ e CRMs integrados para medir produtividade, vendas, engajamento e retorno de investimento (ROI).",
    },
    {
      question: "A GO TMV trabalha com projetos pontuais ou contratos mensais?",
      answer: "Ambos. A GO TMV atende projetos pontuais (como campanhas, ativações ou eventos) e contratos recorrentes, ideais para empresas que desejam acompanhamento contínuo e crescimento sustentado.",
    },
    {
      question: "Como posso entrar em contato para solicitar um orçamento?",
      answer: "Basta enviar uma mensagem pelo <a href='https://wa.me/5519992193173?text=Ol%C3%A1!%20Vim%20do%20site%20da%20GO%20TMV%20e%20gostaria%20de%20saber%20mais%20sobre%20os%20servi%C3%A7os.' target='_blank' class='font-semibold text-primary hover:underline'>WhatsApp (19) 9 9219-3173</a>, pelo e-mail <a href='mailto:contato@gotmv.com.br' class='font-semibold text-primary hover:underline'>contato@gotmv.com.br</a> ou pelo formulário de contato no site. A equipe da GO TMV responderá em até 24h úteis para agendar uma conversa e entender as necessidades da sua empresa.",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-gradient-to-br from-background via-background to-primary/5">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h1 className="text-4xl md:text-5xl font-bold">Perguntas Frequentes</h1>
            <p className="text-xl text-muted-foreground">
              Tire suas dúvidas sobre nossos serviços e como podemos ajudar seu negócio
            </p>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <Accordion type="single" collapsible className="space-y-4">
              {faqs.map((faq, index) => (
                <AccordionItem 
                  key={index} 
                  value={`item-${index}`}
                  className="border rounded-lg px-6 hover:border-primary transition-colors bg-card"
                >
                  <AccordionTrigger className="text-left text-lg font-semibold hover:no-underline py-6">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground pb-6 text-base leading-relaxed">
                    <HtmlContent html={faq.answer} />
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-muted/30">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center space-y-8">
            <h2 className="text-3xl md:text-4xl font-bold">Não encontrou sua resposta?</h2>
            <p className="text-lg text-muted-foreground">
              Nossa equipe está pronta para esclarecer todas as suas dúvidas e apresentar a melhor solução para seu negócio.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contato">
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
                  <Mail className="mr-2 h-5 w-5" />
                  Enviar Mensagem
                </Button>
              </Link>
              <a 
                href="https://wa.me/5519992193173?text=Olá! Gostaria de saber mais sobre os serviços da GO TMV."
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button size="lg" variant="outline" className="border-2">
                  <MessageCircle className="mr-2 h-5 w-5" />
                  WhatsApp
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

