'use server';

import { revalidatePath } from 'next/cache';
import * as categoryService from '@/server/services/categoryService';

export async function createCategory(formData: FormData): Promise<void> {
  const name = formData.get('name') as string;
  categoryService.create(name);
  revalidatePath('/');
}

export async function updateCategory(id: string, formData: FormData): Promise<void> {
  const name = formData.get('name') as string;
  categoryService.update(id, name);
  revalidatePath('/');
}

export async function deleteCategory(id: string): Promise<void> {
  categoryService.deleteCategory(id);
  revalidatePath('/');
}
