import { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Sparkles, 
  Send, 
  TrendingUp, 
  AlertTriangle, 
  Lightbulb, 
  ArrowRight,
  BrainCircuit,
  MessageSquare
} from 'lucide-react';
import { GoogleGenAI } from "@google/genai";

export default function AIInsights() {
  const [prompt, setPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState<string | null>(null);

  const generateInsights = async () => {
    if (!prompt.trim()) return;
    setLoading(true);
    setResponse(null);
    try {
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) throw new Error("GEMINI_API_KEY is missing");
      
      const genAI = new GoogleGenAI({ apiKey });
      const model = "gemini-3-flash-preview";
      
      const result = await genAI.models.generateContent({
        model,
        contents: `You are an expert ERP and Financial Consultant. Based on the following context: 
        A growing tech hardware company seeing 15% growth, low stock on iPhone 15 Pro, and $25k revenue last month.
        The user asks: ${prompt}`,
        config: {
          systemInstruction: "Provide professional, data-driven business insights. Use bullet points and bold text for clarity. Keep it concise.",
          temperature: 0.7,
        }
      });
      
      setResponse(result.text || "No insights generated.");
    } catch (err: any) {
      console.error(err);
      setResponse("Failed to connect to AI server. Please ensure your GEMINI_API_KEY is configured in the environment.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="text-center space-y-2">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 text-xs font-bold uppercase tracking-widest mb-4">
          <Sparkles size={14} /> AI Powered Business Intelligence
        </div>
        <h1 className="text-4xl font-bold tracking-tighter">Nexus Intelligence</h1>
        <p className="text-gray-400">Ask anything about your business trends, financial health, or predictive analytics.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          { label: 'Growth Analysis', icon: TrendingUp, color: 'text-purple-400', q: "How can I improve my current profit margins?" },
          { label: 'Risk Warnings', icon: AlertTriangle, color: 'text-orange-400', q: "Analyze my inventory risk for next quarter." },
          { label: 'Smart Ideas', icon: Lightbulb, color: 'text-blue-400', q: "Give me 3 strategies to reduce operational costs." }
        ].map((card, i) => (
          <button 
            key={i}
            onClick={() => setPrompt(card.q)}
            className="glass-card p-4 text-left hover:border-purple-500/40 transition-all group"
          >
            <div className="flex items-center gap-3 mb-2">
              <card.icon size={20} className={card.color} />
              <span className="text-sm font-bold">{card.label}</span>
            </div>
            <p className="text-xs text-gray-500 group-hover:text-gray-300 transition-colors line-clamp-2">{card.q}</p>
          </button>
        ))}
      </div>

      <div className="glass-panel p-6 relative overflow-hidden">
        <div className="relative z-10 flex gap-4">
          <div className="flex-1">
            <textarea 
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="E.g., 'Predict my revenue for the next 3 months based on current trends'..."
              className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 min-h-[120px] focus:outline-none focus:border-purple-500/50 transition-all text-sm resize-none"
            />
            <div className="flex items-center justify-between mt-4">
              <div className="flex items-center gap-2 text-xs text-gray-500">
                <BrainCircuit size={14} />
                Powered by Gemini AI Engine
              </div>
              <button 
                onClick={generateInsights}
                disabled={loading || !prompt.trim()}
                className="bg-purple-600 hover:bg-purple-500 disabled:opacity-50 disabled:cursor-not-allowed text-white px-6 py-2.5 rounded-xl font-bold transition-all flex items-center gap-2 shadow-lg shadow-purple-600/20"
              >
                {loading ? <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <Send size={18} />}
                {loading ? 'Analyzing...' : 'Generate Analysis'}
              </button>
            </div>
          </div>
        </div>

        {/* AI Response Area */}
        <AnimatePresence>
          {response && (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-8 p-6 rounded-2xl bg-white/[0.02] border border-white/5"
            >
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-lg bg-purple-500/20 flex items-center justify-center text-purple-400">
                  <MessageSquare size={16} />
                </div>
                <span className="text-sm font-bold uppercase tracking-wider text-gray-400">AI Consultation Result</span>
              </div>
              <div className="prose prose-invert prose-sm max-w-none text-gray-300 leading-relaxed space-y-4">
                {response.split('\n').map((line, i) => (
                  <p key={i}>{line}</p>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Decorative elements */}
        <div className="absolute -top-12 -right-12 w-48 h-48 bg-purple-600/10 blur-[100px] pointer-events-none" />
        <div className="absolute -bottom-12 -left-12 w-48 h-48 bg-blue-600/10 blur-[100px] pointer-events-none" />
      </div>
    </div>
  );
}
