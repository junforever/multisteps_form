import {
  Combobox,
  ComboboxButton,
  ComboboxInput,
  ComboboxOption,
  ComboboxOptions,
  Field,
  Label,
} from "@headlessui/react";
import { CheckIcon, ChevronDownIcon } from "@heroicons/react/20/solid";
import clsx from "clsx";
import { useState } from "react";
import { useController, useFormContext } from "react-hook-form";

interface ComboBoxOptions<Id extends string, Label extends string> {
  id: Id;
  label: Label;
}

interface ComboBoxProps<Id extends string, Label extends string> {
  name: string;
  label: string;
  options: ComboBoxOptions<Id, Label>[];
}

export default function ComboBox<Id extends string, Label extends string>({
  name,
  label,
  options,
}: ComboBoxProps<Id, Label>) {
  const { control } = useFormContext();
  const {
    field,
    fieldState: { error },
  } = useController({ name, control });

  const [query, setQuery] = useState("");

  const selected =
    options.find((option) => option.id === field.value) ?? options[0];

  const filteredValues =
    query === ""
      ? options
      : options.filter((item) => {
          return (
            item.label.toLowerCase().includes(query.toLowerCase()) &&
            item.id !== ""
          );
        });

  return (
    <Field>
      <Label>{label}</Label>
      <Combobox
        value={selected}
        onChange={(value) => field.onChange(value?.id)}
        onClose={() => setQuery("")}
      >
        <div className="relative mt-2">
          <ComboboxInput
            className={clsx(
              !error && "focus-visible:border-white",
              "w-full rounded-xl border border-neutral-800 bg-white/5 py-3 pr-8 pl-4 text-sm/6 text-white",
              "focus:not-data-focus:outline-none data-focus:outline-2 data-focus:-outline-offset-2 data-focus:outline-white/5",
              error &&
                "border border-red-400 ring-red-400 focus-visible:border-red-400",
            )}
            displayValue={(item: ComboBoxOptions<Id, Label>) => item?.label}
            onChange={(event) => setQuery(event.target.value)}
          />
          <ComboboxButton className="group absolute inset-y-0 right-0 px-2.5">
            <ChevronDownIcon className="size-4 fill-white/60 group-data-hover:fill-white" />
          </ComboboxButton>
        </div>

        <ComboboxOptions
          anchor="bottom"
          transition
          className={clsx(
            "h-60 w-(--input-width) rounded-xl border border-white/5 bg-black/95 p-1 [--anchor-gap:--spacing(1)] empty:invisible",
            "transition duration-100 ease-in data-leave:data-closed:opacity-0",
          )}
        >
          {filteredValues.map((item) => (
            <ComboboxOption
              key={item.id}
              value={item}
              className="group flex cursor-default items-center gap-2 rounded-lg px-3 py-1.5 select-none data-focus:bg-white/10"
            >
              <CheckIcon className="invisible size-4 fill-white group-data-selected:visible" />
              <div className="text-sm/6 text-white">{item.label}</div>
            </ComboboxOption>
          ))}
        </ComboboxOptions>
      </Combobox>
      {error && (
        <p className="mt-2 text-sm font-normal text-red-400">{error.message}</p>
      )}
    </Field>
  );
}
