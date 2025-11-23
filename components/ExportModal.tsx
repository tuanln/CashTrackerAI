'use client';

import { useState } from 'react';
import { Expense, ExpenseCategory } from '@/types';
import { X, Loader } from 'lucide-react';
import ExportForm from './ExportForm';
import ExportPreview from './ExportPreview';
import {
  filterExpensesForExport,
  downloadCSV,
  downloadJSON,
  generatePDF,
  getDefaultFilename,
  ExportOptions,
} from '@/utils/exportFormats';

interface ExportModalProps {
  isOpen: boolean;
  onClose: () => void;
  expenses: Expense[];
}

type ExportFormat = 'csv' | 'json' | 'pdf';

const ALL_CATEGORIES: ExpenseCategory[] = [
  'Food',
  'Transportation',
  'Entertainment',
  'Shopping',
  'Bills',
  'Other',
];

export default function ExportModal({
  isOpen,
  onClose,
  expenses,
}: ExportModalProps) {
  const [activeTab, setActiveTab] = useState<ExportFormat>('csv');
  const [isExporting, setIsExporting] = useState(false);
  const [startDate, setStartDate] = useState<string>('');
  const [endDate, setEndDate] = useState<string>('');
  const [selectedCategories, setSelectedCategories] =
    useState<ExpenseCategory[]>(ALL_CATEGORIES);
  const [customFilename, setCustomFilename] = useState<string>('');

  // Filter expenses based on current selections
  const filteredExpenses = filterExpensesForExport(expenses, {
    startDate: startDate || undefined,
    endDate: endDate || undefined,
    categories: selectedCategories,
  });

  const handleExport = async () => {
    if (filteredExpenses.length === 0) {
      alert('No expenses to export with selected filters');
      return;
    }

    setIsExporting(true);

    try {
      const filename = customFilename
        ? `${customFilename}.${activeTab}`
        : getDefaultFilename(activeTab);

      if (activeTab === 'csv') {
        downloadCSV(filteredExpenses, filename);
        setTimeout(() => {
          setIsExporting(false);
          onClose();
        }, 300);
      } else if (activeTab === 'json') {
        downloadJSON(filteredExpenses, filename);
        setTimeout(() => {
          setIsExporting(false);
          onClose();
        }, 300);
      } else if (activeTab === 'pdf') {
        await generatePDF(filteredExpenses, filename);
        setTimeout(() => {
          setIsExporting(false);
          onClose();
        }, 500);
      }
    } catch (error) {
      console.error('Export failed:', error);
      const errorMessage =
        error instanceof Error ? error.message : 'Failed to export. Please try again.';
      alert(errorMessage);
      setIsExporting(false);
    }
  };

  const handleClose = () => {
    if (!isExporting) {
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Modal Backdrop */}
      <div
        className="fixed inset-0 bg-black bg-opacity-50 z-40 transition-opacity"
        onClick={handleClose}
      />

      {/* Modal */}
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-200 sticky top-0 bg-white">
            <h2 className="text-xl font-bold text-gray-900">Export Data</h2>
            <button
              onClick={handleClose}
              disabled={isExporting}
              className="p-1 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <X size={20} />
            </button>
          </div>

          {/* Content */}
          <div className="p-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Left Column - Controls */}
              <div className="space-y-6">
                {/* Format Tabs */}
                <div>
                  <h3 className="text-sm font-semibold text-gray-900 mb-3">
                    Export Format
                  </h3>
                  <div className="flex gap-2">
                    {(['csv', 'json', 'pdf'] as const).map((format) => (
                      <button
                        key={format}
                        onClick={() => setActiveTab(format)}
                        disabled={isExporting}
                        className={`flex-1 py-2 px-3 rounded-md font-medium text-sm transition-colors ${
                          activeTab === format
                            ? 'bg-blue-600 text-white'
                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                        } ${isExporting ? 'opacity-50 cursor-not-allowed' : ''}`}
                      >
                        {format.toUpperCase()}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Export Form */}
                <ExportForm
                  startDate={startDate}
                  endDate={endDate}
                  selectedCategories={selectedCategories}
                  filename={customFilename}
                  onStartDateChange={setStartDate}
                  onEndDateChange={setEndDate}
                  onCategoriesChange={setSelectedCategories}
                  onFilenameChange={setCustomFilename}
                />
              </div>

              {/* Right Column - Preview */}
              <div>
                <h3 className="text-sm font-semibold text-gray-900 mb-3">
                  Preview
                </h3>
                <ExportPreview expenses={filteredExpenses} />
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between p-6 border-t border-gray-200 bg-gray-50">
            <div className="text-sm text-gray-600">
              {filteredExpenses.length > 0
                ? `${filteredExpenses.length} record${
                    filteredExpenses.length === 1 ? '' : 's'
                  } ready to export`
                : 'No records match your filters'}
            </div>
            <div className="flex gap-2">
              <button
                onClick={handleClose}
                disabled={isExporting}
                className="px-4 py-2 text-gray-700 hover:bg-gray-200 rounded-md font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Cancel
              </button>
              <button
                onClick={handleExport}
                disabled={isExporting || filteredExpenses.length === 0}
                className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-md font-medium hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isExporting && <Loader size={16} className="animate-spin" />}
                {isExporting ? 'Exporting...' : 'Export'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
