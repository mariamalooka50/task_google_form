import { gql } from "apollo-server";

export const responseTypeDefs = gql`
  type UserResponse {
    id: ID!
    formId: ID!
    answers: [Answer!]!
  }

  type Answer {
    id: ID!
    questionId: ID!
    value: String!
  }

  type Query {
    responses(formId: ID!): [UserResponse!]
  }

  input AnswerInput {
    questionId: ID!
    value: String!
  }

  type Mutation {
    submitResponse(formId: ID!, answers: [AnswerInput!]!): UserResponse
  }
`;
