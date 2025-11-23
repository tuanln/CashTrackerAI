'use client';

import { Expense } from '@/types';

interface ExportPreviewProps {
  expenses: Expense[];
}

export default function ExportPreview({ expenses }: ExportPreviewProps) {
  const totalAmount = expenses.reduce((sum, exp) => sum + exp.amount, 0);

  if (expenses.length === 0) {
    return (
      <div className="text-center py-8 bg-gray-50 rounded-lg border border-gray-200">
        <p className="text-gray-600 text-sm">
          No expenses match the selected filters
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {/* Summary Stats */}
      <div className="grid grid-cols-2 gap-3">
        <div className="bg-blue-50 rounded-lg p-3 border border-blue-100">
          <p className="text-xs text-gray-600 font-medium">Records</p>
          <p className="text-xl font-bold text-blue-600">{expenses.length}</p>
        </div>
        <div className="bg-green-50 rounded-lg p-3 border border-green-100">
          <p className="text-xs text-gray-600 font-medium">Total Amount</p>
          <p className="text-xl font-bold text-green-600">
            ${totalAmount.toFixed(2)}
          </p>
        </div>
      </div>

      {/* Preview Table */}
      <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-100 border-b border-gray-200">
                <th className="px-3 py-2 text-left font-semibold text-gray-900">
                  Date
                </th>
                <th className="px-3 py-2 text-left font-semibold text-gray-900">
                  Category
                </th>
                <th className="px-3 py-2 text-left font-semibold text-gray-900">
                  Description
                </th>
                <th className="px-3 py-2 text-right font-semibold text-gray-900">
                  Amount
                </th>
              </tr>
            </thead>
            <tbody>
              {expenses.slice(0, 5).map((expense, index) => (
                <tr
                  key={expense.id}
                  className={
                    index % 2 === 0 ? 'bg-white' : 'bg-gray-50'
                  }
                >
                  <td className="px-3 py-2 text-gray-900">{expense.date}</td>
                  <td className="px-3 py-2">
                    <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                      {expense.category}
                    </span>
                  </td>
                  <td className="px-3 py-2 text-gray-700">
                    {expense.description}
                  </td>
                  <td className="px-3 py-2 text-right font-medium text-gray-900">
                    ${expense.amount.toFixed(2)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {expenses.length > 5 && (
          <div className="px-3 py-2 bg-gray-50 border-t border-gray-200 text-xs text-gray-600 text-center">
            Showing 5 of {expenses.length} records
          </div>
        )}
      </div>
    </div>
  );
}
