import { ThemeToggle } from './ThemeToggle';

export function Nav() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/80 backdrop-blur-sm">
      <div className="container mx-auto flex h-14 max-w-4xl items-center justify-between px-4">
        <a
          href="/"
          className="font-mono text-sm font-semibold tracking-tight text-foreground hover:text-accent transition-colors"
        >
          akshaysth
        </a>
        <nav className="flex items-center gap-1">
          <a
            href="/blog"
            className="px-3 py-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            Blog
          </a>
          <a
            href="/tools"
            className="px-3 py-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            Tools
          </a>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}
