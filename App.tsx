
import React, { useState, useCallback } from 'react';
import type { GenerationParams } from './types';
import { generateText } from './services/geminiService';
import Header from './components/Header';
import ParameterSlider from './components/ParameterSlider';
import OutputDisplay from './components/OutputDisplay';
import SparklesIcon from './components/icons/SparklesIcon';

const App: React.FC = () => {
  const [prompt, setPrompt] = useState<string>('');
  const [generatedText, setGeneratedText] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const [params, setParams] = useState<GenerationParams>({
    temperature: 0.7,
    topK: 40,
    topP: 0.95,
    maxOutputTokens: 1024,
  });

  const handleParamChange = <K extends keyof GenerationParams>(
    param: K,
    value: GenerationParams[K]
  ) => {
    setParams((prev) => ({ ...prev, [param]: value }));
  };

  const handleGenerate = useCallback(async () => {
    if (!prompt.trim()) {
      setError("Please enter a prompt to generate text.");
      return;
    }
    setIsLoading(true);
    setError(null);
    setGeneratedText('');

    try {
      const result = await generateText(prompt, params);
      setGeneratedText(result);
    } catch (e) {
      const errorMessage = e instanceof Error ? e.message : 'An unexpected error occurred.';
      setError(errorMessage);
    } finally {
      setIsLoading(false);
    }
  }, [prompt, params]);

  return (
    <div className="min-h-screen bg-slate-900 text-white selection:bg-indigo-500/30">
      <main className="container mx-auto px-4 py-8 lg:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          
          {/* Left Column: Input & Controls */}
          <div className="flex flex-col gap-6">
            <Header />
            
            <div className="flex flex-col gap-6 bg-slate-800/50 p-6 rounded-xl shadow-lg">
              <div>
                <label htmlFor="prompt" className="block text-lg font-semibold mb-2 text-slate-200">
                  Your Prompt
                </label>
                <textarea
                  id="prompt"
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder="e.g., Write a short story about a robot who discovers music."
                  className="w-full h-40 p-3 bg-slate-700/50 rounded-md border-2 border-slate-600/50 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/50 transition-colors placeholder-slate-500 resize-none"
                />
              </div>

              <h3 className="text-lg font-semibold border-t border-slate-700 pt-4 text-slate-200">
                Fine-Tune Your Generation
              </h3>
              
              <ParameterSlider
                label="Temperature"
                description="Controls randomness. Higher is more creative."
                value={params.temperature}
                min={0}
                max={1}
                step={0.05}
                onChange={(v) => handleParamChange('temperature', v)}
              />
              <ParameterSlider
                label="Max Output Tokens"
                description="Maximum length of the generated text."
                value={params.maxOutputTokens}
                min={64}
                max={8192}
                step={64}
                onChange={(v) => handleParamChange('maxOutputTokens', v)}
              />
              <ParameterSlider
                label="Top-K"
                description="Narrows the model's choices to the K most likely tokens."
                value={params.topK}
                min={1}
                max={100}
                step={1}
                onChange={(v) => handleParamChange('topK', v)}
              />
              <ParameterSlider
                label="Top-P"
                description="Narrows choices to a cumulative probability threshold."
                value={params.topP}
                min={0}
                max={1}
                step={0.01}
                onChange={(v) => handleParamChange('topP', v)}
              />
            </div>
            
            <button
              onClick={handleGenerate}
              disabled={isLoading}
              className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-800/50 disabled:cursor-not-allowed text-white font-bold py-4 px-6 rounded-lg transition-all duration-300 ease-in-out flex items-center justify-center text-lg shadow-lg shadow-indigo-600/20 hover:shadow-xl hover:shadow-indigo-600/30 transform hover:-translate-y-1"
            >
              {isLoading ? (
                <>
                  <div className="w-6 h-6 border-2 border-t-white border-transparent rounded-full animate-spin mr-3"></div>
                  Generating...
                </>
              ) : (
                <>
                  <SparklesIcon className="w-6 h-6 mr-3" />
                  Generate Text
                </>
              )}
            </button>
          </div>

          {/* Right Column: Output */}
          <div className="lg:sticky top-12 self-start h-[calc(100vh-6rem)] min-h-[500px]">
            <OutputDisplay text={generatedText} isLoading={isLoading} error={error} />
          </div>
          
        </div>
      </main>
    </div>
  );
};

export default App;
