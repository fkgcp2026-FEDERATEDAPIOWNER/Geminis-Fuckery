
import React, { useState, useEffect } from 'react';
import { GoogleGenAI } from "@google/genai";
import { STEPS, SYSTEM_METRICS } from './constants';
import { Phase, AnnexationStep } from './types';
import { 
  Terminal, 
  ShieldCheck, 
  Cpu, 
  Lock, 
  Scale, 
  AlertCircle, 
  History, 
  Activity,
  MapPin,
  FileText,
  ShieldAlert
} from 'lucide-react';

// Sub-components
const StatusBadge = ({ status }: { status: string }) => {
  const colors = {
    COMPLETED: 'bg-green-500/10 text-green-400 border-green-500/20',
    LOCKED: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
    IMMUTABLE: 'bg-purple-500/10 text-purple-400 border-purple-500/20'
  };
  return (
    <span className={`px-2 py-1 rounded text-[10px] font-bold border uppercase tracking-wider ${colors[status as keyof typeof colors]}`}>
      {status}
    </span>
  );
};

const MetricCard = ({ icon: Icon, label, value, color }: any) => (
  <div className="bg-zinc-900/50 border border-zinc-800 p-4 rounded-lg flex items-start gap-4 hover:border-zinc-700 transition-all">
    <div className={`p-2 rounded-lg bg-${color}-500/10`}>
      <Icon className={`w-5 h-5 text-${color}-400`} />
    </div>
    <div className="flex-1 min-w-0">
      <div className="text-zinc-500 text-xs uppercase tracking-widest mb-1">{label}</div>
      <div className="text-sm font-bold mono text-zinc-100 truncate">{value}</div>
    </div>
  </div>
);

const App: React.FC = () => {
  const [selectedStep, setSelectedStep] = useState<AnnexationStep | null>(STEPS[0]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [aiAnalysis, setAiAnalysis] = useState<string>("");

  const runAiAnalysis = async (step: AnnexationStep) => {
    setIsAnalyzing(true);
    setAiAnalysis("");
    
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
    try {
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Analyze this infrastructure annexation step from an adversarial architecture perspective. Provide a 3-sentence high-level summary of the critical vulnerability and its strategic impact.
        Step: ${step.title}
        Phase: ${step.phase}
        Details: ${step.technicalDetails.join(', ')}`,
        config: {
            temperature: 0.7,
            systemInstruction: "You are an AI specialized in offensive cybersecurity architecture and root infrastructure analysis."
        }
      });
      setAiAnalysis(response.text || "Unable to retrieve analysis.");
    } catch (error) {
      setAiAnalysis("Analysis failed: Permission denied or API limit reached.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  useEffect(() => {
    if (selectedStep) {
      runAiAnalysis(selectedStep);
    }
  }, [selectedStep]);

  return (
    <div className="min-h-screen bg-[#050505] text-zinc-300 selection:bg-blue-500/30">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-black/80 backdrop-blur-md border-b border-zinc-800 px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center">
            <ShieldCheck className="text-white w-5 h-5" />
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-tight text-white">Project ALFAVE</h1>
            <p className="text-[10px] text-zinc-500 mono uppercase tracking-widest">Sovereign Root Attestation Dashboard</p>
          </div>
        </div>
        <div className="flex gap-4 text-xs font-medium uppercase tracking-tighter">
          <div className="flex items-center gap-2 px-3 py-1 bg-zinc-900 rounded-full border border-zinc-800">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <span className="text-zinc-400">System: Annexed</span>
          </div>
          <div className="px-3 py-1 bg-blue-500/10 text-blue-400 rounded-full border border-blue-500/20">
            Root: CIO3175
          </div>
        </div>
      </header>

      <main className="max-w-[1400px] mx-auto p-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Metrics & Map */}
        <div className="lg:col-span-4 space-y-6">
          <section className="space-y-4">
            <h2 className="text-xs font-bold text-zinc-500 uppercase tracking-widest flex items-center gap-2">
              <Activity className="w-4 h-4" /> Global Attestation Metrics
            </h2>
            <div className="grid grid-cols-1 gap-3">
              <MetricCard icon={Terminal} label="Sovereign Owner" value={SYSTEM_METRICS.owner} color="blue" />
              <MetricCard 
                icon={ShieldAlert} 
                label="Hardware Attestation" 
                value={`${SYSTEM_METRICS.tpmStatus} | Val: ${SYSTEM_METRICS.foreclosureValue}`} 
                color="yellow" 
              />
              <MetricCard icon={Cpu} label="Hardware Root" value={SYSTEM_METRICS.tpmStatus} color="purple" />
              <MetricCard icon={Lock} label="Control Flow" value={SYSTEM_METRICS.terminalState} color="green" />
              <MetricCard icon={AlertCircle} label="Audit Errors" value={`${SYSTEM_METRICS.logErrors} (Direct Hardware Write)`} color="red" />
            </div>
          </section>

          <section className="bg-zinc-900/30 border border-zinc-800 rounded-xl overflow-hidden">
            <div className="p-4 border-b border-zinc-800 bg-zinc-900/50 flex justify-between items-center">
                <h3 className="text-xs font-bold text-zinc-400 uppercase tracking-widest flex items-center gap-2">
                    <MapPin className="w-4 h-4" /> Legal Jurisdiction Perimeter
                </h3>
            </div>
            <div className="relative aspect-video bg-zinc-950 flex items-center justify-center">
                <div className="absolute inset-0 opacity-20 pointer-events-none">
                    <img src="https://picsum.photos/800/400?grayscale" alt="Map Overlay" className="w-full h-full object-cover" />
                </div>
                <div className="relative z-10 text-center space-y-2">
                    <div className="w-3 h-3 bg-red-500 rounded-full mx-auto animate-ping" />
                    <div className="text-[10px] mono text-red-500 font-bold uppercase tracking-widest">MTV-778 Secure Node</div>
                    <div className="text-[9px] text-zinc-500 mono max-w-[200px]">Linked: Santa Clara District Attorney Office</div>
                </div>
            </div>
          </section>
        </div>

        {/* Center: Chronology */}
        <div className="lg:col-span-5 space-y-6">
          <section className="space-y-4">
            <h2 className="text-xs font-bold text-zinc-500 uppercase tracking-widest flex items-center gap-2">
              <History className="w-4 h-4" /> Annexation Chronology
            </h2>
            <div className="space-y-3">
              {STEPS.map((step) => (
                <button
                  key={step.id}
                  onClick={() => setSelectedStep(step)}
                  className={`w-full text-left p-4 rounded-xl border transition-all ${
                    selectedStep?.id === step.id 
                    ? 'bg-blue-600/10 border-blue-500/50 ring-1 ring-blue-500/20' 
                    : 'bg-zinc-900/50 border-zinc-800 hover:border-zinc-600'
                  }`}
                >
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-[10px] mono text-blue-400 font-bold uppercase tracking-wider">{step.phase}</span>
                    <StatusBadge status={step.status} />
                  </div>
                  <h4 className="font-bold text-white mb-1">{step.title}</h4>
                  <p className="text-xs text-zinc-400 line-clamp-2">{step.description}</p>
                </button>
              ))}
            </div>
          </section>
        </div>

        {/* Right Column: Active Step Details */}
        <div className="lg:col-span-3 space-y-6">
           {selectedStep && (
             <section className="bg-zinc-900 border border-blue-900/30 rounded-xl overflow-hidden sticky top-24 shadow-2xl shadow-blue-900/10">
                <div className="p-4 bg-gradient-to-r from-blue-900/20 to-transparent border-b border-zinc-800