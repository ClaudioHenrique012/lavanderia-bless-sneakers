import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { MessageCircle, Instagram, Star, Zap, Shield, Palette, Package } from "lucide-react";

/**
 * Design Philosophy: Cyberpunk Luxury
 * - Dark background (#0B0E11) with electric blue neon (#1D5EFF)
 * - Asymmetric layout with geometric elements
 * - Glow effects and smooth animations
 * - Mobile-first responsive design
 * - Focus on WhatsApp conversion with floating button
 */

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeService, setActiveService] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const whatsappLink = "https://wa.me/5512987076714?text=Olá!%20Queria%20saber%20mais%20sobre%20os%20serviços%20da%20lavanderia%20Bless%20👟";
  const instagramLink = "https://www.instagram.com/lavanderiabless_snkrs?utm_source=linktree";

  const services = [
    {
      icon: Zap,
      title: "Higienização",
      description: "Limpeza completa e remoção de sujeiras com produtos profissionais",
      image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663476144264/5AFVF3gssftjwuvULpRvDj/service-hygiene-M8a6QJunxhq4mstFYsjBGh.webp"
    },
    {
      icon: Shield,
      title: "Impermeabilização",
      description: "Proteção contra água, manchas e desgaste com nanotecnologia",
      image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663476144264/5AFVF3gssftjwuvULpRvDj/service-waterproof-HgUngELVaGgtE46Nqt3nGW.webp"
    },
    {
      icon: Palette,
      title: "Pintura e Restauração",
      description: "Renovação estética e recuperação de tênis com acabamento premium",
      image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663476144264/5AFVF3gssftjwuvULpRvDj/service-restoration-YgKDF9fUAtsGzac3Zh648d.webp"
    },
    {
      icon: Package,
      title: "Artigos de Couro",
      description: "Limpeza especializada para bolsas e peças premium",
      image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663476144264/5AFVF3gssftjwuvULpRvDj/service-leather-QXGnfhVWhCio8VHUUvPx7V.webp"
    }
  ];

  const brands = [
    { name: "Jordan", icon: "👑" },
    { name: "Nike", icon: "✓" },
    { name: "Vans", icon: "V" },
    { name: "Puma", icon: "🐆" },
    { name: "Olympikus", icon: "⭐" },
    { name: "Freeday", icon: "🎯" }
  ];

  const testimonials = [
    {
      name: "Carlos M.",
      text: "Ficou perfeito! Meu Jordan parecia novo. Recomendo muito!",
      rating: 5
    },
    {
      name: "Ana S.",
      text: "Serviço rápido, profissional e com qualidade. Voltarei com certeza!",
      rating: 5
    },
    {
      name: "Pedro L.",
      text: "Excelente atendimento via WhatsApp. Muito satisfeito com o resultado.",
      rating: 5
    }
  ];

  const differentials = [
    { icon: "🚚", title: "Atendimento via Delivery", desc: "Buscamos e entregamos seus itens" },
    { icon: "👟", title: "Especializado em Sneakers", desc: "Expertise em marcas premium" },
    { icon: "🏆", title: "Produtos Profissionais", desc: "Materiais de alta qualidade" },
    { icon: "✨", title: "Cuidado Premium", desc: "Tratamento com excelência" },
    { icon: "⚡", title: "Acabamento Premium", desc: "Resultado impecável garantido" }
  ];

  return (
    <div className="min-h-screen bg-[#0B0E11] text-white overflow-x-hidden">
      {/* Floating WhatsApp Button */}
      <a
        href={whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 bg-green-500 hover:bg-green-600 text-white rounded-full p-4 shadow-lg glow-pulse transition-all duration-300 transform hover:scale-110 flex items-center justify-center"
        title="Fale conosco no WhatsApp"
      >
        <MessageCircle size={28} />
      </a>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center pt-20 pb-10 px-4 overflow-hidden">
        {/* Background gradient effect */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl"></div>
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-600 rounded-full mix-blend-multiply filter blur-3xl"></div>
        </div>

        <div className="relative z-10 max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left Content */}
          <div className="cascade-in space-y-6 lg:space-y-8">
            <div className="space-y-2">
              <h1 className="text-5xl lg:text-7xl font-bold font-['Courier_Prime'] leading-tight">
                BLESS
                <br />
                <span className="text-[#1D5EFF]">SNEAKERS</span>
              </h1>
              <p className="text-lg lg:text-xl text-[#B3B3B3] font-light">
                Higienização Premium • Impermeabilização • Pintura
              </p>
            </div>

            <p className="text-base lg:text-lg text-[#B3B3B3] leading-relaxed max-w-md">
              Especializada em restauração e higienização de tênis, bolsas e artigos de couro. Seus sneakers merecem o melhor cuidado.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative inline-flex items-center justify-center px-8 py-4 bg-green-500 hover:bg-green-600 text-white font-bold rounded-lg transition-all duration-300 transform hover:scale-105 glow-neon"
              >
                <MessageCircle size={20} className="mr-2" />
                🟢 Faça seu Orçamento
              </a>
              <a
                href={instagramLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-8 py-4 border border-[#1D5EFF] text-white font-bold rounded-lg hover:bg-[#1D5EFF]/10 transition-all duration-300"
              >
                <Instagram size={20} className="mr-2" />
                Siga no Instagram
              </a>
            </div>

            {/* Contact Info */}
            <div className="pt-6 space-y-2 text-sm text-[#B3B3B3]">
              <p>📍 Atendimento por Delivery</p>
              <p>🕒 Segunda a Sábado • 09h às 18h</p>
              <p>📲 (12) 98707-6714</p>
            </div>
          </div>

          {/* Right Image */}
          <div className="cascade-in relative h-96 lg:h-full min-h-96 flex items-center justify-center">
            <div className="absolute inset-0 bg-gradient-to-br from-[#1D5EFF]/20 to-transparent rounded-2xl blur-3xl"></div>
            <img
              src="https://d2xsxph8kpxj0f.cloudfront.net/310519663476144264/5AFVF3gssftjwuvULpRvDj/hero-banner-XdPEtPp9RPvKR4RNQwTRUp.webp"
              alt="Sneaker Premium"
              className="relative z-10 w-full h-full object-cover rounded-2xl border border-[#1D5EFF]/50 glow-neon"
            />
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 lg:py-24 px-4 relative">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12 lg:mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold font-['Courier_Prime'] mb-4">
              💼 Nossos Serviços
            </h2>
            <div className="w-20 h-1 bg-[#1D5EFF] mx-auto rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {services.map((service, idx) => {
              const Icon = service.icon;
              return (
                <div
                  key={idx}
                  className="cascade-in group cursor-pointer"
                  onMouseEnter={() => setActiveService(idx)}
                >
                  <div className="bg-[#121212] border border-[#1D5EFF]/30 rounded-xl p-6 lg:p-8 hover:border-[#1D5EFF] transition-all duration-300 h-full border-neon-hover">
                    <div className="flex items-start gap-4 mb-4">
                      <div className="p-3 bg-[#1D5EFF]/10 rounded-lg group-hover:bg-[#1D5EFF]/20 transition-all">
                        <Icon size={28} className="text-[#1D5EFF]" />
                      </div>
                      <h3 className="text-xl lg:text-2xl font-bold">{service.title}</h3>
                    </div>
                    <p className="text-[#B3B3B3] mb-6 leading-relaxed">{service.description}</p>
                    <div className="relative h-48 rounded-lg overflow-hidden border border-[#1D5EFF]/30">
                      <img
                        src={service.image}
                        alt={service.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Brands Section */}
      <section className="py-16 lg:py-20 px-4 bg-[#121212]/50 border-y border-[#1D5EFF]/20">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl lg:text-4xl font-bold font-['Courier_Prime'] text-center mb-12">
            ✨ Marcas que Atendemos
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {brands.map((brand, idx) => (
              <div
                key={idx}
                className="cascade-in bg-[#0B0E11] border border-[#1D5EFF]/30 rounded-lg p-6 text-center hover:border-[#1D5EFF] hover:glow-neon transition-all duration-300 cursor-pointer"
              >
                <div className="text-4xl mb-2">{brand.icon}</div>
                <p className="font-semibold text-sm">{brand.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Differentials Section */}
      <section className="py-16 lg:py-24 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12 lg:mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold font-['Courier_Prime'] mb-4">
              ✅ Por que escolher a Bless?
            </h2>
            <div className="w-20 h-1 bg-[#1D5EFF] mx-auto rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 lg:gap-6">
            {differentials.map((diff, idx) => (
              <div
                key={idx}
                className="cascade-in bg-gradient-to-br from-[#1D5EFF]/10 to-transparent border border-[#1D5EFF]/30 rounded-lg p-6 text-center hover:border-[#1D5EFF] hover:from-[#1D5EFF]/20 transition-all duration-300"
              >
                <div className="text-4xl mb-3">{diff.icon}</div>
                <h3 className="font-bold mb-2">{diff.title}</h3>
                <p className="text-sm text-[#B3B3B3]">{diff.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 lg:py-24 px-4 bg-[#121212]/50 border-y border-[#1D5EFF]/20">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12 lg:mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold font-['Courier_Prime'] mb-4">
              ⭐ O que nossos clientes dizem
            </h2>
            <div className="w-20 h-1 bg-[#1D5EFF] mx-auto rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {testimonials.map((testimonial, idx) => (
              <div
                key={idx}
                className="cascade-in bg-[#0B0E11] border border-[#1D5EFF]/30 rounded-lg p-6 lg:p-8 hover:border-[#1D5EFF] transition-all duration-300"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} size={18} className="fill-[#1D5EFF] text-[#1D5EFF]" />
                  ))}
                </div>
                <p className="text-[#B3B3B3] mb-4 leading-relaxed italic">"{testimonial.text}"</p>
                <p className="font-bold">{testimonial.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 lg:py-24 px-4 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-gradient-to-r from-[#1D5EFF] to-transparent"></div>
        </div>

        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <h2 className="text-4xl lg:text-5xl font-bold font-['Courier_Prime'] mb-6">
            Seus Sneakers Merecem o Melhor
          </h2>
          <p className="text-lg lg:text-xl text-[#B3B3B3] mb-8 max-w-2xl mx-auto">
            Transforme seus tênis com nosso serviço premium de higienização e restauração. Atendimento rápido via WhatsApp.
          </p>
          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center px-10 py-5 bg-[#1D5EFF] hover:bg-[#2A73FF] text-white font-bold text-lg rounded-lg transition-all duration-300 transform hover:scale-105 glow-neon-intense"
          >
            <MessageCircle size={24} className="mr-3" />
            Solicitar Orçamento Agora
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#0B0E11] border-t border-[#1D5EFF]/20 py-8 lg:py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="font-bold text-lg mb-4">Lavanderia Bless Sneakers</h3>
              <p className="text-[#B3B3B3] text-sm">
                Especializada em higienização e restauração premium de sneakers e artigos de couro.
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Horário</h4>
              <p className="text-[#B3B3B3] text-sm">
                Segunda a Sábado<br />
                09h às 18h
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Contato</h4>
              <p className="text-[#B3B3B3] text-sm">
                📲 (12) 98707-6714<br />
                📸 @lavanderiabless_snkrs
              </p>
            </div>
          </div>

          <div className="border-t border-[#1D5EFF]/20 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-[#B3B3B3] text-sm">
              © 2026 Lavanderia Bless Sneakers. Todos os direitos reservados.
            </p>
            <div className="flex gap-4">
              <a
                href={instagramLink}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#1D5EFF] hover:text-[#2A73FF] transition-colors"
              >
                <Instagram size={20} />
              </a>
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="text-green-500 hover:text-green-600 transition-colors"
              >
                <MessageCircle size={20} />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
