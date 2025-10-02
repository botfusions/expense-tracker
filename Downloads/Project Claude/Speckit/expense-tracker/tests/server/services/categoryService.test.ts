import { describe, it, expect, beforeEach, vi } from 'vitest';
import * as categoryService from '@/server/services/categoryService';
import * as localStorage from '@/server/storage/localStorage';

vi.mock('@/server/storage/localStorage');

describe('categoryService', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(localStorage.getCategories).mockReturnValue([]);
    vi.mocked(localStorage.getExpenses).mockReturnValue([]);
  });

  describe('create', () => {
    it('should create category with unique name', () => {
      const category = categoryService.create('Yemek');

      expect(category.id).toBeDefined();
      expect(category.name).toBe('Yemek');
      expect(localStorage.setCategories).toHaveBeenCalled();
    });

    it('should reject duplicate category name', () => {
      vi.mocked(localStorage.getCategories).mockReturnValue([
        { id: '1', name: 'Yemek', createdAt: '2025-10-01T00:00:00Z' },
      ]);

      expect(() => categoryService.create('Yemek')).toThrow('Category name already exists');
    });
  });

  describe('update', () => {
    it('should update category name', () => {
      vi.mocked(localStorage.getCategories).mockReturnValue([
        { id: '1', name: 'Yemek', createdAt: '2025-10-01T00:00:00Z' },
      ]);

      const updated = categoryService.update('1', 'Gıda');

      expect(updated.name).toBe('Gıda');
      expect(localStorage.setCategories).toHaveBeenCalled();
    });
  });

  describe('deleteCategory', () => {
    it('should delete category without expenses', () => {
      vi.mocked(localStorage.getCategories).mockReturnValue([
        { id: '1', name: 'Yemek', createdAt: '2025-10-01T00:00:00Z' },
      ]);

      const result = categoryService.deleteCategory('1');

      expect(result).toBe(true);
    });

    it('should reject deleting category with expenses', () => {
      vi.mocked(localStorage.getCategories).mockReturnValue([
        { id: '1', name: 'Yemek', createdAt: '2025-10-01T00:00:00Z' },
      ]);
      vi.mocked(localStorage.getExpenses).mockReturnValue([
        { id: 'exp-1', amount: 100, date: '2025-10-01', categoryId: '1', description: 'Test', createdAt: '2025-10-01T00:00:00Z', updatedAt: '2025-10-01T00:00:00Z' },
      ]);

      expect(() => categoryService.deleteCategory('1')).toThrow('Cannot delete category with expenses');
    });
  });

  describe('getAll', () => {
    it('should return all categories', () => {
      const mockCategories = [
        { id: '1', name: 'Yemek', createdAt: '2025-10-01T00:00:00Z' },
        { id: '2', name: 'Ulaşım', createdAt: '2025-10-02T00:00:00Z' },
      ];
      vi.mocked(localStorage.getCategories).mockReturnValue(mockCategories);

      const categories = categoryService.getAll();

      expect(categories).toEqual(mockCategories);
    });
  });
});
