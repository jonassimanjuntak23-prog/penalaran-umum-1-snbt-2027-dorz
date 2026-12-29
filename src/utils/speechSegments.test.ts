import test from 'node:test';
import assert from 'node:assert/strict';
import { QUESTION_SLIDES } from '../data/slides';
import { formatCountdown, formatDurationText } from './formatters';
import {
  buildSlideExplanationSpeechText,
  buildSlideQuestionSpeechText,
  splitBilingualSegments,
} from './speechSegments';

test('splitBilingualSegments detects Indonesian and English segments accurately', () => {
  const segments = splitBilingualSegments(
    'Penggunaan smartphone melepas blue light sehingga mengganggu waktu tidur.',
  );
  assert.ok(segments.some((s) => s.lang === 'id-ID'));
  assert.ok(segments.some((s) => s.lang === 'en-US' && s.text.toLowerCase() === 'smartphone'));
  assert.ok(segments.some((s) => s.lang === 'en-US' && s.text.toLowerCase() === 'blue light'));
});

test('question speech text includes all choices and never leaks answer key', () => {
  const slide1 = QUESTION_SLIDES[0];
  const text = buildSlideQuestionSpeechText(slide1);
  assert.ok(text.includes('Soal nomor 1'));
  assert.ok(text.includes('A.'));
  assert.ok(text.includes('D.'));
  assert.equal(text.toLowerCase().includes('kunci jawaban'), false);
});

test('explanation speech text covers formal and fast trick for shared slide Q24-25', () => {
  const groupedSlide = QUESTION_SLIDES.find((s) => s.questions.length === 2);
  assert.ok(groupedSlide);
  const expText = buildSlideExplanationSpeechText(groupedSlide);
  assert.ok(expText.includes('Pembahasan soal nomor 24'));
  assert.ok(expText.includes('Pembahasan soal nomor 25'));
  assert.ok(expText.includes('Cara cepat'));
});

test('countdown and duration formatters handle edge values safely', () => {
  assert.equal(formatCountdown(1800), '30:00');
  assert.equal(formatCountdown(65), '01:05');
  assert.equal(formatCountdown(-10), '00:00');
  assert.equal(formatCountdown(3661), '01:01:01');
  assert.equal(formatDurationText(120), '2 menit');
  assert.equal(formatDurationText(125), '2 menit 5 detik');
  assert.equal(formatDurationText(45), '45 detik');
});
