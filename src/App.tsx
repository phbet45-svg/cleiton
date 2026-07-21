import React, { useState, useEffect } from "react";
import { PROPERTIES, TESTIMONIALS } from "./data";
import { Imovel, Testimonial } from "./types";
import PropertyCard from "./components/PropertyCard";
import PropertyModal from "./components/PropertyModal";
import ProposalSimulator from "./components/ProposalSimulator";
import { 
  Phone, 
  MapPin, 
  Menu, 
  X, 
  Star, 
  CheckCircle2, 
  Clock, 
  Award, 
  Briefcase, 
  ShieldCheck, 
  Users, 
  Search, 
  Filter, 
  MessageSquare,
  HelpCircle,
  FileText,
  TrendingUp,
  Map,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Building2,
  BookmarkCheck
} from "lucide-react";

export default function App() {
  // States
  const [selectedImovel, setSelectedImovel] = useState<Imovel | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterTag, setFilterTag] = useState("Todos");
  const [activeTestimonialIdx, setActiveTestimonialIdx] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [alertBannerVisible, setAlertBannerVisible] = useState(true);

  // Form States
  const [clientName, setClientName] = useState("");
  const [clientPhone, setClientPhone] = useState("");
  const [clientPropOfInterest, setClientPropOfInterest] = useState(PROPERTIES[0].title);
  const [clientMessage, setClientMessage] = useState("");

  // Auto-slide testimonials every 6 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveTestimonialIdx((prev) => 
        prev === TESTIMONIALS.length - 1 ? 0 : prev + 1
      );
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  // Filter listings based on search term & quick tags
  const filteredProperties = PROPERTIES.filter((imovel) => {
    const matchesSearch = 
      imovel.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      imovel.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
      imovel.description.toLowerCase().includes(searchTerm.toLowerCase());
    
    if (filterTag === "Todos") return matchesSearch;
    if (filterTag === "Com Permuta") {
      return matchesSearch && imovel.tags.includes("Permuta") || imovel.tags.some(t => t.includes("Permuta"));
    }
    if (filterTag === "Lago / Água") {
      return matchesSearch && (imovel.tags.includes("Lago Privativo") || imovel.tags.includes("Rica em Água") || imovel.tags.includes("Represa") || imovel.tags.includes("Rego D'água"));
    }
    if (filterTag === "Lavoura") {
      return matchesSearch && (imovel.tags.includes("Lavoura") || imovel.tags.includes("Lavoura 5 Anos") || imovel.tags.includes("100% Plantável") || imovel.tags.includes("14 Anos Lavoura"));
    }
    
    return matchesSearch;
  });

  // Navigation smoothly scroll to target sections
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    setMobileMenuOpen(false);
  };

  // WhatsApp link builders
  const generalWhatsAppLink = (customText?: string) => {
    const text = customText || "Olá Cleiton! Acessei o site Cleiton Moura Imóveis e gostaria de conversar sobre as oportunidades de fazendas e terras na região de Goiás.";
    return `https://wa.me/5564992926858?text=${encodeURIComponent(text)}`;
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `Olá Cleiton Moura! Meu nome é ${clientName}.
- Meu WhatsApp: ${clientPhone}
- Imóvel de Interesse: ${clientPropOfInterest}
- Mensagem adicional: ${clientMessage || "Nenhuma mensagem enviada."}
Vi essas informações no seu site e gostaria de receber um retorno pelo WhatsApp.`;
    
    window.open(`https://wa.me/5564992926858?text=${encodeURIComponent(text)}`, "_blank");
  };

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-800 font-sans antialiased selection:bg-brand-green/20 selection:text-brand-green-dark">
      
      {/* Dynamic Urgent Top Bar Banner */}
      {alertBannerVisible && (
        <div className="bg-brand-green-dark text-white px-4 py-2 text-xs md:text-sm font-semibold flex items-center justify-between transition-all relative z-40">
          <div className="flex items-center gap-2 mx-auto">
            <span className="bg-brand-gold animate-bounce text-white text-[10px] font-black px-2 py-0.5 rounded-full shrink-0">
              URGENTE
            </span>
            <p className="truncate text-center">
              Dólar alto impulsiona o agronegócio em Goiás! Garanta sua área produtiva antes da próxima safra.
            </p>
          </div>
          <button 
            onClick={() => setAlertBannerVisible(false)} 
            className="text-white/80 hover:text-white shrink-0 absolute right-4"
            aria-label="Fechar aviso"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Header (Fixo) */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-zinc-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          
          {/* Logo & Emblem */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => scrollToSection("hero-section")}>
            <div className="w-12 h-12 rounded-xl overflow-hidden shadow-md shadow-brand-green/10 bg-white flex items-center justify-center">
              <img 
                src="https://i.ibb.co/qMH37nKJ/ERCh-V.jpg" 
                alt="Cleiton Moura Imóveis Rurais Logo" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div>
              <h1 className="font-display font-extrabold text-lg md:text-xl text-zinc-900 tracking-tight leading-none flex items-center gap-1.5">
                Cleiton Moura <span className="text-brand-gold-dark text-xs font-bold bg-brand-gold/10 px-1.5 py-0.5 rounded">RURAL</span>
              </h1>
              <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest mt-1">
                CRECI 40926-GO • Imóveis Rurais
              </p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-semibold text-zinc-700">
            <button onClick={() => scrollToSection("hero-section")} className="hover:text-brand-green transition-colors cursor-pointer">Início</button>
            <button onClick={() => scrollToSection("imoveis-grid")} className="hover:text-brand-green transition-colors cursor-pointer">Imóveis</button>
            <button onClick={() => scrollToSection("simulador-secao")} className="hover:text-brand-green transition-colors cursor-pointer flex items-center gap-1">
              Simulador <span className="bg-brand-gold text-white text-[9px] px-1 rounded">Novo</span>
            </button>
            <button onClick={() => scrollToSection("sobre-secao")} className="hover:text-brand-green transition-colors cursor-pointer">Sobre o Corretor</button>
            <button onClick={() => scrollToSection("contato-secao")} className="hover:text-brand-green transition-colors cursor-pointer">Contato</button>
          </nav>

          {/* Desktop Right Phone CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <a 
              href={generalWhatsAppLink()}
              target="_blank" 
              rel="noopener noreferrer"
              className="px-5 py-2.5 bg-brand-green hover:bg-brand-green-dark text-white text-xs font-bold rounded-full transition-all shadow-md shadow-brand-green/10 flex items-center gap-2"
            >
              <Phone className="w-3.5 h-3.5" />
              (64) 99292-6858
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)} 
            className="md:hidden p-2 text-zinc-700 hover:text-brand-green hover:bg-zinc-100 rounded-lg transition-all"
            aria-label="Abrir menu"
            id="mobile-menu-trigger"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation Dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-b border-zinc-100 px-4 py-6 space-y-4 animate-slideDown shadow-lg relative z-50">
            <button onClick={() => scrollToSection("hero-section")} className="block w-full text-left py-2 text-zinc-800 font-semibold text-sm hover:text-brand-green">Início</button>
            <button onClick={() => scrollToSection("imoveis-grid")} className="block w-full text-left py-2 text-zinc-800 font-semibold text-sm hover:text-brand-green">Imóveis Disponíveis</button>
            <button onClick={() => scrollToSection("simulador-secao")} className="block w-full text-left py-2 text-zinc-800 font-semibold text-sm hover:text-brand-green flex items-center gap-1.5">
              Simular Proposta <span className="bg-brand-gold text-white text-[9px] px-1.5 py-0.5 rounded font-bold">GRÁTIS</span>
            </button>
            <button onClick={() => scrollToSection("sobre-secao")} className="block w-full text-left py-2 text-zinc-800 font-semibold text-sm hover:text-brand-green">Sobre o Corretor</button>
            <button onClick={() => scrollToSection("contato-secao")} className="block w-full text-left py-2 text-zinc-800 font-semibold text-sm hover:text-brand-green">Fale Conosco</button>
            
            <a 
              href={generalWhatsAppLink()}
              target="_blank" 
              rel="noopener noreferrer"
              className="block w-full py-3.5 bg-brand-green hover:bg-brand-green-dark text-white text-center font-bold text-sm rounded-xl transition-all shadow-md flex items-center justify-center gap-2"
            >
              <Phone className="w-4 h-4" />
              Falar com Cleiton no WhatsApp
            </a>
          </div>
        )}
      </header>

      {/* Hero Section (Epic & Impactful) */}
      <section id="hero-section" className="relative min-h-[90vh] flex items-center justify-center bg-zinc-950 overflow-hidden">
        {/* Epic Background Image (Countryside farm + modern house vibe) */}
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80&w=1920" 
            alt="Fazenda e Terra Produtiva em Goiás" 
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover opacity-35 filter brightness-75 scale-105 transition-all duration-1000"
          />
          {/* Creative Blue and Green overlay tints */}
          <div className="absolute inset-0 bg-gradient-to-tr from-brand-green-dark/85 via-zinc-950/80 to-brand-blue-dark/60 mix-blend-multiply" />
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-transparent" />
        </div>

        {/* Content Container */}
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center z-10">
          
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full border border-white/10 mb-6 animate-pulse">
            <span className="w-2.5 h-2.5 rounded-full bg-brand-gold" />
            <span className="text-white text-xs font-semibold tracking-wider uppercase">
              Imóveis Rurais Exclusivos em Pontalina-GO e Região
            </span>
          </div>

          {/* Slogan & Bold Question */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-display font-black text-white tracking-tight leading-[1.1] max-w-5xl mx-auto">
            Tá procurando um <span className="text-brand-gold-light">imóvel rural</span> ou <span className="text-brand-blue-light">urbano</span> em Goiás?
          </h1>

          {/* Strong Copy & Urgency */}
          <p className="mt-6 text-base sm:text-lg md:text-xl text-zinc-300 max-w-3xl mx-auto leading-relaxed">
            Áreas de lavoura altamente produtivas, fazendas formadas para gado, chácaras de lazer com lagos privativos e excelentes opções urbanas com documentação 100% pronta para transferência rápida.
          </p>

          {/* Fast Benefit Bullets */}
          <div className="mt-8 flex flex-wrap justify-center gap-y-3 gap-x-8 text-zinc-200 text-xs md:text-sm font-semibold max-w-4xl mx-auto border-t border-b border-white/5 py-4">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4.5 h-4.5 text-brand-gold" /> 
              Intermediação Segura (CRECI 40926)
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4.5 h-4.5 text-brand-gold" /> 
              Excelente histórico de Permutas
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4.5 h-4.5 text-brand-gold" /> 
              Propriedades com lavoura ativa
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4.5 h-4.5 text-brand-gold" /> 
              Suporte documental completo
            </span>
          </div>

          {/* Call to Actions */}
          <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4">
            <button 
              onClick={() => scrollToSection("imoveis-grid")}
              className="py-4 px-8 bg-brand-gold hover:bg-brand-gold-dark text-white font-extrabold text-base rounded-xl transition-all hover:scale-[1.02] shadow-xl shadow-brand-gold/20 cursor-pointer"
              id="hero-offers-btn"
            >
              Ver Ofertas Imperdíveis
            </button>
            <a 
              href={generalWhatsAppLink("Olá Cleiton! Vi seu site e gostaria de saber quais são os imóveis rurais disponíveis para venda essa semana.")}
              target="_blank" 
              rel="noopener noreferrer"
              className="py-4 px-8 bg-brand-green hover:bg-brand-green-dark text-white font-extrabold text-base rounded-xl transition-all hover:scale-[1.02] shadow-xl shadow-brand-green/20 flex items-center justify-center gap-2"
              id="hero-whatsapp-btn"
            >
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.513 2.262 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.457L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.37 9.864-9.799.002-2.63-1.023-5.101-2.885-6.97C16.528 2.017 14.077 1.001 11.8 1c-5.438 0-9.863 4.372-9.867 9.802-.001 1.814.48 3.59 1.393 5.16l-.916 3.344 3.637-.952zM17.56 14.78c-.286-.143-1.687-.83-1.947-.925-.26-.095-.45-.143-.64.143-.19.285-.736.925-.903 1.114-.167.19-.334.214-.62.071-.285-.143-1.207-.444-2.299-1.417-.852-.759-1.428-1.7-1.595-1.985-.167-.285-.018-.439.125-.581.129-.128.286-.333.429-.5.143-.167.19-.285.286-.476.095-.19.047-.357-.024-.5-.071-.143-.64-1.543-.877-2.11-.23-.556-.465-.48-.64-.49-.166-.008-.356-.01-.546-.01-.19 0-.5.07-.76.356-.26.285-1 .975-1 2.378s1.024 2.76 1.166 2.95c.143.19 2.016 3.076 4.885 4.316.683.295 1.217.471 1.632.603.687.219 1.312.188 1.807.114.551-.082 1.687-.69 1.926-1.356.24-.666.24-1.237.167-1.356-.07-.119-.26-.19-.546-.333z" />
              </svg>
              Falar no WhatsApp
            </a>
          </div>

          {/* Mini trust score under buttons */}
          <div className="mt-8 flex justify-center items-center gap-2 text-zinc-400 text-xs">
            <span className="flex text-brand-gold">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-3.5 h-3.5 fill-current" />
              ))}
            </span>
            <span>Ref. em Pontalina-GO • 100% de Clientes Satisfeitos</span>
          </div>

        </div>

        {/* Dynamic bottom curve or transition shape */}
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-zinc-50 to-transparent" />
      </section>

      {/* Trust Badges Bar */}
      <section className="bg-white py-8 border-b border-zinc-100 shadow-sm relative z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div className="flex flex-col items-center p-2">
              <span className="text-3xl font-display font-black text-brand-green-dark">100%</span>
              <span className="text-xs font-bold text-zinc-500 uppercase tracking-widest mt-1">Auditado & Seguro</span>
            </div>
            <div className="flex flex-col items-center p-2 border-l border-zinc-100">
              <span className="text-3xl font-display font-black text-brand-green-dark">CRECI</span>
              <span className="text-xs font-bold text-zinc-500 uppercase tracking-widest mt-1">Nº 40926 Registro Ativo</span>
            </div>
            <div className="flex flex-col items-center p-2 border-l border-zinc-100">
              <span className="text-3xl font-display font-black text-brand-green-dark">Goiás</span>
              <span className="text-xs font-bold text-zinc-500 uppercase tracking-widest mt-1">Domínio da Região</span>
            </div>
            <div className="flex flex-col items-center p-2 border-l border-zinc-100">
              <span className="text-3xl font-display font-black text-brand-green-dark">Permuta</span>
              <span className="text-xs font-bold text-zinc-500 uppercase tracking-widest mt-1">Até 50% Facilitado</span>
            </div>
          </div>
        </div>
      </section>

      {/* Seção Imóveis em Destaque */}
      <section id="imoveis-grid" className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title and Intro */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <div className="inline-flex items-center gap-1.5 bg-brand-green/10 text-brand-green text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-3">
              <TrendingUp className="w-3.5 h-3.5" />
              Oportunidades em Destaque
            </div>
            <h2 className="text-3xl md:text-5xl font-display font-extrabold text-zinc-900 tracking-tight leading-none">
              Imóveis Imperdíveis
            </h2>
            <p className="text-zinc-500 text-sm md:text-base mt-2 max-w-2xl">
              Filtre e explore terras selecionadas a dedo pelo corretor Cleiton Moura. Preços competitivos e condições de pagamento diferenciadas.
            </p>
          </div>

          {/* Quick Counter */}
          <div className="mt-4 md:mt-0 bg-zinc-100 border border-zinc-200 px-4 py-2 rounded-xl text-xs font-bold text-zinc-700 flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-brand-green animate-ping" />
            Mostrando {filteredProperties.length} de {PROPERTIES.length} Imóveis cadastrados
          </div>
        </div>

        {/* Filter Toolbar with Search and Buttons */}
        <div className="bg-white rounded-2xl border border-zinc-100 p-4 md:p-6 shadow-sm mb-10 flex flex-col md:flex-row gap-4 items-center justify-between">
          
          {/* Real-time Search Input */}
          <div className="relative w-full md:w-80">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
            <input 
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Buscar por cidade, represa, alqueire..."
              className="w-full bg-zinc-50 border border-zinc-200 rounded-xl pl-10 pr-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-brand-green focus:bg-white transition-all"
              id="search-input-listings"
            />
            {searchTerm && (
              <button 
                onClick={() => setSearchTerm("")} 
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs font-bold text-zinc-400 hover:text-zinc-600"
              >
                Limpar
              </button>
            )}
          </div>

          {/* Quick filter tags */}
          <div className="flex flex-wrap gap-2 justify-center w-full md:w-auto">
            {[
              { id: "Todos", label: "Todos os Imóveis" },
              { id: "Com Permuta", label: "Aceita Permuta" },
              { id: "Lago / Água", label: "Com Represas / Lago" },
              { id: "Lavoura", label: "Pronto p/ Lavoura" }
            ].map((tagObj) => (
              <button
                key={tagObj.id}
                onClick={() => setFilterTag(tagObj.id)}
                className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                  filterTag === tagObj.id 
                    ? "bg-brand-green text-white shadow-md shadow-brand-green/10" 
                    : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200"
                }`}
                id={`filter-btn-${tagObj.id.replace(/\s+/g, '-')}`}
              >
                {tagObj.label}
              </button>
            ))}
          </div>

        </div>

        {/* Grid layout */}
        {filteredProperties.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8" id="properties-rendered-grid">
            {filteredProperties.map((imovel) => (
              <PropertyCard 
                key={imovel.id} 
                imovel={imovel} 
                onSelect={(selected) => setSelectedImovel(selected)} 
              />
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-3xl border border-zinc-100 p-12 text-center max-w-xl mx-auto shadow-sm">
            <HelpCircle className="w-12 h-12 text-brand-gold mx-auto mb-4" />
            <h3 className="text-lg font-bold text-zinc-900">Nenhum imóvel corresponde aos filtros</h3>
            <p className="text-sm text-zinc-500 mt-2">
              Não encontrou o que procurava? O Cleiton Moura busca o imóvel rural perfeito sob demanda para você!
            </p>
            <button
              onClick={() => {
                setSearchTerm("");
                setFilterTag("Todos");
              }}
              className="mt-6 px-5 py-2.5 bg-brand-green text-white text-xs font-bold rounded-xl hover:bg-brand-green-dark transition-all"
              id="reset-filters-btn"
            >
              Ver todos os imóveis cadastrados
            </button>
          </div>
        )}

        {/* Dynamic call to action card at bottom of grid */}
        <div className="bg-gradient-to-r from-brand-blue-dark to-brand-blue rounded-3xl p-8 md:p-12 text-white shadow-lg mt-16 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="max-w-xl">
            <span className="bg-white/10 text-white text-[10px] font-extrabold px-2.5 py-1 rounded uppercase tracking-widest">
              Buscamos por Você!
            </span>
            <h3 className="text-2xl md:text-3xl font-display font-black mt-3">
              Não achou a fazenda do tamanho ideal?
            </h3>
            <p className="text-zinc-200 text-xs md:text-sm mt-2">
              Cleiton Moura tem acesso a uma rede exclusiva de pecuaristas e agricultores em Goiás. Diga-nos a quantidade de alqueires e a finalidade que encontramos para você em sigilo.
            </p>
          </div>
          <a
            href={generalWhatsAppLink("Olá Cleiton! Não encontrei a fazenda ideal no catálogo. Preciso de uma terra com as seguintes características: [descreva aqui]. Pode me ajudar?")}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full md:w-auto px-8 py-4 bg-brand-gold hover:bg-brand-gold-dark text-white text-center font-bold text-sm rounded-xl transition-all shadow-md shrink-0 flex items-center justify-center gap-2"
            id="order-custom-property-btn"
          >
            Encomendar Imóvel sob Medida
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

      </section>

      {/* Simulator Section Container */}
      <section id="simulador-secao" className="py-16 bg-zinc-100 border-t border-b border-zinc-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ProposalSimulator />
        </div>
      </section>

      {/* Seção Depoimentos & Google Certified */}
      <section className="py-20 bg-white overflow-hidden relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Side: Certified Google Rating Badge */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-1.5 bg-brand-gold/10 text-brand-gold-dark text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
              <BookmarkCheck className="w-3.5 h-3.5" />
              Credibilidade Garantida
            </div>
            
            <h2 className="text-3xl md:text-4xl font-display font-extrabold text-zinc-900 tracking-tight leading-tight">
              Aprovado por quem produz no campo
            </h2>

            <p className="text-zinc-600 text-sm md:text-base">
              A maior satisfação do corretor Cleiton Moura é realizar negócios claros e seguros, onde comprador e vendedor celebram o resultado. Nosso selo do Google reflete nosso compromisso absoluto.
            </p>

            {/* Google review box visual card */}
            <div className="bg-zinc-50 border border-zinc-200 p-6 rounded-2xl shadow-sm relative overflow-hidden">
              <div className="flex items-center gap-4 mb-4">
                {/* Simulated Beautiful Google Icon */}
                <div className="w-12 h-12 rounded-xl bg-white border border-zinc-200 flex items-center justify-center shadow-sm">
                  <svg className="w-6 h-6" viewBox="0 0 24 24">
                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l3.66-2.85z" />
                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.85c.87-2.6 3.3-4.53 6.16-4.53z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-bold text-sm text-zinc-900">Avaliações do Google</h4>
                  <div className="flex items-center gap-1 text-brand-gold mt-0.5">
                    <span className="text-xs font-bold text-zinc-700 mr-1">4.9 / 5</span>
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-current" />
                    ))}
                  </div>
                </div>
              </div>

              <div className="text-xs text-zinc-500 font-medium">
                "Excelente atendimento técnico. Cleiton Moura resolve toda a parte jurídica e documental no cartório de Pontalina."
              </div>

              <div className="mt-4 pt-3 border-t border-zinc-100 flex justify-between items-center text-[10px] font-bold text-zinc-400">
                <span>100% DE REVIEWS POSITIVOS</span>
                <span className="text-brand-green">CONEXÃO SEGURA</span>
              </div>
            </div>
          </div>

          {/* Right Side: Interactive Testimonials Slider */}
          <div className="lg:col-span-7 bg-zinc-50 border border-zinc-100 rounded-3xl p-6 md:p-10 shadow-sm relative">
            <span className="absolute top-6 right-6 text-brand-gold/10 font-display font-black text-8xl select-none leading-none pointer-events-none">
              ”
            </span>

            {/* Testimonial Display */}
            <div className="min-h-[220px] flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-1 text-brand-gold mb-4">
                  {[...Array(TESTIMONIALS[activeTestimonialIdx].rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                
                <p className="text-zinc-700 italic text-sm md:text-base leading-relaxed">
                  "{TESTIMONIALS[activeTestimonialIdx].text}"
                </p>
              </div>

              {/* Client Profile */}
              <div className="flex items-center gap-4 mt-6 pt-6 border-t border-zinc-200/80">
                <img 
                  src={TESTIMONIALS[activeTestimonialIdx].avatarUrl} 
                  alt={TESTIMONIALS[activeTestimonialIdx].name}
                  referrerPolicy="no-referrer"
                  className="w-12 h-12 rounded-full object-cover border-2 border-brand-green"
                />
                <div>
                  <h4 className="font-display font-bold text-sm text-zinc-900">
                    {TESTIMONIALS[activeTestimonialIdx].name}
                  </h4>
                  <p className="text-xs text-zinc-500">
                    {TESTIMONIALS[activeTestimonialIdx].role} • {TESTIMONIALS[activeTestimonialIdx].location}
                  </p>
                </div>
              </div>
            </div>

            {/* Navigation Dots */}
            <div className="flex justify-between items-center mt-6">
              <div className="flex gap-1.5">
                {TESTIMONIALS.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveTestimonialIdx(idx)}
                    className={`h-2.5 rounded-full transition-all ${
                      activeTestimonialIdx === idx ? "w-6 bg-brand-green" : "w-2.5 bg-zinc-300"
                    }`}
                    aria-label={`Ir para depoimento ${idx + 1}`}
                    id={`dot-btn-${idx}`}
                  />
                ))}
              </div>

              {/* Arrows */}
              <div className="flex gap-1">
                <button
                  onClick={() => setActiveTestimonialIdx((prev) => prev === 0 ? TESTIMONIALS.length - 1 : prev - 1)}
                  className="w-8 h-8 rounded-full border border-zinc-200 bg-white hover:bg-zinc-100 text-zinc-600 flex items-center justify-center transition-colors"
                  aria-label="Anterior"
                  id="testimonial-prev-arrow"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setActiveTestimonialIdx((prev) => prev === TESTIMONIALS.length - 1 ? 0 : prev + 1)}
                  className="w-8 h-8 rounded-full border border-zinc-200 bg-white hover:bg-zinc-100 text-zinc-600 flex items-center justify-center transition-colors"
                  aria-label="Próximo"
                  id="testimonial-next-arrow"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Sobre o Corretor + Contato */}
      <section id="sobre-secao" className="py-20 bg-zinc-900 text-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Side: About Cleiton Moura (CRECI 40926) */}
            <div className="lg:col-span-6 space-y-6">
              <span className="bg-brand-gold/15 text-brand-gold-light text-xs font-bold tracking-wider uppercase px-4 py-1.5 rounded-full border border-brand-gold/30">
                Corretor Credenciado
              </span>
              
              <h2 className="text-3xl md:text-5xl font-display font-extrabold tracking-tight">
                Cleiton Moura <br/>
                <span className="text-brand-green-light">CRECI 40926</span>
              </h2>

              <p className="text-zinc-300 text-sm md:text-base leading-relaxed">
                Nascido e criado no coração do agronegócio goiano, Cleiton Moura é referência em intermediação rural na região de Pontalina, Morrinhos, Edeia, Mairipotaba, Cromínia e Piracanjuba.
              </p>

              <p className="text-zinc-300 text-sm md:text-base leading-relaxed">
                Especialista na venda e permuta de fazendas de lavoura e pecuária, Cleiton atua com base em três pilares fundamentais: <strong>transparência total</strong>, <strong>rapidez documental</strong> e <strong>honradez nos negócios</strong>.
              </p>

              {/* Quick stats check */}
              <div className="grid grid-cols-2 gap-4 pt-4">
                <div className="flex items-start gap-2.5">
                  <Award className="w-6 h-6 text-brand-gold shrink-0 mt-0.5" />
                  <div>
                    <h5 className="font-bold text-sm">Registro CRECI 40926</h5>
                    <p className="text-xs text-zinc-400">Atuação legalizada com auditoria de órgãos competentes do CRECI-GO.</p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <Users className="w-6 h-6 text-brand-gold shrink-0 mt-0.5" />
                  <div>
                    <h5 className="font-bold text-sm">Foco em Solução</h5>
                    <p className="text-xs text-zinc-400">Suporte completo da visita à lavoura até a lavratura da escritura.</p>
                  </div>
                </div>
              </div>

              {/* Direct call banner */}
              <div className="bg-zinc-800/80 p-5 rounded-2xl border border-zinc-700/80 flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs text-zinc-400 font-bold uppercase">Telefone Direto</p>
                  <p className="text-lg font-bold text-brand-gold-light mt-0.5">(64) 99292-6858</p>
                </div>
                <a 
                  href="tel:+5564992926858" 
                  className="px-4 py-2 bg-zinc-700 hover:bg-zinc-600 rounded-lg text-xs font-bold transition-all text-center"
                >
                  Ligar Agora
                </a>
              </div>
            </div>

            {/* Right Side: Elegant Contact Form with Direct WhatsApp Integration */}
            <div id="contato-secao" className="lg:col-span-6 bg-white text-zinc-800 rounded-3xl p-6 md:p-8 shadow-2xl border border-zinc-100">
              <h3 className="font-display font-extrabold text-2xl text-zinc-900 mb-2">
                Fale Diretamente com o Cleiton
              </h3>
              <p className="text-xs text-zinc-500 mb-6">
                Preencha os campos abaixo para iniciar uma conversa imediata no WhatsApp com as informações organizadas.
              </p>

              <form onSubmit={handleContactSubmit} className="space-y-4">
                
                {/* Client Name */}
                <div>
                  <label className="block text-xs font-bold text-zinc-700 uppercase tracking-wider mb-1">
                    Seu Nome Completo
                  </label>
                  <input
                    type="text"
                    required
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    placeholder="Ex: João da Silva"
                    className="w-full bg-zinc-50 border border-zinc-200 rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-brand-green"
                    id="input-name"
                  />
                </div>

                {/* Client Phone / WhatsApp */}
                <div>
                  <label className="block text-xs font-bold text-zinc-700 uppercase tracking-wider mb-1">
                    Seu WhatsApp com DDD
                  </label>
                  <input
                    type="tel"
                    required
                    value={clientPhone}
                    onChange={(e) => setClientPhone(e.target.value)}
                    placeholder="Ex: (64) 99999-9999"
                    className="w-full bg-zinc-50 border border-zinc-200 rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-brand-green"
                    id="input-phone"
                  />
                </div>

                {/* Property of interest */}
                <div>
                  <label className="block text-xs font-bold text-zinc-700 uppercase tracking-wider mb-1">
                    Imóvel de Interesse
                  </label>
                  <select
                    value={clientPropOfInterest}
                    onChange={(e) => setClientPropOfInterest(e.target.value)}
                    className="w-full bg-zinc-50 border border-zinc-200 rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-brand-green font-medium"
                    id="select-property"
                  >
                    {PROPERTIES.map((p) => (
                      <option key={p.id} value={p.title}>
                        {p.title}
                      </option>
                    ))}
                    <option value="Outro Imóvel sob demanda">Outro Imóvel / Quero que procure para mim</option>
                  </select>
                </div>

                {/* Optional Message */}
                <div>
                  <label className="block text-xs font-bold text-zinc-700 uppercase tracking-wider mb-1">
                    Como posso te ajudar? (Opcional)
                  </label>
                  <textarea
                    rows={3}
                    value={clientMessage}
                    onChange={(e) => setClientMessage(e.target.value)}
                    placeholder="Ex: Tenho interesse em propor um carro de 100 mil como parte do negócio..."
                    className="w-full bg-zinc-50 border border-zinc-200 rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-brand-green"
                    id="input-message"
                  />
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  className="w-full py-4 px-6 bg-brand-green hover:bg-brand-green-dark text-white rounded-xl text-center font-bold text-sm shadow-lg shadow-brand-green/20 transition-all flex items-center justify-center gap-2 cursor-pointer mt-2"
                  id="submit-contact-form"
                >
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.513 2.262 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.457L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.37 9.864-9.799.002-2.63-1.023-5.101-2.885-6.97C16.528 2.017 14.077 1.001 11.8 1c-5.438 0-9.863 4.372-9.867 9.802-.001 1.814.48 3.59 1.393 5.16l-.916 3.344 3.637-.952zM17.56 14.78c-.286-.143-1.687-.83-1.947-.925-.26-.095-.45-.143-.64.143-.19.285-.736.925-.903 1.114-.167.19-.334.214-.62.071-.285-.143-1.207-.444-2.299-1.417-.852-.759-1.428-1.7-1.595-1.985-.167-.285-.018-.439.125-.581.129-.128.286-.333.429-.5.143-.167.19-.285.286-.476.095-.19.047-.357-.024-.5-.071-.143-.64-1.543-.877-2.11-.23-.556-.465-.48-.64-.49-.166-.008-.356-.01-.546-.01-.19 0-.5.07-.76.356-.26.285-1 .975-1 2.378s1.024 2.76 1.166 2.95c.143.19 2.016 3.076 4.885 4.316.683.295 1.217.471 1.632.603.687.219 1.312.188 1.807.114.551-.082 1.687-.69 1.926-1.356.24-.666.24-1.237.167-1.356-.07-.119-.26-.19-.546-.333z" />
                  </svg>
                  Enviar Proposta via WhatsApp
                </button>

              </form>
            </div>

          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-zinc-950 text-zinc-400 py-12 border-t border-zinc-850">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 border-b border-zinc-800 pb-10">
            
            {/* Column 1: Info and CRECI */}
            <div className="md:col-span-5 space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-brand-green rounded-lg flex items-center justify-center text-white">
                  <svg className="w-5 h-5 fill-none stroke-current" strokeWidth="2.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 21l-8.25-7.5A6.75 6.75 0 0112 3.75l.1.1.1-.1a6.75 6.75 0 0110.25 9.75L12 21z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-display font-black text-white text-base">Cleiton Moura Imóveis</h4>
                  <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider">CRECI 40926-GO</p>
                </div>
              </div>
              <p className="text-xs text-zinc-400 leading-relaxed max-w-sm">
                Especialista na compra, venda e permuta de propriedades rurais de alto padrão em Goiás. Solidez, discrição e os melhores negócios do campo.
              </p>
            </div>

            {/* Column 2: Regions of Operations */}
            <div className="md:col-span-4 space-y-3">
              <h5 className="text-white text-xs font-bold uppercase tracking-wider">Cidades de Atuação</h5>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <span className="flex items-center gap-1.5">• Pontalina - GO</span>
                <span className="flex items-center gap-1.5">• Morrinhos - GO</span>
                <span className="flex items-center gap-1.5">• Edeia - GO</span>
                <span className="flex items-center gap-1.5">• Mairipotaba - GO</span>
                <span className="flex items-center gap-1.5">• Cromínia - GO</span>
                <span className="flex items-center gap-1.5">• Piracanjuba - GO</span>
              </div>
            </div>

            {/* Column 3: Quick Navigation */}
            <div className="md:col-span-3 space-y-3">
              <h5 className="text-white text-xs font-bold uppercase tracking-wider">Links Rápidos</h5>
              <ul className="space-y-2 text-xs">
                <li><button onClick={() => scrollToSection("hero-section")} className="hover:text-white transition-colors">Voltar ao Início</button></li>
                <li><button onClick={() => scrollToSection("imoveis-grid")} className="hover:text-white transition-colors">Imóveis Disponíveis</button></li>
                <li><button onClick={() => scrollToSection("simulador-secao")} className="hover:text-white transition-colors">Simular Negócio</button></li>
                <li><button onClick={() => scrollToSection("sobre-secao")} className="hover:text-white transition-colors">Sobre o Corretor</button></li>
              </ul>
            </div>

          </div>

          <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-[11px] text-zinc-500">
            <p>© {new Date().getFullYear()} Cleiton Moura Imóveis. Todos os direitos reservados. CRECI 40926.</p>
            <p>
              *As informações, disponibilidades e preços dos imóveis estão sujeitos a alterações sem aviso prévio. Fotos reais registradas na propriedade.
            </p>
          </div>
        </div>
      </footer>

      {/* Floating Sticky Bottom WhatsApp Button */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end pointer-events-none">
        
        {/* Urgent Speech Bubble above button */}
        <div className="bg-white text-zinc-800 text-xs font-extrabold px-3 py-2 rounded-2xl shadow-2xl mb-2.5 border border-zinc-100 flex items-center gap-1.5 animate-bounce pointer-events-auto max-w-[280px]">
          <span className="w-2 h-2 rounded-full bg-brand-green shrink-0" />
          <span>Falar com o Cleiton agora!</span>
        </div>

        {/* Large WhatsApp Sticky CTA */}
        <a 
          href={generalWhatsAppLink()}
          target="_blank" 
          rel="noopener noreferrer"
          className="bg-[#25D366] hover:bg-[#20ba5a] text-white p-4 rounded-full shadow-2xl transition-all hover:scale-110 flex items-center justify-center gap-2 border-2 border-white pointer-events-auto"
          style={{ boxShadow: "0 10px 25px -5px rgba(37, 211, 102, 0.4)" }}
          aria-label="Falar com Cleiton no WhatsApp"
          id="floating-whatsapp-trigger"
        >
          <svg className="w-7 h-7 fill-current" viewBox="0 0 24 24">
            <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.513 2.262 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.457L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.37 9.864-9.799.002-2.63-1.023-5.101-2.885-6.97C16.528 2.017 14.077 1.001 11.8 1c-5.438 0-9.863 4.372-9.867 9.802-.001 1.814.48 3.59 1.393 5.16l-.916 3.344 3.637-.952zM17.56 14.78c-.286-.143-1.687-.83-1.947-.925-.26-.095-.45-.143-.64.143-.19.285-.736.925-.903 1.114-.167.19-.334.214-.62.071-.285-.143-1.207-.444-2.299-1.417-.852-.759-1.428-1.7-1.595-1.985-.167-.285-.018-.439.125-.581.129-.128.286-.333.429-.5.143-.167.19-.285.286-.476.095-.19.047-.357-.024-.5-.071-.143-.64-1.543-.877-2.11-.23-.556-.465-.48-.64-.49-.166-.008-.356-.01-.546-.01-.19 0-.5.07-.76.356-.26.285-1 .975-1 2.378s1.024 2.76 1.166 2.95c.143.19 2.016 3.076 4.885 4.316.683.295 1.217.471 1.632.603.687.219 1.312.188 1.807.114.551-.082 1.687-.69 1.926-1.356.24-.666.24-1.237.167-1.356-.07-.119-.26-.19-.546-.333z" />
          </svg>
        </a>
      </div>

      {/* Property Details Modal */}
      <PropertyModal 
        imovel={selectedImovel} 
        onClose={() => setSelectedImovel(null)} 
      />

    </div>
  );
}
