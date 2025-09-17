export interface firstStepSchema {
  name: string;
  surname: string;
  email: string;
  country: string;
}

export const firstStepValues = () => ({
  name: ['', []],
  surname: ['', []],
  email: ['', []],
  country: ['', []],
});
