/**
 * Scenario 3: Harcama Silme (Delete Expense)
 *
 * Given: Dashboard'da 5 harcama mevcut, toplam: 500 TL
 * When: Kullanıcı 200 TL'lik harcamayı siler
 * Then: Harcama listeden kaldırılır, aylık toplam 300 TL'ye güncellenir, LocalStorage güncellenir
 */

import { describe, it, expect, beforeEach } from 'vitest';
import * as categoryService from '@/server/services/categoryService';
import * as expenseService from '@/server/services/expenseService';

describe('Quickstart Scenario 3: Delete Expense', () => {
  beforeEach(() => {
    // Clear localStorage before each test
    if (typeof localStorage !== 'undefined') {
      localStorage.clear();
    }
  });

  it('should delete expense, update list, and recalculate monthly total', () => {
    // Setup: Create category and 5 expenses totaling 500 TL
    const category = categoryService.create('Genel');
    const today = new Date().toISOString().split('T')[0];

    const amounts = [100, 200, 50, 75, 75]; // Total: 500
    const expenseIds: string[] = [];

    amounts.forEach((amount) => {
      const expense = expenseService.create({
        amount,
        date: today,
        categoryId: category.id,
        description: `${amount} TL harcama`,
      });
      expenseIds.push(expense.id);
    });

    // Verify initial state: 5 expenses, total 500
    let expenses = expenseService.getAll({ sortBy: 'amount', order: 'desc', limit: 10 });
    expect(expenses).toHaveLength(5);

    const now = new Date();
    let monthlyTotal = expenseService.getMonthlyTotal(now.getFullYear(), now.getMonth() + 1);
    expect(monthlyTotal).toBe(500);

    // Find and delete the 200 TL expense
    const expenseToDelete = expenses.find((e) => e.amount === 200);
    expect(expenseToDelete).toBeDefined();

    const deleted = expenseService.deleteExpense(expenseToDelete!.id);
    expect(deleted).toBe(true);

    // Verify expense removed from list
    expenses = expenseService.getAll({ sortBy: 'amount', order: 'desc', limit: 10 });
    expect(expenses).toHaveLength(4);
    expect(expenses.find((e) => e.amount === 200)).toBeUndefined();

    // Verify monthly total updated to 300
    monthlyTotal = expenseService.getMonthlyTotal(now.getFullYear(), now.getMonth() + 1);
    expect(monthlyTotal).toBe(300);

    // Verify LocalStorage updated
    if (typeof localStorage !== 'undefined') {
      const storedExpenses = JSON.parse(localStorage.getItem('expenses') || '[]');
      expect(storedExpenses).toHaveLength(4);
      expect(storedExpenses.find((e: any) => e.amount === 200)).toBeUndefined();
    }
  });
});
