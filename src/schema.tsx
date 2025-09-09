// schema.tsx
import type { Schema, Form, Return, Cond } from "@formity/react";

import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import { FormStepContainer } from "./components/form-step-container";

import {
  FormStep,
  FormStepContent,
  FormStepHeading,
  FormStepInputs,
  FormStepRow,
} from "./components/form-step";

import ComboBox from "./components/input/combo-box";
import { Select } from "./components/input/select";
import { TextInput } from "./components/input/text-input";
import countries_es from "./assets/countries_es.json";
import { NextButton } from "./components/buttons/next-button";
import { BackButton } from "./components/buttons/back-button";

import type { FormityStatus } from "./types";

import { MultiStep } from "./multi-step";

export type Values = [
  Form<{ name: string; surname: string; email: string; country: string }>,
  Form<{ softwareDeveloper: string }>,
  Cond<{
    then: [
      Form<{ expertise: string }>,
      Return<{
        name: string;
        surname: string;
        email: string;
        country: string;
        softwareDeveloper: true;
        expertise: string;
      }>,
    ];
    else: [
      Form<{ interested: string }>,
      Return<{
        name: string;
        surname: string;
        email: string;
        country: string;
        softwareDeveloper: false;
        interested: string;
      }>,
    ];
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
        name: ["", []],
        surname: ["", []],
        email: ["", []],
        country: ["", []],
      }),
      render: ({ values, params, onNext, onBack }) => (
        <FormStepContainer progress={{ numberOfSteps: 3, currentStep: 1 }}>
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
                    .min(2, { message: "Nombre es requerido" })
                    .max(20, {
                      message: "Nombre debe tener al menos 2 caracteres",
                    }),
                  surname: z
                    .string()
                    .min(2, { message: "Apellido es requerido" })
                    .max(20, {
                      message: "Apellido debe tener al menos 2 caracteres",
                    }),
                  email: z.string().email({ message: "Email es requerido" }),
                  country: z.string().min(1, { message: "País es requerido" }),
                }),
              )}
            >
              <FormStepContent>
                <FormStepHeading>Ingresa tus datos</FormStepHeading>
                <FormStepInputs>
                  <FormStepRow>
                    <TextInput
                      name="name"
                      label="Nombre"
                      placeholder="Ingresa tu nombre"
                    />
                  </FormStepRow>
                  <FormStepRow>
                    <TextInput
                      name="surname"
                      label="Apellido"
                      placeholder="Ingresa tu apellido"
                    />
                  </FormStepRow>
                  <FormStepRow>
                    <TextInput
                      name="email"
                      label="Email"
                      placeholder="Ingresa tu email"
                    />
                  </FormStepRow>
                  <FormStepRow>
                    <ComboBox
                      name="country"
                      label="País"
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
      ),
    },
  },
  {
    form: {
      values: () => ({
        softwareDeveloper: ["yes", []],
      }),
      render: ({ values, params, onNext, onBack }) => (
        <FormStepContainer progress={{ numberOfSteps: 3, currentStep: 2 }}>
          <MultiStep
            id="softwareDeveloper"
            onNext={onNext}
            onBack={onBack}
            status={params.status}
            onChangeStatus={params.onChangeStatus}
          >
            <FormStep
              defaultValues={values}
              resolver={zodResolver(
                z.object({
                  softwareDeveloper: z.string(),
                }),
              )}
            >
              <FormStepContent>
                <FormStepHeading>Are you a software developer?</FormStepHeading>
                <FormStepInputs>
                  <Select
                    name="softwareDeveloper"
                    label="Software developer"
                    options={[
                      { value: "yes", label: "Yes" },
                      { value: "no", label: "No" },
                    ]}
                  />
                </FormStepInputs>
                <FormStepRow>
                  <BackButton>Back</BackButton>
                  <NextButton>Next</NextButton>
                </FormStepRow>
              </FormStepContent>
            </FormStep>
          </MultiStep>
        </FormStepContainer>
      ),
    },
  },
  {
    cond: {
      if: ({ softwareDeveloper }) => softwareDeveloper === "yes",
      then: [
        {
          form: {
            values: () => ({
              expertise: ["frontend", []],
            }),
            render: ({ values, params, onNext, onBack }) => (
              <FormStepContainer
                progress={{ numberOfSteps: 3, currentStep: 3 }}
              >
                <MultiStep
                  id="expertise"
                  onNext={onNext}
                  onBack={onBack}
                  status={params.status}
                  onChangeStatus={params.onChangeStatus}
                >
                  <FormStep
                    defaultValues={values}
                    resolver={zodResolver(
                      z.object({
                        expertise: z.string(),
                      }),
                    )}
                  >
                    <FormStepContent>
                      <FormStepHeading>
                        What is your area of expertise?
                      </FormStepHeading>
                      <FormStepInputs>
                        <Select
                          name="expertise"
                          label="Expertise"
                          options={[
                            {
                              value: "frontend",
                              label: "Frontend development",
                            },
                            { value: "backend", label: "Backend development" },
                            { value: "mobile", label: "Mobile development" },
                          ]}
                        />
                      </FormStepInputs>
                      <FormStepRow>
                        <BackButton>Back</BackButton>
                        <NextButton>Submit</NextButton>
                      </FormStepRow>
                    </FormStepContent>
                  </FormStep>
                </MultiStep>
              </FormStepContainer>
            ),
          },
        },
        {
          return: ({ name, surname, email, country, expertise }) => ({
            name,
            surname,
            email,
            country,
            softwareDeveloper: true,
            expertise,
          }),
        },
      ],
      else: [
        {
          form: {
            values: () => ({
              interested: ["yes", []],
            }),
            render: ({ values, params, onNext, onBack }) => (
              <FormStepContainer
                progress={{ numberOfSteps: 3, currentStep: 3 }}
              >
                <MultiStep
                  id="interested"
                  onNext={onNext}
                  onBack={onBack}
                  status={params.status}
                  onChangeStatus={params.onChangeStatus}
                >
                  <FormStep
                    defaultValues={values}
                    resolver={zodResolver(
                      z.object({
                        interested: z.string(),
                      }),
                    )}
                  >
                    <FormStepContent>
                      <FormStepHeading>
                        Are you interested in learning how to code?
                      </FormStepHeading>
                      <FormStepInputs>
                        <Select
                          name="interested"
                          label="Interested"
                          options={[
                            { value: "yes", label: "Yes, I am interested." },
                            { value: "no", label: "No, it is not for me." },
                            { value: "maybe", label: "Maybe, I am not sure." },
                          ]}
                        />
                      </FormStepInputs>
                      <FormStepRow>
                        <BackButton>Back</BackButton>
                        <NextButton>Submit</NextButton>
                      </FormStepRow>
                    </FormStepContent>
                  </FormStep>
                </MultiStep>
              </FormStepContainer>
            ),
          },
        },
        {
          return: ({ name, surname, email, country, interested }) => ({
            name,
            surname,
            email,
            country,
            softwareDeveloper: false,
            interested,
          }),
        },
      ],
    },
  },
];
