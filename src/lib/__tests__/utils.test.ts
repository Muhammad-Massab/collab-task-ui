import { cn, formatDate, formatDateTime, isOverdue } from '../utils';

describe('utils', () => {
  describe('cn', () => {
    it('merges class names correctly', () => {
      expect(cn('class1', 'class2')).toBe('class1 class2');
    });

    it('handles conditional classes', () => {
      expect(cn('class1', false && 'class2', 'class3')).toBe('class1 class3');
    });

    it('handles tailwind merge', () => {
      expect(cn('p-2 p-4')).toBe('p-4');
    });
  });

  describe('formatDate', () => {
    it('formats date string correctly', () => {
      const result = formatDate('2024-01-15');
      expect(result).toMatch(/Jan 15, 2024/);
    });

    it('formats Date object correctly', () => {
      const date = new Date('2024-01-15');
      const result = formatDate(date);
      expect(result).toMatch(/Jan 15, 2024/);
    });
  });

  describe('formatDateTime', () => {
    it('formats datetime string correctly', () => {
      const result = formatDateTime('2024-01-15T10:30:00Z');
      expect(result).toContain('Jan 15, 2024');
      // The time format can vary by locale, so just check that it contains time
      expect(result).toMatch(/\d{1,2}:\d{2}/);
    });
  });

  describe('isOverdue', () => {
    it('returns true for past dates', () => {
      const pastDate = '2020-01-01';
      expect(isOverdue(pastDate)).toBe(true);
    });

    it('returns false for future dates', () => {
      const futureDate = '2030-01-01';
      expect(isOverdue(futureDate)).toBe(false);
    });

    it('returns false for null/undefined dates', () => {
      expect(isOverdue(null)).toBe(false);
      expect(isOverdue(undefined)).toBe(false);
    });
  });
});
