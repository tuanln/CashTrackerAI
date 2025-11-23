'use client';

import { useState, useEffect } from 'react';
import { Expense, ExportJob, BackupSchedule, ShareableExport } from '@/types';
import { cloudExportService } from '@/lib/cloudExportService';
import EmailExportTab from './export-tabs/EmailExportTab';
import CloudStorageTab from './export-tabs/CloudStorageTab';
import ExportTemplatesTab from './export-tabs/ExportTemplatesTab';
import SharingTab from './export-tabs/SharingTab';
import BackupSchedulingTab from './export-tabs/BackupSchedulingTab';
import ExportHistoryTab from './export-tabs/ExportHistoryTab';
import {
  X,
  Mail,
  Cloud,
  Database,
  Share2,
  Clock,
  History,
  ChevronRight,
  Zap,
} from 'lucide-react';

interface CloudExportCenterProps {
  expenses: Expense[];
  onClose: () => void;
}

export default function CloudExportCenter({
  expenses,
  onClose,
}: CloudExportCenterProps) {
  const [activeTab, setActiveTab] = useState<
    'email' | 'storage' | 'templates' | 'sharing' | 'scheduling' | 'history'
  >('email');
  const [exportHistory, setExportHistory] = useState<ExportJob[]>([]);
  const [backupSchedules, setBackupSchedules] = useState<BackupSchedule[]>([]);

  useEffect(() => {
    setExportHistory(cloudExportService.getExportHistory());
    setBackupSchedules(cloudExportService.getBackupSchedules());
  }, []);

  const handleExportJobCreated = (job: ExportJob) => {
    const updated = [job, ...exportHistory];
    setExportHistory(updated);
  };

  const handleScheduleSaved = (schedule: BackupSchedule) => {
    const updated = backupSchedules.filter(s => s.id !== schedule.id);
    updated.push(schedule);
    setBackupSchedules(updated);
  };

  const tabs = [
    { id: 'email', label: 'Email Export', icon: Mail },
    { id: 'storage', label: 'Cloud Storage', icon: Cloud },
    { id: 'templates', label: 'Templates', icon: Database },
    { id: 'sharing', label: 'Share & QR', icon: Share2 },
    { id: 'scheduling', label: 'Auto Backup', icon: Clock },
    { id: 'history', label: 'History', icon: History },
  ];

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black bg-opacity-40 transition-opacity"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="flex min-h-screen items-center justify-center p-4">
        <div className="relative w-full max-w-4xl rounded-xl bg-white shadow-2xl">
          {/* Header */}
          <div className="border-b border-gray-200 bg-gradient-to-r from-blue-600 to-blue-700 px-6 py-6 text-white">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-white bg-opacity-20 p-2">
                  <Zap className="text-white" size={24} />
                </div>
                <div>
                  <h2 className="text-2xl font-bold">Cloud Export Center</h2>
                  <p className="text-sm text-blue-100">
                    Modern data export with cloud integration, sharing & automation
                  </p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="rounded-lg p-2 hover:bg-white hover:bg-opacity-20 transition-colors"
              >
                <X size={24} />
              </button>
            </div>
          </div>

          {/* Tabs Navigation */}
          <div className="border-b border-gray-200 bg-gray-50 px-6">
            <div className="flex overflow-x-auto">
              {tabs.map(tab => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as any)}
                    className={`flex items-center gap-2 border-b-2 px-4 py-4 font-medium transition-colors whitespace-nowrap ${
                      isActive
                        ? 'border-blue-600 text-blue-600'
                        : 'border-transparent text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    <Icon size={18} />
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Tab Content */}
          <div className="overflow-y-auto max-h-[calc(100vh-300px)] p-6">
            {activeTab === 'email' && (
              <EmailExportTab
                expenses={expenses}
                onExportCreated={handleExportJobCreated}
              />
            )}

            {activeTab === 'storage' && (
              <CloudStorageTab
                expenses={expenses}
                onExportCreated={handleExportJobCreated}
              />
            )}

            {activeTab === 'templates' && (
              <ExportTemplatesTab
                expenses={expenses}
                onExportCreated={handleExportJobCreated}
              />
            )}

            {activeTab === 'sharing' && (
              <SharingTab exportHistory={exportHistory} />
            )}

            {activeTab === 'scheduling' && (
              <BackupSchedulingTab
                schedules={backupSchedules}
                onScheduleSaved={handleScheduleSaved}
              />
            )}

            {activeTab === 'history' && (
              <ExportHistoryTab
                history={exportHistory}
                onDelete={jobId => {
                  cloudExportService.deleteExportJob(jobId);
                  setExportHistory(
                    exportHistory.filter(job => job.id !== jobId)
                  );
                }}
              />
            )}
          </div>

          {/* Footer Info */}
          <div className="border-t border-gray-200 bg-gray-50 px-6 py-4">
            <div className="flex items-center justify-between">
              <div className="text-sm text-gray-600">
                <span className="font-medium">{expenses.length}</span> expenses
                ready to export
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <span className="inline-block h-2 w-2 rounded-full bg-green-500"></span>
                Cloud services operational
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
