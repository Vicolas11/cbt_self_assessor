import { ThemeSelector } from '@/components/dashboard/ThemeSelector';
import { examThemes } from '@/lib/data';

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold font-headline tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground mt-2">Welcome back! Select a theme below to start a new exam.</p>
      </div>
      <section>
        <h2 className="text-2xl font-semibold font-headline tracking-tight">Select Your Challenge</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-4">
          {examThemes.map((theme) => (
            <ThemeSelector key={theme.name} theme={theme} />
          ))}
        </div>
      </section>
    </div>
  );
}
