import React from 'react';
import { CinemaScreen, Language } from '../types';
import { UI_TEXT, formatNumber } from '../constants';

interface ScreenTableProps {
  screens: CinemaScreen[];
  onHover: (id: string | null) => void;
  onSelect: (id: string) => void;
  highlightId?: string | null;
  language: Language;
}

const ScreenTable: React.FC<ScreenTableProps> = ({ screens, onHover, onSelect, highlightId, language }) => {
  const t = UI_TEXT;
  
  return (
    <div className="overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-800 shadow-lg bg-white/80 dark:bg-slate-900/50 backdrop-blur-sm">
      <table className="w-full text-xs text-left text-slate-600 dark:text-slate-400">
        <thead className="text-[10px] text-slate-600 dark:text-slate-400 uppercase bg-slate-100 dark:bg-slate-800/80 border-b border-slate-300 dark:border-slate-700">
          <tr>
            <th scope="col" className="px-3 py-2">{t.colCinema[language]}</th>
            <th scope="col" className="px-2 py-2 text-right">{t.colSize[language]}</th>
            <th scope="col" className="px-3 py-2 text-right">{t.colArea[language]}</th>
          </tr>
        </thead>
        <tbody>
          {screens.map((screen) => {
            const name = language === 'zh' ? screen.name : screen.nameEn;
            const type = language === 'zh' ? screen.type : screen.typeEn;

            return (
                <tr 
                    key={screen.id} 
                    className={`border-b border-slate-200/70 dark:border-slate-800/50 transition-colors duration-150 cursor-pointer
                        ${highlightId === screen.id ? 'bg-cyan-100 dark:bg-cyan-900/30 text-slate-900 dark:text-white' : 'hover:bg-slate-100 dark:hover:bg-slate-800/50'}
                    `}
                    onMouseEnter={() => onHover(screen.id)}
                    onMouseLeave={() => onHover(null)}
                    onClick={() => onSelect(screen.id)}
                >
                <td className="px-3 py-2">
                    <div className="font-medium text-slate-800 dark:text-slate-200">{name}</div>
                    <div className="text-[10px] text-slate-500 mt-0.5" title={`${screen.source}（${screen.verifiedAt} 查證）`}>{type}{screen.audio !== '-' ? ` · ${screen.audio}` : ''}</div>
                </td>
                <td className="px-2 py-2 text-right font-mono text-[11px] whitespace-nowrap">
                    {formatNumber(screen.width)} × {formatNumber(screen.height)}
                </td>
                <td className="px-3 py-2 text-right font-bold text-cyan-700 dark:text-cyan-500 text-sm">
                    {formatNumber(screen.area)}
                </td>
                </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default ScreenTable;
