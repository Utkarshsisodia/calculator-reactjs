import React from 'react';
import { Button as MuiButton, type ButtonProps as MuiButtonProps } from '@mui/material';

export interface ButtonProps extends Omit<MuiButtonProps, 'variant'> {
  variant?: 'default' | 'operator' | 'function' | 'accent' | 'danger' | 'ghost';
  active?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'default',
  size = 'medium',
  active = false,
  className = '',
  onClick,
  disabled,
  ...props
}) => {
  const getMuiProps = (): {
    muiVariant: MuiButtonProps['variant'];
    color: MuiButtonProps['color'];
  } => {
    switch (variant) {
      case 'accent':
        return { muiVariant: 'contained', color: 'primary' };
      case 'operator':
        return { muiVariant: 'outlined', color: 'warning' };
      case 'function':
        return { muiVariant: 'outlined', color: 'secondary' };
      case 'danger':
        return { muiVariant: 'contained', color: 'error' };
      case 'ghost':
        return { muiVariant: 'text', color: 'inherit' };
      default:
        return { muiVariant: 'outlined', color: 'primary' };
    }
  };

  const { muiVariant, color } = getMuiProps();

  return (
    <MuiButton
      variant={muiVariant}
      color={color}
      size={size}
      disabled={disabled}
      onClick={onClick}
      className={className}
      {...props}
    >
      {children}
    </MuiButton>
  );
};
