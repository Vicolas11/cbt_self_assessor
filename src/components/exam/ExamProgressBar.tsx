'use client';

import { Progress } from '@/components/ui/progress';

export function ExamProgressBar({ value }: { value: number }) {
  return (
    <div className="w-full">
      <Progress value={value} />
    </div>
  );
}
