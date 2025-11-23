export type ExpenseCategory =
  | 'Food'
  | 'Transportation'
  | 'Entertainment'
  | 'Shopping'
  | 'Bills'
  | 'Other';

export interface Expense {
  id: string;
  date: string;
  amount: number;
  category: ExpenseCategory;
  description: string;
  createdAt: string;
}

export interface ExpenseFormData {
  date: string;
  amount: string;
  category: ExpenseCategory;
  description: string;
}

export interface FilterOptions {
  category: ExpenseCategory | 'All';
  startDate: string;
  endDate: string;
  searchQuery: string;
}

export interface SpendingSummary {
  total: number;
  monthlyTotal: number;
  categoryTotals: Record<ExpenseCategory, number>;
  topCategory: ExpenseCategory | null;
}

// Cloud Export V3 Types
export type CloudStorageProvider = 'google-drive' | 'dropbox' | 'onedrive' | 'aws-s3';
export type ExportTemplateType = 'tax-report' | 'monthly-summary' | 'category-analysis' | 'custom';
export type ExportFormat = 'csv' | 'json' | 'pdf' | 'xlsx';
export type CloudServiceType = 'email' | 'storage' | 'sheets' | 'backup';

export interface CloudService {
  id: CloudServiceType;
  name: string;
  icon: string;
  isConnected: boolean;
  lastSync?: string;
  accountEmail?: string;
  status: 'connected' | 'disconnected' | 'syncing' | 'error';
  errorMessage?: string;
}

export interface ExportJob {
  id: string;
  timestamp: string;
  templateType: ExportTemplateType;
  exportFormat: ExportFormat;
  destination: 'email' | 'cloud' | 'local';
  destinationService?: CloudStorageProvider;
  recipientEmail?: string;
  fileSize: number;
  status: 'completed' | 'failed' | 'pending';
  downloadUrl?: string;
  shareableLink?: string;
  expiresAt?: string;
}

export interface BackupSchedule {
  id: string;
  enabled: boolean;
  frequency: 'daily' | 'weekly' | 'monthly';
  dayOfWeek?: number;
  dayOfMonth?: number;
  time: string;
  services: CloudStorageProvider[];
  lastRun?: string;
  nextRun: string;
  retentionDays: number;
}

export interface ShareableExport {
  id: string;
  jobId: string;
  token: string;
  createdAt: string;
  expiresAt: string;
  accessCount: number;
  maxAccess?: number;
  qrCode: string;
  shareLink: string;
  accessibleBy?: string[];
}

export interface ExportTemplateConfig {
  id: ExportTemplateType;
  name: string;
  description: string;
  icon: string;
  format: ExportFormat;
  includeCharts: boolean;
  includeSummary: boolean;
  dateRange: 'current-month' | 'last-30-days' | 'last-year' | 'all-time' | 'custom';
}
