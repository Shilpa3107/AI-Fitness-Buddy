'use client';
import React from 'react';
import { ItemCard } from './plans/ItemCard';
import { Card, CardHeader, CardTitle, CardContent } from './ui/card';
import { Separator } from './ui/separator';

type MarkdownRendererProps = {
  content: string;
};

const CLICKABLE_ITEM_REGEX = /^(.*?):/; // Matches "Push-ups:" etc.

export function MarkdownRenderer({ content }: MarkdownRendererProps) {
  const elements: React.ReactNode[] = [];
  const lines = content.split('\n');

  let currentSectionTitle: string | null = null;
  let listItems: string[] = [];
  let renderedSections: React.ReactNode[] = [];

  const processList = () => {
    if (listItems.length > 0 && currentSectionTitle) {
        renderedSections.push(
            <Card key={currentSectionTitle} className="overflow-hidden">
                <CardHeader>
                    <CardTitle className="text-xl font-bold">{currentSectionTitle}</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        {listItems.map((item, index) => {
                            const match = item.match(CLICKABLE_ITEM_REGEX);
                            const title = match ? match[1] : item;
                            const description = match ? item.substring(match[0].length).trim() : '';
                            return <ItemCard key={index} title={title} description={description} />;
                        })}
                    </div>
                </CardContent>
            </Card>
        );
        listItems = [];
    }
    currentSectionTitle = null;
  };
  
  lines.forEach((line) => {
    const trimmedLine = line.trim();
    const isListItem = trimmedLine.startsWith('- ') || trimmedLine.startsWith('* ');

    if (trimmedLine.startsWith('### ')) {
        processList();
        currentSectionTitle = trimmedLine.substring(4);
    } else if (isListItem) {
        listItems.push(trimmedLine.substring(2));
    } else if (!isListItem && listItems.length > 0) {
        // Line that is not a list item, but we are in a list
        const lastItem = listItems[listItems.length - 1];
        if (lastItem && !lastItem.includes('\n')) {
          listItems[listItems.length - 1] += `\n${trimmedLine}`;
        }
    } else if (trimmedLine.startsWith('# ')) {
        processList();
        // After processing any pending list, add the main title and reset sections
        if (renderedSections.length > 0) {
            elements.push(<div key={`day-sections-${elements.length}`} className="space-y-6">{renderedSections}</div>);
            renderedSections = [];
        }
        elements.push(<h2 key={`h2-${elements.length}`} className="font-headline text-3xl font-bold mt-8 mb-4 border-b pb-2">{trimmedLine.substring(2)}</h2>);
    } else if (trimmedLine.startsWith('## ')) {
        processList();
        // After processing any pending list, add the section and reset sections
        if (renderedSections.length > 0) {
            elements.push(<div key={`day-sections-${elements.length}`} className="space-y-6">{renderedSections}</div>);
            renderedSections = [];
        }
        elements.push(<h3 key={`h3-${elements.length}`} className="font-headline text-2xl font-semibold mt-6 mb-3">{trimmedLine.substring(3)}</h3>);
    } else if (trimmedLine) {
        processList();
         if (renderedSections.length > 0) {
            elements.push(<div key={`day-sections-${elements.length}`} className="space-y-6">{renderedSections}</div>);
            renderedSections = [];
        }
        elements.push(<p key={`p-${elements.length}`} className="mb-4 text-base">{trimmedLine}</p>);
    }
  });

  processList();
  if (renderedSections.length > 0) {
      elements.push(<div key={`day-sections-final`} className="space-y-6">{renderedSections}</div>);
  }


  return <div className="text-foreground/90 leading-relaxed space-y-6">{elements}</div>;
}
