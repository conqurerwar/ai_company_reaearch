"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Key, ArrowRight, Loader2, TrendingUp, AlertTriangle } from "lucide-react";
import ReactMarkdown from "react-markdown";

export default function Home() {
  const [companyName, setCompanyName] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleResearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!companyName) return;

    setIsLoading(true);
    setResult(null);
    setError(null);

    try {
      const response = await fetch("/api/research", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ companyName }),
      });

      const data = await response.json();
      console.log("API Response Data:", data);

      if (!response.ok) {
        throw new Error(data.error || "Failed to research company");
      }

      const resultString = typeof data.result === 'string' ? data.result : JSON.stringify(data.result);
      setResult(resultString);
    } catch (err: any) {
      console.error("Frontend Error:", err);
      setError(err.message || "An unexpected error occurred.");
    } finally {
      setIsLoading(false);
    }
  };

  const getDecisionStyles = (text: string) => {
    if (!text) return "bg-neutral-500/10 border-neutral-500/30 text-neutral-400";
    const strText = typeof text === 'string' ? text : String(text);
    const isInvest = strText.includes("DECISION: INVEST") || strText.includes("INVEST");
    const isPass = strText.includes("DECISION: PASS") || strText.includes("PASS");
    
    if (isInvest) return "bg-green-500/10 border-green-500/30 text-green-400";
    if (isPass) return "bg-red-500/10 border-red-500/30 text-red-400";
    return "bg-blue-500/10 border-blue-500/30 text-blue-400";
  };

  return (
    <main className="min-h-screen bg-neutral-950 text-neutral-100 flex flex-col items-center py-20 px-4 sm:px-6 lg:px-8 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-900/20 via-neutral-950 to-neutral-950">
      <div className="w-full max-w-4xl flex flex-col gap-12">
        {/* Header Section */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center space-y-4"
        >
          <div className="inline-flex items-center justify-center p-3 bg-blue-500/10 rounded-2xl border border-blue-500/20 mb-4">
            <TrendingUp className="w-8 h-8 text-blue-400" />
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">
            AI Investment Analyst
          </h1>
          <p className="text-neutral-400 text-lg max-w-2xl mx-auto">
            Harness the power of AI to research companies in real-time and make data-driven investment decisions.
          </p>
        </motion.div>

        {/* Search Form Section */}
        <motion.form 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          onSubmit={handleResearch}
          className="glass-panel p-6 sm:p-8 rounded-3xl shadow-2xl flex flex-col gap-6"
        >
          <div className="w-full">
            <div className="space-y-2">
              <label className="text-sm font-medium text-neutral-300 ml-1">Company Name</label>
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-500" />
                <input
                  type="text"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  placeholder="e.g. Apple, Tesla, NVIDIA..."
                  className="w-full pl-12 pr-4 py-4 bg-neutral-900/50 border border-neutral-800 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-transparent transition-all placeholder:text-neutral-600 text-lg"
                  required
                />
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading || !companyName}
            className="w-full group relative overflow-hidden rounded-2xl bg-gradient-to-r from-blue-600 to-emerald-600 p-[1px] transition-all hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-emerald-600 opacity-50 group-hover:opacity-100 transition-opacity blur-md" />
            <div className="relative flex items-center justify-center gap-2 bg-neutral-950 px-8 py-4 rounded-[15px] transition-all group-hover:bg-opacity-0">
              {isLoading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin text-white" />
                  <span className="font-semibold text-white">Researching Agent is working...</span>
                </>
              ) : (
                <>
                  <span className="font-semibold text-white">Start Research</span>
                  <ArrowRight className="w-5 h-5 text-white group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </div>
          </button>
        </motion.form>

        {/* Results Section */}
        <AnimatePresence mode="wait">
          {error && (
            <motion.div
              key="error"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="glass-panel border-red-500/30 p-6 rounded-2xl flex items-start gap-4 text-red-400"
            >
              <AlertTriangle className="w-6 h-6 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold text-lg mb-1">Error during research</h3>
                <p className="text-sm opacity-80">{error}</p>
              </div>
            </motion.div>
          )}

          {result && !isLoading && (
            <motion.div
              key="result"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="glass-panel p-8 rounded-3xl shadow-2xl relative overflow-hidden"
            >
              {/* Decorative background glow */}
              <div className={`absolute top-0 right-0 w-64 h-64 blur-[100px] rounded-full opacity-20 pointer-events-none ${getDecisionStyles(result).split(' ')[0]}`} />
              
              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-8 pb-6 border-b border-neutral-800">
                  <div className={`px-4 py-2 rounded-full border text-sm font-bold tracking-widest ${getDecisionStyles(result)}`}>
                    {result.includes("DECISION: INVEST") ? "RECOMMENDATION: INVEST" : result.includes("DECISION: PASS") ? "RECOMMENDATION: PASS" : "ANALYSIS COMPLETE"}
                  </div>
                  <h2 className="text-2xl font-bold text-neutral-100 ml-2">Research Report</h2>
                </div>
                
                <div className="prose prose-invert max-w-none prose-p:leading-relaxed prose-a:text-blue-400 hover:prose-a:text-blue-300">
                  <div className="whitespace-pre-wrap">{typeof result === 'string' ? result : JSON.stringify(result, null, 2)}</div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </main>
  );
}
