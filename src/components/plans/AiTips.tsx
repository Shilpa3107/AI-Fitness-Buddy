import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Lightbulb, Sparkles } from 'lucide-react';

type AiTipsProps = {
  tips: {
    tip: string;
    motivation: string;
  };
};

export function AiTips({ tips }: AiTipsProps) {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader className="flex flex-row items-center gap-3 space-y-0">
          <Lightbulb className="h-6 w-6 text-accent" />
          <CardTitle>💡 AI Fitness Tip</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-lg">{tips.tip}</p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center gap-3 space-y-0">
          <Sparkles className="h-6 w-6 text-primary" />
          <CardTitle>🌟 Daily Motivation</CardTitle>
        </CardHeader>
        <CardContent>
          <blockquote className="border-l-4 border-primary pl-4 italic text-lg">
            {tips.motivation}
          </blockquote>
        </CardContent>
      </Card>
    </div>
  );
}
