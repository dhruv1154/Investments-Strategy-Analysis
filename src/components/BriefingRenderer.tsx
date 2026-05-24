import React from 'react';

interface BriefingRendererProps {
  text: string;
}

export const BriefingRenderer: React.FC<BriefingRendererProps> = ({ text }) => {
  if (!text) return null;

  // Split lines and parse basic Markdown constructs for briefing papers
  const lines = text.split('\n');
  let inTable = false;
  let tableHeaderParsed = false;
  let tableHeaders: string[] = [];
  let tableRows: string[][] = [];

  const renderedElements = lines.map((line, idx) => {
    const trimmed = line.trim();

    // Table parsing
    if (trimmed.startsWith('|')) {
      inTable = true;
      const parts = trimmed
        .split('|')
        .map(p => p.trim())
        .filter((_, i, arr) => i > 0 && i < arr.length - 1);
      
      if (trimmed.includes('---')) {
        // Divider line, skip
        return null;
      }
      
      if (!tableHeaderParsed) {
        tableHeaders = parts;
        tableHeaderParsed = true;
        return null; // Handle rendering at footer of table state change
      } else {
        tableRows.push(parts);
        return null;
      }
    } else {
      // If we were in a table and this line is NOT a table, flush table first
      if (inTable) {
        inTable = false;
        tableHeaderParsed = false;
        const headers = [...tableHeaders];
        const rows = [...tableRows];
        tableHeaders = [];
        tableRows = [];

        return (
          <div key={`table-${idx}`} className="overflow-x-auto my-4 border border-gray-800 rounded-lg">
            <table className="min-w-full divide-y divide-gray-800">
              <thead className="bg-[#111827]">
                <tr>
                  {headers.map((h, i) => (
                    <th key={i} className="px-4 py-2.5 text-left text-xs font-mono font-medium text-gray-400 uppercase tracking-wider border-b border-gray-800">
                      {h.replaceAll('**', '')}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-800 bg-gray-950 font-mono text-xs">
                {rows.map((row, rowIdx) => (
                  <tr key={rowIdx} className="hover:bg-gray-900/35 transition-colors">
                    {row.map((cell, cellIdx) => {
                      const isBold = cell.startsWith('**') || cell.endsWith('**');
                      const cleanedCell = cell.replaceAll('**', '');
                      return (
                        <td key={cellIdx} className={`px-4 py-2.5 whitespace-nowrap text-gray-300 ${isBold ? 'font-semibold text-emerald-400' : ''}`}>
                          {cleanedCell}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
      }
    }

    // Markdown Headers
    if (trimmed.startsWith('###')) {
      return (
        <h4 key={idx} className="text-sm font-semibold text-emerald-400 font-mono uppercase tracking-wider mt-5 mb-2 flex items-center gap-1.5 border-b border-gray-800/60 pb-1">
          <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></span>
          {trimmed.substring(3).trim()}
        </h4>
      );
    }
    if (trimmed.startsWith('##')) {
      return (
        <h3 key={idx} className="text-base font-bold text-gray-100 mt-6 mb-3 flex items-center gap-2 border-b border-gray-800 pb-1.5">
          {trimmed.substring(2).trim()}
        </h3>
      );
    }
    if (trimmed.startsWith('#')) {
      return (
        <h2 key={idx} className="text-xl font-bold tracking-tight text-white mb-2 pl-3 border-l-2 border-emerald-500 py-0.5">
          {trimmed.substring(1).trim()}
        </h2>
      );
    }

    // Horizontal Rule
    if (trimmed === '---') {
      return <hr key={idx} className="my-6 border-gray-800" />;
    }

    // Bullet Lists
    if (trimmed.startsWith('* ') || trimmed.startsWith('- ')) {
      const content = trimmed.substring(2);
      // Scan for **bold** items inside regular text
      const parsedContent = formatBoldText(content);
      return (
        <li key={idx} className="list-disc list-inside ml-4 text-gray-300 text-xs leading-relaxed mb-1.5 last:mb-3">
          {parsedContent}
        </li>
      );
    }

    // Numbered lists
    if (/^\d+\.\s/.test(trimmed)) {
      const match = trimmed.match(/^(\d+)\.\s(.*)/);
      if (match) {
        const num = match[1];
        const content = match[2];
        return (
          <div key={idx} className="flex gap-2 text-xs text-gray-300 leading-relaxed mb-2.5 pl-1.5">
            <span className="font-mono text-emerald-400 font-medium">{num}.</span>
            <span>{formatBoldText(content)}</span>
          </div>
        );
      }
    }

    // Blockquote
    if (trimmed.startsWith('>')) {
      const content = trimmed.substring(1).trim().replaceAll('*', '').replaceAll('**', '');
      return (
        <div key={idx} className="border-l-2 border-emerald-500 bg-gray-950/60 py-2.5 px-4 my-3 text-xs italic text-gray-400 font-sans rounded-r-lg">
          {content}
        </div>
      );
    }

    // Empty lines
    if (trimmed === '') {
      return <div key={idx} className="h-2.5"></div>;
    }

    // Regular line formatting
    return (
      <p key={idx} className="text-xs text-gray-300 leading-relaxed font-sans mb-3 last:mb-0">
        {formatBoldText(trimmed)}
      </p>
    );
  });

  return (
    <div className="space-y-1 font-sans selection:bg-emerald-500/20 selection:text-emerald-300">
      {renderedElements}
    </div>
  );
};

// Helper for inline **bolding** inside text
function formatBoldText(text: string): React.ReactNode[] {
  const parts = text.split(/(\*\*.*?\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={i} className="font-semibold text-gray-100 font-mono">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <span key={i}>{part}</span>;
  });
}
