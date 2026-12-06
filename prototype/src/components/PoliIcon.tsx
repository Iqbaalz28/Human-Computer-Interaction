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
      style={{
        width: 44,
        height: 44,
        borderRadius: '10px',
        backgroundColor: active ? '#0B3D91' : '#F1F5F9',
        border: `1px solid ${active ? '#0B3D91' : '#CBD5E1'}`,
        color: active ? '#FFFFFF' : '#334155',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
      }}
    >
      <IconComponent size={22} strokeWidth={1.85} />
    </span>
  );
};
