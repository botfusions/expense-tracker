'use client';

import { deleteExpense } from '../actions/expenses';
import type Expense from '@/models/Expense';
import type Category from '@/models/Category';

interface ExpenseListProps {
  expenses: Expense[];
  categories: Category[];
}

export default function ExpenseList({ expenses, categories }: ExpenseListProps) {
  const getCategoryName = (categoryId: string) => {
    return categories.find((cat) => cat.id === categoryId)?.name || 'Bilinmiyor';
  };

  async function handleDelete(id: string) {
    if (confirm('Bu harcamayı silmek istediğinizden emin misiniz?')) {
      await deleteExpense(id);
    }
  }

  if (expenses.length === 0) {
    return <p className="text-gray-500">Henüz harcama yok.</p>;
  }

  return (
    <div className="space-y-2">
      {expenses.map((expense) => (
        <div
          key={expense.id}
          className="flex justify-between items-center p-4 border rounded hover:bg-gray-50"
        >
          <div className="flex-1">
            <div className="flex items-center gap-4">
              <span className="font-bold text-lg">{expense.amount.toFixed(2)} TL</span>
              <span className="text-sm text-gray-600">{getCategoryName(expense.categoryId)}</span>
              <span className="text-sm text-gray-500">{expense.date}</span>
            </div>
            <p className="text-sm text-gray-700 mt-1">{expense.description}</p>
          </div>
          <button
            onClick={() => handleDelete(expense.id)}
            className="ml-4 px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600"
          >
            Sil
          </button>
        </div>
      ))}
    </div>
  );
}
