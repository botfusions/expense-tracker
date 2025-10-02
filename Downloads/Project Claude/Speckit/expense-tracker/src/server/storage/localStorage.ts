import type Expense from '@/models/Expense';
import type Category from '@/models/Category';

const EXPENSES_KEY = 'expenses';
const CATEGORIES_KEY = 'categories';

/**
 * Get expenses array from Local Storage
 * Returns empty array if not found or malformed
 */
export function getExpenses(): Expense[] {
  if (typeof window === 'undefined') {
    return []; // Server-side: no localStorage
  }

  try {
    const data = localStorage.getItem(EXPENSES_KEY);
    if (!data) {
      return [];
    }
    return JSON.parse(data) as Expense[];
  } catch (error) {
    console.error('Error reading expenses from localStorage:', error);
    return [];
  }
}

/**
 * Save expenses array to Local Storage
 */
export function setExpenses(expenses: Expense[]): void {
  if (typeof window === 'undefined') {
    return; // Server-side: no localStorage
  }

  try {
    localStorage.setItem(EXPENSES_KEY, JSON.stringify(expenses));
  } catch (error) {
    console.error('Error writing expenses to localStorage:', error);
  }
}

/**
 * Get categories array from Local Storage
 * Returns empty array if not found or malformed
 */
export function getCategories(): Category[] {
  if (typeof window === 'undefined') {
    return []; // Server-side: no localStorage
  }

  try {
    const data = localStorage.getItem(CATEGORIES_KEY);
    if (!data) {
      return [];
    }
    return JSON.parse(data) as Category[];
  } catch (error) {
    console.error('Error reading categories from localStorage:', error);
    return [];
  }
}

/**
 * Save categories array to Local Storage
 */
export function setCategories(categories: Category[]): void {
  if (typeof window === 'undefined') {
    return; // Server-side: no localStorage
  }

  try {
    localStorage.setItem(CATEGORIES_KEY, JSON.stringify(categories));
  } catch (error) {
    console.error('Error writing categories to localStorage:', error);
  }
}
