import { Expense, ExportJob, BackupSchedule, ShareableExport, ExportTemplateConfig, ExportTemplateType, CloudStorageProvider } from '@/types';

const STORAGE_KEY_EXPORTS = 'cloud_export_jobs';
const STORAGE_KEY_SCHEDULES = 'cloud_backup_schedules';
const STORAGE_KEY_SERVICES = 'cloud_services_state';
const STORAGE_KEY_SHARES = 'cloud_shareable_exports';

export const cloudExportService = {
  // Export History Management
  saveExportJob(job: ExportJob): ExportJob {
    if (typeof window === 'undefined') return job;

    try {
      const existingJobs = JSON.parse(localStorage.getItem(STORAGE_KEY_EXPORTS) || '[]') as ExportJob[];
      const updatedJobs = [job, ...existingJobs];
      localStorage.setItem(STORAGE_KEY_EXPORTS, JSON.stringify(updatedJobs));
      return job;
    } catch (error) {
      console.error('Failed to save export job:', error);
      return job;
    }
  },

  getExportHistory(): ExportJob[] {
    if (typeof window === 'undefined') return [];

    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY_EXPORTS) || '[]') as ExportJob[];
    } catch (error) {
      console.error('Failed to load export history:', error);
      return [];
    }
  },

  deleteExportJob(jobId: string): void {
    if (typeof window === 'undefined') return;

    try {
      const jobs = this.getExportHistory();
      const filtered = jobs.filter(job => job.id !== jobId);
      localStorage.setItem(STORAGE_KEY_EXPORTS, JSON.stringify(filtered));
    } catch (error) {
      console.error('Failed to delete export job:', error);
    }
  },

  clearExportHistory(): void {
    if (typeof window === 'undefined') return;

    try {
      localStorage.setItem(STORAGE_KEY_EXPORTS, JSON.stringify([]));
    } catch (error) {
      console.error('Failed to clear export history:', error);
    }
  },

  // Backup Schedule Management
  saveBackupSchedule(schedule: BackupSchedule): BackupSchedule {
    if (typeof window === 'undefined') return schedule;

    try {
      const existingSchedules = JSON.parse(localStorage.getItem(STORAGE_KEY_SCHEDULES) || '[]') as BackupSchedule[];
      const updated = existingSchedules.filter(s => s.id !== schedule.id);
      updated.push(schedule);
      localStorage.setItem(STORAGE_KEY_SCHEDULES, JSON.stringify(updated));
      return schedule;
    } catch (error) {
      console.error('Failed to save backup schedule:', error);
      return schedule;
    }
  },

  getBackupSchedules(): BackupSchedule[] {
    if (typeof window === 'undefined') return [];

    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY_SCHEDULES) || '[]') as BackupSchedule[];
    } catch (error) {
      console.error('Failed to load backup schedules:', error);
      return [];
    }
  },

  deleteBackupSchedule(scheduleId: string): void {
    if (typeof window === 'undefined') return;

    try {
      const schedules = this.getBackupSchedules();
      const filtered = schedules.filter(s => s.id !== scheduleId);
      localStorage.setItem(STORAGE_KEY_SCHEDULES, JSON.stringify(filtered));
    } catch (error) {
      console.error('Failed to delete backup schedule:', error);
    }
  },

  // Cloud Service Connection State
  updateServiceState(serviceId: string, state: Partial<any>): void {
    if (typeof window === 'undefined') return;

    try {
      const services = JSON.parse(localStorage.getItem(STORAGE_KEY_SERVICES) || '{}');
      services[serviceId] = { ...services[serviceId], ...state };
      localStorage.setItem(STORAGE_KEY_SERVICES, JSON.stringify(services));
    } catch (error) {
      console.error('Failed to update service state:', error);
    }
  },

  getServiceState(serviceId: string): Record<string, any> {
    if (typeof window === 'undefined') return {};

    try {
      const services = JSON.parse(localStorage.getItem(STORAGE_KEY_SERVICES) || '{}');
      return services[serviceId] || {};
    } catch (error) {
      console.error('Failed to get service state:', error);
      return {};
    }
  },

  // Shareable Export Management
  createShareableLink(jobId: string): ShareableExport {
    const id = `share_${Date.now()}`;
    const token = Math.random().toString(36).substring(2, 15);
    const now = new Date();
    const expiresAt = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000); // 7 days

    const qrCode = `https://expense-tracker.local/share/${token}`; // Simulated QR code data
    const shareLink = `${window.location.origin}?share=${token}`;

    const share: ShareableExport = {
      id,
      jobId,
      token,
      createdAt: now.toISOString(),
      expiresAt: expiresAt.toISOString(),
      accessCount: 0,
      qrCode,
      shareLink,
    };

    if (typeof window !== 'undefined') {
      try {
        const shares = JSON.parse(localStorage.getItem(STORAGE_KEY_SHARES) || '[]') as ShareableExport[];
        shares.push(share);
        localStorage.setItem(STORAGE_KEY_SHARES, JSON.stringify(shares));
      } catch (error) {
        console.error('Failed to save shareable export:', error);
      }
    }

    return share;
  },

  getShareableExports(): ShareableExport[] {
    if (typeof window === 'undefined') return [];

    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY_SHARES) || '[]') as ShareableExport[];
    } catch (error) {
      console.error('Failed to load shareable exports:', error);
      return [];
    }
  },

  incrementShareAccess(shareId: string): void {
    if (typeof window === 'undefined') return;

    try {
      const shares = this.getShareableExports();
      const share = shares.find(s => s.id === shareId);
      if (share) {
        share.accessCount++;
        localStorage.setItem(STORAGE_KEY_SHARES, JSON.stringify(shares));
      }
    } catch (error) {
      console.error('Failed to increment share access:', error);
    }
  },

  deleteShareableExport(shareId: string): void {
    if (typeof window === 'undefined') return;

    try {
      const shares = this.getShareableExports();
      const filtered = shares.filter(s => s.id !== shareId);
      localStorage.setItem(STORAGE_KEY_SHARES, JSON.stringify(filtered));
    } catch (error) {
      console.error('Failed to delete shareable export:', error);
    }
  },

  // Simulated Cloud Operations (for UI flow demonstration)
  async simulateEmailExport(expenses: Expense[], recipientEmail: string, format: string): Promise<ExportJob> {
    return new Promise((resolve) => {
      setTimeout(() => {
        const job: ExportJob = {
          id: `export_${Date.now()}`,
          timestamp: new Date().toISOString(),
          templateType: 'custom',
          exportFormat: format as any,
          destination: 'email',
          recipientEmail,
          fileSize: Math.floor(Math.random() * 500) + 50,
          status: 'completed',
        };
        resolve(job);
      }, 1500);
    });
  },

  async simulateCloudUpload(expenses: Expense[], service: CloudStorageProvider, format: string): Promise<ExportJob> {
    return new Promise((resolve) => {
      setTimeout(() => {
        const job: ExportJob = {
          id: `export_${Date.now()}`,
          timestamp: new Date().toISOString(),
          templateType: 'custom',
          exportFormat: format as any,
          destination: 'cloud',
          destinationService: service,
          fileSize: Math.floor(Math.random() * 500) + 50,
          status: 'completed',
          shareableLink: `https://expense-tracker.local/downloads/${Math.random().toString(36).substr(2, 9)}`,
        };
        resolve(job);
      }, 2000);
    });
  },

  async simulateGoogleSheetsExport(expenses: Expense[], sheetName: string): Promise<ExportJob> {
    return new Promise((resolve) => {
      setTimeout(() => {
        const job: ExportJob = {
          id: `export_${Date.now()}`,
          timestamp: new Date().toISOString(),
          templateType: 'monthly-summary',
          exportFormat: 'xlsx',
          destination: 'cloud',
          destinationService: 'google-drive',
          fileSize: Math.floor(Math.random() * 300) + 30,
          status: 'completed',
          shareableLink: `https://docs.google.com/spreadsheets/d/${Math.random().toString(36).substr(2, 25)}`,
        };
        resolve(job);
      }, 2500);
    });
  },
};
