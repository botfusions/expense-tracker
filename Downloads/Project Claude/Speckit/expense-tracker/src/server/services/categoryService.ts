import type Category from '@/models/Category';
import { getCategories, setCategories, getExpenses } from '@/server/storage/localStorage';
import { validateCategoryName } from '@/lib/validation';
import { randomUUID } from 'crypto';

export function create(name: string): Category {
  if (!validateCategoryName(name)) {
    throw new Error('Invalid category name');
  }

  const categories = getCategories();
  const exists = categories.some((cat) => cat.name === name.trim());
  if (exists) {
    throw new Error('Category name already exists');
  }

  const newCategory: Category = {
    id: randomUUID(),
    name: name.trim(),
    createdAt: new Date().toISOString(),
  };

  categories.push(newCategory);
  setCategories(categories);

  return newCategory;
}

export function getAll(): Category[] {
  return getCategories();
}

export function update(id: string, name: string): Category {
  if (!validateCategoryName(name)) {
    throw new Error('Invalid category name');
  }

  const categories = getCategories();
  const index = categories.findIndex((cat) => cat.id === id);

  if (index === -1) {
    throw new Error('Category not found');
  }

  const duplicate = categories.some((cat) => cat.id !== id && cat.name === name.trim());
  if (duplicate) {
    throw new Error('Category name already exists');
  }

  categories[index].name = name.trim();
  setCategories(categories);

  return categories[index];
}

export function deleteCategory(id: string): boolean {
  const expenses = getExpenses();
  const hasExpenses = expenses.some((exp) => exp.categoryId === id);

  if (hasExpenses) {
    throw new Error('Cannot delete category with expenses');
  }

  const categories = getCategories();
  const filtered = categories.filter((cat) => cat.id !== id);

  if (filtered.length === categories.length) {
    return false;
  }

  setCategories(filtered);
  return true;
}
