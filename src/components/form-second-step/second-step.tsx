import { FormStepContainer } from '@/components/form-step-container';
import { MultiStep } from '@/multi-step';

import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { NextButton } from '@/components/buttons/next-button';
import { Select } from '@/components/input/select';
import { BackButton } from '@/components/buttons/back-button';
import { Checkbox } from '@/components/input/checkbox';
import {
  FormStep,
  FormStepContent,
  FormStepHeading,
  FormStepInputs,
  FormStepRow,
} from '@/components/form-step';

import type { OnNext, OnBack } from '@formity/react';

export function SecondStep({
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
              consent: z.boolean(),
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
                  options={[
                    {
                      value: 'beginner',
                      label: 'Quiero aprender, ¡soy totalmente nuevo en esto!',
                    },
                    {
                      value: 'intermediate',
                      label: 'He utilizado poco herramientas como n8n, Make, etc.',
                    },
                    {
                      value: 'advance',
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
                  options={[
                    {
                      value: 'businnesAutomation',
                      label: 'Optimizar y automatizar tareas en mi trabajo o negocio.',
                    },
                    {
                      value: 'productDevelopment',
                      label: 'Crear un nuevo producto, servicio o idea de negocio.',
                    },
                    {
                      value: 'professionalSkill',
                      label: 'Aprender una habilidad nueva y valiosa para mi carrera profesional.',
                    },
                    {
                      value: 'personalInterest',
                      label: 'Simplemente por curiosidad y para crear proyectos personales.',
                    },
                    {
                      value: 'other',
                      label: 'Otro motivo.',
                    },
                  ]}
                />
              </FormStepRow>
              <FormStepRow>
                <Checkbox
                  name="consent"
                  label="Acepto recibir correos sobre las 4 clases gratuitas de n8n y futuros emails de marketing."
                />
              </FormStepRow>
            </FormStepInputs>
            <FormStepRow>
              <BackButton>Anterior</BackButton>
              <NextButton>Enviar</NextButton>
            </FormStepRow>
          </FormStepContent>
        </FormStep>
      </MultiStep>
    </FormStepContainer>
  );
}
