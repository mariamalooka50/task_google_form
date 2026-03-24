import { gql } from '@apollo/client'

export const SUBMIT_RESPONSE = gql`
  mutation SubmitResponse($formId: ID!, $answers: [AnswerInput!]!) {
    submitResponse(formId: $formId, answers: $answers) {
      id
      formId
    }
  }
`
