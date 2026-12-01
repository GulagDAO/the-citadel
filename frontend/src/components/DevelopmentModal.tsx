import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from './ui/dialog';
import { Construction } from 'lucide-react';

interface DevelopmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  portalName: string;
}

export default function DevelopmentModal({ isOpen, onClose, portalName }: DevelopmentModalProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md border-primary/20 bg-card/95 backdrop-blur-sm">
        <DialogHeader>
          <div className="flex items-center justify-center mb-4">
            <div className="relative">
              <Construction className="h-16 w-16 text-accent" strokeWidth={1.5} />
              <div className="absolute inset-0 bg-accent/30 blur-xl rounded-full animate-pulse" />
            </div>
          </div>
          <DialogTitle className="text-center text-2xl">
            {portalName}
          </DialogTitle>
          <DialogDescription className="text-center text-base pt-4">
            Waiting for future development.
          </DialogDescription>
        </DialogHeader>
        <div className="mt-4 p-4 rounded-lg bg-primary/5 border border-primary/10">
          <p className="text-sm text-muted-foreground text-center">
            This portal is currently under construction. Check back soon for updates as we continue building the Citadel ecosystem.
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
}
