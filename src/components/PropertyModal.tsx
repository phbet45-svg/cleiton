import React, { useState, useEffect } from "react";
import { Imovel } from "../types";
import { 
  X, 
  MapPin, 
  Maximize, 
  Sparkles, 
  CheckCircle, 
  Calendar, 
  DollarSign, 
  BadgePercent,
  Check,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  Award
} from "lucide-react";

interface PropertyModalProps {
  imovel: Imovel | null;
  onClose: () => void;
}

export default function PropertyModal({ imovel, onClose }: PropertyModalProps) {
  if (!imovel) return null;

  const [activeImage, setActiveImage] = useState(imovel.images[0]);
  const [activeIdx, setActiveIdx] = useState(0);

  // Sync active image when property changes
  useEffect(() => {
    setActiveImage(imovel.images[0]);
    setActiveIdx(0);
  }, [imovel]);

  const handleNext = () => {
    const nextIndex = activeIdx === imovel.images.length - 1 ? 0 : activeIdx + 1;
    setActiveIdx(nextIndex);
    setActiveImage(imovel.images[nextIndex]);
  };

  const handlePrev = () => {
    const prevIndex = activeIdx === 0 ? imovel.images.length - 1 : activeIdx - 1;
    setActiveIdx(prevIndex);
    setActiveImage(imovel.images[prevIndex]);
  };

  const formattedWhatsAppLink = (textOption: string) => {
    const message = `Olá Cleiton! Gostaria de falar sobre o imóvel "${imovel.title}" (${imovel.location}). Vi as fotos no site e gostaria de agendar uma visita e negociar ${textOption}.`;
    return `https://wa.me/5564992926858?text=${encodeURIComponent(message)}`;
  };

  return (
    <div 
      className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
      id="property-modal-overlay"
      onClick={onClose}
    >
      <div 
        className="relative bg-white rounded-3xl overflow-hidden max-w-5xl w-full shadow-2xl flex flex-col md:flex-row max-h-[90vh]"
        id="property-modal-content"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-black/60 hover:bg-black text-white flex items-center justify-center transition-colors shadow-lg"
          aria-label="Fechar modal"
          id="close-modal-btn"
        >
          <X className="w-6 h-6" />
        </button>

        {/* Left Side: Photo Gallery */}
        <div className="w-full md:w-1/2 bg-zinc-950 flex flex-col justify-between p-4 md:p-6 border-b md:border-b-0 md:border-r border-zinc-100">
          <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden bg-zinc-900 group">
            <img 
              src={activeImage} 
              alt={`${imovel.title} - Ampliada`} 
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover transition-all duration-300"
            />
            
            {/* Nav Arrows */}
            {imovel.images.length > 1 && (
              <>
                <button 
                  onClick={handlePrev}
                  className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/50 hover:bg-black text-white flex items-center justify-center transition-colors"
                  aria-label="Anterior"
                  id="modal-prev-btn"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <button 
                  onClick={handleNext}
                  className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/50 hover:bg-black text-white flex items-center justify-center transition-colors"
                  aria-label="Próximo"
                  id="modal-next-btn"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              </>
            )}

            {/* Banner Overlay */}
            <div className="absolute bottom-4 left-4 right-4">
              <span className="bg-brand-gold text-white text-xs font-bold px-3 py-1.5 rounded-md shadow-md">
                IMAGEM {activeIdx + 1} DE {imovel.images.length}
              </span>
            </div>
          </div>

          {/* Thumbnails Grid */}
          <div className="mt-4 overflow-x-auto pb-2 scrollbar-thin">
            <div className="flex gap-2.5 min-w-full">
              {imovel.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setActiveImage(img);
                    setActiveIdx(idx);
                  }}
                  className={`relative w-20 h-16 rounded-lg overflow-hidden flex-shrink-0 border-2 transition-all ${
                    activeImage === img ? "border-brand-gold scale-95 shadow-md" : "border-transparent opacity-60 hover:opacity-100"
                  }`}
                  id={`thumb-btn-${idx}`}
                >
                  <img 
                    src={img} 
                    alt={`Miniatura ${idx + 1}`} 
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>
          
          {/* Professional Guarantee */}
          <div className="hidden md:flex items-center gap-3 bg-zinc-900 border border-zinc-800 p-4 rounded-xl mt-4">
            <ShieldCheck className="w-8 h-8 text-brand-gold-light shrink-0" />
            <div>
              <p className="text-xs font-bold text-white uppercase tracking-wider">Garantia e Credibilidade</p>
              <p className="text-[11px] text-zinc-400">Intermediação legal auditada e com total conformidade. CRECI 40926-GO.</p>
            </div>
          </div>
        </div>

        {/* Right Side: Detailed Info */}
        <div className="w-full md:w-1/2 p-6 md:p-8 overflow-y-auto max-h-[50vh] md:max-h-[90vh] flex flex-col justify-between">
          <div>
            {/* Location Tag */}
            <div className="flex flex-wrap gap-2 items-center mb-3">
              <span className="bg-brand-green/10 text-brand-green font-sans text-xs font-semibold px-3 py-1 rounded-full flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5" />
                {imovel.location}
              </span>
              <span className="bg-brand-blue/10 text-brand-blue font-sans text-xs font-semibold px-3 py-1 rounded-full flex items-center gap-1">
                <Maximize className="w-3.5 h-3.5" />
                {imovel.area}
              </span>
            </div>

            {/* Title */}
            <h2 className="font-display font-extrabold text-2xl md:text-3xl text-zinc-900 leading-tight mb-4">
              {imovel.title}
            </h2>

            {/* Price section */}
            <div className="p-4 bg-zinc-50 border border-zinc-100 rounded-2xl mb-6">
              <p className="text-xs text-zinc-500 font-bold uppercase tracking-wider">Valor de Oportunidade</p>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-display font-black text-brand-green">{imovel.price}</span>
              </div>
              <p className="text-[11px] text-zinc-500 mt-1.5 flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-brand-gold" />
                Preço exclusivo para fechamento rápido via WhatsApp. Sujeito a alteração de mercado.
              </p>
            </div>

            {/* Description */}
            <div className="mb-6">
              <h3 className="text-sm font-bold text-zinc-900 uppercase tracking-wider mb-2">Descrição do Imóvel</h3>
              <p className="text-zinc-600 text-sm leading-relaxed whitespace-pre-line">
                {imovel.description}
              </p>
            </div>

            {/* Bulleted checklist */}
            <div className="mb-6">
              <h3 className="text-sm font-bold text-zinc-900 uppercase tracking-wider mb-3">Destaques e Vantagens</h3>
              <ul className="space-y-2.5">
                {imovel.details.map((detail, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-zinc-700 text-sm">
                    <Check className="w-4 h-4 text-brand-green shrink-0 mt-0.5" />
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Direct CTA Box */}
          <div className="mt-8 border-t border-zinc-100 pt-6">
            <div className="bg-brand-gold/10 border border-brand-gold/20 p-4 rounded-2xl mb-4">
              <p className="text-xs font-bold text-brand-gold-dark uppercase tracking-wider flex items-center gap-1">
                <Award className="w-4 h-4" />
                Gatilho de Oportunidade Única
              </p>
              <p className="text-xs text-zinc-700 mt-1 font-medium">
                Imóveis rurais em Goiás têm alta valorização anual. Entre em contato agora para garantir preferência no agendamento da visita presencial!
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href={formattedWhatsAppLink("proposta e agendamento")}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-4 px-6 bg-brand-green hover:bg-brand-green-dark text-white rounded-xl text-center text-sm font-bold shadow-lg shadow-brand-green/20 transition-all hover:scale-[1.02] flex items-center justify-center gap-2"
                id="modal-cta-primary"
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.513 2.262 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.457L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.37 9.864-9.799.002-2.63-1.023-5.101-2.885-6.97C16.528 2.017 14.077 1.001 11.8 1c-5.438 0-9.863 4.372-9.867 9.802-.001 1.814.48 3.59 1.393 5.16l-.916 3.344 3.637-.952zM17.56 14.78c-.286-.143-1.687-.83-1.947-.925-.26-.095-.45-.143-.64.143-.19.285-.736.925-.903 1.114-.167.19-.334.214-.62.071-.285-.143-1.207-.444-2.299-1.417-.852-.759-1.428-1.7-1.595-1.985-.167-.285-.018-.439.125-.581.129-.128.286-.333.429-.5.143-.167.19-.285.286-.476.095-.19.047-.357-.024-.5-.071-.143-.64-1.543-.877-2.11-.23-.556-.465-.48-.64-.49-.166-.008-.356-.01-.546-.01-.19 0-.5.07-.76.356-.26.285-1 .975-1 2.378s1.024 2.76 1.166 2.95c.143.19 2.016 3.076 4.885 4.316.683.295 1.217.471 1.632.603.687.219 1.312.188 1.807.114.551-.082 1.687-.69 1.926-1.356.24-.666.24-1.237.167-1.356-.07-.119-.26-.19-.546-.333z" />
                </svg>
                Falar com Cleiton Moura
              </a>
              <button
                onClick={onClose}
                className="py-4 px-6 bg-zinc-100 hover:bg-zinc-200 text-zinc-800 rounded-xl font-bold text-sm text-center transition-all"
                id="modal-cta-close"
              >
                Voltar ao Grid
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
