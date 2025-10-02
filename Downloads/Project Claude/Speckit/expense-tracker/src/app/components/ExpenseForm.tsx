'use client';

import { createExpense } from '../actions/expenses';
import type Category from '@/models/Category';
import { useRef } from 'react';

interface ExpenseFormProps {
  categories: Category[];
}

export default function ExpenseForm({ categories }: ExpenseFormProps) {
  const formRef = useRef<HTMLFormElement>(null);

  async function handleSubmit(formData: FormData) {
    await createExpense(formData);
    formRef.current?.reset();
  }

  return (
    <form ref={formRef} action={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="amount" className="block text-sm font-medium mb-1">
          Tutar (TL)
        </label>
        <input
          type="number"
          id="amount"
          name="amount"
          step="0.01"
          required
          className="w-full px-3 py-2 border rounded"
        />
      </div>

      <div>
        <label htmlFor="date" className="block text-sm font-medium mb-1">
          Tarih
        </label>
        <input
          type="date"
          id="date"
          name="date"
          required
          defaultValue={new Date().toISOString().split('T')[0]}
          className="w-full px-3 py-2 border rounded"
        />
      </div>

      <div>
        <label htmlFor="categoryId" className="block text-sm font-medium mb-1">
          Kategori
        </label>
        <select
          id="categoryId"
          name="categoryId"
          required
          className="w-full px-3 py-2 border rounded"
        >
          <option value="">Kategori seçin</option>
          {categories.map((cat) => (
            <option key={cat.id} value={cat.id}>
              {cat.name}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="description" className="block text-sm font-medium mb-1">
          Açıklama
        </label>
        <textarea
          id="description"
          name="description"
          required
          maxLength={500}
          rows={3}
          className="w-full px-3 py-2 border rounded"
        />
      </div>

      <button
        type="submit"
        className="w-full bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
      >
        Kaydet
      </button>
    </form>
  );
}
