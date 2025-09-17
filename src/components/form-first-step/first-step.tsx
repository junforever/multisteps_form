import ComboBox from '@/components/input/combo-box';
import { TextInput } from '@/components/input/text-input';
import countries_es from '@/assets/countries_es.json';
import { FormStepContainer } from '@/components/form-step-container';
import { MultiStep } from '@/multi-step';

import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { NextButton } from '@/components/buttons/next-button';
import type { OnNext, OnBack } from '@formity/react';

import {
  FormStep,
  FormStepContent,
  FormStepHeading,
  FormStepInputs,
  FormStepRow,
} from '@/components/form-step';

export function FirstStep({
  values,
  params,
  onNext,
  onBack,
}: {
  //eslint-disable-next-line
  values: any;
  //eslint-disable-next-line
  params: any;
  onNext: OnNext;
  onBack: OnBack;
}) {
  return (
    <FormStepContainer variant="slack" progress={{ numberOfSteps: 2, currentStep: 1 }}>
      <MultiStep
        id="yourself"
        onNext={onNext}
        onBack={onBack}
        status={params.status}
        onChangeStatus={params.onChangeStatus}
      >
        <FormStep
          defaultValues={values}
          resolver={zodResolver(
            z.object({
              name: z.string().min(2, { message: 'Nombre es requerido' }).max(20, {
                message: 'Nombre debe tener al menos 2 caracteres',
              }),
              surname: z.string().min(2, { message: 'Apellido es requerido' }).max(20, {
                message: 'Apellido debe tener al menos 2 caracteres',
              }),
              email: z.string().email({ message: 'Email es requerido' }),
              country: z.string().min(1, { message: 'País es requerido' }),
            })
          )}
        >
          <FormStepContent>
            <p className="text-slack-purple mb-6 text-center text-base font-semibold italic">
              "Estás a un paso de dejar de ser un espectador y convertirte en un creador. El viaje
              comienza aquí."
            </p>
            <FormStepHeading variant="slack">Ingresa tus datos</FormStepHeading>
            <FormStepInputs>
              <FormStepRow>
                <TextInput
                  name="name"
                  label="Nombre"
                  placeholder="Ingresa tu nombre"
                  required
                  variant="slack"
                />
              </FormStepRow>
              <FormStepRow>
                <TextInput
                  name="surname"
                  label="Apellido"
                  placeholder="Ingresa tu apellido"
                  required
                  variant="slack"
                />
              </FormStepRow>
              <FormStepRow>
                <TextInput
                  name="email"
                  label="Email"
                  placeholder="Ingresa tu email"
                  required
                  variant="slack"
                />
              </FormStepRow>
              <FormStepRow>
                <ComboBox
                  name="country"
                  label="País"
                  placeholder="Selecciona tu país"
                  variant="slack"
                  required
                  options={countries_es
                    .map(({ iso2Code, name }) => ({
                      id: iso2Code,
                      label: name,
                    }))
                    .sort((a, b) => a.label.localeCompare(b.label))}
                />
              </FormStepRow>
            </FormStepInputs>
            <NextButton className="mt-2">Siguiente</NextButton>
          </FormStepContent>
        </FormStep>
      </MultiStep>
    </FormStepContainer>
  );
}
