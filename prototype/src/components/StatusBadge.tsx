import React from 'react';
import { AlertTriangle, BellRing, CheckCircle2, Clock, WifiOff, XCircle } from 'lucide-react';

export type BadgeVariant = 'success' | 'warning' | 'danger' | 'danger-solid' | 'info' | 'teal';

interface StatusBadgeProps {
  variant: BadgeVariant;
  icon?: 'check' | 'clock' | 'alert' | 'bell' | 'cross' | 'offline';
  label: string;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ variant, icon = 'check', label }) => {
  const IconComp =
    icon === 'clock'
      ? Clock
      : icon === 'alert'
        ? AlertTriangle
        : icon === 'bell'
          ? BellRing
          : icon === 'cross'
            ? XCircle
            : icon === 'offline'
              ? WifiOff
              : CheckCircle2;

  return (
    <span className={`status-badge status-badge--${variant}`}>
      <IconComp size={18} strokeWidth={2.25} aria-hidden="true" />
      <span>{label}</span>
    </span>
  );
};
