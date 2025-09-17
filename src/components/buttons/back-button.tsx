// components/buttons/back-button.tsx
import type { ComponentPropsWithoutRef } from 'react';

import { useFormContext } from 'react-hook-form';

import { Button } from '../button';
import { useMultiStep } from '@/multi-step';

type variant = 'primary' | 'secondary' | 'slack';

interface BackButtonProps extends ComponentPropsWithoutRef<'button'> {
  variant: variant;
}

export function BackButton(props: BackButtonProps) {
  const { getValues } = useFormContext();
  const { onBack } = useMultiStep();
  return <Button type="button" onClick={() => onBack(getValues())} {...props} />;
}
