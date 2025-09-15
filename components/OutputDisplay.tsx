
import React, { useState, useEffect, useCallback } from 'react';
import CopyIcon from './icons/CopyIcon';
import DownloadIcon from './icons/DownloadIcon';
import ClipboardCheckIcon from './icons/ClipboardCheckIcon';

interface OutputDisplayProps {
  text: string;
  isLoading: boolean;
  error: string | null;
}

const ActionButton: React.FC<{ onClick: () => void; children: React.ReactNode; disabled?: boolean; ariaLabel: string }> = ({ onClick, children, disabled, ariaLabel }) => (
    <button
        onClick={onClick}
        disabled={disabled}
        aria-label={ariaLabel}
        className="p-2 rounded-md bg-slate-700/50 hover:bg-slate-600/70 text-slate-300 hover:text-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
    >
        {children}
    </button>
);


const OutputDisplay: React.FC<OutputDisplayProps> = ({ text, isLoading, error }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = useCallback(() => {
    if (text) {
      navigator.clipboard.writeText(text);
      setCopied(true);
    }
  }, [text]);

  const handleDownload = useCallback(() => {
    if (text) {
      const blob = new Blob([text], { type: 'text/plain' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'ai-generated-text.txt';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }
  }, [text]);

  useEffect(() => {
    if (copied) {
      const timer = setTimeout(() => setCopied(false), 2000);
      return () => clearTimeout(timer);
    }
  }, [copied]);
  
  const hasContent = !isLoading && text && !error;

  return (
    <div className="bg-slate-800/50 rounded-xl shadow-lg h-full flex flex-col">
      <div className="flex justify-between items-center p-3 border-b border-slate-700/50">
        <h3 className="font-semibold text-slate-200">Generated Output</h3>
        <div className="flex gap-2">
            <ActionButton onClick={handleCopy} disabled={!hasContent} ariaLabel="Copy text">
                {copied ? <ClipboardCheckIcon className="w-5 h-5 text-green-400" /> : <CopyIcon className="w-5 h-5" />}
            </ActionButton>
            <ActionButton onClick={handleDownload} disabled={!hasContent} ariaLabel="Download text">
                <DownloadIcon className="w-5 h-5" />
            </ActionButton>
        </div>
      </div>
      <div className="p-4 flex-grow overflow-y-auto relative">
        {isLoading && (
          <div className="absolute inset-0 flex items-center justify-center bg-slate-800/80 rounded-b-xl z-10">
            <div className="flex flex-col items-center gap-4">
              <div className="w-12 h-12 border-4 border-t-indigo-500 border-slate-600 rounded-full animate-spin"></div>
              <p className="text-slate-300">Generating...</p>
            </div>
          </div>
        )}
        {error && !isLoading && (
          <div className="text-red-400 bg-red-900/50 p-4 rounded-md">
            <p className="font-semibold">An Error Occurred</p>
            <p>{error}</p>
          </div>
        )}
        {!isLoading && !text && !error && (
          <div className="text-slate-500 h-full flex items-center justify-center">
            <p>Your generated text will appear here.</p>
          </div>
        )}
        {hasContent && (
            <pre className="text-slate-300 whitespace-pre-wrap font-sans text-base leading-relaxed">{text}</pre>
        )}
      </div>
    </div>
  );
};

export default OutputDisplay;
