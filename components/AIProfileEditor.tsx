import React, { useState } from 'react';
import { Sparkles, Loader2, CheckCircle, RefreshCw, Shield } from 'lucide-react';
import { generateSmartBio, checkProfileSafety } from '../services/geminiService';

const AIProfileEditor: React.FC = () => {
  const [keywords, setKeywords] = useState('');
  const [job, setJob] = useState('');
  const [generatedBio, setGeneratedBio] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [safetyStatus, setSafetyStatus] = useState<'safe' | 'warning' | null>(null);

  const handleGenerate = async () => {
    if (!keywords || !job) return;
    
    setIsGenerating(true);
    setSafetyStatus(null);
    
    const bio = await generateSmartBio(keywords.split(','), job);
    setGeneratedBio(bio);
    
    // Perform safety check
    const safety = await checkProfileSafety(bio);
    setSafetyStatus(safety.safe ? 'safe' : 'warning');
    
    setIsGenerating(false);
  };

  return (
    <div className="p-6 bg-dark-800 rounded-3xl border border-white/5 shadow-xl mb-24">
      <div className="flex items-center gap-2 mb-6">
        <div className="p-2 bg-brand-500/20 rounded-full">
           <Sparkles className="w-6 h-6 text-brand-400" />
        </div>
        <h2 className="text-xl font-display font-bold">AI Profile Assistant</h2>
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-400 mb-1">Occupation</label>
          <input 
            type="text"
            value={job}
            onChange={(e) => setJob(e.target.value)}
            className="w-full bg-dark-900 border border-white/10 rounded-xl px-4 py-3 focus:ring-2 focus:ring-brand-500 focus:outline-none text-white placeholder-gray-600"
            placeholder="e.g. Architect"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-400 mb-1">Interests (comma separated)</label>
          <input 
            type="text" 
            value={keywords}
            onChange={(e) => setKeywords(e.target.value)}
            className="w-full bg-dark-900 border border-white/10 rounded-xl px-4 py-3 focus:ring-2 focus:ring-brand-500 focus:outline-none text-white placeholder-gray-600"
            placeholder="Cooking, Surfing, Sci-fi..."
          />
        </div>

        <button 
          onClick={handleGenerate}
          disabled={isGenerating || !job}
          className="w-full bg-gradient-to-r from-brand-500 to-purple-600 hover:opacity-90 disabled:opacity-50 text-white font-bold py-3 rounded-xl transition-all flex items-center justify-center gap-2"
        >
          {isGenerating ? <Loader2 className="animate-spin w-5 h-5" /> : <Sparkles className="w-5 h-5" />}
          Generate Magic Bio
        </button>

        {generatedBio && (
          <div className="mt-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex justify-between items-center mb-2">
               <label className="text-sm font-medium text-brand-200">Suggested Bio</label>
               {safetyStatus === 'safe' && (
                   <span className="text-xs bg-green-500/20 text-green-400 px-2 py-1 rounded-full flex items-center gap-1">
                       <Shield className="w-3 h-3" /> Privacy Safe
                   </span>
               )}
            </div>
            <div className="relative group">
                <textarea 
                value={generatedBio}
                readOnly
                className="w-full bg-dark-900/50 border border-brand-500/30 rounded-xl p-4 text-sm leading-relaxed text-gray-200 min-h-[100px] focus:outline-none"
                />
                <div className="absolute bottom-4 right-4 flex gap-2">
                    <button onClick={handleGenerate} className="p-2 bg-dark-800 rounded-full hover:bg-brand-500/20 transition-colors text-gray-400 hover:text-white" title="Regenerate">
                        <RefreshCw className="w-4 h-4" />
                    </button>
                    <button className="p-2 bg-brand-500 rounded-full hover:bg-brand-600 transition-colors text-white" title="Use this">
                        <CheckCircle className="w-4 h-4" />
                    </button>
                </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AIProfileEditor;