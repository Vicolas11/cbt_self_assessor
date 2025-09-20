import type { ExamResult } from '@/lib/types';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Eye } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { format } from 'date-fns';

function getScoreBadgeVariant(score: number): 'default' | 'destructive' | 'secondary' {
  if (score >= 70) return 'default';
  if (score >= 40) return 'secondary';
  return 'destructive';
}

export function HistoryTable({ history }: { history: ExamResult[] }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Your Past Exams</CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Theme</TableHead>
              <TableHead>Date</TableHead>
              <TableHead className="text-center">Score</TableHead>
              <TableHead className="text-center">Time Taken</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {history.map((item) => (
              <TableRow key={item.id}>
                <TableCell className="font-medium">{item.theme}</TableCell>
                <TableCell>{format(new Date(item.date), 'PPP')}</TableCell>
                <TableCell className="text-center">
                  <Badge variant={getScoreBadgeVariant(item.score)} className="bg-primary">{item.score}%</Badge>
                </TableCell>
                <TableCell className="text-center">{Math.floor(item.timeTaken / 60)}m {item.timeTaken % 60}s</TableCell>
                <TableCell className="text-right">
                  <Button variant="ghost" size="icon" disabled>
                    <Eye className="h-4 w-4" />
                    <span className="sr-only">View Details</span>
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
