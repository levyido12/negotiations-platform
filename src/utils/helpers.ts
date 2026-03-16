import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(amount: number, currency = 'USD'): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    minimumFractionDigits: 2,
  }).format(amount);
}

export function formatNumber(num: number): string {
  return new Intl.NumberFormat('en-US').format(num);
}

export function formatDate(date: string): string {
  return new Date(date).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export function formatTime(date: string): string {
  return new Date(date).toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function formatDateTime(date: string): string {
  return `${formatDate(date)} ${formatTime(date)}`;
}

export function getRelativeTime(date: string): string {
  const now = new Date();
  const then = new Date(date);
  const diffMs = now.getTime() - then.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);

  if (diffMins < 1) return 'just now';
  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  if (diffDays < 7) return `${diffDays}d ago`;
  return formatDate(date);
}

export function getMatchScoreColor(score: number): string {
  if (score >= 85) return 'text-success-600';
  if (score >= 70) return 'text-warning-600';
  return 'text-danger-600';
}

export function getMatchScoreBg(score: number): string {
  if (score >= 85) return 'bg-success-50 border-success-200';
  if (score >= 70) return 'bg-warning-50 border-warning-200';
  return 'bg-danger-50 border-danger-200';
}

export function getDealStatusColor(status: string): string {
  switch (status) {
    case 'completed': return 'bg-success-50 text-success-700 border-success-200';
    case 'pending_approval':
    case 'buyer_approved':
    case 'seller_approved': return 'bg-warning-50 text-warning-700 border-warning-200';
    case 'both_approved':
    case 'pending_verification': return 'bg-brand-50 text-brand-700 border-brand-200';
    case 'rejected':
    case 'cancelled': return 'bg-danger-50 text-danger-700 border-danger-200';
    default: return 'bg-surface-100 text-surface-600 border-surface-200';
  }
}

export function getDealStatusLabel(status: string): string {
  switch (status) {
    case 'pending_approval': return 'Pending Approval';
    case 'buyer_approved': return 'Buyer Approved';
    case 'seller_approved': return 'Seller Approved';
    case 'both_approved': return 'Both Approved';
    case 'pending_verification': return 'Verifying Inventory';
    case 'completed': return 'Completed';
    case 'rejected': return 'Rejected';
    case 'cancelled': return 'Cancelled';
    default: return status;
  }
}

export function getNegotiationStatusColor(status: string): string {
  switch (status) {
    case 'active': return 'bg-success-50 text-success-700 border-success-200';
    case 'pending_deal': return 'bg-brand-50 text-brand-700 border-brand-200';
    case 'awaiting_approval': return 'bg-warning-50 text-warning-700 border-warning-200';
    case 'approved': return 'bg-success-50 text-success-700 border-success-200';
    case 'rejected':
    case 'no_deal': return 'bg-danger-50 text-danger-700 border-danger-200';
    case 'expired': return 'bg-surface-100 text-surface-600 border-surface-200';
    default: return 'bg-surface-100 text-surface-600 border-surface-200';
  }
}

export function getNegotiationStatusLabel(status: string): string {
  switch (status) {
    case 'active': return 'Active';
    case 'pending_deal': return 'Pending Deal';
    case 'awaiting_approval': return 'Awaiting Approval';
    case 'approved': return 'Approved';
    case 'rejected': return 'Rejected';
    case 'no_deal': return 'No Deal';
    case 'expired': return 'Expired';
    default: return status;
  }
}

export function getCategoryIcon(category: string): string {
  switch (category) {
    case 'fruits': return '🍎';
    case 'vegetables': return '🥬';
    case 'herbs': return '🌿';
    case 'grains': return '🌾';
    case 'dairy': return '🧀';
    case 'meat': return '🥩';
    case 'seafood': return '🐟';
    default: return '📦';
  }
}

export function getPersonalityColor(type: string): string {
  switch (type) {
    case 'aggressive': return 'bg-danger-50 text-danger-700 border-danger-200';
    case 'balanced': return 'bg-brand-50 text-brand-700 border-brand-200';
    case 'conservative': return 'bg-surface-100 text-surface-700 border-surface-300';
    case 'collaborative': return 'bg-success-50 text-success-700 border-success-200';
    case 'custom': return 'bg-violet-50 text-violet-700 border-violet-200';
    default: return 'bg-surface-100 text-surface-600 border-surface-200';
  }
}
