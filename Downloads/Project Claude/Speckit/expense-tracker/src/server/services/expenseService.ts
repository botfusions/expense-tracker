import type Expense from '@/models/Expense';
import type { ExpenseInput } from '@/models/Expense';
import { getExpenses, setExpenses, getCategories } from '@/server/storage/localStorage';
import { validateExpenseInput } from '@/lib/validation';
import { getMonthRange } from '@/lib/dateUtils';
import { randomUUID } from 'crypto';

export function create(input: ExpenseInput): Expense {
  if (!validateExpenseInput(input)) {
    throw new Error('Invalid input');
  }

  const categories = getCategories();
  const categoryExists = categories.some((cat) => cat.id === input.categoryId);
  if (!categoryExists) {
    throw new Error('Category not found');
  }

  const expenses = getExpenses();
  const newExpense: Expense = {
    id: randomUUID(),
    ...input,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  expenses.push(newExpense);
  setExpenses(expenses);

  return newExpense;
}

export function getAll(options?: { sortBy?: 'amount'; order?: 'desc' | 'asc'; limit?: number }): Expense[] {
  const expenses = getExpenses();

  let sorted = expenses.sort((a, b) => b.amount - a.amount);

  if (options?.limit) {
    sorted = sorted.slice(0, options.limit);
  }

  return sorted;
}

export function deleteExpense(id: string): boolean {
  const expenses = getExpenses();
  const filtered = expenses.filter((exp) => exp.id !== id);

  if (filtered.length === expenses.length) {
    return false;
  }

  setExpenses(filtered);
  return true;
}

export function getMonthlyTotal(year: number, month: number): number {
  const expenses = getExpenses();
  const { start, end } = getMonthRange(year, month);

  return expenses
    .filter((exp) => {
      const expDate = new Date(exp.date);
      return expDate >= start && expDate <= end;
    })
    .reduce((sum, exp) => sum + exp.amount, 0);
}
