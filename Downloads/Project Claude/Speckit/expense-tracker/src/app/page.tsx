import * as expenseService from '@/server/services/expenseService';
import * as categoryService from '@/server/services/categoryService';
import ExpenseForm from './components/ExpenseForm';
import ExpenseList from './components/ExpenseList';
import CategoryManager from './components/CategoryManager';

export default async function DashboardPage() {
  const expenses = expenseService.getAll({ sortBy: 'amount', order: 'desc', limit: 10 });
  const categories = categoryService.getAll();

  const now = new Date();
  const monthlyTotal = expenseService.getMonthlyTotal(now.getFullYear(), now.getMonth() + 1);

  return (
    <main className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-6">Harcama Takip</h1>

      <div className="mb-8">
        <h2 className="text-xl font-semibold mb-2">Bu Ay Toplam</h2>
        <p className="text-2xl font-bold">{monthlyTotal.toFixed(2)} TL</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div>
          <h2 className="text-xl font-semibold mb-4">Yeni Harcama Ekle</h2>
          <ExpenseForm categories={categories} />
        </div>

        <div>
          <h2 className="text-xl font-semibold mb-4">Kategori Yönetimi</h2>
          <CategoryManager categories={categories} />
        </div>
      </div>

      <div>
        <h2 className="text-xl font-semibold mb-4">Son Harcamalar</h2>
        <ExpenseList expenses={expenses} categories={categories} />
      </div>
    </main>
  );
}
