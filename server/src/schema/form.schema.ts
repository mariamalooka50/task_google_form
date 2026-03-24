import { gql } from "apollo-server";

export const formTypeDefs = gql`
  type Form {
    id: ID!
    title: String!
    description: String
    questions: [Question!]!
  }

  type Question {
    id: ID!
    type: QuestionType!
    question: String!
    options: [String!]!
  }

  enum QuestionType {
    TEXT
    MULTIPLE_CHOICE
    CHECKBOX
    DATE
  }

  input QuestionInput {
    type: QuestionType!
    question: String!
    options: [String!]
  }

  type Query {
    forms: [Form!]!
    form(id: ID!): Form
  }

  type Mutation {
    createForm(
      title: String!
      description: String
      questions: [QuestionInput]
    ): Form!
  }
`;
