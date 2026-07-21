import React, { useState } from "react";
import { Imovel } from "../types";
import { 
  ChevronLeft, 
  ChevronRight, 
  MapPin, 
  Maximize, 
  Sparkles, 
  Calendar, 
  ArrowRight,
  TrendingUp,
  Droplet
} from "lucide-react";

interface PropertyCardProps {
  key?: React.Key;
  imovel: Imovel;
  onSelect: (imovel: Imovel) => void;
}

export default function PropertyCard({ imovel, onSelect }: PropertyCardProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const nextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImageIndex((prev) => (prev === imovel.images.length - 1 ? 0 : prev + 1));
  };

  const prevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImageIndex((prev) => (prev === 0 ? imovel.images.length - 1 : prev - 1));
  };

  const formattedWhatsAppLink = (title: string) => {
    const message = `Olá Cleiton! Vi no site o imóvel "${title}" e gostaria de receber mais informações e agendar uma conversa.`;
    return `https://wa.me/5564992926858?text=${encodeURIComponent(message)}`;
  };

  return (
    <div 
      className="group bg-white rounded-2xl overflow-hidden border border-zinc-100 shadow-md hover:shadow-2xl transition-all duration-300 flex flex-col h-full transform hover:-translate-y-1"
      id={`imovel-card-${imovel.id}`}
    >
      {/* Image Container with Slider */}
      <div className="relative h-72 w-full overflow-hidden bg-zinc-900">
        <img 
          src={imovel.images[currentImageIndex]} 
          alt={`${imovel.title} - Imagem ${currentImageIndex + 1}`}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        
        {/* Gradients to improve contrast */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30" />

        {/* Floating Tags */}
        <div className="absolute top-4 left-4 right-4 flex flex-wrap gap-2 justify-between items-start pointer-events-none">
          <span className="bg-brand-green text-white font-sans text-xs font-semibold px-3 py-1.5 rounded-full shadow-lg backdrop-blur-md flex items-center gap-1.5 pointer-events-auto">
            <Sparkles className="w-3.5 h-3.5 text-brand-gold-light animate-pulse" />
            OPORTUNIDADE
          </span>
          <span className="bg-black/60 text-white font-mono text-[11px] px-2.5 py-1 rounded-md backdrop-blur-sm pointer-events-auto">
            {currentImageIndex + 1} / {imovel.images.length}
          </span>
        </div>

        {/* Carousel Navigation Buttons */}
        {imovel.images.length > 1 && (
          <>
            <button 
              onClick={prevImage}
              className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 flex items-center justify-center rounded-full bg-black/40 hover:bg-black/70 text-white transition-colors border border-white/10"
              aria-label="Imagem anterior"
              id={`prev-img-${imovel.id}`}
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button 
              onClick={nextImage}
              className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 flex items-center justify-center rounded-full bg-black/40 hover:bg-black/70 text-white transition-colors border border-white/10"
              aria-label="Próxima imagem"
              id={`next-img-${imovel.id}`}
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </>
        )}

        {/* Quick Highlights overlay */}
        <div className="absolute bottom-4 left-4 right-4 flex justify-between text-white text-xs">
          <div className="flex items-center gap-1 bg-black/50 px-2.5 py-1 rounded-md backdrop-blur-sm">
            <Maximize className="w-3.5 h-3.5 text-brand-gold-light" />
            <span>{imovel.area}</span>
          </div>
          <div className="flex items-center gap-1 bg-black/50 px-2.5 py-1 rounded-md backdrop-blur-sm">
            <MapPin className="w-3.5 h-3.5 text-brand-gold-light" />
            <span className="truncate max-w-[150px]">{imovel.location.split("-")[0]}</span>
          </div>
        </div>
      </div>

      {/* Property Details */}
      <div className="p-6 flex flex-col flex-grow">
        <div className="flex flex-wrap gap-1.5 mb-3">
          {imovel.tags.map((tag, idx) => (
            <span 
              key={idx} 
              className="bg-zinc-100 text-zinc-700 font-sans text-[11px] font-medium px-2 py-0.5 rounded"
            >
              #{tag}
            </span>
          ))}
        </div>

        <h3 className="font-display font-bold text-xl text-zinc-900 group-hover:text-brand-green transition-colors leading-snug line-clamp-2 min-h-[56px] mb-2">
          {imovel.title}
        </h3>

        <p className="text-zinc-600 text-sm line-clamp-3 mb-4 flex-grow">
          {imovel.description}
        </p>

        {/* Highlight Grid Items */}
        <div className="grid grid-cols-2 gap-2.5 bg-zinc-50 p-3 rounded-xl border border-zinc-100 mb-5">
          {imovel.highlights.slice(0, 4).map((high, idx) => (
            <div key={idx} className="flex flex-col">
              <span className="text-[10px] text-zinc-400 uppercase font-bold tracking-wider">{high.label}</span>
              <span className="text-xs font-semibold text-zinc-800 truncate">{high.value}</span>
            </div>
          ))}
        </div>

        {/* Price Tag with Urgent Label */}
        <div className="mb-4 bg-brand-green/5 p-3 rounded-xl border border-brand-green/10 flex justify-between items-center">
          <div>
            <p className="text-[10px] font-bold text-brand-green uppercase tracking-wide flex items-center gap-1">
              <TrendingUp className="w-3 h-3 text-brand-gold" />
              Preço e Oportunidade
            </p>
            <p className="text-xl font-display font-extrabold text-brand-green-dark">
              {imovel.price}
            </p>
          </div>
          <span className="bg-brand-gold text-white font-sans text-[10px] font-bold px-2 py-1 rounded">
            URGENTE
          </span>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-2 mt-auto">
          <button
            onClick={() => onSelect(imovel)}
            className="py-3 px-2 text-center text-xs font-bold text-zinc-800 bg-zinc-100 hover:bg-zinc-200 transition-colors rounded-xl flex items-center justify-center gap-1 border border-zinc-200"
            id={`details-btn-${imovel.id}`}
          >
            Ver Detalhes
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
          <a
            href={formattedWhatsAppLink(imovel.title)}
            target="_blank"
            rel="noopener noreferrer"
            className="py-3 px-2 text-center text-xs font-bold text-white bg-brand-green hover:bg-brand-green-dark transition-colors rounded-xl flex items-center justify-center gap-1 shadow-md shadow-brand-green/10"
            id={`whatsapp-btn-${imovel.id}`}
          >
            Quero Comprar
            <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
              <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.513 2.262 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.457L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.37 9.864-9.799.002-2.63-1.023-5.101-2.885-6.97C16.528 2.017 14.077 1.001 11.8 1c-5.438 0-9.863 4.372-9.867 9.802-.001 1.814.48 3.59 1.393 5.16l-.916 3.344 3.637-.952zM17.56 14.78c-.286-.143-1.687-.83-1.947-.925-.26-.095-.45-.143-.64.143-.19.285-.736.925-.903 1.114-.167.19-.334.214-.62.071-.285-.143-1.207-.444-2.299-1.417-.852-.759-1.428-1.7-1.595-1.985-.167-.285-.018-.439.125-.581.129-.128.286-.333.429-.5.143-.167.19-.285.286-.476.095-.19.047-.357-.024-.5-.071-.143-.64-1.543-.877-2.11-.23-.556-.465-.48-.64-.49-.166-.008-.356-.01-.546-.01-.19 0-.5.07-.76.356-.26.285-1 .975-1 2.378s1.024 2.76 1.166 2.95c.143.19 2.016 3.076 4.885 4.316.683.295 1.217.471 1.632.603.687.219 1.312.188 1.807.114.551-.082 1.687-.69 1.926-1.356.24-.666.24-1.237.167-1.356-.07-.119-.26-.19-.546-.333z" />
            </svg>
          </a>
        </div>
      </div>
    </div>
  );
}
