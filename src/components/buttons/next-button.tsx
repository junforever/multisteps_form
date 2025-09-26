// components/buttons/next-button.tsx
import type { ComponentPropsWithoutRef } from 'react';

import { Button } from '@/components/button';
import { useMultiStep } from '@/multi-step';

type variant = 'primary' | 'secondary' | 'slack';

interface NextButtonProps extends ComponentPropsWithoutRef<'button'> {
  variant: variant;
}

export function NextButton({ children, variant, ...props }: NextButtonProps) {
  const { status } = useMultiStep();
  return (
    <Button type="submit" variant={variant} disabled={status.submitting} {...props}>
      {status.submitting ? 'Submitting...' : children}
    </Button>
  );
}
