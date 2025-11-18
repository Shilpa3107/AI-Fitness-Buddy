import Link from 'next/link';
import { Logo } from '@/components/Logo';

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 max-w-6xl items-center">
        <Link href="/" className="flex items-center gap-2">
          <Logo />
          <h1 className="font-headline text-xl font-bold tracking-tight">AI Fitness Buddy</h1>
        </Link>
      </div>
    </header>
  );
}
