'use server';

import { redirect } from 'next/navigation';
import type { Question } from './types';
import { saveResult } from './data';

export async function submitExam(
    theme: string,
    questions: Question[],
    answers: (string | null)[],
    startTime: number
) {
    const endTime = Date.now();
    const timeTaken = Math.round((endTime - startTime) / 1000); // in seconds

    let correctAnswers = 0;
    questions.forEach((q, index) => {
        if (q.correctAnswer === answers[index]) {
            correctAnswers++;
        }
    });

    const totalQuestions = questions.length;
    const score = Math.round((correctAnswers / totalQuestions) * 100);

    const result = {
        theme,
        score,
        totalQuestions,
        correctAnswers,
        incorrectAnswers: totalQuestions - correctAnswers,
        timeTaken,
        questions,
        userAnswers: answers,
    };
    
    const resultId = saveResult(result);

    redirect(`/results/${resultId}`);
}
