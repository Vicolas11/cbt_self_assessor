import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight, BrainCircuit, Dna, Globe, Landmark, Palette, Zap } from 'lucide-react';
import Link from 'next/link';

type Theme = {
  name: string;
  icon: string;
  description: string;
};

const iconComponents: { [key: string]: React.ElementType } = {
  Landmark,
  Dna,
  Zap,
  Palette,
  Globe,
  BrainCircuit,
};

export function ThemeSelector({ theme }: { theme: Theme }) {
  const IconComponent = iconComponents[theme.icon] || BrainCircuit;
  const encodedTheme = encodeURIComponent(theme.name);

  return (
    <Link href={`/exam/${encodedTheme}`}>
      <Card className="group hover:border-primary transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
        <CardHeader>
          <div className="flex justify-between items-start">
            <div className="p-3 bg-primary/10 rounded-lg">
              <IconComponent className="h-8 w-8 text-primary" />
            </div>
            <ArrowRight className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors duration-300" />
          </div>
          <CardTitle className="pt-4 font-headline">{theme.name}</CardTitle>
          <CardDescription>{theme.description}</CardDescription>
        </CardHeader>
      </Card>
    </Link>
  );
}
