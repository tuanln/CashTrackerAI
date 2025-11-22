import { Expense, ExpenseCategory, SpendingSummary, FilterOptions } from '@/types';
import { startOfMonth, endOfMonth, isWithinInterval, parseISO } from 'date-fns';

export const calculateSpendingSummary = (expenses: Expense[]): SpendingSummary => {
  const now = new Date();
  const monthStart = startOfMonth(now);
  const monthEnd = endOfMonth(now);

  const categoryTotals: Record<ExpenseCategory, number> = {
    Food: 0,
    Transportation: 0,
    Entertainment: 0,
    Shopping: 0,
    Bills: 0,
    Other: 0,
  };

  let total = 0;
  let monthlyTotal = 0;

  expenses.forEach((expense) => {
    const expenseDate = parseISO(expense.date);
    total += expense.amount;

    if (isWithinInterval(expenseDate, { start: monthStart, end: monthEnd })) {
      monthlyTotal += expense.amount;
    }

    categoryTotals[expense.category] += expense.amount;
  });

  const topCategory = Object.entries(categoryTotals).reduce(
    (top, [category, amount]) => {
      return amount > (categoryTotals[top as ExpenseCategory] || 0)
        ? (category as ExpenseCategory)
        : top;
    },
    null as ExpenseCategory | null
  );

  return {
    total,
    monthlyTotal,
    categoryTotals,
    topCategory,
  };
};

export const filterExpenses = (
  expenses: Expense[],
  filters: FilterOptions
): Expense[] => {
  return expenses.filter((expense) => {
    const expenseDate = parseISO(expense.date);

    const categoryMatch =
      filters.category === 'All' || expense.category === filters.category;

    const dateMatch =
      (!filters.startDate || expenseDate >= parseISO(filters.startDate)) &&
      (!filters.endDate || expenseDate <= parseISO(filters.endDate));

    const searchMatch =
      !filters.searchQuery ||
      expense.description.toLowerCase().includes(filters.searchQuery.toLowerCase()) ||
      expense.category.toLowerCase().includes(filters.searchQuery.toLowerCase());

    return categoryMatch && dateMatch && searchMatch;
  });
};

export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount);
};

export const exportToCSV = (expenses: Expense[]): string => {
  const headers = ['Date', 'Category', 'Description', 'Amount'];
  const rows = expenses.map((expense) => [
    expense.date,
    expense.category,
    `"${expense.description.replace(/"/g, '""')}"`,
    expense.amount.toFixed(2),
  ]);

  const csvContent = [headers, ...rows].map((row) => row.join(',')).join('\n');

  return csvContent;
};

export const downloadCSV = (expenses: Expense[], filename: string = 'expenses.csv'): void => {
  const csvContent = exportToCSV(expenses);
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);

  link.setAttribute('href', url);
  link.setAttribute('download', filename);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};
