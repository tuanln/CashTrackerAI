'use client';

import { useState, useEffect } from 'react';
import { Expense } from '@/types';
import { storageService } from '@/lib/storage';
import { downloadCSV } from '@/utils/calculations';
import ExpenseForm from '@/components/ExpenseForm';
import ExpenseList from '@/components/ExpenseList';
import Dashboard from '@/components/Dashboard';
import SpendingCharts from '@/components/SpendingCharts';
import CloudExportCenter from '@/components/CloudExportCenter';
import { Download, Wallet, Cloud } from 'lucide-react';

export default function Home() {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [editingExpense, setEditingExpense] = useState<Expense | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [showCloudExportCenter, setShowCloudExportCenter] = useState(false);

  useEffect(() => {
    const loadedExpenses = storageService.getExpenses();
    setExpenses(loadedExpenses);
    setIsLoading(false);
  }, []);

  const handleAddExpense = (expense: Expense) => {
    if (editingExpense) {
      const updatedExpenses = storageService.updateExpense(expense.id, expense);
      setExpenses(updatedExpenses);
      setEditingExpense(null);
    } else {
      const updatedExpenses = storageService.addExpense(expense);
      setExpenses(updatedExpenses);
    }
  };

  const handleEditExpense = (expense: Expense) => {
    setEditingExpense(expense);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDeleteExpense = (id: string) => {
    const updatedExpenses = storageService.deleteExpense(id);
    setExpenses(updatedExpenses);
    if (editingExpense?.id === id) {
      setEditingExpense(null);
    }
  };

  const handleCancelEdit = () => {
    setEditingExpense(null);
  };

  const handleExportCSV = () => {
    if (expenses.length === 0) {
      alert('No expenses to export');
      return;
    }
    const filename = `expenses_${new Date().toISOString().split('T')[0]}.csv`;
    downloadCSV(expenses, filename);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-blue-600 p-2 rounded-lg">
                <Wallet className="text-white" size={28} />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">
                  Expense Tracker
                </h1>
                <p className="text-sm text-gray-600">
                  Manage your personal finances
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setShowCloudExportCenter(true)}
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors font-medium"
              >
                <Cloud size={18} />
                Cloud Export
              </button>
              <button
                onClick={handleExportCSV}
                className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors font-medium"
              >
                <Download size={18} />
                Export CSV
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Dashboard expenses={expenses} />

        <SpendingCharts expenses={expenses} />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          <div className="lg:col-span-1">
            <ExpenseForm
              onSubmit={handleAddExpense}
              editingExpense={editingExpense}
              onCancelEdit={handleCancelEdit}
            />
          </div>

          <div className="lg:col-span-2">
            <ExpenseList
              expenses={expenses}
              onEdit={handleEditExpense}
              onDelete={handleDeleteExpense}
            />
          </div>
        </div>
      </main>

      <footer className="bg-white border-t border-gray-200 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <p className="text-center text-gray-600 text-sm">
            Expense Tracker - Built with Next.js, TypeScript, and Tailwind CSS
          </p>
        </div>
      </footer>

      {/* Cloud Export Center Modal */}
      {showCloudExportCenter && (
        <CloudExportCenter
          expenses={expenses}
          onClose={() => setShowCloudExportCenter(false)}
        />
      )}
    </div>
  );
}
