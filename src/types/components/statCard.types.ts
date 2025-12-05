import { ReactNode } from 'react';

export interface StatCardProps {
  title: string;
  value: string | number;
  change?: {
    value: number;
    type: 'increase' | 'decrease';
    period: string;
  };
  icon?: ReactNode;
  loading?: boolean;
  error?: boolean;
  variant?: 'default' | 'success' | 'warning' | 'error';
}