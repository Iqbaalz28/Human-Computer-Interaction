import React from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Info,
  ShieldCheck,
  WifiOff,
  XCircle,
} from 'lucide-react';

export type AlertBannerVariant = 'info' | 'success' | 'warning' | 'danger' | 'offline' | 'teal';

interface AlertBannerProps {
  variant: AlertBannerVariant;
  title?: string;
  children?: React.ReactNode;
  compact?: boolean;
  role?: 'status' | 'alert';
  action?: React.ReactNode;
}

export const AlertBanner: React.FC<AlertBannerProps> = ({
  variant,
  title,
  children,
  compact = false,
  role,
  action,
}) => {
  const resolvedRole =
    role ?? (variant === 'danger' || variant === 'warning' || variant === 'offline' ? 'alert' : 'status');

  const IconComp =
    variant === 'success'
      ? CheckCircle2
      : variant === 'warning'
        ? AlertTriangle
        : variant === 'danger'
          ? XCircle
          : variant === 'offline'
            ? WifiOff
            : variant === 'teal'
              ? ShieldCheck
              : Info;

  return (
    <div
      role={resolvedRole}
      aria-live={resolvedRole === 'alert' ? 'assertive' : 'polite'}
      className={`alert-banner alert-banner--${variant}${compact ? ' alert-banner--compact' : ''}`}
    >
      <IconComp size={compact ? 18 : 22} className="alert-banner__icon" aria-hidden="true" />
      <div className="alert-banner__body">
        {title && <p className="alert-banner__title">{title}</p>}
        {children && <div className="alert-banner__text">{children}</div>}
      </div>
      {action && <div>{action}</div>}
    </div>
  );
};
