// types.ts
export type Status = FormityStatus | EndStatus;

export type FormityStatus = {
  type: "formity";
  moving: "next" | "back" | false;
  submitting: boolean;
};

export type EndStatus = {
  type: "end";
};
