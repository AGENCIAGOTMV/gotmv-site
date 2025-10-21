import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { MapPin, Phone, Mail, Clock, Instagram, Linkedin, Facebook } from "lucide-react";
import { useState, FormEvent } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    
    const whatsappMessage = `Olá! Meu nome é ${formData.name}.%0A%0AEmail: ${formData.email}%0ATelefone: ${formData.phone}%0A%0AMensagem: ${formData.message}`;
    const whatsappUrl = `https://wa.me/5519992193173?text=${whatsappMessage}`;
    
    window.open(whatsappUrl, "_blank");
  };

  const contactInfo = [
    {
      icon: MapPin,
      title: "Sede RJ",
      content: "Rua Monsenhor José Antônio Teixeira, 25A – Centro, Nova Friburgo (RJ)",
      highlight: false,
    },
    {
      icon: MapPin,
      title: "Base SP",
      content: "Rua do Parque, 300 – Villa Flora, Sumaré (SP)",
      highlight: false,
    },
    {
      icon: Phone,
      title: "Telefone / WhatsApp",
      content: "(19) 9 9219-3173",
      link: "https://wa.me/5519992193173?text=Olá! Vim do site da GO TMV e gostaria de saber mais sobre os serviços.",
      highlight: true,
    },
    {
      icon: Mail,
      title: "E-mail",
      content: "contato@gotmv.com.br",
      link: "mailto:contato@gotmv.com.br",
      highlight: true,
    },
    {
      icon: Clock,
      title: "Horário",
      content: "Segunda a Sexta – 9h às 18h",
      highlight: false,
    },
  ];

  const socialMedia = [
    {
      icon: Instagram,
      name: "Instagram",
      handle: "@go.tmv",
      link: "https://instagram.com/go.tmv",
    },
    {
      icon: Linkedin,
      name: "LinkedIn",
      handle: "GO TMV",
      link: "https://linkedin.com/company/gotmv",
    },
    {
      icon: Facebook,
      name: "Facebook",
      handle: "GO TMV",
      link: "https://facebook.com/gotmv",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-gradient-to-br from-background via-background to-primary/5">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h1 className="text-4xl md:text-5xl font-bold">Entre em Contato</h1>
            <p className="text-xl text-muted-foreground">
              Vamos conversar sobre como podemos impulsionar seus resultados
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* Form */}
            <div>
              <Card>
                <CardHeader>
                  <CardTitle className="text-2xl">Envie uma Mensagem</CardTitle>
                  <CardDescription>
                    Preencha o formulário e entraremos em contato em até 24h úteis
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="space-y-2">
                      <label htmlFor="name" className="text-sm font-medium">
                        Nome *
                      </label>
                      <Input
                        id="name"
                        required
                        placeholder="Seu nome completo"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      />
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="email" className="text-sm font-medium">
                        E-mail *
                      </label>
                      <Input
                        id="email"
                        type="email"
                        required
                        placeholder="seu@email.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      />
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="phone" className="text-sm font-medium">
                        Telefone *
                      </label>
                      <Input
                        id="phone"
                        type="tel"
                        required
                        placeholder="(00) 0 0000-0000"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      />
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="message" className="text-sm font-medium">
                        Mensagem *
                      </label>
                      <Textarea
                        id="message"
                        required
                        placeholder="Como podemos ajudar você?"
                        rows={5}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      />
                    </div>

                    <Button 
                      type="submit" 
                      className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
                      size="lg"
                    >
                      Enviar Mensagem via WhatsApp
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>

            {/* Contact Info */}
            <div className="space-y-6">
              <div className="space-y-4">
                <h2 className="text-2xl font-bold">Informações de Contato</h2>
                <p className="text-muted-foreground">
                  Estamos prontos para atender você e transformar seus desafios em resultados.
                </p>
              </div>

              <div className="space-y-4">
                {contactInfo.map((info, index) => (
                  <Card 
                    key={index}
                    className={info.highlight ? "border-2 border-primary bg-primary/5" : ""}
                  >
                    <CardContent className="pt-6">
                      <div className="flex items-start gap-4">
                        <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${
                          info.highlight ? "bg-primary text-primary-foreground" : "bg-primary/10 text-primary"
                        }`}>
                          <info.icon className="h-5 w-5" />
                        </div>
                        <div className="flex-1">
                          <h3 className={`font-semibold mb-1 ${
                            info.highlight ? "text-primary" : ""
                          }`}>{info.title}</h3>
                          {info.link ? (
                            <a 
                              href={info.link}
                              target="_blank"
                              rel="noopener noreferrer"
                              className={`hover:underline transition-colors ${
                                info.highlight ? "text-lg font-semibold text-foreground" : "text-muted-foreground hover:text-primary"
                              }`}
                            >
                              {info.content}
                            </a>
                          ) : (
                            <p className="text-muted-foreground text-sm">{info.content}</p>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Social Media */}
              <div className="space-y-4 pt-6">
                <h3 className="text-xl font-bold">Redes Sociais</h3>
                <div className="flex gap-4">
                  {socialMedia.map((social, index) => (
                    <a
                      key={index}
                      href={social.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-12 h-12 rounded-lg bg-primary/10 hover:bg-primary/20 flex items-center justify-center transition-colors"
                      title={social.name}
                    >
                      <social.icon className="h-5 w-5 text-primary" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section (Placeholder) */}
      <section className="py-20 bg-muted/30">
        <div className="container">
          <div className="max-w-6xl mx-auto">
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl">Nossa Abrangência</CardTitle>
                <CardDescription>
                  Com bases operacionais no Rio de Janeiro e em São Paulo, a GO TMV possui abrangência nacional, 
                  atuando em todo o Brasil conforme o escopo e porte do projeto.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="bg-muted/50 rounded-lg p-12 text-center">
                  <MapPin className="h-16 w-16 text-primary mx-auto mb-4" />
                  <p className="text-lg font-semibold">Atendimento Nacional</p>
                  <p className="text-muted-foreground">Presencial e Remoto</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

