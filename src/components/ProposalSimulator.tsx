import React, { useState } from "react";
import { PROPERTIES } from "../data";
import { Calculator, Calendar, ArrowRight, ShieldCheck, Sparkles, Building2, HelpCircle } from "lucide-react";

export default function ProposalSimulator() {
  const [selectedPropId, setSelectedPropId] = useState(PROPERTIES[0].id);
  const [entrada, setEntrada] = useState(500000);
  const [permutaValue, setPermutaValue] = useState(0);
  const [hasVehicle, setHasVehicle] = useState(false);
  const [vehicleValue, setVehicleValue] = useState(0);
  const [installments, setInstallments] = useState(24);

  const activeProp = PROPERTIES.find((p) => p.id === selectedPropId) || PROPERTIES[0];

  // Calculate remaining balance
  const totalDeductions = Number(entrada) + Number(permutaValue) + (hasVehicle ? Number(vehicleValue) : 0);
  const remainingBalance = Math.max(0, activeProp.priceNumeric - totalDeductions);
  const monthlyInstallment = remainingBalance > 0 ? (remainingBalance / installments) : 0;

  const handleWhatsAppProposal = () => {
    const formattedEntrada = Number(entrada).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
    const formattedPermuta = Number(permutaValue).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
    const formattedVeiculo = hasVehicle ? Number(vehicleValue).toLocaleString("pt-BR", { style: "currency", currency: "BRL" }) : "R$ 0,00";
    const formattedRestante = remainingBalance.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
    const formattedParcela = monthlyInstallment.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

    const message = `Olá Cleiton! Fiz uma simulação de proposta no seu site para o imóvel: "${activeProp.title}".
- Entrada sugerida: ${formattedEntrada}
- Valor em permuta: ${formattedPermuta}
- Carro/Veículo no negócio: ${formattedVeiculo}
- Saldo restante sugerido: ${formattedRestante} parcelado em ${installments} vezes (Aprox. ${formattedParcela}/mês).
Gostaria de agendar uma ligação para alinhar os detalhes desse imóvel!`;

    window.open(`https://wa.me/5564992926858?text=${encodeURIComponent(message)}`, "_blank");
  };

  return (
    <div className="bg-gradient-to-br from-zinc-900 to-zinc-950 text-white rounded-3xl p-6 md:p-10 shadow-2xl border border-zinc-800" id="proposal-simulator-sec">
      <div className="max-w-3xl mx-auto text-center mb-8">
        <span className="bg-brand-gold/20 text-brand-gold-light text-xs font-bold tracking-wider uppercase px-4 py-1.5 rounded-full border border-brand-gold/30">
          Simulador Inteligente de Negócios
        </span>
        <h2 className="text-3xl md:text-4xl font-display font-extrabold mt-3 text-white">
          Simule sua Proposta de Pagamento
        </h2>
        <p className="text-zinc-400 text-sm mt-2 max-w-xl mx-auto">
          Sabemos que cada negócio rural é único. Ajuste os valores abaixo para simular uma proposta com permuta, entrada e parcelamento.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Simulator controls - col 7 */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Property Select */}
          <div>
            <label className="block text-xs font-bold text-zinc-400 uppercase tracking-wider mb-2">
              Selecione o Imóvel de Interesse
            </label>
            <select
              value={selectedPropId}
              onChange={(e) => setSelectedPropId(Number(e.target.value))}
              className="w-full bg-zinc-800 text-white border border-zinc-700 rounded-xl px-4 py-3.5 focus:ring-2 focus:ring-brand-gold focus:border-transparent outline-none text-sm font-medium"
              id="select-property-simulator"
            >
              {PROPERTIES.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.title.length > 55 ? `${p.title.slice(0, 55)}...` : p.title} ({p.price})
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Downpayment / Entrada */}
            <div>
              <label className="block text-xs font-bold text-zinc-400 uppercase tracking-wider mb-2">
                Valor de Entrada (R$)
              </label>
              <input
                type="number"
                value={entrada}
                onChange={(e) => setEntrada(Math.max(0, Number(e.target.value)))}
                className="w-full bg-zinc-800 text-white border border-zinc-700 rounded-xl px-4 py-3 focus:ring-2 focus:ring-brand-gold outline-none text-sm"
                placeholder="Ex: 500000"
                id="input-entrada-simulator"
              />
              <span className="text-[11px] text-zinc-500 mt-1 block">Valor que deseja pagar à vista</span>
            </div>

            {/* Permuta */}
            <div>
              <label className="block text-xs font-bold text-zinc-400 uppercase tracking-wider mb-2">
                Valor de Permuta / Imóveis (R$)
              </label>
              <input
                type="number"
                value={permutaValue}
                onChange={(e) => setPermutaValue(Math.max(0, Number(e.target.value)))}
                className="w-full bg-zinc-800 text-white border border-zinc-700 rounded-xl px-4 py-3 focus:ring-2 focus:ring-brand-gold outline-none text-sm"
                placeholder="Ex: 800000"
                id="input-permuta-simulator"
              />
              <span className="text-[11px] text-zinc-500 mt-1 block">Outras terras, casas, galpões rurais</span>
            </div>
          </div>

          {/* Vehicle Checkbox and Value */}
          <div className="bg-zinc-800/50 p-4 rounded-xl border border-zinc-700/60">
            <div className="flex items-center justify-between mb-3">
              <label className="flex items-center gap-2 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={hasVehicle}
                  onChange={(e) => setHasVehicle(e.target.checked)}
                  className="w-4.5 h-4.5 rounded border-zinc-600 bg-zinc-700 text-brand-gold focus:ring-brand-gold"
                  id="checkbox-vehicle"
                />
                <span className="text-sm font-semibold text-zinc-200">Colocar Veículo(s) no negócio?</span>
              </label>
              <span className="bg-brand-gold/10 text-brand-gold-light text-[10px] font-bold px-2 py-0.5 rounded">
                Garantido
              </span>
            </div>

            {hasVehicle && (
              <div className="mt-2 animate-fadeIn">
                <label className="block text-xs font-bold text-zinc-400 uppercase tracking-wider mb-2">
                  Valor estimado do veículo (R$)
                </label>
                <input
                  type="number"
                  value={vehicleValue}
                  onChange={(e) => setVehicleValue(Math.max(0, Number(e.target.value)))}
                  className="w-full bg-zinc-800 text-white border border-zinc-700 rounded-xl px-4 py-3 focus:ring-2 focus:ring-brand-gold outline-none text-sm"
                  placeholder="Ex: 150000"
                  id="input-vehicle-value"
                />
                <span className="text-[11px] text-zinc-500 mt-1 block">Carros, caminhonetes, tratores etc.</span>
              </div>
            )}
          </div>

          {/* Installments */}
          <div>
            <label className="block text-xs font-bold text-zinc-400 uppercase tracking-wider mb-2">
              Prazo para Saldo Devedor (Meses)
            </label>
            <div className="flex gap-2">
              {[12, 24, 36, 48].map((months) => (
                <button
                  key={months}
                  type="button"
                  onClick={() => setInstallments(months)}
                  className={`flex-1 py-2 px-1 text-center text-xs font-semibold rounded-lg border transition-all ${
                    installments === months
                      ? "bg-brand-gold border-brand-gold text-white shadow-md shadow-brand-gold/15"
                      : "bg-zinc-800 border-zinc-700 text-zinc-300 hover:bg-zinc-700"
                  }`}
                  id={`months-btn-${months}`}
                >
                  {months}x
                </button>
              ))}
            </div>
            <span className="text-[11px] text-zinc-500 mt-1.5 block">
              Geralmente ajustado anualmente de acordo com o preço da saca de soja ou arroba do boi.
            </span>
          </div>

        </div>

        {/* Live receipt card - col 5 */}
        <div className="lg:col-span-5 bg-zinc-800/80 rounded-2xl border border-zinc-700 p-6 shadow-inner flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-4 border-b border-zinc-700 pb-4">
              <Calculator className="w-5 h-5 text-brand-gold" />
              <h3 className="font-display font-bold text-lg">Resumo da Simulação</h3>
            </div>

            <div className="space-y-4">
              {/* Target Property info */}
              <div>
                <span className="text-[11px] text-zinc-400 uppercase font-bold tracking-wider block">Imóvel selecionado</span>
                <span className="text-sm font-semibold text-white block truncate">{activeProp.title}</span>
                <span className="text-xs text-brand-gold-light font-bold block mt-0.5">Preço base: {activeProp.price}</span>
              </div>

              {/* Deductions breakdown */}
              <div className="space-y-2 border-t border-b border-zinc-700/60 py-3.5">
                <div className="flex justify-between text-xs text-zinc-400">
                  <span>Sua Entrada:</span>
                  <span className="text-white font-semibold">
                    {Number(entrada).toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}
                  </span>
                </div>
                <div className="flex justify-between text-xs text-zinc-400">
                  <span>Permuta de Bens:</span>
                  <span className="text-white font-semibold">
                    {Number(permutaValue).toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}
                  </span>
                </div>
                {hasVehicle && (
                  <div className="flex justify-between text-xs text-zinc-400">
                    <span>Veículo(s):</span>
                    <span className="text-white font-semibold">
                      {Number(vehicleValue).toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}
                    </span>
                  </div>
                )}
              </div>

              {/* Total Deducted */}
              <div className="flex justify-between items-center text-sm">
                <span className="text-zinc-400">Total Abatido:</span>
                <span className="text-brand-gold-light font-bold">
                  {totalDeductions.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}
                </span>
              </div>

              {/* Remaining Balance & Est. Installments */}
              <div className="p-3 bg-zinc-900 rounded-xl border border-zinc-700/50 mt-2">
                <div className="flex justify-between items-center text-xs text-zinc-400 mb-1">
                  <span>Saldo Devedor Restante:</span>
                  <span className="text-white font-bold">
                    {remainingBalance.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}
                  </span>
                </div>
                
                {remainingBalance > 0 ? (
                  <div className="flex justify-between items-center text-sm font-display border-t border-zinc-800 pt-2 mt-2">
                    <span className="text-brand-gold font-bold">{installments} parcelas de aprox:</span>
                    <span className="text-base font-extrabold text-brand-green-light">
                      {(remainingBalance / installments).toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}
                    </span>
                  </div>
                ) : (
                  <div className="text-center py-2 text-xs font-bold text-brand-green-light flex items-center justify-center gap-1">
                    <Sparkles className="w-3.5 h-3.5" />
                    SIMULAÇÃO TOTALMENTE QUITADA À VISTA!
                  </div>
                )}
              </div>
            </div>

            <div className="mt-4 text-center bg-zinc-900/50 p-2.5 rounded-lg text-[10px] text-zinc-500">
              *Valores simulados para fins de negociação prévia. Cleiton Moura fará a análise cadastral formal da sua permuta.
            </div>
          </div>

          <button
            onClick={handleWhatsAppProposal}
            className="w-full mt-6 py-3.5 px-4 bg-brand-green hover:bg-brand-green-dark text-white font-bold text-sm rounded-xl transition-all duration-300 shadow-md flex items-center justify-center gap-2"
            id="btn-send-simulated-proposal"
          >
            Enviar Proposta via WhatsApp
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
