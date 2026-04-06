import React, { useState, useEffect } from 'react';
import { Star, Package, Clock, Activity, Search, ChevronRight, UserCircle, AlertCircle, CheckCircle2, ShieldAlert } from 'lucide-react';

const App = () => {
  const [activeTab, setActiveTab] = useState('monitor'); 
  const [currentTime, setCurrentTime] = useState(new Date());
  
  // Estado de Proveedores (Base de datos central)
  const [providers, setProviders] = useState([
    { id: 1, name: "Celmex", location: "Edo Mex", rating: 4.8, totalAudits: 120, status: "Elite" },
    { id: 2, name: "Textiles Hgo", location: "Hidalgo, MX", rating: 4.2, totalAudits: 45, status: "Active" },
    { id: 3, name: "Textiles León", location: "Guanajuato, MX", rating: 3.2, totalAudits: 89, status: "Standard" },
    { id: 4, name: "Maquila GDL", location: "Jalisco, MX", rating: 0, totalAudits: 0, status: "New" },
    { id: 5, name: "Moda CDMX", location: "CDMX", rating: 2.1, totalAudits: 12, status: "Under Review" },
  ]);

  // Simulación de paquetes llegando al sorter en tiempo real
  const [incomingPackages] = useState([
    { id: "VTC-9901", providerId: 1, sku: "BLU-JEAN-01", arrival: "1 min" },
    { id: "VTC-9902", providerId: 3, sku: "TSH-OVER-05", arrival: "3 min" },
    { id: "VTC-9903", providerId: 2, sku: "VES-NOCH-02", arrival: "7 min" },
    { id: "VTC-9904", providerId: 5, sku: "SUD-WINT-09", arrival: "10 min" },
    { id: "VTC-9905", providerId: 4, sku: "PNT-CHIN-04", arrival: "12 min" },
    { id: "VTC-9906", providerId: 1, sku: "TOP-SUMR-01", arrival: "15 min" },
  ]);

  const [selectedProvider, setSelectedProvider] = useState(null);
  const [hoverRating, setHoverRating] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Lógica de decisión basada en Rating
  const getDecision = (rating) => {
    if (rating >= 4.5) return { label: "PASO DIRECTO", color: "text-green-400", bg: "bg-green-500/10", border: "border-l-green-500", icon: <CheckCircle2 size={14}/> };
    if (rating >= 3.0) return { label: "AUDITORÍA 10%", color: "text-yellow-500", bg: "bg-yellow-500/10", border: "border-l-yellow-500", icon: <AlertCircle size={14}/> };
    if (rating > 0) return { label: "AUDITORÍA TOTAL", color: "text-red-500", bg: "bg-red-500/10", border: "border-l-red-500", icon: <ShieldAlert size={14}/> };
    return { label: "NUEVO - REVISAR", color: "text-blue-400", bg: "bg-blue-500/10", border: "border-l-blue-500", icon: <Package size={14}/> };
  };

  return (
    <div className="min-h-screen bg-[#050505] text-zinc-300 font-sans">
      
      {/* --- NAVEGACIÓN SUPERIOR --- */}
      <header className="bg-zinc-900/80 backdrop-blur-md border-b border-zinc-800 p-4 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-2">
              <div className="bg-[#F5C518] text-black px-2 py-0.5 rounded font-black text-xl tracking-tighter">VTC</div>
              <span className="text-white font-bold uppercase text-xs tracking-widest hidden md:block text-zinc-500">Vertiche Intelligence</span>
            </div>
            
            <nav className="flex gap-2 bg-black/50 p-1 rounded-lg border border-zinc-800">
              <button onClick={() => setActiveTab('monitor')} className={`px-4 py-2 rounded-md text-[10px] font-black transition-all flex items-center gap-2 ${activeTab === 'monitor' ? 'bg-zinc-800 text-[#F5C518] shadow-lg' : 'hover:text-white'}`}>
                <Activity size={14}/> MONITOR FLUJO
              </button>
              <button onClick={() => setActiveTab('calificar')} className={`px-4 py-2 rounded-md text-[10px] font-black transition-all flex items-center gap-2 ${activeTab === 'calificar' ? 'bg-zinc-800 text-[#F5C518] shadow-lg' : 'hover:text-white'}`}>
                <Star size={14}/> CALIFICAR MAQUILA
              </button>
            </nav>
          </div>
          <div className="font-mono text-right">
             <p className="text-[10px] text-zinc-600 font-bold uppercase tracking-widest leading-none">System Time</p>
             <p className="text-white text-sm">{currentTime.toLocaleTimeString()}</p>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto p-6">
        
        {activeTab === 'monitor' ? (
          /* --- INTERFAZ MONITOR (CON CALIFICACIONES VISIBLES) --- */
          <div className="animate-in fade-in slide-in-from-top-2 duration-500">
            <div className="flex justify-between items-end mb-6">
              <div>
                <h2 className="text-2xl font-black text-white uppercase italic tracking-tighter italic">Live Sorter Stream</h2>
                <p className="text-xs text-zinc-500 font-bold uppercase tracking-widest">Bahía 01-03 • Basado en Reputación SAP</p>
              </div>
              <div className="bg-zinc-900 border border-zinc-800 px-4 py-2 rounded-md flex gap-4 text-[10px] font-bold">
                <span className="text-green-500 flex items-center gap-1"><CheckCircle2 size={12}/> Confianza</span>
                <span className="text-yellow-500 flex items-center gap-1"><AlertCircle size={12}/> Muestreo</span>
                <span className="text-red-500 flex items-center gap-1"><ShieldAlert size={12}/> Auditoría</span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {incomingPackages.map((pkg) => {
                const prov = providers.find(p => p.id === pkg.providerId);
                const decision = getDecision(prov.rating);
                
                return (
                  <div key={pkg.id} className={`bg-zinc-900/40 border border-zinc-800 rounded-xl p-5 hover:border-zinc-700 transition-all group relative overflow-hidden ${decision.border}`}>
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <span className="text-[10px] font-mono text-zinc-500">TAG ID: {pkg.id}</span>
                        <h3 className="text-lg font-black text-white leading-none mt-1 tracking-tight uppercase">{prov.name}</h3>
                      </div>
                      {/* CALIFICACIÓN VISIBLE */}
                      <div className="text-right bg-black/40 p-2 rounded-lg border border-zinc-800 group-hover:border-[#F5C518] transition-colors">
                        <div className="flex items-center justify-end gap-1 text-[#F5C518]">
                           <Star size={12} fill={prov.rating > 0 ? "#F5C518" : "none"} />
                           <span className="text-sm font-black">{prov.rating > 0 ? prov.rating : '--'}</span>
                        </div>
                        <p className="text-[8px] text-zinc-500 font-bold uppercase tracking-tighter">Score Actual</p>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <div className="flex justify-between text-xs">
                        <span className="text-zinc-500">Contenido SKU:</span>
                        <span className="font-mono text-white">{pkg.sku}</span>
                      </div>
                      <div className="flex justify-between text-xs">
                        <span className="text-zinc-500">Tiempo en Sorter:</span>
                        <span className="text-zinc-300 italic">{pkg.arrival}</span>
                      </div>
                    </div>

                    {/* DECISIÓN AUTOMATIZADA */}
                    <div className={`mt-5 p-2 rounded flex items-center justify-center gap-2 font-black text-[10px] tracking-widest ${decision.bg} ${decision.color}`}>
                      {decision.icon} {decision.label}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          /* --- INTERFAZ CALIFICAR (LISTADO) --- */
          <div className="animate-in slide-in-from-bottom-4 duration-500 max-w-4xl mx-auto">
             <header className="mb-10 border-b border-zinc-800 pb-6 text-center">
                <h2 className="text-3xl font-black text-white uppercase tracking-tighter">Panel de Evaluación</h2>
                <p className="text-zinc-500 text-sm italic mt-2">Impacta la reputación de la maquila para futuros envíos.</p>
             </header>

             <div className="grid gap-3">
               {providers.map(prov => (
                 <div key={prov.id} onClick={() => setSelectedProvider(prov)} className="bg-zinc-900 border border-zinc-800 p-5 rounded-xl flex items-center justify-between cursor-pointer hover:bg-zinc-800/60 hover:border-[#F5C518] transition-all group">
                   <div className="flex items-center gap-4">
                     <div className="w-10 h-10 bg-zinc-800 rounded-full flex items-center justify-center text-zinc-600 group-hover:text-[#F5C518] transition-colors"><UserCircle size={28} /></div>
                     <div>
                       <h3 className="text-white font-bold">{prov.name}</h3>
                       <p className="text-[10px] text-zinc-500 uppercase font-bold tracking-widest">Maquila Certificada: {prov.location}</p>
                     </div>
                   </div>
                   <div className="flex items-center gap-6">
                      <div className="flex items-center gap-1 text-[#F5C518]">
                        <Star size={14} fill={prov.rating > 0 ? "#F5C518" : "none"} />
                        <span className="text-lg font-black">{prov.rating > 0 ? prov.rating : 'N/A'}</span>
                      </div>
                      <ChevronRight size={18} className="text-zinc-700 group-hover:translate-x-1 transition-all" />
                   </div>
                 </div>
               ))}
             </div>
          </div>
        )}
      </main>

      {/* --- MODAL DE CALIFICACIÓN (UBER STYLE) --- */}
      {selectedProvider && (
        <div className="fixed inset-0 bg-black/95 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
          <div className="bg-zinc-900 border border-zinc-800 w-full max-w-sm rounded-[2rem] p-10 text-center shadow-2xl">
            <div className="text-[#F5C518] mb-4 flex justify-center"><Star size={48} fill="currentColor"/></div>
            <h2 className="text-2xl font-black text-white uppercase leading-none">Evaluar Recibo</h2>
            <p className="text-zinc-500 text-sm mt-2 mb-8 tracking-tight font-medium">Proveedor: <span className="text-white">{selectedProvider.name}</span></p>
            
            <div className="flex justify-center gap-2 mb-10">
              {[1, 2, 3, 4, 5].map((star) => (
                <button key={star} onMouseEnter={() => setHoverRating(star)} onMouseLeave={() => setHoverRating(0)} onClick={() => setSelectedProvider(null)} className="transition-transform hover:scale-125 active:scale-90">
                  <Star size={40} fill={(hoverRating || 0) >= star ? "#F5C518" : "none"} stroke={(hoverRating || 0) >= star ? "#F5C518" : "#333"} className="transition-colors" />
                </button>
              ))}
            </div>
            <button onClick={() => setSelectedProvider(null)} className="text-zinc-600 font-bold uppercase text-[10px] hover:text-white transition-colors">Cerrar Evaluación</button>
          </div>
        </div>
      )}

    </div>
  );
};

export default App;