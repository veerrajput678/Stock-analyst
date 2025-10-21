
import React, { useMemo } from 'react';
import type { AnalysisResult, ParsedSection } from '../types';

interface ResultDisplayProps {
  result: AnalysisResult;
}

const parseText = (text: string): { title: string; sections: ParsedSection[], disclaimer: string } => {
    const lines = text.split('\n');
    let title = '';
    const sections: ParsedSection[] = [];
    let currentSection: ParsedSection | null = null;
    let disclaimer = '';

    const disclaimerKeywords = ['disclaimer', 'educational analysis', 'not financial advice'];

    for (const line of lines) {
        if (line.startsWith('# ') && !title) {
            title = line.substring(2).trim();
            continue;
        }
        if (line.startsWith('## ')) {
            if (currentSection) {
                sections.push(currentSection);
            }
            currentSection = { title: line.substring(3).trim(), content: '' };
        } else if (currentSection) {
            currentSection.content += line + '\n';
        }
    }

    if (currentSection) {
        sections.push(currentSection);
    }
    
    // Find and extract disclaimer
    const disclaimerSectionIndex = sections.findIndex(s => disclaimerKeywords.some(k => s.title.toLowerCase().includes(k) || s.content.toLowerCase().includes(k)));

    if (disclaimerSectionIndex !== -1) {
        disclaimer = sections[disclaimerSectionIndex].content.replace(/\*\*IMPORTANT:\*\*/g, '').trim();
        sections.splice(disclaimerSectionIndex, 1);
    } else {
        const lastSectionContent = sections[sections.length - 1]?.content.toLowerCase();
        if (lastSectionContent && disclaimerKeywords.some(k => lastSectionContent.includes(k))) {
             disclaimer = sections[sections.length - 1].content.replace(/\*\*IMPORTANT:\*\*/g, '').trim();
             sections.pop();
        } else {
             disclaimer = "This is an educational analysis and not direct financial advice. All stock market investments carry risk. Please consult with a qualified financial advisor before making any investment decisions.";
        }
    }


    return { title, sections, disclaimer };
};

const ContentRenderer: React.FC<{ content: string }> = ({ content }) => {
    const lines = content.split('\n').filter(line => line.trim() !== '');
    return (
        <div className="space-y-3 text-gray-300">
            {lines.map((line, index) => {
                let formattedLine = line.replace(/\*\*(.*?)\*\*/g, '<strong class="text-sky-300 font-semibold">$1</strong>');
                if (line.trim().startsWith('- ')) {
                    return <p key={index} className="pl-4 relative before:content-['•'] before:absolute before:left-0 before:text-sky-400" dangerouslySetInnerHTML={{ __html: formattedLine.substring(2) }} />;
                }
                return <p key={index} dangerouslySetInnerHTML={{ __html: formattedLine }} />;
            })}
        </div>
    );
};

const ResultDisplay: React.FC<ResultDisplayProps> = ({ result }) => {
    const { title, sections, disclaimer } = useMemo(() => parseText(result.text), [result.text]);

    return (
        <div className="space-y-6 animate-fade-in-slow">
            {title && <h2 className="text-3xl font-bold text-center text-transparent bg-clip-text bg-gradient-to-r from-sky-300 to-emerald-400">{title}</h2>}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {sections.map((section, index) => (
                    <div key={index} className="bg-gray-800/60 p-6 rounded-lg border border-gray-700 shadow-lg">
                        <h3 className="text-xl font-semibold text-sky-400 mb-4">{section.title}</h3>
                        <ContentRenderer content={section.content} />
                    </div>
                ))}
            </div>
            
            {disclaimer && (
                 <div className="mt-8 p-4 bg-yellow-900/50 border border-yellow-700 rounded-lg text-yellow-200 text-center">
                    <p className="font-semibold">Disclaimer</p>
                    <p className="text-sm">{disclaimer}</p>
                 </div>
            )}

            {result.sources.length > 0 && (
                <div className="mt-8">
                    <h3 className="text-lg font-semibold text-gray-400 mb-3">Sources</h3>
                    <ul className="space-y-2 text-sm list-disc list-inside">
                        {result.sources.map((source, index) => (
                            <li key={index}>
                                <a href={source.uri} target="_blank" rel="noopener noreferrer" className="text-emerald-400 hover:text-emerald-300 hover:underline transition duration-300">
                                    {source.title || source.uri}
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </div>
    );
};

export default ResultDisplay;
