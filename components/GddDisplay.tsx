
import React, { useState, useMemo } from 'react';
import { ClipboardIcon, CheckIcon } from './icons';

interface GddDisplayProps {
  gdd: string;
  isLoading: boolean;
}

const GddBlock: React.FC<{ content: string }> = ({ content }) => {
  const lines = content.trim().split('\n');
  const title = lines.shift() || '';

  return (
    <div className="mb-6">
      <h3 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-yellow-300 mb-3 border-b-2 border-slate-700 pb-2">
        {title.replace(/### \*\*|\*\*/g, '')}
      </h3>
      <ul className="space-y-2 list-inside">
        {lines.map((line, index) => {
          line = line.trim();
          if (!line) return null;

          if (line.startsWith('- **') || line.startsWith('* **')) {
            const parts = line.replace(/(-|\*) \*\*/, '').split(':**');
            const key = parts[0];
            const value = parts.slice(1).join(':');
            return (
              <li key={index} className="text-slate-300 ml-4">
                <strong className="font-semibold text-slate-100">{key}:</strong>
                <span className="ml-2">{value}</span>
              </li>
            );
          }
          
          if (line.match(/^\d+\. \*\*/)) { // For numbered lists like "1. **Weapons...**"
             const parts = line.split(':**');
             const key = parts[0].replace(/^\d+\. \*\*/, '').replace(/\*\*/g, '');
             const value = parts.slice(1).join(':');
             return(
                 <li key={index} className="text-slate-300 ml-4 mt-3">
                    <strong className="block font-semibold text-slate-200">{key}:</strong>
                    <span className="pl-4">{value}</span>
                 </li>
             )
          }

          if (line.startsWith('*"')) { // Quote
            return (
              <li key={index} className="text-yellow-300/90 italic font-medium ml-4">
                {line}
              </li>
            );
          }

          if (line.startsWith('- ') || line.startsWith('* ')) {
            return (
              <li key={index} className="text-slate-300 list-disc ml-8">
                {line.substring(2)}
              </li>
            );
          }
          
          return <p key={index} className="text-slate-300">{line}</p>;
        })}
      </ul>
    </div>
  );
};


export const GddDisplay: React.FC<GddDisplayProps> = ({ gdd, isLoading }) => {
  const [copied, setCopied] = useState(false);

  const gddBlocks = useMemo(() => {
    if (!gdd) return [];
    return gdd.split('###').filter(block => block.trim() !== '').map(block => `###${block}`);
  }, [gdd]);
  
  const handleCopy = () => {
    navigator.clipboard.writeText(gdd).then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    });
  };

  if (isLoading) {
    return (
      <div className="mt-8 flex flex-col items-center justify-center p-8 bg-slate-800/50 border border-slate-700 rounded-xl min-h-[300px]">
          <div className="w-16 h-16 border-4 border-dashed rounded-full animate-spin border-cyan-400"></div>
          <p className="mt-4 text-lg text-slate-300">Generating Originality...</p>
      </div>
    );
  }

  if (!gdd) {
    return (
        <div className="mt-8 flex flex-col items-center justify-center p-8 bg-slate-800/30 border border-dashed border-slate-700 rounded-xl min-h-[300px]">
          <p className="text-slate-500">Your generated Game Design Document will appear here.</p>
        </div>
    );
  }

  return (
    <div className="mt-8 relative bg-slate-800/50 p-6 sm:p-8 rounded-xl border border-slate-700 shadow-2xl backdrop-blur-sm">
        <button 
            onClick={handleCopy}
            className="absolute top-4 right-4 bg-slate-700 hover:bg-slate-600 p-2 rounded-lg transition-colors duration-200"
            title="Copy to Clipboard"
        >
            {copied ? <CheckIcon /> : <ClipboardIcon />}
        </button>
      {gddBlocks.map((block, index) => (
        <GddBlock key={index} content={block} />
      ))}
    </div>
  );
};
