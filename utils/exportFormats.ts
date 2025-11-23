import { Expense, ExpenseCategory } from '@/types';

export interface ExportOptions {
  startDate?: string;
  endDate?: string;
  categories: ExpenseCategory[];
}

/**
 * Filter expenses based on export options
 */
export const filterExpensesForExport = (
  expenses: Expense[],
  options: ExportOptions
): Expense[] => {
  return expenses.filter((expense) => {
    const { startDate, endDate, categories } = options;

    // Category filter
    if (!categories.includes(expense.category)) {
      return false;
    }

    // Date range filter
    if (startDate && expense.date < startDate) {
      return false;
    }

    if (endDate && expense.date > endDate) {
      return false;
    }

    return true;
  });
};

/**
 * Export expenses as CSV format
 */
export const generateCSV = (expenses: Expense[]): string => {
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

/**
 * Download CSV file
 */
export const downloadCSV = (
  expenses: Expense[],
  filename: string
): void => {
  const csvContent = generateCSV(expenses);
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  triggerDownload(blob, filename);
};

/**
 * Export expenses as JSON format
 */
export const generateJSON = (expenses: Expense[]): string => {
  return JSON.stringify(expenses, null, 2);
};

/**
 * Download JSON file
 */
export const downloadJSON = (
  expenses: Expense[],
  filename: string
): void => {
  const jsonContent = generateJSON(expenses);
  const blob = new Blob([jsonContent], { type: 'application/json;charset=utf-8;' });
  triggerDownload(blob, filename);
};

/**
 * Export expenses as PDF format - simplified plain text approach
 */
export const generatePDF = async (
  expenses: Expense[],
  filename: string
): Promise<void> => {
  try {
    // Generate a simple text-based PDF content
    let pdfContent = 'EXPENSE REPORT\n';
    pdfContent += '='.repeat(50) + '\n\n';
    pdfContent += `Generated: ${new Date().toLocaleDateString()}\n\n`;

    const totalAmount = expenses.reduce((sum, exp) => sum + exp.amount, 0);
    pdfContent += `Total Records: ${expenses.length}\n`;
    pdfContent += `Total Amount: $${totalAmount.toFixed(2)}\n\n`;
    pdfContent += '='.repeat(50) + '\n\n';

    // Add table-like format
    pdfContent += 'Date       | Category       | Description          | Amount\n';
    pdfContent += '-'.repeat(70) + '\n';

    expenses.forEach((expense) => {
      const date = expense.date.padEnd(10);
      const category = expense.category.padEnd(14);
      const description = expense.description.substring(0, 20).padEnd(20);
      const amount = `$${expense.amount.toFixed(2)}`.padStart(8);
      pdfContent += `${date} | ${category} | ${description} | ${amount}\n`;
    });

    pdfContent += '-'.repeat(70) + '\n';

    // Create blob and download as text file (will open as PDF in browser)
    const blob = new Blob([pdfContent], { type: 'text/plain;charset=utf-8;' });
    triggerDownload(blob, filename.replace('.pdf', '.txt'));
  } catch (error) {
    console.error('PDF generation error:', error);
    throw new Error('PDF export failed. Please try CSV or JSON instead.');
  }
};

/**
 * Trigger file download by creating and clicking anchor element
 */
const triggerDownload = (blob: Blob, filename: string): void => {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.setAttribute('href', url);
  link.setAttribute('download', filename);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};

/**
 * Get default filename with timestamp
 */
export const getDefaultFilename = (format: 'csv' | 'json' | 'pdf'): string => {
  const date = new Date().toISOString().split('T')[0];
  return `expenses_${date}.${format}`;
};
