/**
 * Scenario 1: İlk Harcama Ekleme (First Expense Entry)
 *
 * Given: Uygulama ilk kez açıldı (boş state)
 * When: Kullanıcı kategori oluşturur ve harcama ekler
 * Then: Harcama dashboard'da görünür, aylık toplam güncellenir, LocalStorage'da veri kaydedilir
 */

import { describe, it, expect, beforeEach, vi } from 'vitest';
import * as categoryService from '@/server/services/categoryService';
import * as expenseService from '@/server/services/expenseService';

describe('Quickstart Scenario 1: First Expense Entry', () => {
  beforeEach(() => {
    // Clear localStorage before each test
    if (typeof localStorage !== 'undefined') {
      localStorage.clear();
    }
  });

  it('should create category "Yemek" and add first expense successfully', () => {
    // Step 1: Create category "Yemek"
    const category = categoryService.create('Yemek');
    expect(category).toBeDefined();
    expect(category.name).toBe('Yemek');
    expect(category.id).toBeDefined();

    // Step 2: Create expense
    const today = new Date().toISOString().split('T')[0];
    const expense = expenseService.create({
      amount: 150,
      date: today,
      categoryId: category.id,
      description: 'Öğle yemeği',
    });

    expect(expense).toBeDefined();
    expect(expense.amount).toBe(150);
    expect(expense.description).toBe('Öğle yemeği');

    // Step 3: Verify expense visible in dashboard
    const expenses = expenseService.getAll({ sortBy: 'amount', order: 'desc', limit: 10 });
    expect(expenses).toHaveLength(1);
    expect(expenses[0].id).toBe(expense.id);

    // Step 4: Verify monthly total shows 150
    const now = new Date();
    const monthlyTotal = expenseService.getMonthlyTotal(now.getFullYear(), now.getMonth() + 1);
    expect(monthlyTotal).toBe(150);

    // Step 5: Verify data persists in LocalStorage (if available)
    if (typeof localStorage !== 'undefined') {
      const storedExpenses = JSON.parse(localStorage.getItem('expenses') || '[]');
      expect(storedExpenses).toHaveLength(1);
      expect(storedExpenses[0].amount).toBe(150);

      const storedCategories = JSON.parse(localStorage.getItem('categories') || '[]');
      expect(storedCategories).toHaveLength(1);
      expect(storedCategories[0].name).toBe('Yemek');
    }
  });
});
