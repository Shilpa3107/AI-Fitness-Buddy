'use client';
import { MarkdownRenderer } from '@/components/MarkdownRenderer';
import { Button } from '@/components/ui/button';
import { useTextToSpeech } from '@/hooks/use-text-to-speech';
import { Volume2, Square } from 'lucide-react';
import { Separator } from '../ui/separator';

type WorkoutPlanProps = {
  content: string;
  onItemClick: (item: string) => void;
};

export function WorkoutPlan({ content, onItemClick }: WorkoutPlanProps) {
  const { speak, stop, isSpeaking } = useTextToSpeech();

  const handleSpeak = () => {
    if (isSpeaking) {
      stop();
    } else {
      const cleanText = content.replace(/#+\s/g, '').replace(/\*\*/g, '');
      speak(cleanText);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-end no-print">
        <Button variant="outline" size="sm" onClick={handleSpeak}>
          {isSpeaking ? (
            <>
              <Square className="mr-2 h-4 w-4" /> Stop
            </>
          ) : (
            <>
              <Volume2 className="mr-2 h-4 w-4" /> Read Aloud
            </>
          )}
        </Button>
      </div>
      <Separator />
      <MarkdownRenderer content={content} onItemClick={onItemClick} />
    </div>
  );
}
