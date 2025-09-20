import type { Book, BrainCircuit, Dna, Globe, Landmark, Palette, Zap } from 'lucide-react';
import type { ExamResult, User } from '@/lib/types';

export const examThemes = [
  { name: 'History', icon: 'Landmark', description: 'Test your knowledge of past events.' },
  { name: 'Science', icon: 'Dna', description: 'Explore the world of scientific discoveries.' },
  { name: 'Technology', icon: 'Zap', description: 'From microchips to machine learning.' },
  { name: 'Art', icon: 'Palette', description: 'Challenge your inner art critic.' },
  { name: 'Geography', icon: 'Globe', description: 'How well do you know our planet?' },
  { name: 'General Knowledge', icon: 'BrainCircuit', description: 'A mix of everything to test your wits.' },
];

export const mockHistory: ExamResult[] = [
  {
    id: '1',
    theme: 'History',
    score: 80,
    totalQuestions: 10,
    correctAnswers: 8,
    incorrectAnswers: 2,
    timeTaken: 300,
    date: '2023-10-27T10:00:00Z',
    questions: [],
    userAnswers: [],
  },
  {
    id: '2',
    theme: 'Science',
    score: 90,
    totalQuestions: 10,
    correctAnswers: 9,
    incorrectAnswers: 1,
    timeTaken: 250,
    date: '2023-10-26T14:30:00Z',
    questions: [],
    userAnswers: [],
  },
    {
    id: '3',
    theme: 'Technology',
    score: 70,
    totalQuestions: 10,
    correctAnswers: 7,
    incorrectAnswers: 3,
    timeTaken: 320,
    date: '2023-10-25T11:00:00Z',
    questions: [],
    userAnswers: [],
  },
];

export const mockLeaderboard: User[] = [
  { id: '1', name: 'Alice', avatarUrl: 'https://i.pravatar.cc/150?u=a042581f4e29026704d', score: 2450 },
  { id: '2', name: 'Bob', avatarUrl: 'https://i.pravatar.cc/150?u=a042581f4e29026704e', score: 2300 },
  { id: '3', name: 'Charlie', avatarUrl: 'https://i.pravatar.cc/150?u=a042581f4e29026704f', score: 2280 },
  { id: '4', name: 'Diana', avatarUrl: 'https://i.pravatar.cc/150?u=a042581f4e29026704g', score: 2100 },
  { id: '5', name: 'Eve', avatarUrl: 'https://i.pravatar.cc/150?u=a042581f4e29026704h', score: 1950 },
];

// In-memory store for exam results
const resultsStore = new Map<string, ExamResult>();

export const saveResult = (result: Omit<ExamResult, 'id' | 'date'>): string => {
  const id = (resultsStore.size + 1).toString();
  const date = new Date().toISOString();
  const newResult = { ...result, id, date };
  resultsStore.set(id, newResult);
  return id;
};

export const getResult = (id: string): ExamResult | undefined => {
  return resultsStore.get(id);
};
