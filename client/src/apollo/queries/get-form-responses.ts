import { gql } from '@apollo/client'

export const GET_FORM_RESPONSES = gql`
  query FormResponses($formId: ID!) {
    form(id: $formId) {
      id
      title
      questions {
        id
        question
        type
      }
    }
    responses(formId: $formId) {
      id
      answers {
        id
        questionId
        value
      }
    }
  }
`
