import { useId } from 'react';
import { useFormContext, Controller } from 'react-hook-form';
import { tv } from 'tailwind-variants';

type variant = 'default' | 'slack';

interface TextInputProps {
  name: string;
  label: string;
  placeholder: string;
  required?: boolean;
  variant: variant;
}

export function TextInput({ name, label, placeholder, required, variant }: TextInputProps) {
  const { control, formState } = useFormContext();
  const error = formState.errors[name] as { message: string } | undefined;
  return (
    <Controller
      control={control}
      name={name}
      render={({ field }) => (
        <Input
          label={label}
          value={field.value}
          placeholder={placeholder}
          required={required}
          onChange={field.onChange}
          error={error}
          variant={variant}
        />
      )}
    />
  );
}

const input = tv({
  base: 'mt-2 w-full rounded-xl px-4 py-3 text-base transition-colors duration-300',
  variants: {
    variant: {
      default:
        'border bg-neutral-900 text-white placeholder:text-neutral-500 focus-visible:outline-none',
      slack:
        'focus-visible:outline-slack-purple border border-neutral-500 bg-white/5 text-zinc-900 placeholder:text-neutral-500',
    },
    error: {
      true: 'border-red-400 focus-visible:border-red-400',
      false: 'focus-visible:border-white',
    },
  },
});

const labelStyle = tv({
  base: 'block text-base',
  variants: {
    variant: {
      default: 'font-medium text-white',
      slack: 'text-slack-dark-purple font-extrabold',
    },
  },
});

interface InputProps {
  label: string;
  value: string;
  placeholder: string;
  required?: boolean;
  onChange: (value: string) => void;
  error: { message: string } | undefined;
  variant: variant;
}

function Input({ label, value, placeholder, required, onChange, error, variant }: InputProps) {
  const id = useId();
  return (
    <div className="w-full">
      <label htmlFor={id} className={labelStyle({ variant: variant })}>
        {label} {required && <span className="text-red-600">*</span>}
      </label>
      <input
        type="text"
        value={value}
        placeholder={placeholder}
        onChange={e => onChange(e.target.value)}
        className={input({ error: !!error, variant })}
      />
      {error && <p className="mt-2 text-sm font-normal text-red-400">{error.message}</p>}
    </div>
  );
}
