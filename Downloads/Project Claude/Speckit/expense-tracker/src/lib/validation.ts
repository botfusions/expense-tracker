import { isValidISODate } from './dateUtils';

/**
 * Validate expense input data
 */
export function validateExpenseInput(data: unknown): boolean {
  if (!data || typeof data !== 'object') {
    return false;
  }

  const expense = data as Record<string, unknown>;

  // Amount: must be a number (zero and negative allowed)
  if (typeof expense.amount !== 'number' || isNaN(expense.amount)) {
    return false;
  }

  // Date: must be valid ISO date
  if (typeof expense.date !== 'string' || !isValidISODate(expense.date)) {
    return false;
  }

  // CategoryId: must be non-empty string
  if (typeof expense.categoryId !== 'string' || expense.categoryId.trim().length === 0) {
    return false;
  }

  // Description: must be string with 1-500 chars
  if (typeof expense.description !== 'string') {
    return false;
  }
  const desc = expense.description.trim();
  if (desc.length === 0 || desc.length > 500) {
    return false;
  }

  return true;
}

/**
 * Validate category name (1-50 chars, trimmed)
 */
export function validateCategoryName(name: string): boolean {
  if (typeof name !== 'string') {
    return false;
  }

  const trimmed = name.trim();
  return trimmed.length > 0 && trimmed.length <= 50;
}

/**
 * Sanitize description (trim and limit to 500 chars)
 */
export function sanitizeDescription(desc: string): string {
  if (typeof desc !== 'string') {
    return '';
  }

  const trimmed = desc.trim();
  return trimmed.substring(0, 500);
}
