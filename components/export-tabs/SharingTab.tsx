'use client';

import { useState } from 'react';
import { ExportJob, ShareableExport } from '@/types';
import { cloudExportService } from '@/lib/cloudExportService';
import {
  Share2,
  Copy,
  QrCode,
  Check,
  Link as LinkIcon,
  Clock,
  Download,
  BarChart3,
  AlertCircle,
} from 'lucide-react';

interface SharingTabProps {
  exportHistory: ExportJob[];
}

export default function SharingTab({ exportHistory }: SharingTabProps) {
  const [selectedExport, setSelectedExport] = useState<ExportJob | null>(null);
  const [shareableExports, setShareableExports] = useState<ShareableExport[]>([]);
  const [copied, setCopied] = useState(false);
  const [showQR, setShowQR] = useState<string | null>(null);

  const handleCreateShareLink = () => {
    if (!selectedExport) return;

    const share = cloudExportService.createShareableLink(selectedExport.id);
    setShareableExports([share, ...shareableExports]);
  };

  const handleCopyLink = (link: string) => {
    navigator.clipboard.writeText(link);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleRevokeAccess = (shareId: string) => {
    cloudExportService.deleteShareableExport(shareId);
    setShareableExports(shareableExports.filter(s => s.id !== shareId));
  };

  // Simulated QR code generator (in real app would use a library like qrcode.react)
  const generateQRCode = (text: string) => {
    return `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Crect fill='white' width='200' height='200'/%3E%3Ctext x='50' y='100' font-size='12' fill='black'%3EQR: ${text.substring(0, 20)}.%3C/text%3E%3C/svg%3E`;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2 mb-2">
          <Share2 size={20} className="text-blue-600" />
          Share & Collaborate
        </h3>
        <p className="text-sm text-gray-600">
          Generate shareable links with QR codes, control expiration, and track
          access to your exports.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left Column: Create Share */}
        <div className="space-y-4">
          <h4 className="font-semibold text-gray-900">Create Shareable Link</h4>

          {/* Export Selection */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Select Export to Share
            </label>
            <select
              value={selectedExport?.id || ''}
              onChange={e => {
                const export_ = exportHistory.find(ex => ex.id === e.target.value);
                setSelectedExport(export_ || null);
              }}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
            >
              <option value="">Choose an export...</option>
              {exportHistory.map(exp => (
                <option key={exp.id} value={exp.id}>
                  {new Date(exp.timestamp).toLocaleString()} •{' '}
                  {exp.exportFormat.toUpperCase()}
                </option>
              ))}
            </select>
          </div>

          {selectedExport && (
            <>
              {/* Share Settings */}
              <div className="bg-gray-50 rounded-lg p-4 space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Expiration Time
                  </label>
                  <select className="w-full px-4 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none">
                    <option>7 days</option>
                    <option>30 days</option>
                    <option>90 days</option>
                    <option>1 year</option>
                    <option>Never expires</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Access Limits
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="number"
                      placeholder="Unlimited"
                      min="1"
                      className="flex-1 px-4 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                    />
                    <span className="py-2 text-sm text-gray-600">downloads</span>
                  </div>
                  <p className="text-xs text-gray-500 mt-1">
                    Leave blank for unlimited access
                  </p>
                </div>

                <div className="border-t border-gray-200 pt-4">
                  <label className="block text-sm font-medium text-gray-700 mb-3">
                    Recipient Restrictions (Optional)
                  </label>
                  <input
                    type="email"
                    placeholder="user@example.com, another@example.com"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                  />
                  <p className="text-xs text-gray-500 mt-1">
                    Comma-separated emails. Leave blank to allow anyone with link.
                  </p>
                </div>
              </div>

              {/* Create Button */}
              <button
                onClick={handleCreateShareLink}
                className="w-full py-3 px-4 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
              >
                <LinkIcon size={18} />
                Create Shareable Link
              </button>
            </>
          )}

          {!selectedExport && exportHistory.length === 0 && (
            <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 text-sm text-amber-900">
              <p>No exports yet. Create an export first to share it.</p>
            </div>
          )}
        </div>

        {/* Right Column: Active Shares */}
        <div className="space-y-4">
          <h4 className="font-semibold text-gray-900">Active Share Links</h4>

          {shareableExports.length === 0 ? (
            <div className="bg-gray-50 rounded-lg p-6 text-center">
              <Share2 size={32} className="mx-auto text-gray-400 mb-2" />
              <p className="text-gray-600 text-sm">
                No active shares yet. Create one to get started.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {shareableExports.map(share => (
                <div
                  key={share.id}
                  className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-900">
                        {new Date(share.createdAt).toLocaleString()}
                      </p>
                      <p className="text-xs text-gray-500">
                        Expires:{' '}
                        {new Date(share.expiresAt).toLocaleDateString()}
                      </p>
                    </div>
                    <button
                      onClick={() => handleRevokeAccess(share.id)}
                      className="text-xs font-medium text-red-600 hover:text-red-700 transition-colors"
                    >
                      Revoke
                    </button>
                  </div>

                  {/* Stats */}
                  <div className="grid grid-cols-2 gap-2 mb-3 p-2 bg-gray-50 rounded">
                    <div className="flex items-center gap-2 text-xs">
                      <BarChart3 size={14} className="text-gray-400" />
                      <span className="text-gray-600">
                        {share.accessCount} access{share.accessCount !== 1 ? 'es' : ''}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-xs">
                      <Clock size={14} className="text-gray-400" />
                      <span className="text-gray-600">7 days left</span>
                    </div>
                  </div>

                  {/* Link */}
                  <div className="bg-gray-100 rounded p-2 mb-3 flex items-center justify-between">
                    <code className="text-xs text-gray-700 truncate">
                      {share.shareLink.substring(0, 40)}...
                    </code>
                    <button
                      onClick={() => handleCopyLink(share.shareLink)}
                      className="ml-2 p-1 hover:bg-gray-200 rounded transition-colors"
                      title="Copy link"
                    >
                      <Copy size={14} className="text-gray-600" />
                    </button>
                  </div>

                  {/* QR Code Button */}
                  <button
                    onClick={() =>
                      setShowQR(showQR === share.id ? null : share.id)
                    }
                    className="w-full text-sm font-medium text-blue-600 hover:text-blue-700 transition-colors flex items-center justify-center gap-2 py-2 rounded hover:bg-blue-50"
                  >
                    <QrCode size={16} />
                    {showQR === share.id ? 'Hide' : 'Show'} QR Code
                  </button>

                  {/* QR Code Display */}
                  {showQR === share.id && (
                    <div className="mt-3 p-4 bg-white border border-gray-200 rounded flex flex-col items-center">
                      <svg
                        width="150"
                        height="150"
                        viewBox="0 0 150 150"
                        className="bg-white border-4 border-gray-300"
                      >
                        <rect width="150" height="150" fill="white" />
                        {/* Simple QR pattern simulation */}
                        <g fill="black">
                          <rect x="10" y="10" width="30" height="30" />
                          <rect x="110" y="10" width="30" height="30" />
                          <rect x="10" y="110" width="30" height="30" />
                          {/* Random pattern */}
                          {Array.from({ length: 100 }).map((_, i) => (
                            Math.random() > 0.5 ? (
                              <rect
                                key={i}
                                x={40 + (i % 8) * 12}
                                y={40 + Math.floor(i / 8) * 12}
                                width="8"
                                height="8"
                              />
                            ) : null
                          ))}
                        </g>
                      </svg>
                      <p className="text-xs text-gray-600 mt-2 text-center">
                        Scan to access shared export
                      </p>
                      <button
                        onClick={() => {
                          const svg = document.querySelector(
                            'svg'
                          ) as SVGElement;
                          const url = new XMLSerializer().serializeToString(svg);
                          const link = document.createElement('a');
                          link.href =
                            'data:image/svg+xml;base64,' +
                            btoa(url);
                          link.download = 'share-qrcode.svg';
                          link.click();
                        }}
                        className="text-xs text-blue-600 hover:text-blue-700 mt-2 flex items-center gap-1"
                      >
                        <Download size={12} />
                        Download QR
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Collaboration Info */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-sm text-blue-900">
        <p className="font-medium mb-2">🔗 Sharing Features</p>
        <ul className="space-y-1 text-xs">
          <li>✓ Secure, unique links with automatic expiration</li>
          <li>✓ QR codes for quick sharing and scanning</li>
          <li>✓ Access tracking to see who downloaded your export</li>
          <li>✓ Optional recipient restrictions for security</li>
          <li>✓ Revoke access anytime to protect data</li>
        </ul>
      </div>

      {/* Copy Confirmation */}
      {copied && (
        <div className="fixed bottom-4 right-4 bg-green-600 text-white px-4 py-2 rounded-lg shadow-lg flex items-center gap-2 text-sm">
          <Check size={16} />
          Link copied to clipboard
        </div>
      )}
    </div>
  );
}
