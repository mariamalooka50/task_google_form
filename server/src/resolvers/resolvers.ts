import { createForm, getForm, getForms } from "../services/form.service";
import { getResponses, submitResponse } from "../services/response.service";
import { CreateFormDto } from "../types/form";
import { CreateResponseDto } from "../types/response";

export const resolvers = {
  Query: {
    forms: () => getForms(),
    form: (_: unknown, args: { id: string }) => getForm(args.id),
    responses: (_: unknown, args: { formId: string }) =>
      getResponses(args.formId),
  },
  Mutation: {
    createForm: (_: unknown, args: CreateFormDto) => createForm(args),
    submitResponse: (_: unknown, args: CreateResponseDto) =>
      submitResponse(args),
  },
};
