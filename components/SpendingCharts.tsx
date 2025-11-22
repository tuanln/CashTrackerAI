'use client';

import { Expense, ExpenseCategory } from '@/types';
import { calculateSpendingSummary } from '@/utils/calculations';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts';

interface SpendingChartsProps {
  expenses: Expense[];
}

const COLORS: Record<ExpenseCategory, string> = {
  Food: '#10b981',
  Transportation: '#3b82f6',
  Entertainment: '#8b5cf6',
  Shopping: '#ec4899',
  Bills: '#f97316',
  Other: '#6b7280',
};

export default function SpendingCharts({ expenses }: SpendingChartsProps) {
  const summary = calculateSpendingSummary(expenses);

  const categoryData = Object.entries(summary.categoryTotals)
    .filter(([, value]) => value > 0)
    .map(([category, value]) => ({
      name: category,
      value: value,
      percentage: ((value / summary.total) * 100).toFixed(1),
    }));

  const categoryBarData = Object.entries(summary.categoryTotals)
    .filter(([, value]) => value > 0)
    .map(([category, value]) => ({
      category,
      amount: value,
    }));

  if (expenses.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">
          Spending Analysis
        </h2>
        <div className="text-center py-12 text-gray-500">
          <p>No data available to display charts</p>
          <p className="text-sm mt-2">Add some expenses to see visualizations</p>
        </div>
      </div>
    );
  }

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 shadow-lg rounded-lg border border-gray-200">
          <p className="font-semibold text-gray-800">{payload[0].name}</p>
          <p className="text-blue-600">
            ${payload[0].value.toFixed(2)}
          </p>
          <p className="text-sm text-gray-600">
            {payload[0].payload.percentage}%
          </p>
        </div>
      );
    }
    return null;
  };

  const CustomBarTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 shadow-lg rounded-lg border border-gray-200">
          <p className="font-semibold text-gray-800">{payload[0].payload.category}</p>
          <p className="text-blue-600">
            ${payload[0].value.toFixed(2)}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">
          Spending by Category
        </h2>
        {categoryData.length > 0 ? (
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={categoryData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percentage }) => `${name} (${percentage}%)`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {categoryData.map((entry) => (
                  <Cell
                    key={`cell-${entry.name}`}
                    fill={COLORS[entry.name as ExpenseCategory]}
                  />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        ) : (
          <div className="h-[300px] flex items-center justify-center text-gray-500">
            No spending data available
          </div>
        )}
      </div>

      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">
          Category Breakdown
        </h2>
        {categoryBarData.length > 0 ? (
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={categoryBarData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis
                dataKey="category"
                angle={-45}
                textAnchor="end"
                height={80}
                tick={{ fontSize: 12 }}
              />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip content={<CustomBarTooltip />} />
              <Bar dataKey="amount" fill="#3b82f6" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        ) : (
          <div className="h-[300px] flex items-center justify-center text-gray-500">
            No spending data available
          </div>
        )}
      </div>
    </div>
  );
}
