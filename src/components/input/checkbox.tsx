import { Checkbox as HCheckbox, Field, Label } from '@headlessui/react';
import { useController, useFormContext } from 'react-hook-form';
import { tv } from 'tailwind-variants';

type variant = 'default' | 'slack';

interface CheckboxProps {
  name: string;
  label: string;
  onClick?: () => void;
  variant: variant;
}

const checkBoxStyle = tv({
  base: 'group block size-4 shrink-0 rounded border transition',
  variants: {
    variant: {
      default: 'bg-white data-checked:bg-blue-500',
      slack: 'data-checked:bg-slack-dark-purple border-neutral-500',
    },
    error: {
      true: 'border-red-400 focus-visible:border-red-400',
      false: '',
    },
  },
});

const labelStyle = tv({
  base: 'text-base',
  variants: {
    variant: {
      default: 'font-medium text-white',
      slack: 'text-slack-purple font-bold',
    },
  },
});

export function Checkbox({ name, label, variant, onClick }: CheckboxProps) {
  const { control, formState } = useFormContext();
  const { field } = useController({ name, control });
  const error = formState.errors[name] as { message: string } | undefined;

  return (
    <Field className="flex flex-col gap-y-1">
      <div className="flex items-center gap-4">
        <HCheckbox
          checked={field.value}
          onChange={field.onChange}
          className={checkBoxStyle({ error: !!error, variant })}
          onClick={onClick}
        >
          <svg
            className="stroke-white opacity-0 transition group-data-checked:opacity-100"
            viewBox="0 0 14 14"
            fill="none"
          >
            <path
              d="M3 8L6 11L11 3.5"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </HCheckbox>
        <Label className={labelStyle({ variant })}>{label}</Label>
      </div>
      {error && <p className="mt-1 text-sm font-normal text-red-400">{error.message}</p>}
    </Field>
  );
}
