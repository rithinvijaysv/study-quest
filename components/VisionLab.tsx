
import React, { useState } from 'react';
import { generateMnemonicImage } from '../services/geminiService';

const VisionLab: React.FC = () => {
  const [topic, setTopic] = useState('');
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    if (!topic.trim()) return;
    setLoading(true);
    try {
      const url = await generateMnemonicImage(topic);
      setImageUrl(url);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="max-w-2xl">
        <h2 className="text-3xl font-quest font-bold mb-4">Vision Lab</h2>
        <p className="text-slate-400">
          Transform abstract concepts into powerful visual mnemonics. The eye remembers what the ear forgets.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 space-y-6">
          <div>
            <label className="block text-sm font-bold text-slate-500 uppercase mb-2">Subject of Contemplation</label>
            <textarea
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="e.g., Photosynthesis steps, The Pythagorean Theorem, Civil War key events..."
              className="w-full h-32 bg-slate-950 border border-slate-700 rounded-2xl p-4 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all resize-none"
            />
          </div>
          
          <button
            onClick={handleGenerate}
            disabled={loading || !topic.trim()}
            className="w-full py-4 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white font-bold rounded-2xl shadow-xl shadow-purple-600/20 transition-all transform active:scale-95 disabled:opacity-50"
          >
            {loading ? 'Conjuring Vision...' : 'Manifest Mnemonic'}
          </button>
        </div>

        <div className="aspect-square bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden flex items-center justify-center relative group">
          {imageUrl ? (
            <>
              <img src={imageUrl} alt="Mnemonic" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity p-6 flex items-end">
                <button 
                  onClick={() => {
                    const link = document.createElement('a');
                    link.href = imageUrl;
                    link.download = 'mnemonic.png';
                    link.click();
                  }}
                  className="bg-white/10 backdrop-blur-md border border-white/20 text-white px-4 py-2 rounded-xl text-sm font-bold"
                >
                  Save to Scroll
                </button>
              </div>
            </>
          ) : (
            <div className="text-center p-8">
              <div className="text-6xl mb-4 opacity-20">🔮</div>
              <p className="text-slate-500 font-medium">The lab is quiet. Provide a topic to begin the manifestation process.</p>
            </div>
          )}
          
          {loading && (
            <div className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center">
              <div className="flex flex-col items-center gap-4">
                <div className="w-16 h-16 border-4 border-purple-500 border-t-transparent rounded-full animate-spin"></div>
                <span className="text-purple-400 font-bold font-quest">Mixing Ether...</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default VisionLab;
