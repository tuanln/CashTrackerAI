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
 * Export expenses as PDF format (using html2pdf)
 */
export const generatePDF = async (
  expenses: Expense[],
  filename: string
): Promise<void> => {
  try {
    // Dynamically import html2pdf to avoid SSR issues
    const html2pdfModule = await import('html2pdf.js');
    const html2pdf = html2pdfModule.default || html2pdfModule;

    const element = document.createElement('div');
    element.style.padding = '20px';
    element.style.fontFamily = 'Arial, sans-serif';

    // Title
    const title = document.createElement('h1');
    title.textContent = 'Expense Report';
    title.style.marginBottom = '10px';
    element.appendChild(title);

    // Date range info
    const dateInfo = document.createElement('p');
    dateInfo.textContent = `Generated: ${new Date().toLocaleDateString()}`;
    dateInfo.style.color = '#666';
    dateInfo.style.marginBottom = '20px';
    element.appendChild(dateInfo);

    // Summary
    const summary = document.createElement('div');
    summary.style.marginBottom = '20px';
    summary.style.padding = '10px';
    summary.style.backgroundColor = '#f3f4f6';
    summary.style.borderRadius = '5px';

    const totalAmount = expenses.reduce((sum, exp) => sum + exp.amount, 0);
    summary.innerHTML = `
      <p style="margin: 5px 0;"><strong>Total Records:</strong> ${expenses.length}</p>
      <p style="margin: 5px 0;"><strong>Total Amount:</strong> $${totalAmount.toFixed(2)}</p>
    `;
    element.appendChild(summary);

    // Table
    const table = document.createElement('table');
    table.style.width = '100%';
    table.style.borderCollapse = 'collapse';
    table.style.marginTop = '20px';

    // Header row
    const headerRow = table.insertRow();
    headerRow.style.backgroundColor = '#3b82f6';
    headerRow.style.color = 'white';

    const headers = ['Date', 'Category', 'Description', 'Amount'];
    headers.forEach((header) => {
      const th = document.createElement('th');
      th.textContent = header;
      th.style.padding = '10px';
      th.style.textAlign = 'left';
      th.style.fontWeight = 'bold';
      headerRow.appendChild(th);
    });

    // Data rows
    expenses.forEach((expense, index) => {
      const row = table.insertRow();
      row.style.backgroundColor = index % 2 === 0 ? '#f9fafb' : 'white';
      row.style.borderBottom = '1px solid #e5e7eb';

      const cells = [
        expense.date,
        expense.category,
        expense.description,
        `$${expense.amount.toFixed(2)}`,
      ];

      cells.forEach((cell) => {
        const td = document.createElement('td');
        td.textContent = cell;
        td.style.padding = '10px';
        row.appendChild(td);
      });
    });

    element.appendChild(table);

    const opt = {
      margin: 10,
      filename: filename,
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { scale: 2 },
      jsPDF: { orientation: 'portrait', unit: 'mm', format: 'a4' },
    };

    html2pdf().set(opt).from(element).save();
  } catch (error) {
    console.error('PDF generation error:', error);
    // Fallback: generate CSV instead if PDF fails
    throw new Error('PDF generation failed. Please try CSV export instead.');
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
