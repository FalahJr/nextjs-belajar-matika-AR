import { describe, expect, it } from 'vitest'
import { PRACTICE_QUESTIONS as Q } from '../data/practiceQuestions'
import type { PracticeShortQuestion } from '../types/quiz'
import {
  INITIAL_PRACTICE_STATE,
  advancePractice,
  answerPractice,
  isPracticeCorrect,
  isPracticeFinished,
  summarizePractice,
  validatePracticeQuestions,
} from './practice'
import { isShortAnswerCorrect, parseNumbers } from './shortAnswer'
import { SHORT_QUESTIONS } from './__fixtures__/shortQuestions'

const short = (id: string) => {
  const q = SHORT_QUESTIONS.find((x) => x.id === id)
  if (!q) throw new Error(`soal isian ${id} tidak ditemukan`)
  return q satisfies PracticeShortQuestion
}

describe('data latihan soal', () => {
  it('valid: 35 soal pilihan ganda, Level 1 (10), Level 2 (15), Level 3 (10)', () => {
    expect(validatePracticeQuestions(Q)).toEqual([])
    expect(Q).toHaveLength(35)
    expect(Q.filter((q) => q.level === 'LOTS' && q.kind === 'choice')).toHaveLength(10)
    expect(Q.filter((q) => q.level === 'MOTS' && q.kind === 'choice')).toHaveLength(15)
    expect(Q.filter((q) => q.level === 'HOTS' && q.kind === 'choice')).toHaveLength(10)
  })

  it('kunci pilihan ganda sesuai docx', () => {
    const keys = Q.flatMap((q) => (q.kind === 'choice' ? [q.correctAnswer] : [])).join('')
    // Level 1: B C A D B C A D B C — Level 2: a c b c b c a b c c d c c d d — Level 3: B A B B B C A C A A
    expect(keys).toBe('BCADBCADBC' + 'ACBCBCABCCDCCDD' + 'BABBBCACAA')
  })

  it('validator: soal isian contoh valid, data rusak terdeteksi', () => {
    expect(validatePracticeQuestions(SHORT_QUESTIONS)).toEqual([])
    const noRule = { ...short('latihan-1-1'), accept: {} }
    expect(validatePracticeQuestions([noRule]).length).toBeGreaterThan(0)
    expect(validatePracticeQuestions([Q[0], Q[0]]).length).toBeGreaterThan(0)
  })
})

describe('parseNumbers', () => {
  it('membaca pecahan, campuran, desimal (koma/titik), dan bilangan bulat', () => {
    expect(parseNumbers('5 3/4 kg').map((t) => t.kind)).toEqual(['mixed'])
    expect(parseNumbers('3/4').map((t) => t.kind)).toEqual(['fraction'])
    expect(parseNumbers('0,25 dan 0.5').map((t) => t.kind)).toEqual(['decimal', 'decimal'])
    expect(parseNumbers('40%').map((t) => t.kind)).toEqual(['integer'])
    expect(parseNumbers('tidak ada angka')).toEqual([])
  })

  it('mengabaikan penyebut nol', () => {
    expect(parseNumbers('3/0')).toEqual([])
  })
})

describe('isShortAnswerCorrect (soal isian contoh)', () => {
  const cases: [id: string, right: string[], wrong: string[]][] = [
    ['latihan-1-1', ['1/8', ' 1 / 8 ', '1/8 bagian', '2/16'], ['0,125', '8/1', '1/7', '']],
    [
      'latihan-1-2',
      ['Salah', 'Pendapat Putu salah', 'tidak benar', 'Bagian Putu dan Karel sama banyak'],
      ['Putu benar', 'benar', 'tidak sama banyak', 'Putu tidak salah', ''],
    ],
    ['latihan-1-3', ['5/8', '5/8 bagian', '10/16'], ['5/16', '3/8', '0']],
    ['latihan-1-4', ['5 3/4', '5  3/4 donat'], ['23/4', '5,75', '5 1/4', '3/4']],
    ['latihan-1-5', ['3 1/2', '3 1/2 m', 'lompatan kedua', 'Kedua', 'ke-2', '7/2'], ['2 7/8', 'ketiga', 'lompatan ketiga']],
    ['latihan-1-6', ['3 3/4', '3 3/4 kg', '15/4', '3,75'], ['3 1/4', '4', '3 3/8']],
    [
      'latihan-1-7',
      ['0,3 dan 0,25', 'a. 0,3  b. 0,25', '0.3 0.25', '0,30; 0,250'],
      ['0,3', '0,25', '3/10 dan 25/100', '0,25 dan 0,3', '0,3 dan 0,25 dan 1'],
    ],
    ['latihan-1-8', ['0,75', '0,75 kg', '0.75', '3/4'], ['0,7', '75', '0,5']],
    ['latihan-1-9', ['2,75', '2,75 kg', '2.75', '2 3/4'], ['2,7', '3,75', '275']],
    ['latihan-1-10', ['40', '40%', '40 %', '40 siswa'], ['4', '40/100 siswa 4', '0,4', '400']],
  ]

  it.each(cases)('%s', (id, right, wrong) => {
    const q = short(id)
    for (const input of right) expect(isShortAnswerCorrect(q, input), `benar: "${input}"`).toBe(true)
    for (const input of wrong) expect(isShortAnswerCorrect(q, input), `salah: "${input}"`).toBe(false)
  })
})

describe('sesi latihan', () => {
  it('menolak jawaban kosong, ganda, dan untuk soal yang bukan soal aktif', () => {
    expect(answerPractice(INITIAL_PRACTICE_STATE, Q, Q[0].id, '   ')).toBe(INITIAL_PRACTICE_STATE)
    expect(answerPractice(INITIAL_PRACTICE_STATE, Q, Q[5].id, 'B')).toBe(INITIAL_PRACTICE_STATE)
    const s = answerPractice(INITIAL_PRACTICE_STATE, Q, Q[0].id, 'B')
    expect(answerPractice(s, Q, Q[0].id, 'A')).toBe(s)
    expect(s.answers[Q[0].id]).toBe('B')
  })

  it('tidak bisa lanjut sebelum soal dijawab', () => {
    expect(advancePractice(INITIAL_PRACTICE_STATE, Q)).toBe(INITIAL_PRACTICE_STATE)
  })

  it('menyelesaikan 35 soal dan menghitung nilai', () => {
    let s = INITIAL_PRACTICE_STATE
    Q.forEach((q, i) => {
      expect(isPracticeFinished(s, Q)).toBe(false)
      const right = q.kind === 'choice' ? q.correctAnswer : q.answer
      const wrong = q.kind === 'choice' ? (q.correctAnswer === 'A' ? 'B' : 'A') : 'jawaban ngawur'
      s = answerPractice(s, Q, q.id, i < 20 ? right : wrong)
      s = advancePractice(s, Q)
    })
    expect(isPracticeFinished(s, Q)).toBe(true)
    expect(summarizePractice(Q, s.answers)).toEqual({ correct: 20, total: 35, score: 57 })
  })

  it('kunci jawaban yang tampil (answer) selalu diterima pemeriksa', () => {
    for (const q of SHORT_QUESTIONS) {
      expect(isPracticeCorrect(q, q.answer), q.id).toBe(true)
    }
  })

  it('soal belum dijawab dihitung salah', () => {
    expect(summarizePractice(Q, {})).toEqual({ correct: 0, total: 35, score: 0 })
  })
})
