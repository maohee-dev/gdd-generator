
import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { InputArea } from './components/InputArea';
import { GddDisplay } from './components/GddDisplay';
import { generateGdd } from './services/geminiService';

const App: React.FC = () => {
  const [gameIdea, setGameIdea] = useState<string>('');
  const [gdd, setGdd] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = useCallback(async () => {
    if (!gameIdea.trim()) {
      setError('Please enter a game idea to generate a GDD.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setGdd('');

    try {
      const result = await generateGdd(gameIdea);
      setGdd(result);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred.';
      setError(`Failed to generate GDD. ${errorMessage}`);
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, [gameIdea]);

  return (
    <div className="min-h-screen bg-slate-900 text-slate-200 font-sans p-4 sm:p-6 lg:p-8">
      <div className="max-w-4xl mx-auto">
        <Header />
        <main>
          <InputArea
            value={gameIdea}
            onChange={(e) => setGameIdea(e.target.value)}
            onSubmit={handleGenerate}
            isLoading={isLoading}
          />
          {error && (
            <div className="mt-4 bg-red-900/50 border border-red-700 text-red-300 px-4 py-3 rounded-lg text-center">
              {error}
            </div>
          )}
          <GddDisplay gdd={gdd} isLoading={isLoading} />
        </main>
        <footer className="text-center mt-12 text-slate-500 text-sm">
            <p>Powered by React, Tailwind CSS, and the Gemini API.</p>
            <p>"Trends fade. Adapt. But never lose yourself."</p>
        </footer>
      </div>
    </div>
  );
};

export default App;
