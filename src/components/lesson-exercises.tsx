'use client';

import { useState } from 'react';
import { isCorrect, parseAnswer } from '@/lib/exercises';
import type { Exercise } from '@/lib/types';
import { useProgress } from '@/components/progress-provider';

type Feedback = { kind: 'correct' | 'incorrect' | 'error'; message: string };

type LessonExercisesProps = {
  lessonId: string;
  exercises: Exercise[];
};

export function LessonExercises({ lessonId, exercises }: LessonExercisesProps) {
  const { store } = useProgress();
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [feedback, setFeedback] = useState<Record<string, Feedback>>({});
  const [hints, setHints] = useState<Record<string, boolean>>({});

  const changeAnswer = (exerciseId: string, value: string) => {
    setAnswers(current => ({ ...current, [exerciseId]: value }));
    setFeedback(current => {
      const next = { ...current };
      delete next[exerciseId];
      return next;
    });
  };

  const submit = (exercise: Exercise) => {
    try {
      const correct = isCorrect(exercise, parseAnswer(exercise, answers[exercise.exerciseId] ?? ''));
      store.answer(lessonId, exercise.exerciseId, exercise.revision, correct);
      setFeedback(current => ({
        ...current,
        [exercise.exerciseId]: {
          kind: correct ? 'correct' : 'incorrect',
          message: correct ? '回答正确。' : '暂时不对。可以对照解析，再修改答案重试。',
        },
      }));
    } catch (error) {
      setFeedback(current => ({ ...current, [exercise.exerciseId]: { kind: 'error', message: error instanceof Error ? error.message : '答案无法提交。' } }));
    }
  };

  return (
    <section className="exercise-list" aria-label="练习">
      {exercises.map((exercise, index) => (
        <article className="exercise" key={exercise.exerciseId}>
          <h3>练习 {index + 1}</h3>
          <p id={`${exercise.exerciseId}-prompt`}>{exercise.prompt}</p>
          {exercise.type === 'single-choice' ? (
            <div className="choices" role="radiogroup" aria-labelledby={`${exercise.exerciseId}-prompt`}>
              {exercise.options.map(option => (
                <label className="choice" key={option.id}>
                  <input
                    checked={answers[exercise.exerciseId] === option.id}
                    name={exercise.exerciseId}
                    onChange={() => changeAnswer(exercise.exerciseId, option.id)}
                    type="radio"
                    value={option.id}
                  />
                  {option.text}
                </label>
              ))}
            </div>
          ) : exercise.type === 'value' ? (
            <input
              className="answer-input"
              aria-labelledby={`${exercise.exerciseId}-prompt`}
              onChange={event => changeAnswer(exercise.exerciseId, event.target.value)}
              placeholder={exercise.valueKind === 'integer-array' ? '例如：[1, 2, 3]' : '输入数值'}
              value={answers[exercise.exerciseId] ?? ''}
            />
          ) : (
            <p className="meta">此题型的交互界面尚在建设中。</p>
          )}
          <button className="button" onClick={() => submit(exercise)} type="button">提交答案</button>
          <button className="button" aria-expanded={!!hints[exercise.exerciseId]} aria-controls={`${exercise.exerciseId}-hint`} onClick={() => setHints(current => ({ ...current, [exercise.exerciseId]: !current[exercise.exerciseId] }))} type="button">查看提示</button>
          <p id={`${exercise.exerciseId}-hint`} className="exercise-hint" hidden={!hints[exercise.exerciseId]}>{exercise.hint}</p>
          {feedback[exercise.exerciseId] && (
            <div role="status" aria-atomic="true" className={`feedback ${feedback[exercise.exerciseId].kind}`}>
              <p><strong>{feedback[exercise.exerciseId].message}</strong></p>
              {feedback[exercise.exerciseId].kind !== 'error' && (
                <div className="exercise-explanation">
                  <p><strong>解析</strong></p>
                  {exercise.explanation.split('\n').filter(Boolean).map((paragraph, paragraphIndex) => <p key={paragraphIndex}>{paragraph}</p>)}
                </div>
              )}
            </div>
          )}
        </article>
      ))}
    </section>
  );
}
