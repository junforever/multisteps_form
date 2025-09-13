// components/form-step-container.tsx
import type { ReactNode } from "react";
import { motion } from "motion/react";

interface FormStepContainerProps {
  children: ReactNode;
  progress: {
    numberOfSteps: number;
    currentStep: number;
  };
}

export function FormStepContainer({
  children,
  progress,
}: FormStepContainerProps) {
  return (
    <div className="relative h-full bg-white">
      <div className="absolute inset-x-0 top-0 z-10 h-1 bg-blue-500/50">
        <motion.div
          initial={false}
          animate={{
            width: `${(progress.currentStep / progress.numberOfSteps) * 100}%`,
          }}
          className="h-full bg-blue-500"
        />
      </div>
      <>{children}</>
    </div>
  );
}
