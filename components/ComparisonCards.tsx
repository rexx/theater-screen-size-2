import React from 'react';
import { CinemaScreen, Language } from '../types';
import { formatNumber } from '../constants';

interface ComparisonCardsProps {
    screens: CinemaScreen[];
    onHover: (id: string | null) => void;
    onSelect: (id: string) => void;
    highlightId?: string | null;
    language: Language;
}

const ComparisonCards: React.FC<ComparisonCardsProps> = ({ screens, onHover, onSelect, highlightId, language }) => {
    return (
        <div className="grid grid-cols-1 gap-3">
            {screens.map((screen) => {
                const isHighlighted = highlightId === screen.id;
                const name = language === 'zh' ? screen.name : screen.nameEn;
                const type = language === 'zh' ? screen.type : screen.typeEn;
                const location = language === 'zh' ? screen.locationZh : screen.location;

                return (
                    <div 
                        key={screen.id}
                        className={`
                            relative p-4 rounded-lg border transition-all duration-200 cursor-pointer
                            ${isHighlighted 
                                ? 'bg-slate-100 dark:bg-slate-800 border-cyan-500 shadow-lg scale-[1.02] z-10' 
                                : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-slate-400 dark:hover:border-slate-600 hover:bg-slate-100 dark:hover:bg-slate-800/50'
                            }
                        `}
                        onMouseEnter={() => onHover(screen.id)}
                        onMouseLeave={() => onHover(null)}
                        onClick={() => onSelect(screen.id)}
                    >
                        <div className="flex justify-between items-start mb-2">
                            <div>
                                <h3 className={`font-bold text-sm leading-tight ${isHighlighted ? 'text-cyan-700 dark:text-cyan-400' : 'text-slate-800 dark:text-slate-200'}`}>
                                    {name}
                                </h3>
                                <div className="text-xs text-slate-500 mt-0.5">{location}</div>
                            </div>
                            <div className="text-right">
                                <div className="text-lg font-bold text-slate-900 dark:text-white leading-none">{formatNumber(screen.area)}</div>
                                <div className="text-[10px] text-slate-500">m²</div>
                            </div>
                        </div>

                        <div className="flex items-center justify-between text-xs text-slate-600 dark:text-slate-400 border-t border-slate-200 dark:border-slate-800 pt-2 mt-2">
                             <span className="flex items-center gap-1.5">
                                 <span className="bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 rounded text-[10px] text-slate-700 dark:text-slate-300">{type}</span>
                                 {screen.audio !== '-' && <span className="bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 rounded text-[10px] text-slate-600 dark:text-slate-400">{screen.audio}</span>}
                             </span>
                             <span className="font-mono">{formatNumber(screen.width)}m × {formatNumber(screen.height)}m</span>
                        </div>
                        <div className="text-[10px] text-slate-500 dark:text-slate-600 mt-2">{screen.source}（{screen.verifiedAt} 查證）</div>
                    </div>
                );
            })}
        </div>
    );
};

export default ComparisonCards;
