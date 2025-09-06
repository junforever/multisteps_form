// multi-step/multi-step.tsx
import type { ReactNode } from "react";
import type { MotionProps } from "motion/react";
import type { OnNext, OnBack } from "@formity/react";

import { useMemo, useCallback } from "react";
import { AnimatePresence, motion } from "motion/react";

import type { FormityStatus } from "@/types";
import { MultiStepContext } from "./multi-step-context";

interface MultiStepProps {
  id: string;
  onNext: OnNext;
  onBack: OnBack;
  status: FormityStatus;
  onChangeStatus: (status: FormityStatus) => void;
  children: ReactNode;
}

export function MultiStep({
  id,
  onNext,
  onBack,
  status,
  onChangeStatus,
  children,
}: MultiStepProps) {
  const handleNext = useCallback<OnNext>(
    (values) => {
      onChangeStatus({ type: "formity", moving: "next", submitting: false });
      setTimeout(() => onNext(values), 0);
    },
    [onNext, onChangeStatus],
  );

  const handleBack = useCallback<OnBack>(
    (values) => {
      onChangeStatus({ type: "formity", moving: "back", submitting: false });
      setTimeout(() => onBack(values), 0);
    },
    [onBack, onChangeStatus],
  );

  const values = useMemo(
    () => ({ onNext: handleNext, onBack: handleBack, status }),
    [handleNext, handleBack, status],
  );

  return (
    <AnimatePresence
      mode="popLayout"
      initial={false}
      onExitComplete={() => {
        onChangeStatus({ type: "formity", moving: false, submitting: false });
      }}
    >
      <motion.div
        key={id}
        inert={Boolean(status.moving)}
        animate={{
          x: 0,
          opacity: 1,
          transition: { delay: 0.25, duration: 0.25 },
        }}
        {...motionProps(status.moving)}
        className="h-full"
      >
        <MultiStepContext.Provider value={values}>
          {children}
        </MultiStepContext.Provider>
      </motion.div>
    </AnimatePresence>
  );
}

function motionProps(animate: "next" | "back" | false): MotionProps {
  switch (animate) {
    case "next":
      return {
        initial: { x: 50, opacity: 0 },
        exit: {
          x: -50,
          opacity: 0,
          transition: { delay: 0, duration: 0.25 },
        },
      };
    case "back":
      return {
        initial: { x: -50, opacity: 0 },
        exit: {
          x: 50,
          opacity: 0,
          transition: { delay: 0, duration: 0.25 },
        },
      };
    default:
      return {};
  }
}
