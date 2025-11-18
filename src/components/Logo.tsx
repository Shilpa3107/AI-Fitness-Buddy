import { Dumbbell } from 'lucide-react';
import type { SVGProps } from 'react';
import { cn } from '@/lib/utils';

export function Logo(props: SVGProps<SVGSVGElement>) {
  return (
    <Dumbbell
      className={cn('h-6 w-6 text-primary', props.className)}
      {...props}
    />
  );
}
