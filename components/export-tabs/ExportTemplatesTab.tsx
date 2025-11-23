'use client';

import { useState } from 'react';
import { Expense, ExportJob, ExportTemplateType } from '@/types';
import { cloudExportService } from '@/lib/cloudExportService';
import {
  Database,
  FileText,
  PieChart,
  TrendingDown,
  Calendar,
  Download,
  Loader,
  Check,
} from 'lucide-react';

interface ExportTemplatesTabProps {
  expenses: Expense[];
  onExportCreated: (job: ExportJob) => void;
}

const TEMPLATES = [
  {
    id: 'tax-report' as ExportTemplateType,
    name: 'Tax Report',
    icon: FileText,
    description: 'Comprehensive expense report formatted for tax filing',
    includes: ['All expenses', 'Category breakdown', 'Monthly totals', 'Tax deductions'],
    color: 'from-red-500 to-red-600',
    format: 'pdf',
  },
  {
    id: 'monthly-summary' as ExportTemplateType,
    name: 'Monthly Summary',
    icon: Calendar,
    description: 'Current month overview with spending insights',
    includes: ['This month data', 'Category totals', 'Trends', 'Top expenses'],
    color: 'from-blue-500 to-blue-600',
    format: 'xlsx',
  },
  {
    id: 'category-analysis' as ExportTemplateType,
    name: 'Category Analysis',
    icon: PieChart,
    description: 'Deep dive into spending by category with visualizations',
    includes: ['Category breakdown', 'Pie charts', 'Comparative analysis', 'Trends'],
    color: 'from-purple-500 to-purple-600',
    format: 'xlsx',
  },
];

