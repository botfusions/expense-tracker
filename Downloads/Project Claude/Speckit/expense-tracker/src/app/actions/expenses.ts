'use server';

import { revalidatePath } from 'next/cache';
import * as expenseService from '@/server/services/expenseService';

export async function createExpense(formData: FormData): Promise<void> {
  const amount = parseFloat(formData.get('amount') as string);
  const date = formData.get('date') as string;
  const categoryId = formData.get('categoryId') as string;
  const description = formData.get('description') as string;

  expenseService.create({
    amount,
    date,
    categoryId,
    description,
  });

  revalidatePath('/');
}

export async function deleteExpense(id: string): Promise<void> {
  expenseService.deleteExpense(id);
  revalidatePath('/');
}

export async function getMonthlyTotal(year: number, month: number): Promise<number> {
  return expenseService.getMonthlyTotal(year, month);
}
