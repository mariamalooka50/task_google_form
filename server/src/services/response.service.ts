import { db } from "../data/store";
import { Answer, CreateResponseDto, UserResponse } from "../types/response";
import { generateId } from "../utils";
import { getForm } from "./form.service";

export const submitResponse = (responseData: CreateResponseDto) => {
  const currentForm = getForm(responseData.formId);
  if (!currentForm) {
    throw new Error("Form is not found");
  }

  if (currentForm.questions.length !== responseData.answers.length) {
    throw new Error("Answers are wrong");
  }

  currentForm.questions.forEach((question) => {
    const currentQuestion = responseData.answers.find(
      (resQ) => question.id === resQ.questionId,
    );
    if (!currentQuestion) {
      throw new Error("Question is not found");
    }
  });

  const answers = responseData.answers.map((answerData) => {
    const answer: Answer = {
      id: generateId(),
      questionId: answerData.questionId,
      value: answerData.value,
    };
    return answer;
  });

  const response: UserResponse = {
    formId: currentForm.id,
    id: generateId(),
    answers,
  };

  db.responses.push(response);
  return response;
};

export const getResponses = (formId: string) => {
  return db.responses.filter((res) => res.formId === formId);
};
