'use client';

import { Expense } from '@/types';
import { calculateSpendingSummary, formatCurrency } from '@/utils/calculations';
import { DollarSign, TrendingUp, Calendar, PieChart } from 'lucide-react';

interface DashboardProps {
  expenses: Expense[];
}

export default function Dashboard({ expenses }: DashboardProps) {
  const summary = calculateSpendingSummary(expenses);

  const cards = [
    {
      title: 'Total Spending',
      value: formatCurrency(summary.total),
      icon: DollarSign,
      color: 'bg-blue-500',
      description: 'All time',
    },
    {
      title: 'This Month',
      value: formatCurrency(summary.monthlyTotal),
      icon: Calendar,
      color: 'bg-green-500',
      description: 'Current month spending',
    },
    {
      title: 'Top Category',
      value: summary.topCategory || 'N/A',
      subValue: summary.topCategory
        ? formatCurrency(summary.categoryTotals[summary.topCategory])
        : '',
      icon: PieChart,
      color: 'bg-purple-500',
      description: 'Highest spending',
    },
    {
      title: 'Total Expenses',
      value: expenses.length.toString(),
      icon: TrendingUp,
      color: 'bg-orange-500',
      description: 'Recorded transactions',
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {cards.map((card) => (
        <div
          key={card.title}
          className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
        >
          <div className="flex items-center justify-between mb-4">
            <div className={`${card.color} p-3 rounded-lg`}>
              <card.icon className="text-white" size={24} />
            </div>
          </div>
          <h3 className="text-gray-600 text-sm font-medium mb-2">{card.title}</h3>
          <div className="flex items-baseline gap-2">
            <p className="text-2xl font-bold text-gray-800">{card.value}</p>
            {card.subValue && (
              <span className="text-sm text-gray-500">{card.subValue}</span>
            )}
          </div>
          <p className="text-xs text-gray-500 mt-2">{card.description}</p>
        </div>
      ))}
    </div>
  );
}
