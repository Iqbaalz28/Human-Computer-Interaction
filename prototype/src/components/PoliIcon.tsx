import React from 'react';
import { Eye, HeartPulse, Smile, Stethoscope } from 'lucide-react';
import type { PoliInfo } from '../types/clinic';

interface PoliIconProps {
  iconName: PoliInfo['iconName'];
  active?: boolean;
}

export const PoliIcon: React.FC<PoliIconProps> = ({ iconName, active = false }) => {
  const IconComponent =
    iconName === 'heart-pulse'
      ? HeartPulse
      : iconName === 'stethoscope'
        ? Stethoscope
        : iconName === 'smile'
          ? Smile
          : Eye;

  return (
    <span
      aria-hidden="true"
      className={`poli-icon-box${active ? ' poli-icon-box--selected' : ''}`}
      style={{ width: 46, height: 46 }}
    >
      <IconComponent size={22} strokeWidth={1.9} />
    </span>
  );
};
