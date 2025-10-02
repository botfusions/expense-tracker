/**
 * Scenario 5: Negatif/Sıfır Tutar Validasyonu
 *
 * Given: Harcama ekleme formu açık
 * When: Kullanıcı farklı tutar değerleri dener (0, -50, boş)
 * Then: 0 ve -50 kabul edilir, boş değer hata verir
 */

import { describe, it, expect, beforeEach } from 'vitest';
import * as categoryService from '@/server/services/categoryService';
import * as expenseService from '@/server/services/expenseService';

describe('Quickstart Scenario 5: Amount Validation', () => {
  beforeEach(() => {
    // Clear localStorage before each test
    if (typeof localStorage !== 'undefined') {
      localStorage.clear();
    }
  });

  it('should accept amount 0 (zero)', () => {
    // Setup: Create category
    const category = categoryService.create('Test');
    const today = new Date().toISOString().split('T')[0];

    // Create expense with amount 0
    const expense = expenseService.create({
      amount: 0,
      date: today,
      categoryId: category.id,
      description: 'Zero amount test',
    });

    expect(expense).toBeDefined();
    expect(expense.amount).toBe(0);

    // Verify expense saved
    const expenses = expenseService.getAll({ sortBy: 'amount', order: 'desc', limit: 10 });
    expect(expenses.find((e) => e.amount === 0)).toBeDefined();
  });

  it('should accept negative amount (-50)', () => {
    // Setup: Create category
    const category = categoryService.create('Test');
    const today = new Date().toISOString().split('T')[0];

    // Create expense with negative amount
    const expense = expenseService.create({
      amount: -50,
      date: today,
      categoryId: category.id,
      description: 'Negative amount test (refund)',
    });

    expect(expense).toBeDefined();
    expect(expense.amount).toBe(-50);

    // Verify expense saved
    const expenses = expenseService.getAll({ sortBy: 'amount', order: 'desc', limit: 10 });
    expect(expenses.find((e) => e.amount === -50)).toBeDefined();
  });

  it('should reject empty/undefined amount with error', () => {
    // Setup: Create category
    const category = categoryService.create('Test');
    const today = new Date().toISOString().split('T')[0];

    // Attempt to create expense with undefined amount
    expect(() => {
      expenseService.create({
        amount: undefined as any,
        date: today,
        categoryId: category.id,
        description: 'Empty amount test',
      });
    }).toThrow();

    // Attempt to create expense with null amount
    expect(() => {
      expenseService.create({
        amount: null as any,
        date: today,
        categoryId: category.id,
        description: 'Null amount test',
      });
    }).toThrow();
  });

  it('should calculate monthly total correctly with mixed amounts (positive, zero, negative)', () => {
    // Setup: Create category
    const category = categoryService.create('Mixed');
    const today = new Date().toISOString().split('T')[0];

    // Create expenses with mixed amounts
    expenseService.create({
      amount: 100,
      date: today,
      categoryId: category.id,
      description: 'Positive',
    });

    expenseService.create({
      amount: 0,
      date: today,
      categoryId: category.id,
      description: 'Zero',
    });

    expenseService.create({
      amount: -50,
      date: today,
      categoryId: category.id,
      description: 'Negative (refund)',
    });

    // Verify monthly total: 100 + 0 + (-50) = 50
    const now = new Date();
    const monthlyTotal = expenseService.getMonthlyTotal(now.getFullYear(), now.getMonth() + 1);
    expect(monthlyTotal).toBe(50);
  });
});
