import { gql } from '@apollo/client'

export const CREATE_FORM = gql`
  mutation CreateForm(
    $title: String!
    $description: String
    $questions: [QuestionInput]
  ) {
    createForm(
      title: $title
      description: $description
      questions: $questions
    ) {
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
