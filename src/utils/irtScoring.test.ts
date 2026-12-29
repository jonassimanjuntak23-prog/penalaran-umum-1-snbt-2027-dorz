import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { ALL_QUESTIONS, QUESTION_SLIDES, TOTAL_QUESTIONS, TOTAL_SLIDES } from '../data/slides';
import { SLIDE_MOTIVATIONS } from '../data/motivations';
import { ChoiceKey } from '../types/exam';
import {
  IRT_MAX_SCORE,
  IRT_MIN_SCORE,
  estimateThetaEap,
  evaluateExamWithIrt,
  irt2plProbability,
} from './irtScoring';

test('question bank faithfully contains exact 30 numbered questions across 29 slides', () => {
  assert.equal(TOTAL_QUESTIONS, 30);
  assert.equal(TOTAL_SLIDES, 29);

  const numbers = ALL_QUESTIONS.map((q) => q.number);
  const expected = Array.from({ length: 30 }, (_, i) => i + 1);
  assert.deepEqual(numbers, expected);

  // Verify Q24 and Q25 share a single grouped slide with original PDF graphic
  const groupedSlide = QUESTION_SLIDES.find((s) => s.questions.some((q) => q.number === 24));
  assert.ok(groupedSlide, 'Slide containing Q24 must exist');
  assert.equal(groupedSlide.groupType, 'shared-stimulus');
  assert.deepEqual(
    groupedSlide.questions.map((q) => q.number),
    [24, 25],
  );
  assert.equal(groupedSlide.stimulus?.type, 'image');
  assert.equal(groupedSlide.stimulus?.image?.src, '/stimuli/q24_25_grafik.png');

  // Verify all image stimulus files exist in public/
  for (const slide of QUESTION_SLIDES) {
    if (slide.stimulus?.image) {
      const diskPath = path.resolve(process.cwd(), 'public', slide.stimulus.image.src.replace(/^\//, ''));
      assert.equal(fs.existsSync(diskPath), true, `Missing stimulus asset: ${diskPath}`);
    }
  }
});

test('every question has 5 options and complete 6-part explanation', () => {
  for (const q of ALL_QUESTIONS) {
    assert.equal(q.choices.length, 5, `Q${q.number} should have 5 options`);
    assert.deepEqual(
      q.choices.map((c) => c.key),
      ['A', 'B', 'C', 'D', 'E'],
    );
    assert.equal(q.explanation.answerKey, q.correctAnswer, `Q${q.number} answer key mismatch`);
    assert.ok(q.explanation.concept.length > 5);
    assert.ok(q.explanation.formal.length > 20);
    assert.ok(q.explanation.fastTrick.length > 10);
    assert.ok(q.explanation.conclusionAndTips.length > 10);
    for (const k of ['A', 'B', 'C', 'D', 'E'] as ChoiceKey[]) {
      assert.ok(q.explanation.wrongOptions[k].length > 5, `Q${q.number} missing option ${k} rationale`);
    }
  }
});

test('all 29 slides have unique header and footer motivations', () => {
  assert.equal(SLIDE_MOTIVATIONS.length, 29);
  const headers = new Set(SLIDE_MOTIVATIONS.map((m) => m.header));
  const footers = new Set(SLIDE_MOTIVATIONS.map((m) => m.footer));
  assert.equal(headers.size, 29);
  assert.equal(footers.size, 29);
});

test('irt2plProbability stays strictly inside (0, 1) and increases with theta', () => {
  const low = irt2plProbability(-2, 1.2, 0);
  const mid = irt2plProbability(0, 1.2, 0);
  const high = irt2plProbability(2, 1.2, 0);
  assert.ok(low > 0 && low < mid && mid < high && high < 1);
  assert.equal(Number(mid.toFixed(4)), 0.5);
});

test('evaluateExamWithIrt handles all-blank, all-wrong, all-correct, and partial answers within 200..800', () => {
  const blankRes = evaluateExamWithIrt(ALL_QUESTIONS, {}, 'tryout', 60);
  assert.equal(blankRes.irtScore, IRT_MIN_SCORE);
  assert.equal(blankRes.correctCount, 0);
  assert.equal(blankRes.wrongCount, 0);
  assert.equal(blankRes.blankCount, 30);
  assert.equal(Number.isNaN(blankRes.irtScore), false);

  const wrongAnswers: Record<number, ChoiceKey> = {};
  const correctAnswers: Record<number, ChoiceKey> = {};
  const halfAnswers: Record<number, ChoiceKey> = {};

  ALL_QUESTIONS.forEach((q, idx) => {
    correctAnswers[q.id] = q.correctAnswer;
    wrongAnswers[q.id] = q.correctAnswer === 'A' ? 'B' : 'A';
    if (idx < 15) halfAnswers[q.id] = q.correctAnswer;
    else if (idx < 25) halfAnswers[q.id] = q.correctAnswer === 'A' ? 'B' : 'A';
  });

  const wrongRes = evaluateExamWithIrt(ALL_QUESTIONS, wrongAnswers, 'tryout', 300);
  assert.equal(wrongRes.irtScore, IRT_MIN_SCORE);
  assert.equal(wrongRes.wrongCount, 30);

  const perfectRes = evaluateExamWithIrt(ALL_QUESTIONS, correctAnswers, 'tryout', 1200);
  assert.equal(perfectRes.irtScore, IRT_MAX_SCORE);
  assert.equal(perfectRes.correctCount, 30);
  assert.equal(perfectRes.accuracyPercent, 100);

  const halfRes = evaluateExamWithIrt(ALL_QUESTIONS, halfAnswers, 'tryout', 900);
  assert.ok(halfRes.irtScore > IRT_MIN_SCORE && halfRes.irtScore < IRT_MAX_SCORE);
  assert.equal(halfRes.correctCount, 15);
  assert.equal(halfRes.wrongCount, 10);
  assert.equal(halfRes.blankCount, 5);
  assert.equal(halfRes.accuracyPercent, 50);
  assert.equal(halfRes.topicBreakdown.length, 6);
  const sumDomainTotals = halfRes.topicBreakdown.reduce((acc, item) => acc + item.total, 0);
  assert.equal(sumDomainTotals, 30);

  // Harder items answered correctly yield higher theta than easier items answered correctly
  const easyOnly: Record<number, ChoiceKey> = {};
  const hardOnly: Record<number, ChoiceKey> = {};
  const sortedByDiff = [...ALL_QUESTIONS].sort((a, b) => a.irt.b - b.irt.b);
  sortedByDiff.slice(0, 10).forEach((q) => {
    easyOnly[q.id] = q.correctAnswer;
  });
  sortedByDiff.slice(-10).forEach((q) => {
    hardOnly[q.id] = q.correctAnswer;
  });
  const easyTheta = estimateThetaEap(
    ALL_QUESTIONS.map((q) => ({ isCorrect: Boolean(easyOnly[q.id]), a: q.irt.a, b: q.irt.b })),
  );
  const hardTheta = estimateThetaEap(
    ALL_QUESTIONS.map((q) => ({ isCorrect: Boolean(hardOnly[q.id]), a: q.irt.a, b: q.irt.b })),
  );
  assert.ok(hardTheta > easyTheta, 'Solving harder items should yield higher IRT theta');
});
