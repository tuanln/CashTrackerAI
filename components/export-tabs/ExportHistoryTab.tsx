'use client';

import { useState } from 'react';
import { ExportJob } from '@/types';
import {
  History,
  Download,
  Trash2,
  Mail,
  Cloud,
  FileText,
  ExternalLink,
  Filter,
  Calendar,
  Check,
  AlertCircle,
} from 'lucide-react';

interface ExportHistoryTabProps {
  history: ExportJob[];
  onDelete: (jobId: string) => void;
}

export default function ExportHistoryTab({
  history,
  onDelete,
}: ExportHistoryTabProps) {
  const [filterStatus, setFilterStatus] = useState<'all' | 'completed' | 'failed' | 'pending'>('all');
  const [filterFormat, setFilterFormat] = useState<'all' | string>('all');
  const [sortBy, setSortBy] = useState<'newest' | 'oldest'>('newest');

  const getDestinationIcon = (job: ExportJob) => {
    if (job.destination === 'email') return <Mail size={16} />;
    if (job.destination === 'cloud') return <Cloud size={16} />;
    return <Download size={16} />;
  };

  const getStatusColor = (status: string) => {
    if (status === 'completed') return 'bg-green-100 text-green-800';
    if (status === 'failed') return 'bg-red-100 text-red-800';
    return 'bg-yellow-100 text-yellow-800';
  };

  const getStatusIcon = (status: string) => {
    if (status === 'completed') return <Check size={14} />;
    if (status === 'failed') return <AlertCircle size={14} />;
    return <Calendar size={14} className="animate-pulse" />;
  };

  const filteredHistory = history
    .filter(job => (filterStatus === 'all' ? true : job.status === filterStatus))
    .filter(job => (filterFormat === 'all' ? true : job.exportFormat === filterFormat))
    .sort((a, b) => {
      const aTime = new Date(a.timestamp).getTime();
      const bTime = new Date(b.timestamp).getTime();
      return sortBy === 'newest' ? bTime - aTime : aTime - bTime;
    });

  const uniqueFormats = ['all', ...new Set(history.map(h => h.exportFormat))];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2 mb-2">
          <History size={20} className="text-blue-600" />
          Export History
        </h3>
        <p className="text-sm text-gray-600">
          View, manage, and re-download all your past exports. Track status and
          monitor export activity.
        </p>
      </div>

      {/* Filters */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4 bg-gray-50 rounded-lg">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Status
          </label>
          <select
            value={filterStatus}
            onChange={e => setFilterStatus(e.target.value as any)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
          >
            <option value="all">All Status</option>
            <option value="completed">Completed</option>
            <option value="pending">Pending</option>
            <option value="failed">Failed</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Format
          </label>
          <select
            value={filterFormat}
            onChange={e => setFilterFormat(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
          >
            {uniqueFormats.map(fmt => (
              <option key={fmt} value={fmt}>
                {fmt === 'all' ? 'All Formats' : fmt.toUpperCase()}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Sort By
          </label>
          <select
            value={sortBy}
            onChange={e => setSortBy(e.target.value as any)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
          >
            <option value="newest">Newest First</option>
            <option value="oldest">Oldest First</option>
          </select>
        </div>
      </div>

      {/* Stats */}
      {history.length > 0 && (
        <div className="grid grid-cols-4 gap-4">
          <div className="bg-blue-50 rounded-lg p-4 text-center">
            <p className="text-3xl font-bold text-blue-600">{history.length}</p>
            <p className="text-xs text-gray-600 mt-1">Total Exports</p>
          </div>
          <div className="bg-green-50 rounded-lg p-4 text-center">
            <p className="text-3xl font-bold text-green-600">
              {history.filter(h => h.status === 'completed').length}
            </p>
            <p className="text-xs text-gray-600 mt-1">Completed</p>
          </div>
          <div className="bg-yellow-50 rounded-lg p-4 text-center">
            <p className="text-3xl font-bold text-yellow-600">
              {history.filter(h => h.status === 'pending').length}
            </p>
            <p className="text-xs text-gray-600 mt-1">In Progress</p>
          </div>
          <div className="bg-red-50 rounded-lg p-4 text-center">
            <p className="text-3xl font-bold text-red-600">
              {history.filter(h => h.status === 'failed').length}
            </p>
            <p className="text-xs text-gray-600 mt-1">Failed</p>
          </div>
        </div>
      )}

      {/* Export List */}
      {filteredHistory.length === 0 ? (
        <div className="bg-gray-50 rounded-lg p-12 text-center">
          <History size={40} className="mx-auto text-gray-400 mb-3" />
          <p className="text-gray-600 mb-2">No exports found</p>
          <p className="text-sm text-gray-500">
            {history.length === 0
              ? 'Create your first export to get started'
              : 'Try adjusting your filters'}
          </p>
        </div>
      ) : (
        <div className="space-y-3 max-h-[600px] overflow-y-auto">
          {filteredHistory.map(job => (
            <div
              key={job.id}
              className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
            >
              <div className="flex items-start justify-between mb-3">
                {/* Left Section */}
                <div className="flex items-start gap-4 flex-1">
                  {/* Icon */}
                  <div className="flex-shrink-0 mt-1">
                    <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center text-gray-600">
                      {getDestinationIcon(job)}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="font-semibold text-gray-900">
                        {job.destination === 'email'
                          ? 'Email Export'
                          : job.destination === 'cloud'
                            ? 'Cloud Upload'
                            : 'Local Download'}
                      </h4>
                      <span
                        className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(
                          job.status
                        )}`}
                      >
                        {getStatusIcon(job.status)}
                        {job.status.charAt(0).toUpperCase() + job.status.slice(1)}
                      </span>
                    </div>

                    <div className="flex items-center gap-4 text-xs text-gray-600">
                      <span className="uppercase font-medium text-gray-700">
                        {job.exportFormat}
                      </span>
                      <span>{job.fileSize} KB</span>
                      <span>{new Date(job.timestamp).toLocaleString()}</span>
                    </div>

                    {job.recipientEmail && (
                      <p className="text-xs text-gray-600 mt-1">
                        To: {job.recipientEmail}
                      </p>
                    )}

                    {job.destinationService && (
                      <p className="text-xs text-gray-600 mt-1">
                        Service: {job.destinationService.replace('-', ' ').toUpperCase()}
                      </p>
                    )}
                  </div>
                </div>

                {/* Right Section - Actions */}
                <div className="flex items-center gap-2 ml-4">
                  {job.status === 'completed' && job.downloadUrl && (
                    <a
                      href="#"
                      className="p-2 text-gray-400 hover:text-blue-600 transition-colors"
                      title="Download"
                    >
                      <Download size={18} />
                    </a>
                  )}

                  {job.shareableLink && (
                    <a
                      href="#"
                      className="p-2 text-gray-400 hover:text-blue-600 transition-colors"
                      title="View shared link"
                    >
                      <ExternalLink size={18} />
                    </a>
                  )}

                  <button
                    onClick={() => onDelete(job.id)}
                    className="p-2 text-gray-400 hover:text-red-600 transition-colors"
                    title="Delete"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>

              {/* Expiration Info */}
              {job.expiresAt && (
                <div className="text-xs text-gray-500 pt-3 border-t border-gray-200">
                  Expires: {new Date(job.expiresAt).toLocaleDateString()}
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Timeline View Info */}
      {history.length > 0 && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-sm text-blue-900">
          <p className="font-medium mb-2">📊 Export Activity Timeline</p>
          <p className="text-xs">
            Your export history is automatically preserved for 90 days. Old exports
            are archived to save space but remain accessible in your cloud backups.
          </p>
        </div>
      )}
    </div>
  );
}
