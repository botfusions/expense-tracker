/**
 * Scenario 4: Kategori Yönetimi (Category Management)
 *
 * Given: "Yemek" kategorisi mevcut, 2 harcama bu kategoriye bağlı
 * When: Kullanıcı kategori silmeye/düzenlemeye çalışır
 * Then: Silme engellenir (harcama varsa), düzenleme başarılı olur
 */

import { describe, it, expect, beforeEach } from 'vitest';
import * as categoryService from '@/server/services/categoryService';
import * as expenseService from '@/server/services/expenseService';

describe('Quickstart Scenario 4: Category Management', () => {
  beforeEach(() => {
    // Clear localStorage before each test
    if (typeof localStorage !== 'undefined') {
      localStorage.clear();
    }
  });

  it('should prevent deleting category with associated expenses', () => {
    // Setup: Create "Yemek" category with 2 expenses
    const yemek = categoryService.create('Yemek');
    const today = new Date().toISOString().split('T')[0];

    expenseService.create({
      amount: 100,
      date: today,
      categoryId: yemek.id,
      description: 'Öğle yemeği',
    });

    expenseService.create({
      amount: 150,
      date: today,
      categoryId: yemek.id,
      description: 'Akşam yemeği',
    });

    // Attempt to delete category with expenses
    expect(() => {
      categoryService.deleteCategory(yemek.id);
    }).toThrow('Cannot delete category with expenses');

    // Verify category still exists
    const categories = categoryService.getAll();
    expect(categories.find((c) => c.id === yemek.id)).toBeDefined();
  });

  it('should allow editing category name and reflect in expenses', () => {
    // Setup: Create category with 2 expenses
    const yemek = categoryService.create('Yemek');
    const today = new Date().toISOString().split('T')[0];

    const expense1 = expenseService.create({
      amount: 100,
      date: today,
      categoryId: yemek.id,
      description: 'Öğle yemeği',
    });

    const expense2 = expenseService.create({
      amount: 150,
      date: today,
      categoryId: yemek.id,
      description: 'Akşam yemeği',
    });

    // Edit category name to "Gıda"
    const updatedCategory = categoryService.update(yemek.id, 'Gıda');
    expect(updatedCategory.name).toBe('Gıda');
    expect(updatedCategory.id).toBe(yemek.id);

    // Verify category name updated
    const categories = categoryService.getAll();
    const category = categories.find((c) => c.id === yemek.id);
    expect(category?.name).toBe('Gıda');

    // Verify expenses still reference the same category (categoryId unchanged)
    const expenses = expenseService.getAll({ sortBy: 'amount', order: 'desc', limit: 10 });
    expect(expenses[0].categoryId).toBe(yemek.id);
    expect(expenses[1].categoryId).toBe(yemek.id);

    // Note: Category name display would be handled by UI components
    // fetching category by ID and showing updated name
  });

  it('should allow deleting category with no expenses', () => {
    // Create category without expenses
    const ulasim = categoryService.create('Ulaşım');

    // Delete category should succeed
    const deleted = categoryService.deleteCategory(ulasim.id);
    expect(deleted).toBe(true);

    // Verify category removed
    const categories = categoryService.getAll();
    expect(categories.find((c) => c.id === ulasim.id)).toBeUndefined();
  });
});
