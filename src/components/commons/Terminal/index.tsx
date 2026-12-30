import React, { CSSProperties } from 'react';

export interface TerminalLine {
  type: 'command' | 'output';
  text: string;
}

interface TerminalProps {
  lines: TerminalLine[];
}

const KEY_TIME = 45;
const PAUSE = 450;

// Cada linha espera as anteriores terminarem; a digitação é feita em globals.css
const withDelay = (lines: TerminalLine[]) => {
  let delay = PAUSE;

  return lines.map((line) => {
    const current = { ...line, delay };
    delay += line.type === 'command' ? line.text.length * KEY_TIME + PAUSE : PAUSE;
    return current;
  });
};

export const Terminal: React.FC<TerminalProps> = ({ lines }) => {
  return (
    <div className="w-full max-w-lg overflow-hidden rounded-2xl border border-white/10 bg-[#141418] text-left font-mono text-[13px] leading-relaxed text-neutral-100 shadow-xl sm:text-sm">
      <div className="flex gap-2 border-b border-white/10 px-4 py-3" aria-hidden="true">
        <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
        <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
        <span className="h-3 w-3 rounded-full bg-[#28c840]" />
      </div>
      <div className="space-y-1 p-4 wrap-anywhere">
        {withDelay(lines).map(({ type, text, delay }) => {
          const style = { '--delay': `${delay}ms`, '--length': text.length } as CSSProperties;

          return type === 'command' ? (
            <p key={text} className="flex gap-2">
              <span className="terminal-line text-primary-400" style={style} aria-hidden="true">$</span>
              <span className="terminal-command" style={style}>{text}</span>
            </p>
          ) : (
            <p key={text} className="terminal-line text-neutral-400" style={style}>{text}</p>
          );
        })}
        <p className="flex gap-2" aria-hidden="true">
          <span className="text-primary-400">$</span>
          <span className="terminal-cursor mt-1 h-4 w-2 bg-neutral-100" />
        </p>
      </div>
    </div>
  );
};
