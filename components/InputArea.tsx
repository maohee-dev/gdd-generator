
import React from 'react';
import { Loader } from './Loader';
import { SparklesIcon } from './icons';

interface InputAreaProps {
  value: string;
  onChange: (event: React.ChangeEvent<HTMLTextAreaElement>) => void;
  onSubmit: () => void;
  isLoading: boolean;
}

export const InputArea: React.FC<InputAreaProps> = ({ value, onChange, onSubmit, isLoading }) => {
  return (
    <div className="bg-slate-800/50 p-6 rounded-xl border border-slate-700 shadow-lg backdrop-blur-sm">
      <label htmlFor="game-idea" className="block text-lg font-semibold mb-3 text-cyan-300">
        Enter Your Game Idea
      </label>
      <textarea
        id="game-idea"
        value={value}
        onChange={onChange}
        placeholder="e.g., A rhythm game where you fight data corruption with musical algorithms."
        className="w-full h-32 p-3 bg-slate-900 border border-slate-600 rounded-md resize-none focus:ring-2 focus:ring-cyan-400 focus:border-cyan-400 outline-none transition-all duration-300 placeholder:text-slate-500"
        disabled={isLoading}
      />
      <button
        onClick={onSubmit}
        disabled={isLoading}
        className="mt-4 w-full flex items-center justify-center gap-2 bg-gradient-to-r from-fuchsia-600 to-cyan-500 text-white font-bold py-3 px-6 rounded-lg hover:from-fuchsia-500 hover:to-cyan-400 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 focus:ring-cyan-400 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isLoading ? (
          <>
            <Loader />
            Generating...
          </>
        ) : (
          <>
            <SparklesIcon />
            Generate GDD
          </>
        )}
      </button>
    </div>
  );
};
