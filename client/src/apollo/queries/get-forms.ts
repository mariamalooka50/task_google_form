import { gql } from '@apollo/client'

export const GET_FORMS = gql`
  query Forms {
    forms {
      id
      title
      description
      questions {
        id
        type
        question
      }
    }
  }
`
