import { describe, it, expect, beforeEach, vi } from 'vitest';
import * as expenseService from '@/server/services/expenseService';
import * as localStorage from '@/server/storage/localStorage';
import type { ExpenseInput } from '@/models/Expense';

vi.mock('@/server/storage/localStorage');

describe('expenseService', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(localStorage.getExpenses).mockReturnValue([]);
    vi.mocked(localStorage.getCategories).mockReturnValue([
      { id: 'cat-1', name: 'Yemek', createdAt: '2025-10-01T00:00:00Z' },
    ]);
  });

  describe('create', () => {
    it('should create expense with valid data', () => {
      const input: ExpenseInput = {
        amount: 150,
        date: '2025-10-02',
        categoryId: 'cat-1',
        description: 'Öğle yemeği',
      };

      const expense = expenseService.create(input);

      expect(expense.id).toBeDefined();
      expect(expense.amount).toBe(150);
      expect(expense.categoryId).toBe('cat-1');
      expect(expense.description).toBe('Öğle yemeği');
      expect(localStorage.setExpenses).toHaveBeenCalled();
    });

    it('should accept zero amount', () => {
      const input: ExpenseInput = {
        amount: 0,
        date: '2025-10-02',
        categoryId: 'cat-1',
        description: 'Test',
      };

      const expense = expenseService.create(input);
      expect(expense.amount).toBe(0);
    });

    it('should accept negative amount', () => {
      const input: ExpenseInput = {
        amount: -50,
        date: '2025-10-02',
        categoryId: 'cat-1',
        description: 'Refund',
      };

      const expense = expenseService.create(input);
      expect(expense.amount).toBe(-50);
    });

    it('should reject invalid categoryId', () => {
      const input: ExpenseInput = {
        amount: 100,
        date: '2025-10-02',
        categoryId: 'invalid-id',
        description: 'Test',
      };

      expect(() => expenseService.create(input)).toThrow('Category not found');
    });

    it('should reject empty description', () => {
      const input: ExpenseInput = {
        amount: 100,
        date: '2025-10-02',
        categoryId: 'cat-1',
        description: '',
      };

      expect(() => expenseService.create(input)).toThrow('Invalid input');
    });
  });

  describe('getAll', () => {
    it('should return expenses sorted by amount descending', () => {
      vi.mocked(localStorage.getExpenses).mockReturnValue([
        { id: '1', amount: 50, date: '2025-10-01', categoryId: 'cat-1', description: 'A', createdAt: '2025-10-01T00:00:00Z', updatedAt: '2025-10-01T00:00:00Z' },
        { id: '2', amount: 200, date: '2025-10-02', categoryId: 'cat-1', description: 'B', createdAt: '2025-10-02T00:00:00Z', updatedAt: '2025-10-02T00:00:00Z' },
        { id: '3', amount: 100, date: '2025-10-03', categoryId: 'cat-1', description: 'C', createdAt: '2025-10-03T00:00:00Z', updatedAt: '2025-10-03T00:00:00Z' },
      ]);

      const expenses = expenseService.getAll();

      expect(expenses).toHaveLength(3);
      expect(expenses[0].amount).toBe(200);
      expect(expenses[1].amount).toBe(100);
      expect(expenses[2].amount).toBe(50);
    });

    it('should respect limit parameter', () => {
      const mockExpenses = Array.from({ length: 15 }, (_, i) => ({
        id: `${i}`,
        amount: i * 10,
        date: '2025-10-01',
        categoryId: 'cat-1',
        description: `Expense ${i}`,
        createdAt: '2025-10-01T00:00:00Z',
        updatedAt: '2025-10-01T00:00:00Z',
      }));
      vi.mocked(localStorage.getExpenses).mockReturnValue(mockExpenses);

      const expenses = expenseService.getAll({ limit: 10 });

      expect(expenses).toHaveLength(10);
    });
  });

  describe('delete', () => {
    it('should delete expense by id', () => {
      vi.mocked(localStorage.getExpenses).mockReturnValue([
        { id: '1', amount: 100, date: '2025-10-01', categoryId: 'cat-1', description: 'A', createdAt: '2025-10-01T00:00:00Z', updatedAt: '2025-10-01T00:00:00Z' },
        { id: '2', amount: 200, date: '2025-10-02', categoryId: 'cat-1', description: 'B', createdAt: '2025-10-02T00:00:00Z', updatedAt: '2025-10-02T00:00:00Z' },
      ]);

      const result = expenseService.deleteExpense('1');

      expect(result).toBe(true);
      expect(localStorage.setExpenses).toHaveBeenCalledWith(
        expect.arrayContaining([
          expect.objectContaining({ id: '2' }),
        ])
      );
    });
  });

  describe('getMonthlyTotal', () => {
    it('should calculate monthly total', () => {
      vi.mocked(localStorage.getExpenses).mockReturnValue([
        { id: '1', amount: 150, date: '2025-10-05', categoryId: 'cat-1', description: 'A', createdAt: '2025-10-01T00:00:00Z', updatedAt: '2025-10-01T00:00:00Z' },
        { id: '2', amount: 200, date: '2025-10-10', categoryId: 'cat-1', description: 'B', createdAt: '2025-10-02T00:00:00Z', updatedAt: '2025-10-02T00:00:00Z' },
        { id: '3', amount: 100, date: '2025-09-15', categoryId: 'cat-1', description: 'C', createdAt: '2025-09-01T00:00:00Z', updatedAt: '2025-09-01T00:00:00Z' },
      ]);

      const total = expenseService.getMonthlyTotal(2025, 10);

      expect(total).toBe(350); // 150 + 200
    });
  });
});
