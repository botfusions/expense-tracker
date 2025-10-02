import { describe, it, expect, beforeEach, vi } from 'vitest';
import { getExpenses, setExpenses, getCategories, setCategories } from '@/server/storage/localStorage';
import type Expense from '@/models/Expense';
import type Category from '@/models/Category';

// Mock localStorage
const localStorageMock = (() => {
  let store: Record<string, string> = {};

  return {
    getItem: (key: string) => store[key] || null,
    setItem: (key: string, value: string) => {
      store[key] = value;
    },
    clear: () => {
      store = {};
    },
    removeItem: (key: string) => {
      delete store[key];
    },
  };
})();

global.localStorage = localStorageMock as Storage;

describe('localStorage wrapper', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  describe('getExpenses', () => {
    it('should return empty array when no expenses stored', () => {
      const expenses = getExpenses();
      expect(expenses).toEqual([]);
    });

    it('should return expenses array from storage', () => {
      const mockExpenses: Expense[] = [
        {
          id: '123',
          amount: 150,
          date: '2025-10-02',
          categoryId: '456',
          description: 'Test expense',
          createdAt: '2025-10-02T10:00:00Z',
          updatedAt: '2025-10-02T10:00:00Z',
        },
      ];
      localStorage.setItem('expenses', JSON.stringify(mockExpenses));

      const expenses = getExpenses();
      expect(expenses).toEqual(mockExpenses);
    });

    it('should handle malformed JSON gracefully', () => {
      localStorage.setItem('expenses', '{invalid json}');
      const expenses = getExpenses();
      expect(expenses).toEqual([]);
    });
  });

  describe('setExpenses', () => {
    it('should save expenses array to storage', () => {
      const mockExpenses: Expense[] = [
        {
          id: '789',
          amount: 200,
          date: '2025-10-02',
          categoryId: '456',
          description: 'Another expense',
          createdAt: '2025-10-02T11:00:00Z',
          updatedAt: '2025-10-02T11:00:00Z',
        },
      ];

      setExpenses(mockExpenses);

      const stored = localStorage.getItem('expenses');
      expect(stored).toBe(JSON.stringify(mockExpenses));
    });

    it('should overwrite existing expenses', () => {
      const first: Expense[] = [
        {
          id: '1',
          amount: 100,
          date: '2025-10-01',
          categoryId: '2',
          description: 'First',
          createdAt: '2025-10-01T10:00:00Z',
          updatedAt: '2025-10-01T10:00:00Z',
        },
      ];
      const second: Expense[] = [
        {
          id: '3',
          amount: 300,
          date: '2025-10-02',
          categoryId: '4',
          description: 'Second',
          createdAt: '2025-10-02T10:00:00Z',
          updatedAt: '2025-10-02T10:00:00Z',
        },
      ];

      setExpenses(first);
      setExpenses(second);

      const expenses = getExpenses();
      expect(expenses).toEqual(second);
    });
  });

  describe('getCategories', () => {
    it('should return empty array when no categories stored', () => {
      const categories = getCategories();
      expect(categories).toEqual([]);
    });

    it('should return categories array from storage', () => {
      const mockCategories: Category[] = [
        {
          id: '456',
          name: 'Yemek',
          createdAt: '2025-10-02T09:00:00Z',
        },
      ];
      localStorage.setItem('categories', JSON.stringify(mockCategories));

      const categories = getCategories();
      expect(categories).toEqual(mockCategories);
    });

    it('should handle malformed JSON gracefully', () => {
      localStorage.setItem('categories', 'not json');
      const categories = getCategories();
      expect(categories).toEqual([]);
    });
  });

  describe('setCategories', () => {
    it('should save categories array to storage', () => {
      const mockCategories: Category[] = [
        {
          id: '999',
          name: 'Ulaşım',
          createdAt: '2025-10-02T12:00:00Z',
        },
      ];

      setCategories(mockCategories);

      const stored = localStorage.getItem('categories');
      expect(stored).toBe(JSON.stringify(mockCategories));
    });

    it('should overwrite existing categories', () => {
      const first: Category[] = [{ id: '1', name: 'First', createdAt: '2025-10-01T10:00:00Z' }];
      const second: Category[] = [{ id: '2', name: 'Second', createdAt: '2025-10-02T10:00:00Z' }];

      setCategories(first);
      setCategories(second);

      const categories = getCategories();
      expect(categories).toEqual(second);
    });
  });
});
