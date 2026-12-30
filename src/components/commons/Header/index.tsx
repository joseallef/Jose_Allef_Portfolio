import Link from 'next/link';
import NavBar from '../NavBar';
import { ThemeToggle } from '../ThemeToggle';
import { MobileMenu } from './MobileMenu';

export default function Header() {
  return (
    <header className="sticky top-0 z-50 -mx-4 border-b border-border bg-background/95 px-4 backdrop-blur-md has-data-[open=true]:bg-background sm:-mx-6 sm:px-6 lg:mx-0 lg:px-0">
      <div className="flex h-16 items-center justify-between max-w-7xl mx-auto">
        <div className="flex items-center gap-2">
          <Link
            href="/"
            aria-label="JA, José Allef, página inicial"
            className="flex h-11 min-w-11 items-center rounded-sm text-2xl font-bold tracking-tighter focus-visible:outline-2 focus-visible:outline-ring"
          >
            JA
          </Link>
        </div>

        <nav aria-label="Menu principal" className="hidden md:flex items-center gap-6">
          <NavBar />
        </nav>

        <div className="flex items-center gap-1">
          <ThemeToggle />
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
