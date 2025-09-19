// schema.tsx
import type { Schema, Form, Return } from '@formity/react';

import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

import { FormStepContainer } from './components/form-step-container';

import {
  FormStep,
  FormStepContent,
  FormStepHeading,
  FormStepInputs,
  FormStepRow,
} from './components/form-step';

import ComboBox from './components/input/combo-box';
import { Select } from './components/input/select';
import { TextInput } from './components/input/text-input';
import countries_es from './assets/countries_es.json';
import { NextButton } from './components/buttons/next-button';
import { BackButton } from './components/buttons/back-button';
import { Checkbox } from './components/input/checkbox';

import type { FormityStatus } from './types';

import { MultiStep } from './multi-step';

export type Values = [
  Form<{ name: string; surname: string; email: string; country: string }>,
  Form<{ leadKnowledge: string; leadGoal: string; consent: boolean }>,
  Return<{
    name: string;
    surname: string;
    email: string;
    country: string;
    leadKnowledge: string;
    leadGoal: string;
    consent: boolean;
  }>,
];

export type Params = {
  status: FormityStatus;
  onChangeStatus: (status: FormityStatus) => void;
};

export const schema: Schema<Values, object, Params> = [
  {
    form: {
      values: () => ({
        name: ['', []],
        surname: ['', []],
        email: ['', []],
        country: ['', []],
      }),
      render: ({ values, params, onNext, onBack }) => (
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
                  "Estás a un paso de dejar de ser un espectador y convertirte en un creador. El
                  viaje comienza aquí."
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
                <NextButton className="mt-2" variant="slack">
                  Siguiente
                </NextButton>
              </FormStepContent>
            </FormStep>
          </MultiStep>
        </FormStepContainer>
      ),
    },
  },
  {
    form: {
      values: () => ({
        leadKnowledge: ['', []],
        leadGoal: ['', []],
        consent: [false, []],
      }),
      render: ({ values, params, onNext, onBack }) => (
        <FormStepContainer variant="slack" progress={{ numberOfSteps: 2, currentStep: 2 }}>
          <MultiStep
            id="leadKnowledge"
            onNext={onNext}
            onBack={onBack}
            status={params.status}
            onChangeStatus={params.onChangeStatus}
          >
            <FormStep
              defaultValues={values}
              resolver={zodResolver(
                z.object({
                  leadKnowledge: z.string(),
                  leadGoal: z.string(),
                  consent: z.boolean().refine(val => val === true, {
                    message: 'Debes aceptar los términos para continuar.',
                  }),
                })
              )}
            >
              <FormStepContent>
                <p className="text-slack-purple mb-6 text-center text-base font-semibold italic">
                  "¡Estás a solo un clic de la meta! Estas preguntas nos ayudan a dibujar el plano
                  perfecto para lo que vamos a construir juntos."
                </p>
                <FormStepHeading variant="slack">Experiencia Previa</FormStepHeading>
                <FormStepInputs>
                  <FormStepRow>
                    <Select
                      name="leadKnowledge"
                      label="¿Cuál es tu nivel de experiencia con herramientas de automatización o low-code?"
                      placeholder="Selecciona tu nivel de experiencia"
                      variant="slack"
                      options={[
                        {
                          value: 'novato',
                          label: 'Quiero aprender, ¡soy totalmente nuevo en esto!',
                        },
                        {
                          value: 'intermedio',
                          label: 'He utilizado poco herramientas como n8n, Make, etc.',
                        },
                        {
                          value: 'avanzado',
                          label: 'Ya domino las bases y construyo cosas en n8n.',
                        },
                      ]}
                    />
                  </FormStepRow>
                  <FormStepRow>
                    <Select
                      name="leadGoal"
                      label="¿Qué es lo que más te motiva a aprender sobre n8n y automatización con IA?"
                      placeholder="Selecciona tu motivación principal"
                      variant="slack"
                      options={[
                        {
                          value: 'automatizacion_negocio',
                          label: 'Optimizar y automatizar tareas en mi trabajo o negocio.',
                        },
                        {
                          value: 'desarrollo_producto',
                          label: 'Crear un nuevo producto, servicio o idea de negocio.',
                        },
                        {
                          value: 'habilidad_profesional',
                          label:
                            'Aprender una habilidad nueva y valiosa para mi carrera profesional.',
                        },
                        {
                          value: 'interes_profesional',
                          label: 'Simplemente por curiosidad y para crear proyectos personales.',
                        },
                        {
                          value: 'otro',
                          label: 'Otro motivo.',
                        },
                      ]}
                    />
                  </FormStepRow>
                  <FormStepRow>
                    <Checkbox
                      name="consent"
                      label="Acepto recibir correos sobre las 4 clases gratuitas de n8n y futuros emails de marketing."
                      variant="slack"
                    />
                  </FormStepRow>
                </FormStepInputs>
                <FormStepRow>
                  <BackButton variant="slack">Anterior</BackButton>
                  <NextButton variant="slack">Enviar</NextButton>
                </FormStepRow>
              </FormStepContent>
            </FormStep>
          </MultiStep>
        </FormStepContainer>
      ),
    },
  },
  {
    return: ({ name, surname, email, country, leadKnowledge, leadGoal, consent }) => ({
      name,
      surname,
      email,
      country,
      leadKnowledge,
      leadGoal,
      consent,
    }),
  },
];
