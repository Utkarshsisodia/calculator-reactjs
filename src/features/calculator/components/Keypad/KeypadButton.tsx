import React from 'react';
import { Button } from '@mui/material';
import type { ButtonProps } from '@mui/material';

interface KeypadButtonProps extends Omit<ButtonProps, 'variant'> {
  label: React.ReactNode;
  category?: 'digit' | 'operator' | 'function' | 'action' | 'accent';
}

export const KeypadButton: React.FC<KeypadButtonProps> = ({
  label,
  category = 'digit',
  className = '',
  onClick,
  sx,
  ...props
}) => {
  const getButtonProps = (): {
    variant: ButtonProps['variant'];
    color: ButtonProps['color'];
  } => {
    switch (category) {
      case 'accent':
        return { variant: 'contained', color: 'primary' };
      case 'operator':
        return { variant: 'contained', color: 'warning' };
      case 'function':
        return { variant: 'outlined', color: 'secondary' };
      case 'action':
        return { variant: 'contained', color: 'error' };
      default:
        return { variant: 'outlined', color: 'inherit' };
    }
  };

  const { variant, color } = getButtonProps();

  return (
    <Button
      variant={variant}
      color={color}
      onClick={onClick}
      fullWidth
      size="large"
      className={className}
      sx={{
        py: { xs: 1.25, sm: 1.75 },
        fontSize: { xs: '1.1rem', sm: '1.25rem' },
        fontWeight: 600,
        borderRadius: 2,
        minWidth: 0,
        ...sx,
      }}
      {...props}
    >
      {label}
    </Button>
  );
};
