import type React from 'react';

export interface ButtonProps {
  btnColor?: string;
  size?: 'small' | 'medium' | 'large';
  label: string;
  onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
}
