'use client';

import { useState } from 'react';
import { Expense, ExportJob, CloudStorageProvider, ExportFormat } from '@/types';
import { cloudExportService } from '@/lib/cloudExportService';
import {
  Cloud,
  Upload,
  Check,
  AlertCircle,
  Loader,
  ExternalLink,
  Copy,
  CheckCircle,
  Lock,
} from 'lucide-react';

interface CloudStorageTabProps {
  expenses: Expense[];
  onExportCreated: (job: ExportJob) => void;
}

const CLOUD_SERVICES = [
  {
    id: 'google-drive',
    name: 'Google Drive',
    icon: '🔵',
    color: 'from-blue-500 to-blue-600',
    description: 'Secure cloud storage with easy sharing',
    connected: false,
  },
  {
    id: 'dropbox',
    name: 'Dropbox',
    icon: '💙',
    color: 'from-blue-400 to-blue-500',
    description: 'Reliable sync across all devices',
    connected: false,
  },
  {
    id: 'onedrive',
    name: 'OneDrive',
    icon: '🔷',
    color: 'from-blue-600 to-blue-700',
    description: 'Microsoft cloud integration',
    connected: false,
  },
  {
    id: 'aws-s3',
    name: 'AWS S3',
    icon: '🟧',
    color: 'from-orange-500 to-orange-600',
    description: 'Enterprise-grade storage',
    connected: false,
  },
];

export default function CloudStorageTab({
  expenses,
  onExportCreated,
}: CloudStorageTabProps) {
  const [selectedService, setSelectedService] = useState<CloudStorageProvider | null>(null);
  const [format, setFormat] = useState<ExportFormat>('csv');
  const [isLoading, setIsLoading] = useState(false);
  const [uploadedFiles, setUploadedFiles] = useState<ExportJob[]>([]);
  const [copyAlert, setCopyAlert] = useState('');

  const handleConnectService = (serviceId: CloudStorageProvider) => {
    // Simulated connection flow
    cloudExportService.updateServiceState(serviceId, {
      isConnected: true,
      lastSync: new Date().toISOString(),
    });
    // In a real app, this would redirect to OAuth flow
  };

  const handleUpload = async () => {
    if (!selectedService) return;

    setIsLoading(true);

    try {
      const job = await cloudExportService.simulateCloudUpload(
        expenses,
        selectedService,
        format
      );

      cloudExportService.saveExportJob(job);
      onExportCreated(job);
      setUploadedFiles([job, ...uploadedFiles]);
    } finally {
      setIsLoading(false);
    }
  };

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopyAlert(label);
    setTimeout(() => setCopyAlert(''), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2 mb-2">
          <Cloud size={20} className="text-blue-600" />
          Cloud Storage Integration
        </h3>
        <p className="text-sm text-gray-600">
          Connect and upload your expense exports directly to your favorite cloud
          storage services.
        </p>
      </div>

      {/* Service Selection Grid */}
      <div>
        <h4 className="font-medium text-gray-900 mb-3">Select Destination</h4>
        <div className="grid grid-cols-2 gap-4">
          {CLOUD_SERVICES.map(service => (
            <button
              key={service.id}
              onClick={() => setSelectedService(service.id as CloudStorageProvider)}
              className={`p-4 rounded-lg border-2 transition-all ${
                selectedService === service.id
                  ? 'border-blue-600 bg-blue-50'
                  : 'border-gray-200 bg-white hover:border-gray-300'
              }`}
            >
              <div className="text-3xl mb-2">{service.icon}</div>
              <h5 className="font-semibold text-gray-900">{service.name}</h5>
              <p className="text-xs text-gray-600 mt-1">{service.description}</p>
              {selectedService === service.id && (
                <div className="mt-3 pt-3 border-t border-blue-200">
                  <div className="flex items-center gap-2">
                    <Lock size={14} className="text-green-600" />
                    <span className="text-xs font-medium text-green-600">
                      Ready to upload
                    </span>
                  </div>
                </div>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Format Selection */}
      {selectedService && (
        <div className="space-y-4 border-t border-gray-200 pt-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">
              Export Format
            </label>
            <div className="grid grid-cols-4 gap-3">
              {['csv', 'json', 'pdf', 'xlsx'].map(fmt => (
                <button
                  key={fmt}
                  onClick={() => setFormat(fmt as ExportFormat)}
                  className={`py-3 px-4 rounded-lg font-medium text-sm uppercase transition-all ${
                    format === fmt
                      ? 'bg-blue-600 text-white ring-2 ring-blue-400'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {fmt}
                </button>
              ))}
            </div>
          </div>

          {/* Upload Info */}
          <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
            <div className="flex items-start gap-3">
              <AlertCircle className="text-amber-600 flex-shrink-0 mt-0.5" size={18} />
              <div className="text-sm text-amber-900">
                <p className="font-medium mb-1">Upload Details</p>
                <p>
                  {CLOUD_SERVICES.find(s => s.id === selectedService)?.name} will
                  receive your file with secure encryption. You can access it
                  anytime.
                </p>
              </div>
            </div>
          </div>

          {/* Upload Button */}
          <button
            onClick={handleUpload}
            disabled={isLoading || !selectedService}
            className="w-full py-3 px-4 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {isLoading ? (
              <>
                <Loader size={18} className="animate-spin" />
                Uploading...
              </>
            ) : (
              <>
                <Upload size={18} />
                Upload to {CLOUD_SERVICES.find(s => s.id === selectedService)?.name}
              </>
            )}
          </button>
        </div>
      )}

      {/* Uploaded Files */}
      {uploadedFiles.length > 0 && (
        <div className="border-t border-gray-200 pt-6">
          <h4 className="font-semibold text-gray-900 mb-4">Upload History</h4>
          <div className="space-y-3">
            {uploadedFiles.slice(0, 5).map(file => (
              <div
                key={file.id}
                className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <div className="flex items-center gap-3 flex-1">
                  <CheckCircle size={20} className="text-green-600 flex-shrink-0" />
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-gray-900">
                      {file.id.substring(0, 20)}...
                    </p>
                    <p className="text-xs text-gray-500">
                      {new Date(file.timestamp).toLocaleString()} • {file.fileSize}
                      KB
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {file.shareableLink && (
                    <button
                      onClick={() =>
                        copyToClipboard(file.shareableLink!, 'Link')
                      }
                      className="p-2 hover:bg-white rounded-lg transition-colors"
                      title="Copy shareable link"
                    >
                      <Copy size={16} className="text-gray-600" />
                    </button>
                  )}
                  <a
                    href="#"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 hover:bg-white rounded-lg transition-colors"
                    title="Open in cloud service"
                  >
                    <ExternalLink size={16} className="text-blue-600" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Copy Alert */}
      {copyAlert && (
        <div className="fixed bottom-4 right-4 bg-green-600 text-white px-4 py-2 rounded-lg shadow-lg flex items-center gap-2 text-sm">
          <Check size={16} />
          {copyAlert} copied to clipboard
        </div>
      )}

      {/* Info Box */}
      <div className="bg-blue-50 rounded-lg p-4 text-sm text-blue-900">
        <p className="font-medium mb-2">🔒 Security & Privacy</p>
        <p>
          All uploads are encrypted in transit and at rest. You maintain full
          control over your files and can revoke access anytime.
        </p>
      </div>
    </div>
  );
}
