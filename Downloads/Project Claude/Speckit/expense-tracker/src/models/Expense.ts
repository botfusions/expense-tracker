export default interface Expense {
  id: string;                // UUID v4
  amount: number;            // Can be negative, zero, or positive
  date: string;              // ISO 8601 date string (YYYY-MM-DD)
  categoryId: string;        // Foreign key to Category
  description: string;       // User-provided text (1-500 chars)
  createdAt: string;         // ISO 8601 timestamp
  updatedAt: string;         // ISO 8601 timestamp
}

export interface ExpenseInput {
  amount: number;
  date: string;
  categoryId: string;
  description: string;
}
