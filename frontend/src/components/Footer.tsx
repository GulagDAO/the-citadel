import { Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-primary/20 bg-card/30 backdrop-blur-sm mt-auto">
      <div className="container mx-auto px-4 py-6">
        <div className="flex flex-col md:flex-row items-center justify-center gap-2 text-sm text-muted-foreground">
          <span>© 2025. Built with</span>
          <Heart className="h-4 w-4 text-accent fill-accent animate-pulse" />
          <span>using</span>
          <a
            href="https://caffeine.ai"
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent hover:text-accent/80 font-medium transition-colors underline decoration-accent/30 hover:decoration-accent/60"
          >
            caffeine.ai
          </a>
        </div>
      </div>
    </footer>
  );
}
