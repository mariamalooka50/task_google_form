export type Form = {
  id: string;
  title: string;
  description?: string;
  questions: Question[];
};

export type Question = {
  id: string;
  type: QuestionType;
  question: string;
  options: string[];
};

export enum QuestionType {
  TEXT = "TEXT",
  MULTIPLE_CHOICE = "MULTIPLE_CHOICE",
  CHECKBOX = "CHECKBOX",
  DATE = "DATE",
}

export type CreateQuestionsDto = {
  question: string;
  type: QuestionType;
  options?: string[];
};

export type CreateFormDto = {
  title: string;
  description?: string;
  questions: CreateQuestionsDto[];
};
