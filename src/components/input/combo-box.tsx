import {
  Combobox,
  ComboboxButton,
  ComboboxInput,
  ComboboxOption,
  ComboboxOptions,
  Field,
  Label,
} from '@headlessui/react';
import { CheckIcon, ChevronDownIcon } from '@heroicons/react/20/solid';
import { useState } from 'react';
import { useController, useFormContext } from 'react-hook-form';
import { tv } from 'tailwind-variants';

type variant = 'default' | 'slack';

interface ComboBoxOptions<Id extends string, Label extends string> {
  id: Id;
  label: Label;
}

interface ComboBoxProps<Id extends string, Label extends string> {
  name: string;
  label: string;
  placeholder?: string;
  required?: boolean;
  variant: variant;
  options: ComboBoxOptions<Id, Label>[];
}

const labelStyle = tv({
  base: 'block text-base',
  variants: {
    variant: {
      default: 'font-medium text-white',
      slack: 'text-slack-purple font-bold',
    },
  },
});

const input = tv({
  base: 'w-full rounded-xl border py-3 pr-8 pl-4 text-base focus:not-data-focus:outline-none data-focus:outline-2 data-focus:-outline-offset-2',
  variants: {
    variant: {
      default:
        'border-neutral-500 bg-white/5 text-white placeholder:text-neutral-500 data-focus:outline-white/5',
      slack:
        'focus-visible:outline-slack-purple border border-neutral-500 bg-white/5 text-zinc-900 placeholder:text-neutral-500',
    },
    error: {
      true: 'border-red-400 focus-visible:border-red-400',
      false: 'focus-visible:border-white',
    },
  },
});

const inputChevronIcon = tv({
  base: 'size-5',
  variants: {
    variant: {
      default: 'fill-white/60 group-data-hover:fill-white',
      slack: 'fill-slack-dark-purple group-data-hover:fill-slack-dark-purple',
    },
  },
});

const comboxOptions = tv({
  base: 'h-60 w-(--input-width) rounded-xl border p-1 transition duration-100 ease-in [--anchor-gap:--spacing(1)] empty:invisible data-leave:data-closed:opacity-0',
  variants: {
    variant: {
      default: 'border-white/5 bg-black',
      slack: 'border-neutral-500 bg-white',
    },
  },
});

const comboxOption = tv({
  base: 'group flex cursor-default items-center gap-2 rounded-lg px-3 py-1.5 select-none',
  variants: {
    variant: {
      default: 'data-focus:bg-white/10',
      slack:
        'data-focus:bg-slack-purple/40 text-zinc-900 data-active:text-white data-focus:font-semibold',
    },
  },
});

const comboxOptionLabel = tv({
  base: 'text-sm/6',
  variants: {
    variant: {
      default: 'text-white',
      slack: 'data-focus:text-white',
    },
  },
});

const comboxOptionCheck = tv({
  base: 'invisible size-4 group-data-selected:visible',
  variants: {
    variant: {
      default: 'fill-white',
      slack: 'fill-slack-dark-purple',
    },
  },
});

export default function ComboBox<Id extends string, Label extends string>({
  name,
  label,
  placeholder,
  required,
  variant,
  options,
}: ComboBoxProps<Id, Label>) {
  const { control } = useFormContext();
  const {
    field,
    fieldState: { error },
  } = useController({ name, control });

  const [query, setQuery] = useState('');

  const selected = options.find(option => option.id === field.value) ?? options[0];

  const filteredValues =
    query === ''
      ? options
      : options.filter(item => {
          return item.label.toLowerCase().includes(query.toLowerCase()) && item.id !== '';
        });

  return (
    <Field className="w-full">
      <Label className={labelStyle({ variant: variant })}>
        {label} {required && <span className="text-red-600">*</span>}
      </Label>
      <Combobox
        value={selected}
        onChange={value => field.onChange(value?.id)}
        onClose={() => setQuery('')}
      >
        <div className="relative mt-2">
          <ComboboxInput
            className={input({ error: !!error, variant })}
            displayValue={(item: ComboBoxOptions<Id, Label>) => item?.label}
            onChange={event => setQuery(event.target.value)}
            placeholder={placeholder}
          />
          <ComboboxButton className="group absolute inset-y-0 right-0 px-2.5">
            <ChevronDownIcon className={inputChevronIcon({ variant: variant })} />
          </ComboboxButton>
        </div>

        <ComboboxOptions anchor="bottom" transition className={comboxOptions({ variant: variant })}>
          {filteredValues.map(item => (
            <ComboboxOption
              key={item.id}
              value={item}
              className={comboxOption({ variant: variant })}
            >
              <CheckIcon className={comboxOptionCheck({ variant: variant })} />
              <div className={comboxOptionLabel({ variant: variant })}>{item.label}</div>
            </ComboboxOption>
          ))}
        </ComboboxOptions>
      </Combobox>
      {error && <p className="mt-2 text-sm font-normal text-red-400">{error.message}</p>}
    </Field>
  );
}
