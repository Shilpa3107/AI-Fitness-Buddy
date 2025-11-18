'use client';
import React from 'react';

type MarkdownRendererProps = {
  content: string;
  onItemClick?: (item: string) => void;
};

const CLICKABLE_ITEM_REGEX = /^(.*?):/; // Matches "Push-ups:" etc.

export function MarkdownRenderer({ content, onItemClick }: MarkdownRendererProps) {
  const elements: React.ReactNode[] = [];
  const lines = content.split('\n');

  let inList = false;
  let listItems: React.ReactNode[] = [];

  const processList = () => {
    if (listItems.length > 0) {
      elements.push(<ul key={`ul-${elements.length}`} className="space-y-2">{listItems}</ul>);
      listItems = [];
    }
    inList = false;
  };
  
  const parseAndWrapLine = (line: string, isListItem: boolean) => {
    const parts = line.split(/(\*\*.*?\*\*)/g).filter(part => part); // Split by bold tags
    return parts.map((part, i) => {
        if (part.startsWith('**') && part.endsWith('**')) {
            const text = part.slice(2, -2);
            const isClickable = isListItem && onItemClick && CLICKABLE_ITEM_REGEX.test(text);

            if (isClickable) {
                const match = text.match(CLICKABLE_ITEM_REGEX);
                const clickableText = match ? match[1] : text;
                const restOfText = match ? text.slice(match[0].length) : '';
                return (
                    <span key={i}>
                        <button onClick={() => onItemClick(clickableText)} className="text-primary hover:underline font-bold text-left">
                            {clickableText}
                        </button>
                        {restOfText ? `: ${restOfText}`: ''}
                    </span>
                );
            }
            return <strong key={i}>{text}</strong>;
        }
        return part;
    });
  };

  lines.forEach((line, index) => {
    const trimmedLine = line.trim();
    const isListItem = trimmedLine.startsWith('- ') || trimmedLine.startsWith('* ');

    if (isListItem && !inList) {
      inList = true;
    } else if (!isListItem && inList) {
      processList();
    }

    if (trimmedLine.startsWith('# ')) {
      processList();
      elements.push(<h2 key={index} className="font-headline text-3xl font-bold mt-8 mb-4 border-b pb-2">{parseAndWrapLine(trimmedLine.substring(2), false)}</h2>);
    } else if (trimmedLine.startsWith('## ')) {
      processList();
      elements.push(<h3 key={index} className="font-headline text-2xl font-semibold mt-6 mb-3">{parseAndWrapLine(trimmedLine.substring(3), false)}</h3>);
    } else if (trimmedLine.startsWith('### ')) {
        processList();
        elements.push(<h4 key={index} className="font-headline text-xl font-semibold mt-4 mb-2 text-primary">{parseAndWrapLine(trimmedLine.substring(4), false)}</h4>);
    } else if (isListItem) {
      listItems.push(<li key={index} className="ml-4 flex text-base"><span className="mr-3 mt-1.5 h-2 w-2 shrink-0 rounded-full bg-primary/80"></span><span>{parseAndWrapLine(trimmedLine.substring(2), true)}</span></li>);
    } else if (trimmedLine) {
      processList();
      elements.push(<p key={index} className="mb-4 text-base">{parseAndWrapLine(trimmedLine, false)}</p>);
    }
  });

  processList();

  return <div className="text-foreground/90 leading-relaxed">{elements}</div>;
}
