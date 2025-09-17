import { useFormContext, Controller } from 'react-hook-form';
import { ChevronDownIcon } from '@heroicons/react/24/solid';
import { tv } from 'tailwind-variants';
import { Listbox, ListboxButton, ListboxOptions, ListboxOption, Label } from '@headlessui/react';

type variant = 'default' | 'slack';

interface SelectProps {
  name: string;
  label: string;
  placeholder?: string;
  variant: variant;
  options: {
    label: string;
    value: string;
  }[];
}

export function Select({ name, label, options, placeholder, variant }: SelectProps) {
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
          options={options}
          onChange={field.onChange}
          error={error}
          variant={variant}
          placeholder={placeholder}
        />
      )}
    />
  );
}

const input = tv({
  base: 'flex w-full items-center justify-between rounded-xl border px-4 py-3 text-base text-white transition-colors duration-300 focus-visible:outline-none',
  variants: {
    variant: {
      default: 'bg-neutral-900 placeholder:text-neutral-500',
      slack: 'bg-white/5 text-zinc-900 placeholder:text-neutral-500',
    },
    error: {
      true: 'border-red-400 focus-visible:border-red-400',
      false: 'border-neutral-800 focus-visible:border-white',
    },
  },
});

const labelStyle = tv({
  base: 'block text-base',
  variants: {
    variant: {
      default: 'font-medium text-white',
      slack: 'text-slack-purple font-bold',
    },
  },
});

const inputChevronIcon = tv({
  base: 'size-4',
  variants: {
    variant: {
      default: 'text-neutral-500',
      slack: 'text-slack-purple',
    },
  },
});

const listOptions = tv({
  base: 'absolute z-50 mt-2 max-h-60 w-full overflow-y-auto rounded-xl border p-1 text-base focus:outline-none',
  variants: {
    variant: {
      default: 'border-neutral-800 bg-neutral-900',
      slack: 'border-neutral-500 bg-white',
    },
  },
});

const listOption = tv({
  base: 'group flex cursor-default items-center justify-between rounded-lg py-2 pr-9 pl-3 select-none data-focus:outline-none',
  variants: {
    variant: {
      default: 'text-neutral-400 data-focus:bg-neutral-800 data-focus:text-white',
      slack:
        'data-focus:bg-slack-purple/40 text-zinc-900 data-focus:font-semibold data-focus:text-white',
    },
  },
});

interface InputProps {
  label: string;
  value: string;
  placeholder?: string;
  variant: variant;
  options: {
    label: string;
    value: string;
  }[];
  onChange: (value: string) => void;
  error: { message: string } | undefined;
}

function Input({ label, value, options, onChange, error, placeholder, variant }: InputProps) {
  const option = options.find(option => option.value === value);
  return (
    <div>
      <Listbox value={value} onChange={onChange}>
        <Label className={labelStyle({ variant })}>{label}</Label>
        <div className="relative mt-2">
          <ListboxButton className={input({ variant, error: Boolean(error) })}>
            <span>{option?.label ?? placeholder}</span>
            <ChevronDownIcon aria-hidden="true" className={inputChevronIcon({ variant })} />
          </ListboxButton>
          <ListboxOptions transition className={listOptions({ variant })}>
            {options.map(option => (
              <ListboxOption
                key={option.value}
                value={option.value}
                className={listOption({ variant })}
              >
                <span className="block truncate font-normal" title={option.label}>
                  {option.label}
                </span>
              </ListboxOption>
            ))}
          </ListboxOptions>
        </div>
      </Listbox>
      {error && <p className="mt-2 text-sm font-normal text-red-400">{error.message}</p>}
    </div>
  );
}