export default function ExportTemplatesTab({
  expenses,
  onExportCreated,
}: ExportTemplatesTabProps) {
  const [selectedTemplate, setSelectedTemplate] = useState<ExportTemplateType | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [downloadedTemplates, setDownloadedTemplates] = useState<ExportJob[]>([]);
  const [showPreview, setShowPreview] = useState(false);

  const handleDownloadTemplate = async () => {
    if (!selectedTemplate) return;

    setIsLoading(true);

    try {
      const job: ExportJob = {
        id: `export_${Date.now()}`,
        timestamp: new Date().toISOString(),
        templateType: selectedTemplate,
        exportFormat: selectedTemplate === 'tax-report' ? 'pdf' : 'xlsx',
        destination: 'local',
        fileSize: Math.floor(Math.random() * 500) + 100,
        status: 'completed',
        downloadUrl: `download_${selectedTemplate}_${Date.now()}.${selectedTemplate === 'tax-report' ? 'pdf' : 'xlsx'}`,
      };

      cloudExportService.saveExportJob(job);
      onExportCreated(job);
      setDownloadedTemplates([job, ...downloadedTemplates]);
    } finally {
      setIsLoading(false);
    }
  };

  const template = selectedTemplate
    ? TEMPLATES.find(t => t.id === selectedTemplate)
    : null;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2 mb-2">
          <Database size={20} className="text-blue-600" />
          Export Templates
        </h3>
        <p className="text-sm text-gray-600">
          Choose a pre-designed template optimized for specific purposes. Each
          template includes relevant data visualizations and insights.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {TEMPLATES.map(tmpl => {
          const IconComponent = tmpl.icon;
          const isSelected = selectedTemplate === tmpl.id;

          return (
            <button
              key={tmpl.id}
              onClick={() => {
                setSelectedTemplate(tmpl.id);
                setShowPreview(false);
              }}
              className={`p-4 rounded-lg border-2 text-left transition-all ${
                isSelected
                  ? 'border-blue-600 bg-gradient-to-br to-blue-50'
                  : 'border-gray-200 bg-white hover:border-gray-300'
              }`}
            >
              <div
                className={`inline-flex p-3 rounded-lg bg-gradient-to-br ${tmpl.color} text-white mb-3`}
              >
                <IconComponent size={20} />
              </div>
              <h4 className="font-semibold text-gray-900 text-sm mb-1">
                {tmpl.name}
              </h4>
              <p className="text-xs text-gray-600 mb-3">{tmpl.description}</p>

              {isSelected && (
                <div className="pt-3 border-t border-blue-200">
                  <p className="text-xs font-medium text-blue-600">Selected</p>
                </div>
              )}
            </button>
          );
        })}
      </div>

      {/* Template Details */}
      {template && (
        <div className="border-t border-gray-200 pt-6 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-gray-50 rounded-lg p-4">
              <p className="text-xs text-gray-600 font-medium mb-2">INCLUDES</p>
              <ul className="space-y-2">
                {template.includes.map((item, idx) => (
                  <li key={idx} className="text-sm text-gray-900 flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-blue-600"></span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-gray-50 rounded-lg p-4">
              <p className="text-xs text-gray-600 font-medium mb-2">FORMAT DETAILS</p>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-700">File Type:</span>
                  <span className="font-medium text-gray-900 uppercase">
                    {template.format}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-700">Est. Size:</span>
                  <span className="font-medium text-gray-900">2-4 MB</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-700">Data Scope:</span>
                  <span className="font-medium text-gray-900">
                    {template.id === 'monthly-summary' ? 'Current month' : 'All data'}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Preview Section */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <button
              type="button"
              onClick={() => setShowPreview(!showPreview)}
              className="w-full text-left font-medium text-blue-900 hover:text-blue-700 transition-colors flex items-center gap-2 text-sm"
            >
              <span>{showPreview ? '▼' : '▶'}</span>
              Preview Template Structure
            </button>

            {showPreview && (
              <div className="mt-4 bg-white rounded-lg p-4 text-xs text-gray-700 space-y-2 border border-blue-200">
                <div className="font-mono">
                  <div className="font-bold text-gray-900 mb-2">
                    {template.name.toUpperCase()}
                  </div>
                  <div className="text-blue-900">
                    {template.id === 'tax-report' && (
                      <>
                        <div>═══════════════════════════════════</div>
                        <div>TAX REPORT - {new Date().getFullYear()}</div>
                        <div>═══════════════════════════════════</div>
                        <div className="mt-2">Executive Summary</div>
                        <div>├─ Total Expenses: $X,XXX.XX</div>
                        <div>├─ Deductible Items: $X,XXX.XX</div>
                        <div>└─ Non-Deductible: $XXX.XX</div>
                        <div className="mt-2">Monthly Breakdown</div>
                        <div>├─ January: $XXX</div>
                        <div>├─ February: $XXX</div>
                        <div>└─ ... (all months)</div>
                        <div className="mt-2">Category Analysis</div>
                        <div>├─ Food & Dining: $XXX</div>
                        <div>├─ Transportation: $XXX</div>
                        <div>└─ ... (all categories)</div>
                      </>
                    )}
                    {template.id === 'monthly-summary' && (
                      <>
                        <div>═══════════════════════════════════</div>
                        <div>MONTHLY SUMMARY - {new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</div>
                        <div>═══════════════════════════════════</div>
                        <div className="mt-2">Quick Stats</div>
                        <div>├─ Total Spent: $X,XXX</div>
                        <div>├─ Avg per Day: $XX</div>
                        <div>└─ Top Category: Food ($XXX)</div>
                        <div className="mt-2">Daily Trend (Chart)</div>
                        <div>└─ Visual representation of spending</div>
                        <div className="mt-2">Category Breakdown (Pie Chart)</div>
                        <div>└─ Visual distribution by category</div>
                      </>
                    )}
                    {template.id === 'category-analysis' && (
                      <>
                        <div>═══════════════════════════════════</div>
                        <div>CATEGORY ANALYSIS REPORT</div>
                        <div>═══════════════════════════════════</div>
                        <div className="mt-2">Spending Distribution (Pie Chart)</div>
                        <div className="mt-2">Category Details Table</div>
                        <div>├─ Food: $XXX (YY%)</div>
                        <div>├─ Transportation: $XXX (YY%)</div>
                        <div>├─ Entertainment: $XXX (YY%)</div>
                        <div>├─ Shopping: $XXX (YY%)</div>
                        <div>├─ Bills: $XXX (YY%)</div>
                        <div>└─ Other: $XXX (YY%)</div>
                        <div className="mt-2">Trend Analysis</div>
                        <div>└─ Category trends over time</div>
                      </>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Download Button */}
          <button
            onClick={handleDownloadTemplate}
            disabled={isLoading}
            className="w-full py-3 px-4 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {isLoading ? (
              <>
                <Loader size={18} className="animate-spin" />
                Generating...
              </>
            ) : (
              <>
                <Download size={18} />
                Download Template
              </>
            )}
          </button>
        </div>
      )}

      {/* Downloaded List */}
      {downloadedTemplates.length > 0 && (
        <div className="border-t border-gray-200 pt-6">
          <h4 className="font-semibold text-gray-900 mb-4">Recent Downloads</h4>
          <div className="space-y-2">
            {downloadedTemplates.slice(0, 5).map((job, idx) => (
              <div
                key={job.id}
                className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
              >
                <div>
                  <p className="text-sm font-medium text-gray-900">
                    {TEMPLATES.find(t => t.id === job.templateType)?.name}
                  </p>
                  <p className="text-xs text-gray-500">
                    {new Date(job.timestamp).toLocaleString()}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <Check size={16} className="text-green-600" />
                  <span className="text-xs font-medium text-green-600">Ready</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Info Box */}
      <div className="bg-gray-50 rounded-lg p-4 text-sm text-gray-600">
        <p className="font-medium text-gray-900 mb-2">📊 Template Tips</p>
        <p>
          Templates are optimized for different use cases. Tax Report includes
          detailed breakdowns, Monthly Summary focuses on trends, and Category
          Analysis provides spending insights.
        </p>
      </div>
    </div>
  );
}
