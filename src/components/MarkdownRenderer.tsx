'use client';
import React from 'react';
import { ItemCard } from './plans/ItemCard';
import { Card, CardHeader, CardTitle, CardContent } from './ui/card';

type MarkdownRendererProps = {
  content: string;
};

const CLICKABLE_ITEM_REGEX = /^(.*?):/; // Matches "Push-ups:" etc.

export function MarkdownRenderer({ content }: MarkdownRendererProps) {
  const elements: React.ReactNode[] = [];
  const lines = content.split('\n');

  let currentSectionTitle: string | null = null;
  let listItems: string[] = [];

  const renderSection = () => {
    if (currentSectionTitle) {
      elements.push(
        <Card key={currentSectionTitle} className="overflow-hidden">
          <CardHeader>
            <CardTitle className="text-xl font-bold">{currentSectionTitle}</CardTitle>
          </CardHeader>
          {listItems.length > 0 && (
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
          )}
        </Card>
      );
      listItems = [];
    }
  };

  lines.forEach((line) => {
    const trimmedLine = line.trim();
    const isListItem = trimmedLine.startsWith('- ') || trimmedLine.startsWith('* ');

    if (trimmedLine.startsWith('### ')) {
      renderSection(); // Render the previous section before starting a new one
      currentSectionTitle = trimmedLine.substring(4);
    } else if (isListItem && currentSectionTitle) {
      listItems.push(trimmedLine.substring(2));
    } else if (trimmedLine.startsWith('# ')) {
      renderSection();
      currentSectionTitle = null;
      elements.push(<h2 key={`h2-${elements.length}`} className="font-headline text-3xl font-bold mt-8 mb-4 border-b pb-2">{trimmedLine.substring(2)}</h2>);
    } else if (trimmedLine) {
        if (currentSectionTitle && isListItem) {
            listItems.push(trimmedLine.substring(2));
        } else if (!isListItem && listItems.length > 0) {
            // Append to the last list item if it's a continuation
            listItems[listItems.length - 1] += `\n${trimmedLine}`;
        }
    }
  });

  renderSection(); // Render the very last section

  return <div className="text-foreground/90 leading-relaxed space-y-6">{elements}</div>;
}
