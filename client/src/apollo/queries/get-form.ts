import { gql } from '@apollo/client'

export const GET_FORM = gql`
  query Form($id: ID!) {
    form(id: $id) {
      id
      title
      description
      questions {
        id
        type
        question
        options
      }
    }
  }
`
