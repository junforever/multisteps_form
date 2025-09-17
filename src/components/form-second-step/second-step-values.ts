export interface secondStepSchema {
  leadKnowledge: string;
  leadGoal: string;
  consent: boolean;
}

export const secondStepValues = () => ({
  leadKnowledge: ['', []],
  leadGoal: ['', []],
  consent: [false, []],
});
