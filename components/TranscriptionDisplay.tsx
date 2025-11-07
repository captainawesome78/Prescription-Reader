import React from 'react';
import { Spinner } from './Spinner';

interface TranscriptionDisplayProps {
  isLoading: boolean;
  transcription: string;
  error: string | null;
}

// FIX: Replaced JSX.Element with React.ReactElement to resolve "Cannot find namespace 'JSX'" error.
const formatTranscription = (text: string): (React.ReactElement | null)[] => {
  const lines = text.split('\n');
  // FIX: Replaced JSX.Element with React.ReactElement to resolve "Cannot find namespace 'JSX'" error.
  const elements: React.ReactElement[] = [];
  // FIX: Replaced JSX.Element with React.ReactElement to resolve "Cannot find namespace 'JSX'" error.
  let listItems: React.ReactElement[] = [];

  const flushList = () => {
    if (listItems.length > 0) {
      elements.push(
        <ul key={`ul-${elements.length}`} className="list-disc pl-5 space-y-1 my-2">
          {listItems}
        </ul>
      );
      listItems = [];
    }
  };

  lines.forEach((line, index) => {
    const trimmedLine = line.trim();

    // Check for list items (e.g., "* item" or "- item")
    if (trimmedLine.startsWith('* ') || trimmedLine.startsWith('- ')) {
      // The substring logic assumes a space after the markdown character.
      listItems.push(<li key={index}>{trimmedLine.substring(2)}</li>);
    } else {
      // If we were in a list, it has now ended.
      flushList();

      // Check for headings (e.g., "## Heading")
      const headingMatch = trimmedLine.match(/^(#+)\s+(.*)/);
      if (headingMatch) {
        const level = headingMatch[1].length;
        const content = headingMatch[2];
        
        // Map markdown heading levels to semantic HTML tags and styles
        // # -> h3, ## -> h4, etc.
        const tag = `h${Math.min(level + 2, 6)}`;
        let className = 'font-bold';
        if (level === 1) {
          className += ' text-xl mt-4 mb-2';
        } else if (level === 2) {
          className += ' text-lg mt-3 mb-1';
        } else {
          className += ' text-base mt-2 mb-1';
        }
        
        elements.push(React.createElement(tag, { key: index, className }, content));
      } 
      // Treat non-empty, non-list, non-heading lines as paragraphs
      else if (trimmedLine) {
        elements.push(<p key={index} className="my-2">{line}</p>);
      }
      // Empty lines are ignored, creating natural spacing between blocks.
    }
  });

  // After the loop, flush any remaining list items
  flushList();

  return elements;
};


export const TranscriptionDisplay: React.FC<TranscriptionDisplayProps> = ({ isLoading, transcription, error }) => {
  if (isLoading) {
    return (
      <div className="w-full p-6 bg-slate-100 dark:bg-slate-700/50 rounded-lg flex flex-col items-center justify-center space-y-4 min-h-[150px]">
        <Spinner />
        <p className="text-slate-600 dark:text-slate-300 font-medium">Analyzing Prescription...</p>
        <p className="text-sm text-slate-500 dark:text-slate-400">This may take a moment.</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="w-full p-4 bg-red-100 dark:bg-red-900/50 border border-red-300 dark:border-red-700 text-red-700 dark:text-red-200 rounded-lg" role="alert">
        <p className="font-bold">An Error Occurred</p>
        <p className="text-sm">{error}</p>
      </div>
    );
  }

  if (!transcription) {
    return null; // Don't render anything if there's no transcription, error, or loading state
  }

  const formattedContent = formatTranscription(transcription);

  return (
    <div className="w-full space-y-4">
      <h2 className="text-2xl font-bold border-b pb-2 border-slate-200 dark:border-slate-700">Transcription Result</h2>
      <div className="prose prose-slate dark:prose-invert max-w-none p-4 bg-slate-100 dark:bg-slate-700/50 rounded-lg">
        {formattedContent.length > 0 ? formattedContent : <p>Could not format transcription.</p>}
      </div>
    </div>
  );
};