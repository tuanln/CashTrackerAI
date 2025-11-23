'use client';

import { useState } from 'react';
import { BackupSchedule, CloudStorageProvider } from '@/types';
import { cloudExportService } from '@/lib/cloudExportService';
import {
  Clock,
  Plus,
  Trash2,
  Check,
  AlertCircle,
  Toggle2,
  Calendar,
  Zap,
} from 'lucide-react';

interface BackupSchedulingTabProps {
  schedules: BackupSchedule[];
  onScheduleSaved: (schedule: BackupSchedule) => void;
}

const STORAGE_PROVIDERS: { id: CloudStorageProvider; name: string; icon: string }[] = [
  { id: 'google-drive', name: 'Google Drive', icon: '🔵' },
  { id: 'dropbox', name: 'Dropbox', icon: '💙' },
  { id: 'onedrive', name: 'OneDrive', icon: '🔷' },
  { id: 'aws-s3', name: 'AWS S3', icon: '🟧' },
];

export default function BackupSchedulingTab({
  schedules,
  onScheduleSaved,
}: BackupSchedulingTabProps) {
  const [showNewSchedule, setShowNewSchedule] = useState(false);
  const [frequency, setFrequency] = useState<'daily' | 'weekly' | 'monthly'>('daily');
  const [time, setTime] = useState('09:00');
  const [dayOfWeek, setDayOfWeek] = useState(1);
  const [dayOfMonth, setDayOfMonth] = useState(1);
  const [selectedServices, setSelectedServices] = useState<CloudStorageProvider[]>([]);
  const [retentionDays, setRetentionDays] = useState(30);

  const handleAddService = (service: CloudStorageProvider) => {
    if (selectedServices.includes(service)) {
      setSelectedServices(selectedServices.filter(s => s !== service));
    } else {
      setSelectedServices([...selectedServices, service]);
    }
  };

  const handleCreateSchedule = () => {
    if (selectedServices.length === 0) {
      alert('Please select at least one storage service');
      return;
    }

    const schedule: BackupSchedule = {
      id: `schedule_${Date.now()}`,
      enabled: true,
      frequency,
      dayOfWeek,
      dayOfMonth,
      time,
      services: selectedServices,
      lastRun: undefined,
      nextRun: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
      retentionDays,
    };

    cloudExportService.saveBackupSchedule(schedule);
    onScheduleSaved(schedule);

    // Reset form
    setShowNewSchedule(false);
    setSelectedServices([]);
    setFrequency('daily');
    setTime('09:00');
  };

  const handleToggleSchedule = (scheduleId: string, enabled: boolean) => {
    const schedule = schedules.find(s => s.id === scheduleId);
    if (schedule) {
      const updated = { ...schedule, enabled: !enabled };
      cloudExportService.saveBackupSchedule(updated);
      onScheduleSaved(updated);
    }
  };

  const handleDeleteSchedule = (scheduleId: string) => {
    cloudExportService.deleteBackupSchedule(scheduleId);
  };

  const getNextRunText = (frequency: string, dayOfWeek?: number, dayOfMonth?: number) => {
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    if (frequency === 'daily') return 'Every day';
    if (frequency === 'weekly') return `Every ${days[dayOfWeek || 0]}`;
    if (frequency === 'monthly') return `Every month on day ${dayOfMonth}`;
    return 'Unknown';
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2 mb-2">
          <Clock size={20} className="text-blue-600" />
          Automatic Backup Scheduling
        </h3>
        <p className="text-sm text-gray-600">
          Set up recurring automated exports to protect your expense data. Choose
          frequency, time, and cloud destinations.
        </p>
      </div>

      {/* Active Schedules */}
      {schedules.length > 0 && (
        <div className="space-y-3">
          <h4 className="font-semibold text-gray-900">Active Schedules</h4>
          {schedules.map(schedule => (
            <div
              key={schedule.id}
              className={`border rounded-lg p-4 transition-all ${
                schedule.enabled
                  ? 'border-green-200 bg-green-50'
                  : 'border-gray-200 bg-gray-50'
              }`}
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3 flex-1">
                  <button
                    onClick={() =>
                      handleToggleSchedule(schedule.id, schedule.enabled)
                    }
                    className={`transition-colors ${
                      schedule.enabled
                        ? 'text-green-600 hover:text-green-700'
                        : 'text-gray-400 hover:text-gray-600'
                    }`}
                  >
                    <Toggle2 size={20} />
                  </button>
                  <div className="flex-1">
                    <h5 className="font-medium text-gray-900">
                      {getNextRunText(
                        schedule.frequency,
                        schedule.dayOfWeek,
                        schedule.dayOfMonth
                      )}{' '}
                      at {schedule.time}
                    </h5>
                    <p className="text-xs text-gray-600 mt-1">
                      Destinations: {schedule.services.join(', ')} • Retention:{' '}
                      {schedule.retentionDays} days
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => handleDeleteSchedule(schedule.id)}
                  className="p-2 text-gray-400 hover:text-red-600 transition-colors"
                  title="Delete schedule"
                >
                  <Trash2 size={18} />
                </button>
              </div>

              {schedule.lastRun && (
                <div className="text-xs text-gray-600 pt-3 border-t border-gray-200">
                  Last run: {new Date(schedule.lastRun).toLocaleString()}
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* New Schedule Form */}
      {!showNewSchedule ? (
        <button
          onClick={() => setShowNewSchedule(true)}
          className="w-full py-3 px-4 border-2 border-dashed border-blue-400 text-blue-600 rounded-lg font-semibold hover:bg-blue-50 transition-colors flex items-center justify-center gap-2"
        >
          <Plus size={20} />
          Create New Schedule
        </button>
      ) : (
        <div className="border-2 border-blue-200 rounded-lg p-6 bg-blue-50 space-y-4">
          <h4 className="font-semibold text-gray-900">New Backup Schedule</h4>

          {/* Frequency Selection */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">
              Backup Frequency
            </label>
            <div className="grid grid-cols-3 gap-3">
              {(['daily', 'weekly', 'monthly'] as const).map(freq => (
                <button
                  key={freq}
                  onClick={() => setFrequency(freq)}
                  className={`py-2 px-3 rounded-lg font-medium text-sm uppercase transition-all ${
                    frequency === freq
                      ? 'bg-blue-600 text-white'
                      : 'bg-white text-gray-700 border border-gray-300 hover:border-gray-400'
                  }`}
                >
                  {freq}
                </button>
              ))}
            </div>
          </div>

          {/* Time Selection */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Backup Time (24-hour format)
            </label>
            <input
              type="time"
              value={time}
              onChange={e => setTime(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
            />
          </div>

          {/* Day Selection for Weekly/Monthly */}
          {frequency === 'weekly' && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Day of Week
              </label>
              <select
                value={dayOfWeek}
                onChange={e => setDayOfWeek(parseInt(e.target.value))}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
              >
                {['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'].map(
                  (day, idx) => (
                    <option key={idx} value={idx}>
                      {day}
                    </option>
                  )
                )}
              </select>
            </div>
          )}

          {frequency === 'monthly' && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Day of Month
              </label>
              <input
                type="number"
                min="1"
                max="31"
                value={dayOfMonth}
                onChange={e => setDayOfMonth(parseInt(e.target.value))}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
              />
            </div>
          )}

          {/* Cloud Service Selection */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">
              Backup Destinations (select at least one)
            </label>
            <div className="grid grid-cols-2 gap-3">
              {STORAGE_PROVIDERS.map(provider => (
                <button
                  key={provider.id}
                  onClick={() => handleAddService(provider.id)}
                  className={`p-3 rounded-lg border-2 transition-all text-left ${
                    selectedServices.includes(provider.id)
                      ? 'border-blue-600 bg-blue-50'
                      : 'border-gray-300 bg-white hover:border-gray-400'
                  }`}
                >
                  <div className="text-lg mb-1">{provider.icon}</div>
                  <p className="text-sm font-medium text-gray-900">
                    {provider.name}
                  </p>
                  {selectedServices.includes(provider.id) && (
                    <p className="text-xs text-blue-600 font-medium mt-1">✓ Selected</p>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Retention Policy */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              File Retention Policy
            </label>
            <div className="flex items-center gap-3">
              <input
                type="number"
                min="7"
                max="365"
                step="7"
                value={retentionDays}
                onChange={e => setRetentionDays(parseInt(e.target.value))}
                className="w-20 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
              />
              <span className="text-sm text-gray-700">days</span>
            </div>
            <p className="text-xs text-gray-600 mt-1">
              Older backups will be automatically deleted to save storage space
            </p>
          </div>

          {/* Info Box */}
          <div className="bg-white rounded-lg p-3 border border-blue-200">
            <p className="text-xs text-blue-900 font-medium mb-1">📅 Schedule Preview</p>
            <p className="text-xs text-blue-800">
              Your export will run{' '}
              {getNextRunText(frequency, dayOfWeek, dayOfMonth).toLowerCase()} at{' '}
              {time} and automatically upload to your selected cloud services.
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 pt-4 border-t border-blue-200">
            <button
              onClick={handleCreateSchedule}
              className="flex-1 py-2 px-4 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
            >
              <Check size={18} />
              Create Schedule
            </button>
            <button
              onClick={() => {
                setShowNewSchedule(false);
                setSelectedServices([]);
              }}
              className="flex-1 py-2 px-4 border border-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Empty State */}
      {schedules.length === 0 && !showNewSchedule && (
        <div className="bg-gray-50 rounded-lg p-6 text-center">
          <Zap size={32} className="mx-auto text-gray-400 mb-2" />
          <p className="text-gray-600 text-sm mb-4">
            No backup schedules yet. Create one to automate your exports.
          </p>
        </div>
      )}

      {/* Info Box */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-sm text-blue-900 space-y-2">
        <p className="font-medium">⚙️ Backup Automation Benefits</p>
        <ul className="text-xs space-y-1">
          <li>✓ Never lose your expense data - automatic daily backups</li>
          <li>✓ Redundancy across multiple cloud services</li>
          <li>✓ Automatic cleanup of old backups based on retention policy</li>
          <li>✓ Email notifications when backups complete</li>
          <li>✓ One-click restore to recover from accidental changes</li>
        </ul>
      </div>
    </div>
  );
}
