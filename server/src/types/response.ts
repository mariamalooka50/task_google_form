export type UserResponse = {
  id: string;
  formId: string;
  answers: Answer[];
};

export type Answer = {
  id: string;
  questionId: string;
  value: string;
};

export type CreateResponseDto = {
  formId: string;
  answers: CreateAnswerDto[];
};

export type CreateAnswerDto = {
  questionId: string;
  value: string;
};
