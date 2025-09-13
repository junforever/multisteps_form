import { Checkbox as HCheckbox, Field, Label } from "@headlessui/react";
import { useController, useFormContext } from "react-hook-form";

interface CheckboxProps {
  name: string;
  label: string;
}

export function Checkbox({ name, label }: CheckboxProps) {
  const { control } = useFormContext();
  const { field } = useController({ name, control });

  return (
    <Field className="flex items-center gap-4">
      <HCheckbox
        checked={field.value}
        onChange={field.onChange}
        className="group block size-4 shrink-0 rounded border bg-white transition data-checked:bg-blue-500"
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
      <Label>{label}</Label>
    </Field>
  );
}
