'use client';

import { createCategory, updateCategory, deleteCategory } from '../actions/categories';
import type Category from '@/models/Category';
import { useState } from 'react';

interface CategoryManagerProps {
  categories: Category[];
}

export default function CategoryManager({ categories }: CategoryManagerProps) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState('');

  async function handleCreate(formData: FormData) {
    await createCategory(formData);
  }

  async function handleUpdate(id: string) {
    const formData = new FormData();
    formData.append('name', editName);
    await updateCategory(id, formData);
    setEditingId(null);
    setEditName('');
  }

  async function handleDelete(id: string) {
    try {
      await deleteCategory(id);
    } catch (error) {
      alert('Bu kategoriye ait harcamalar var, önce onları silmelisiniz.');
    }
  }

  function startEdit(category: Category) {
    setEditingId(category.id);
    setEditName(category.name);
  }

  function cancelEdit() {
    setEditingId(null);
    setEditName('');
  }

  return (
    <div className="space-y-4">
      <form action={handleCreate} className="flex gap-2">
        <input
          type="text"
          name="name"
          placeholder="Yeni kategori adı"
          required
          maxLength={50}
          className="flex-1 px-3 py-2 border rounded"
        />
        <button
          type="submit"
          className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600"
        >
          Ekle
        </button>
      </form>

      <div className="space-y-2">
        {categories.map((category) => (
          <div key={category.id} className="flex items-center gap-2 p-2 border rounded">
            {editingId === category.id ? (
              <>
                <input
                  type="text"
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  className="flex-1 px-2 py-1 border rounded"
                />
                <button
                  onClick={() => handleUpdate(category.id)}
                  className="px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600"
                >
                  Kaydet
                </button>
                <button
                  onClick={cancelEdit}
                  className="px-3 py-1 bg-gray-500 text-white rounded hover:bg-gray-600"
                >
                  İptal
                </button>
              </>
            ) : (
              <>
                <span className="flex-1">{category.name}</span>
                <button
                  onClick={() => startEdit(category)}
                  className="px-3 py-1 bg-yellow-500 text-white rounded hover:bg-yellow-600"
                >
                  Düzenle
                </button>
                <button
                  onClick={() => handleDelete(category.id)}
                  className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600"
                >
                  Sil
                </button>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
