'use client';

import { useState } from 'react';
import { ExpenseCategory } from '@/types';
import { X } from 'lucide-react';

const CATEGORIES: ExpenseCategory[] = [
  'Food',
  'Transportation',
  'Entertainment',
  'Shopping',
  'Bills',
  'Other',
];

interface ExportFormProps {
  onStartDateChange: (date: string) => void;
  onEndDateChange: (date: string) => void;
  onCategoriesChange: (categories: ExpenseCategory[]) => void;
  onFilenameChange: (filename: string) => void;
  selectedCategories: ExpenseCategory[];
  startDate?: string;
  endDate?: string;
  filename: string;
}

export default function ExportForm({
  onStartDateChange,
  onEndDateChange,
  onCategoriesChange,
  onFilenameChange,
  selectedCategories,
  startDate,
  endDate,
  filename,
}: ExportFormProps) {
  const toggleCategory = (category: ExpenseCategory) => {
    if (selectedCategories.includes(category)) {
      onCategoriesChange(
        selectedCategories.filter((c) => c !== category)
      );
    } else {
      onCategoriesChange([...selectedCategories, category]);
    }
  };

  const handleSelectAll = () => {
    if (selectedCategories.length === CATEGORIES.length) {
      onCategoriesChange([]);
    } else {
      onCategoriesChange(CATEGORIES);
    }
  };

  const handleClearDates = () => {
    onStartDateChange('');
    onEndDateChange('');
  };

  return (
    <div className="space-y-6">
      {/* Date Range Section */}
      <div>
        <h3 className="text-sm font-semibold text-gray-900 mb-3">Date Range</h3>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">
              Start Date
            </label>
            <input
              type="date"
              value={startDate || ''}
              onChange={(e) => onStartDateChange(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">
              End Date
            </label>
            <input
              type="date"
              value={endDate || ''}
              onChange={(e) => onEndDateChange(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>
        {(startDate || endDate) && (
          <button
            onClick={handleClearDates}
            className="mt-2 text-xs text-blue-600 hover:text-blue-700 font-medium"
          >
            Clear dates
          </button>
        )}
      </div>

      {/* Categories Section */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-semibold text-gray-900">Categories</h3>
          <button
            onClick={handleSelectAll}
            className="text-xs text-blue-600 hover:text-blue-700 font-medium"
          >
            {selectedCategories.length === CATEGORIES.length
              ? 'Clear all'
              : 'Select all'}
          </button>
        </div>
        <div className="space-y-2">
          {CATEGORIES.map((category) => (
            <label key={category} className="flex items-center">
              <input
                type="checkbox"
                checked={selectedCategories.includes(category)}
                onChange={() => toggleCategory(category)}
                className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-2 focus:ring-blue-500"
              />
              <span className="ml-2 text-sm text-gray-700">{category}</span>
            </label>
          ))}
        </div>
        {selectedCategories.length === 0 && (
          <p className="mt-2 text-xs text-amber-600">
            Select at least one category
          </p>
        )}
      </div>

      {/* Filename Section */}
      <div>
        <label className="block text-sm font-semibold text-gray-900 mb-2">
          Custom Filename (optional)
        </label>
        <input
          type="text"
          value={filename}
          onChange={(e) => onFilenameChange(e.target.value)}
          placeholder="expenses_2025-11-23"
          className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <p className="text-xs text-gray-500 mt-1">
          File extension will be added automatically
        </p>
      </div>
    </div>
  );
}
