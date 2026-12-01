import { LucideIcon, ArrowRight } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';

interface PortalCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  image: string;
  gradient: string;
  glowColor: 'primary' | 'accent';
  onClick: () => void;
}

export default function PortalCard({
  title,
  description,
  icon: Icon,
  image,
  gradient,
  glowColor,
  onClick,
}: PortalCardProps) {
  const glowClass = glowColor === 'primary' ? 'from-primary to-accent' : 'from-accent to-primary';
  const iconGlowClass = glowColor === 'primary' ? 'bg-primary/30' : 'bg-accent/30';

  return (
    <Card 
      className="group relative overflow-hidden border-primary/20 bg-card/50 backdrop-blur-sm hover:border-primary/40 transition-all duration-300 hover:shadow-2xl hover:shadow-primary/10 cursor-pointer h-full flex flex-col"
      onClick={onClick}
    >
      <div className={`absolute inset-0 bg-gradient-to-br ${gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
      <div className={`absolute -inset-1 bg-gradient-to-r ${glowClass} opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-300`} />
      
      <CardHeader className="relative z-10 pb-4 flex-1">
        <div className="flex items-center justify-between mb-4">
          <div className="relative">
            <Icon className="h-8 w-8 text-primary group-hover:text-accent transition-colors duration-300" strokeWidth={2} />
            <div className={`absolute inset-0 ${iconGlowClass} blur-md rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
          </div>
          <div className="w-16 h-16 rounded-lg overflow-hidden border border-primary/20 group-hover:border-accent/40 transition-colors duration-300 flex-shrink-0">
            <img
              src={image}
              alt={title}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
            />
          </div>
        </div>
        <CardTitle className="text-xl font-bold group-hover:text-accent transition-colors duration-300">
          {title}
        </CardTitle>
        <CardDescription className="text-muted-foreground">
          {description}
        </CardDescription>
      </CardHeader>
      
      <CardContent className="relative z-10 pt-0">
        <Button
          className="w-full bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 shadow-lg shadow-primary/20 group-hover:shadow-accent/30 transition-all duration-300"
        >
          Enter Portal
          <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform duration-300" />
        </Button>
      </CardContent>
    </Card>
  );
}
