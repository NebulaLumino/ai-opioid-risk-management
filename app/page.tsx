"use client";

import { useState } from "react";

export default function Home() {
  const [inputs, setInputs] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!inputs.trim()) return;
    setLoading(true);
    setResult("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ inputs }),
      });
      const data = await res.json();
      setResult(data.result || "No result returned.");
    } catch (e) {
      setResult("Error: " + String(e));
    }
    setLoading(false);
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white flex flex-col items-center justify-center p-8 gap-8">
      <div className="max-w-3xl w-full flex flex-col gap-6">
        <div className="text-center">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-red-400 to-red-600 bg-clip-text text-transparent mb-2">
            💊 Opioid Risk & Pain Management Plan
          </h1>
          <p className="text-gray-400 text-lg">
            Input pain type, severity, risk factors, substance use history, and state PDMP check to receive opioid risk score, alternative pain strategies, and naloxone co-prescribing recommendation.
          </p>
        </div>

        <div className="bg-gray-800/50 border border-red-500/20 rounded-2xl p-6 flex flex-col gap-4">
          <label className="text-sm font-semibold text-red-300 uppercase tracking-wide">
            Patient / Risk Inputs
          </label>
          <textarea
            className="w-full bg-gray-900/80 border border-red-500/30 rounded-xl p-4 text-white placeholder-gray-500 resize-none focus:outline-none focus:ring-2 focus:ring-red-500/50"
            rows={10}
            placeholder={`Example:\nPain type: chronic lower back pain, radiculopathy\nPain severity: 7/10 NRS\nRisk factors: history of depression, prior opioid use (hydrocodone 6 months ago)\nSubstance use: previous alcohol use disorder in remission 2 years\nPDMP: positive for lorazepam 0.5mg TID from another provider\nState: California\nAge: 45 | Sex: M\n\nPaste patient data here...`}
            value={inputs}
            onChange={(e) => setInputs(e.target.value)}
          />
          <button
            onClick={handleSubmit}
            disabled={loading || !inputs.trim()}
            className="bg-red-600 hover:bg-red-500 disabled:bg-red-800 disabled:text-gray-500 text-white font-semibold py-3 px-6 rounded-xl transition-colors self-end"
          >
            {loading ? "Calculating..." : "Generate Risk Assessment & Plan"}
          </button>
        </div>

        {result && (
          <div className="bg-gray-800/50 border border-red-500/20 rounded-2xl p-6">
            <h2 className="text-sm font-semibold text-red-300 uppercase tracking-wide mb-4">Opioid Risk Assessment & Pain Plan</h2>
            <div className="prose prose-invert prose-red max-w-none text-gray-200 whitespace-pre-wrap text-sm leading-relaxed">
              {result}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
