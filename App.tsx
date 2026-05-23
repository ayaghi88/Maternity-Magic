import React, { useState } from 'react';
import { Sparkles, Download, RefreshCw, Camera, Wand2, LayoutGrid, CheckCircle2, MessageSquareText } from 'lucide-react';
import { ImageUploader } from './components/ImageUploader';
import { Button } from './components/Button';
import { generateMaternityPhoto } from './services/geminiService';
import { GenerationState } from './types';
import { DEFAULT_PROMPT, STYLES } from './constants';

const App: React.FC = () => {
  const [state, setState] = useState<GenerationState>({
    originalImage: null,
    generatedImages: [],
    isLoading: false,
    error: null,
    prompt: '' // Using this for custom input now
  });

  const [activeStyle, setActiveStyle] = useState<string>(STYLES[0].id);
  const [useCustomPrompt, setUseCustomPrompt] = useState<boolean>(false);

  const handleImageSelect = (base64: string) => {
    setState(prev => ({ 
      ...prev, 
      originalImage: base64, 
      generatedImages: [], 
      error: null 
    }));
  };

  const handleGenerateSet = async () => {
    if (!state.originalImage) return;

    setState(prev => ({ ...prev, isLoading: true, error: null, generatedImages: [] }));
    
    try {
      const selectedStyle = STYLES.find(s => s.id === activeStyle) || STYLES[0];
      
      // If user provided a custom prompt and is in "custom mode" or just has text there, we use it.
      const basePromptText = useCustomPrompt && state.prompt.trim() !== '' 
        ? state.prompt 
        : selectedStyle.description;

      // Compositional variations to ensure the 4 images are distinct
      const variations = [
        "Full body cinematic wide shot, elegant posture.",
        "Medium shot focusing on the maternity silhouette and soft facial expression.",
        "Artistic close-up portrait with creamy bokeh background.",
        "Side profile view highlighting the baby bump with dramatic lighting."
      ];

      const generationPromises = variations.map(async (variationHint) => {
        const finalPrompt = `A professional maternity photoshoot. ${basePromptText}. ${variationHint} High quality photography.`;
        const resultUrl = await generateMaternityPhoto(state.originalImage!, finalPrompt);
        return { 
          url: resultUrl, 
          style: useCustomPrompt && state.prompt.trim() !== '' ? 'Custom Style' : selectedStyle.name 
        };
      });

      const results = await Promise.all(generationPromises);
      
      setState(prev => ({ 
        ...prev, 
        generatedImages: results, 
        isLoading: false 
      }));
    } catch (err: any) {
      console.error(err);
      setState(prev => ({ 
        ...prev, 
        isLoading: false, 
        error: err?.message || "Failed to generate your set. Please check your connection and try again." 
      }));
    }
  };

  const handleReset = () => {
    setState({
      originalImage: null,
      generatedImages: [],
      isLoading: false,
      error: null,
      prompt: ''
    });
    setActiveStyle(STYLES[0].id);
    setUseCustomPrompt(false);
  };

  const downloadImage = (url: string, name: string, idx: number) => {
    const link = document.createElement('a');
    link.href = url;
    link.download = `maternity-${name.toLowerCase().replace(/\s+/g, '-')}-v${idx + 1}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const currentStyleName = useCustomPrompt && state.prompt.trim() !== '' 
    ? 'Custom' 
    : (STYLES.find(s => s.id === activeStyle)?.name || 'Maternity');

  return (
    <div className="min-h-screen bg-stone-50 text-stone-800 font-sans selection:bg-rose-200">
      
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-rose-100">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2 text-rose-500">
            <Camera className="w-6 h-6" />
            <h1 className="font-serif text-2xl font-bold tracking-tight text-stone-900">Maternity<span className="text-rose-400 font-light">Magic</span></h1>
          </div>
          
          <div className="flex items-center gap-4">
            {state.originalImage && (
              <button 
                onClick={handleReset}
                className="text-sm font-medium text-stone-500 hover:text-rose-500 transition-colors flex items-center gap-1"
              >
                <RefreshCw className="w-4 h-4" /> Start Over
              </button>
            )}
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12">
        
        {/* State 1: No Image Selected */}
        {!state.originalImage && (
          <div className="space-y-12 animate-fade-in">
            <div className="text-center space-y-4 max-w-2xl mx-auto">
              <h2 className="font-serif text-5xl md:text-6xl text-stone-800 leading-tight">
                Capture the <span className="italic text-rose-400">magic</span> of motherhood.
              </h2>
              <p className="text-xl text-stone-500 font-light">
                Upload one photo and receive 4 professional, studio-quality variations instantly.
              </p>
            </div>
            
            <ImageUploader onImageSelected={handleImageSelect} />

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-16">
              {STYLES.map((style) => (
                <div key={style.id} className="bg-white p-6 rounded-2xl shadow-sm border border-stone-100 flex flex-col items-center text-center group hover:border-rose-200 transition-colors">
                  <div className={`w-12 h-12 rounded-full mb-4 ${style.previewColor} flex items-center justify-center text-xl group-hover:scale-110 transition-transform`}>
                    ✨
                  </div>
                  <h3 className="font-serif text-lg mb-1">{style.name}</h3>
                  <p className="text-stone-400 text-xs">{style.description}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* State 2: Image Selected (Workspace) */}
        {state.originalImage && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 animate-fade-in-up">
            
            {/* Sidebar Controls */}
            <div className="lg:col-span-4 space-y-6">
              <div className="bg-white p-6 rounded-3xl border border-stone-100 shadow-sm space-y-8">
                
                {/* Style Choice */}
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-serif text-xl flex items-center gap-2">
                      <Wand2 className="w-5 h-5 text-rose-400" /> Professional Themes
                    </h3>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    {STYLES.map(style => (
                      <button
                        key={style.id}
                        onClick={() => {
                          setActiveStyle(style.id);
                          setUseCustomPrompt(false);
                        }}
                        className={`p-3 rounded-xl text-left transition-all border ${
                          activeStyle === style.id && !useCustomPrompt
                            ? 'bg-rose-50 border-rose-400 ring-1 ring-rose-200' 
                            : 'bg-stone-50 border-transparent hover:bg-stone-100'
                        }`}
                      >
                        <div className={`w-8 h-8 rounded-full mb-2 ${style.previewColor}`}></div>
                        <div className="font-bold text-xs text-stone-800">{style.name}</div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Custom Prompt Toggle/Input */}
                <div className="pt-6 border-t border-stone-100">
                  <button 
                    onClick={() => setUseCustomPrompt(!useCustomPrompt)}
                    className={`flex items-center justify-between w-full mb-4 font-serif text-xl ${useCustomPrompt ? 'text-rose-500' : 'text-stone-800'}`}
                  >
                    <span className="flex items-center gap-2">
                      <MessageSquareText className="w-5 h-5" /> Custom Instructions
                    </span>
                    <div className={`w-10 h-5 rounded-full transition-colors relative ${useCustomPrompt ? 'bg-rose-400' : 'bg-stone-200'}`}>
                      <div className={`absolute top-1 w-3 h-3 bg-white rounded-full transition-all ${useCustomPrompt ? 'left-6' : 'left-1'}`} />
                    </div>
                  </button>
                  
                  {useCustomPrompt && (
                    <div className="animate-fade-in">
                      <textarea
                        value={state.prompt}
                        onChange={(e) => setState(prev => ({ ...prev, prompt: e.target.value }))}
                        className="w-full h-32 p-4 rounded-xl border border-stone-200 bg-stone-50 focus:border-rose-300 focus:ring focus:ring-rose-100 text-sm leading-relaxed resize-none transition-all placeholder:italic"
                        placeholder="e.g., Wearing a blue lace dress in a library with warm candle lighting..."
                      />
                      <p className="text-[10px] text-stone-400 mt-2 italic">
                        The AI will generate 4 unique variations of your custom description.
                      </p>
                    </div>
                  )}
                </div>

                {/* Main Action */}
                <div>
                  <Button 
                    onClick={handleGenerateSet} 
                    isLoading={state.isLoading}
                    className="w-full text-lg shadow-xl shadow-rose-200/50 h-14"
                  >
                    <Sparkles className="w-5 h-5" />
                    Generate Set (4 Photos)
                  </Button>
                </div>

                {/* Preview of input photo */}
                <div className="pt-4 border-t border-stone-100">
                  <div className="flex items-center gap-4">
                    <img 
                      src={state.originalImage} 
                      alt="Original" 
                      className="w-16 h-16 rounded-xl object-cover shadow-sm border border-stone-200"
                    />
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-widest text-stone-400">Current Photo</p>
                      <button 
                        onClick={() => handleReset()}
                        className="text-xs text-rose-500 hover:underline font-medium"
                      >
                        Change Image
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {state.error && (
                <div className="p-4 bg-red-50 text-red-600 rounded-xl text-sm border border-red-100 text-center">
                  {state.error}
                </div>
              )}
            </div>

            {/* Main Content Area: Results Grid */}
            <div className="lg:col-span-8 space-y-6">
              <div className="relative min-h-[600px]">
                {state.isLoading && (
                  <div className="absolute inset-0 z-20 bg-stone-50/80 backdrop-blur-sm flex flex-col items-center justify-center text-rose-500 rounded-3xl">
                     <div className="relative w-24 h-24">
                        <div className="absolute top-0 left-0 w-full h-full border-4 border-rose-200 rounded-full animate-ping"></div>
                        <div className="absolute top-0 left-0 w-full h-full border-4 border-rose-500 rounded-full animate-spin border-t-transparent"></div>
                     </div>
                     <p className="mt-8 font-serif text-2xl animate-pulse">Creating your {currentStyleName} variations...</p>
                     <p className="text-stone-400 mt-2">Professional 8K rendering in progress</p>
                  </div>
                )}

                {state.generatedImages.length === 0 && !state.isLoading ? (
                  <div className="flex flex-col items-center justify-center h-full min-h-[600px] border-2 border-dashed border-stone-200 rounded-3xl bg-white/50">
                    <div className="w-20 h-20 bg-stone-100 rounded-full flex items-center justify-center mb-6">
                      <LayoutGrid className="w-10 h-10 text-stone-300" />
                    </div>
                    <h3 className="font-serif text-2xl text-stone-800 mb-2">Your Gallery Awaits</h3>
                    <p className="text-stone-500 max-w-xs text-center">
                      Choose a theme or enter custom instructions, then generate your professional 4-photo set.
                    </p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {state.generatedImages.map((img, idx) => (
                      <div key={idx} className="group relative bg-white rounded-3xl p-3 shadow-sm hover:shadow-xl transition-all duration-500 border border-stone-100 overflow-hidden">
                        <div className="aspect-[4/5] overflow-hidden rounded-2xl bg-stone-50">
                          <img 
                            src={img.url} 
                            alt={img.style} 
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                          />
                        </div>
                        
                        <div className="mt-4 px-2 pb-2 flex items-center justify-between">
                          <div>
                            <span className="text-[10px] uppercase tracking-widest font-bold text-rose-400 block mb-1">Variant {idx + 1}</span>
                            <h3 className="font-serif text-lg text-stone-800 truncate max-w-[150px]">{img.style}</h3>
                          </div>
                          <button 
                            onClick={() => downloadImage(img.url, img.style, idx)}
                            className="bg-stone-900 hover:bg-rose-500 text-white p-3 rounded-full transition-all shadow-lg active:scale-95"
                            title="Download high-res"
                          >
                            <Download className="w-5 h-5" />
                          </button>
                        </div>

                        {/* Hover Overlay Decorations */}
                        <div className="absolute top-6 left-6 opacity-0 group-hover:opacity-100 transition-opacity">
                           <div className="bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-bold text-stone-800 uppercase shadow-sm border border-stone-100">
                             Variation {idx + 1}
                           </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
              
              {state.generatedImages.length > 0 && !state.isLoading && (
                 <div className="text-center pt-8 border-t border-stone-100">
                    <p className="font-serif text-2xl text-stone-800 italic opacity-60">
                      "Moments of joy, captured forever."
                    </p>
                 </div>
              )}
            </div>

          </div>
        )}
      </main>
    </div>
  );
};

export default App;