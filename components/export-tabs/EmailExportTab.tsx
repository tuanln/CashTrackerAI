'use client';

import { useState } from 'react';
import { Expense, ExportJob, ExportFormat } from '@/types';
import { cloudExportService } from '@/lib/cloudExportService';
import {
  Mail,
  Send,
  Check,
  AlertCircle,
  Loader,
  Eye,
  Copy,
} from 'lucide-react';

interface EmailExportTabProps {
  expenses: Expense[];
  onExportCreated: (job: ExportJob) => void;
}

export default function EmailExportTab({
  expenses,
  onExportCreated,
}: EmailExportTabProps) {
  const [email, setEmail] = useState('');
  const [format, setFormat] = useState<ExportFormat>('csv');
  const [isLoading, setIsLoading] = useState(false);
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [sentEmails, setSentEmails] = useState<string[]>([]);

  const handleSendEmail = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email.trim()) {
      setStatus('error');
      setErrorMessage('Please enter a recipient email');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus('error');
      setErrorMessage('Please enter a valid email address');
      return;
    }

    setIsLoading(true);
    setStatus('sending');

    try {
      const job = await cloudExportService.simulateEmailExport(
        expenses,
        email,
        format
      );

      cloudExportService.saveExportJob(job);
      onExportCreated(job);

      setSentEmails([...sentEmails, email]);
      setEmail('');
      setStatus('success');
      setErrorMessage('');

      setTimeout(() => setStatus('idle'), 4000);
    } catch (error) {
      setStatus('error');
      setErrorMessage('Failed to send email. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2 mb-2">
          <Mail size={20} className="text-blue-600" />
          Send Expense Report via Email
        </h3>
        <p className="text-sm text-gray-600">
          Generate and email your expense report to any recipient. The file will
          be attached and ready to download.
        </p>
      </div>

      {/* Main Form */}
      <div className="space-y-4">
        <form onSubmit={handleSendEmail} className="space-y-4">
          {/* Recipient Email */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Recipient Email Address
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-3 text-gray-400" size={18} />
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="accountant@example.com"
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                disabled={isLoading}
              />
            </div>
            {email && (
              <div className="mt-2 text-sm text-gray-600">
                ✓ Will send to: <span className="font-medium">{email}</span>
              </div>
            )}
          </div>

          {/* Format Selection */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">
              Export Format
            </label>
            <div className="grid grid-cols-4 gap-3">
              {['csv', 'json', 'pdf', 'xlsx'].map(fmt => (
                <button
                  key={fmt}
                  type="button"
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

          {/* Preview Info */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <div className="flex items-start gap-3">
              <Eye className="text-blue-600 flex-shrink-0 mt-0.5" size={18} />
              <div className="text-sm text-blue-900">
                <p className="font-medium mb-1">Email Preview</p>
                <p className="text-blue-800">
                  Subject: "Expense Report - {new Date().toLocaleDateString()}"
                </p>
                <p className="text-blue-800">
                  Attachment: expenses_{new Date().toISOString().split('T')[0]}.{format}
                </p>
              </div>
            </div>
          </div>

          {/* Status Messages */}
          {status === 'error' && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-start gap-3">
              <AlertCircle className="text-red-600 flex-shrink-0 mt-0.5" size={18} />
              <div>
                <p className="font-medium text-red-900">Error</p>
                <p className="text-sm text-red-800">{errorMessage}</p>
              </div>
            </div>
          )}

          {status === 'success' && (
            <div className="bg-green-50 border border-green-200 rounded-lg p-4 flex items-start gap-3">
              <Check className="text-green-600 flex-shrink-0 mt-0.5" size={18} />
              <div>
                <p className="font-medium text-green-900">Sent Successfully!</p>
                <p className="text-sm text-green-800">
                  Email sent to {email}. Check your inbox in a few moments.
                </p>
              </div>
            </div>
          )}

          {/* Send Button */}
          <button
            type="submit"
            disabled={isLoading || !email.trim()}
            className="w-full py-3 px-4 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {isLoading ? (
              <>
                <Loader size={18} className="animate-spin" />
                Sending...
              </>
            ) : (
              <>
                <Send size={18} />
                Send Email
              </>
            )}
          </button>
        </form>
      </div>

      {/* Send History */}
      {sentEmails.length > 0 && (
        <div className="border-t border-gray-200 pt-6">
          <h4 className="font-semibold text-gray-900 mb-3">Recent Sends</h4>
          <div className="space-y-2">
            {sentEmails.map((sentEmail, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
              >
                <div>
                  <p className="text-sm font-medium text-gray-900">{sentEmail}</p>
                  <p className="text-xs text-gray-500">
                    {new Date().toLocaleTimeString()}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <Check size={16} className="text-green-600" />
                  <span className="text-xs font-medium text-green-600">Sent</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Info Box */}
      <div className="bg-gray-50 rounded-lg p-4 text-sm text-gray-600">
        <p className="font-medium text-gray-900 mb-2">💡 Pro Tip</p>
        <p>
          You can send to multiple recipients. We'll track each delivery and you
          can resend anytime. Email delivery is typically instant.
        </p>
      </div>
    </div>
  );
}
