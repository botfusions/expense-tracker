/**
 * Scenario 2: Birden Fazla Harcama ve Sıralama (Multiple Expenses & Sorting)
 *
 * Given: 3 farklı tutarda harcama mevcut
 * When: Kullanıcı dashboard'ı görüntüler
 * Then: Harcamalar tutara göre sıralı, ilk 10 gösterilir, aylık toplam doğru
 */

import { describe, it, expect, beforeEach } from 'vitest';
import * as categoryService from '@/server/services/categoryService';
import * as expenseService from '@/server/services/expenseService';

describe('Quickstart Scenario 2: Multiple Expenses & Sorting', () => {
  beforeEach(() => {
    // Clear localStorage before each test
    if (typeof localStorage !== 'undefined') {
      localStorage.clear();
    }
  });

  it('should display expenses sorted by amount (desc) and show correct monthly total', () => {
    // Setup: Create categories
    const ulasim = categoryService.create('Ulaşım');
    const yemek = categoryService.create('Yemek');
    const eglence = categoryService.create('Eğlence');

    const today = new Date().toISOString().split('T')[0];

    // Create 3 expenses with different amounts
    const expense1 = expenseService.create({
      amount: 50,
      date: today,
      categoryId: ulasim.id,
      description: 'Metro kartı',
    });

    const expense2 = expenseService.create({
      amount: 200,
      date: today,
      categoryId: yemek.id,
      description: 'Akşam yemeği',
    });

    const expense3 = expenseService.create({
      amount: 100,
      date: today,
      categoryId: eglence.id,
      description: 'Sinema bileti',
    });

    // Verify expenses sorted by amount (desc): 200, 100, 50
    const expenses = expenseService.getAll({ sortBy: 'amount', order: 'desc', limit: 10 });
    expect(expenses).toHaveLength(3);
    expect(expenses[0].amount).toBe(200);
    expect(expenses[1].amount).toBe(100);
    expect(expenses[2].amount).toBe(50);

    // Verify only first 10 expenses displayed (limit check)
    expect(expenses.length).toBeLessThanOrEqual(10);

    // Verify monthly total shows 350
    const now = new Date();
    const monthlyTotal = expenseService.getMonthlyTotal(now.getFullYear(), now.getMonth() + 1);
    expect(monthlyTotal).toBe(350);
  });

  it('should limit display to 10 expenses when more than 10 exist', () => {
    // Create a category
    const category = categoryService.create('Test');
    const today = new Date().toISOString().split('T')[0];

    // Create 15 expenses
    for (let i = 1; i <= 15; i++) {
      expenseService.create({
        amount: i * 10,
        date: today,
        categoryId: category.id,
        description: `Expense ${i}`,
      });
    }

    // Verify only 10 expenses displayed
    const expenses = expenseService.getAll({ sortBy: 'amount', order: 'desc', limit: 10 });
    expect(expenses).toHaveLength(10);

    // Verify sorted correctly (highest amounts first)
    expect(expenses[0].amount).toBe(150); // 15 * 10
    expect(expenses[9].amount).toBe(60);  // 6 * 10
  });
});
