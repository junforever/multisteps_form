// components/form-step-container.tsx
import type { ReactNode } from 'react';
import { motion } from 'motion/react';
import { tv } from 'tailwind-variants';

type variant = 'default' | 'slack';

interface FormStepContainerProps {
  variant: variant;
  children: ReactNode;
  progress: {
    numberOfSteps: number;
    currentStep: number;
  };
}
const progressBarBackground = tv({
  base: 'absolute inset-x-0 top-0 z-10 h-1',
  variants: {
    variant: {
      default: 'bg-blue-500/50',
      slack: 'bg-slack-purple/50',
    },
  },
});

const progressBar = tv({
  base: 'h-full',
  variants: {
    variant: {
      default: 'bg-blue-500',
      slack: 'bg-slack-purple',
    },
  },
});

export function FormStepContainer({ variant, children, progress }: FormStepContainerProps) {
  return (
    <div className="relative h-full bg-white">
      <div className={progressBarBackground({ variant })}>
        <motion.div
          initial={false}
          animate={{
            width: `${(progress.currentStep / progress.numberOfSteps) * 100}%`,
          }}
          className={progressBar({ variant })}
        />
      </div>
      <>{children}</>
    </div>
  );
}
