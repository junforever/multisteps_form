// schema.tsx
import type { Schema, Form, Return } from '@formity/react';

import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

import { FormStepContainer } from '@/components/form-step-container';
import { capitalizeWords } from '@/utils/stringFunctions';

import {
  FormStep,
  FormStepContent,
  FormStepHeading,
  FormStepInputs,
  FormStepRow,
} from '@/components/form-step';

import ComboBox from '@/components/input/combo-box';
import { Select } from '@/components/input/select';
import { TextInput } from '@/components/input/text-input';
import countries_es from '@/assets/countries_es.json';
import { NextButton } from '@/components/buttons/next-button';
import { BackButton } from '@/components/buttons/back-button';
import { Checkbox } from '@/components/input/checkbox';
import type { useTurnstile } from '@/hooks/useTurnstile';
import { Logo } from '@/components/logo';

import type { FormityStatus } from '@/types';

import { MultiStep } from '@/multi-step';

export type Values = [
  Form<{ name: string; surname: string; email: string; country: string }>,
  Form<{ leadKnowledge: string; leadGoal: string; consent: boolean; turnstileToken: string }>,
  Return<{
    name: string;
    surname: string;
    email: string;
    country: string;
    leadKnowledge: string;
    leadGoal: string;
    consent: boolean;
    turnstileToken: string;
  }>,
];

export type Params = {
  status: FormityStatus;
  onChangeStatus: (status: FormityStatus) => void;
  turnstile: ReturnType<typeof useTurnstile>;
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
                  name: z
                    .string()
                    .trim()
                    .regex(/^[A-Za-zÁÉÍÓÚáéíóúÑñ\s]+$/, {
                      message: 'Solo se permiten letras y espacios',
                    })
                    .min(2, { message: 'Nombre es requerido' })
                    .max(30, {
                      message: 'Nombre debe tener al menos 2 caracteres',
                    }),
                  surname: z
                    .string()
                    .trim()
                    .regex(/^[A-Za-zÁÉÍÓÚáéíóúÑñ\s]+$/, {
                      message: 'Solo se permiten letras y espacios',
                    })
                    .min(2, { message: 'Apellido es requerido' })
                    .max(30, {
                      message: 'Apellido debe tener al menos 2 caracteres',
                    }),
                  email: z.string().email({ message: 'Email es requerido' }),
                  country: z.string().min(1, { message: 'País es requerido' }),
                })
              )}
            >
              <FormStepContent>
                <Logo />
                <p className="text-slack-purple pointer-events-none mb-6 text-center text-base font-semibold italic select-none">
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
                <div ref={params.turnstile.widgetRef} className="hidden" />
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
        turnstileToken: ['default_token', []],
      }),
      render: ({ values, params, onNext, onBack }) => {
        return (
          <FormStepContainer variant="slack" progress={{ numberOfSteps: 2, currentStep: 2 }}>
            <MultiStep
              id="leadKnowledge"
              onNext={onNext}
              onBack={onBack}
              status={params.status}
              onChangeStatus={params.onChangeStatus}
            >
              <FormStep
                defaultValues={{ ...values, turnstileToken: params.turnstile.token }}
                resolver={zodResolver(
                  z.object({
                    leadKnowledge: z.string().min(1, { message: 'Campo requerido' }),
                    leadGoal: z.string().min(1, { message: 'Campo requerido' }),
                    consent: z.boolean().refine(val => val === true, {
                      message: 'Debes aceptar los términos para continuar.',
                    }),
                    turnstileToken: z.string({ message: 'Captcha invalido' }),
                  })
                )}
              >
                <FormStepContent>
                  <Logo />
                  <p className="text-slack-purple pointer-events-none mb-6 text-center text-base font-semibold italic select-none">
                    "¡Estás a solo un clic de la meta! Estas preguntas nos ayudan a dibujar el plano
                    perfecto para lo que vamos a construir juntos."
                  </p>
                  <FormStepHeading variant="slack">Experiencia Previa</FormStepHeading>
                  <FormStepInputs>
                    <FormStepRow>
                      <Select
                        name="leadKnowledge"
                        label="¿Del 0 al Tony Stark, que tanto sabes de automatización y herramientas low-code?"
                        placeholder="Selecciona tu nivel de experiencia"
                        variant="slack"
                        options={[
                          {
                            value: 'sin_experiencia',
                            label: 'Cavernícola Digital, ¡soy totalmente nuevo en esto!',
                          },
                          {
                            value: 'novato',
                            label: 'Novato, Se conectar nodos y a veces hasta desconectarlos.',
                          },
                          {
                            value: 'intermedio',
                            label: 'Medio, Copié un par de flujos y, sorprendentemente, funcionan.',
                          },
                          {
                            value: 'avanzado',
                            label: 'Pro, ya he construido a mi propio Jarvis!.',
                          },
                        ]}
                      />
                    </FormStepRow>
                    <FormStepRow>
                      <Select
                        name="leadGoal"
                        label="Cuando piensas en n8n + IA, ¿qué es lo que más te emociona conseguir?"
                        placeholder="Selecciona tu motivación principal"
                        variant="slack"
                        options={[
                          {
                            value: 'automatizacion_negocio',
                            label: 'Quiero que mi negocio trabaje hasta cuando yo duermo.',
                          },
                          {
                            value: 'desarrollo_producto',
                            label:
                              'Fabricar productos estilo "mini-Jarvis" sin un equipo de 100 devs.',
                          },
                          {
                            value: 'habilidad_profesional',
                            label: 'Ser el de las soluciones mágicas en la oficina.',
                          },
                          {
                            value: 'interes_personal',
                            label: 'Quiero ser el Tony Stark de mi casa.',
                          },
                          {
                            value: 'otro',
                            label: 'No está en la lista, pero es épico!',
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
                    <div ref={params.turnstile.widgetRef} className="hidden" />
                    <BackButton variant="slack">Anterior</BackButton>
                    <NextButton variant="slack">Enviar</NextButton>
                  </FormStepRow>
                </FormStepContent>
              </FormStep>
            </MultiStep>
          </FormStepContainer>
        );
      },
    },
  },
  {
    return: ({
      name,
      surname,
      email,
      country,
      leadKnowledge,
      leadGoal,
      consent,
      turnstileToken,
    }) => ({
      name: capitalizeWords(name),
      surname: capitalizeWords(surname),
      email: email.toLowerCase(),
      country,
      leadKnowledge,
      leadGoal,
      consent,
      turnstileToken,
    }),
  },
];
