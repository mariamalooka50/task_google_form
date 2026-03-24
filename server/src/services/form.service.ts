import { db } from "../data/store";
import { CreateFormDto, Form, Question } from "../types/form";
import { generateId } from "../utils";

export const createForm = (formData: CreateFormDto) => {
  const questionsInput = formData.questions ?? [];
  const questions = questionsInput.map((questionData) => {
    const options =
      questionData.type === "CHECKBOX" || questionData.type === "MULTIPLE_CHOICE"
        ? (questionData.options ?? []).map((option) => option.trim()).filter(Boolean)
        : [];

    const question: Question = {
      id: generateId(),
      type: questionData.type,
      question: questionData.question,
      options,
    };
    return question;
  });

  const form: Form = {
    id: generateId(),
    title: formData.title,
    description: formData.description,
    questions,
  };

  db.forms.push(form);
  return form;
};

export const getForm = (formId: string) => {
  const currentForm = db.forms.find((form) => form.id === formId);
  return currentForm;
};

export const getForms = () => {
  return db.forms;
};
