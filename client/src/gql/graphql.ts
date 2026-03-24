import { gql } from '@apollo/client'
import * as ApolloReactHooks from '@apollo/client/react'
export type Maybe<T> = T | null
export type InputMaybe<T> = Maybe<T>
export type Exact<T extends { [key: string]: unknown }> = {
  [K in keyof T]: T[K]
}
export type MakeOptional<T, K extends keyof T> = Omit<T, K> & {
  [SubKey in K]?: Maybe<T[SubKey]>
}
export type MakeMaybe<T, K extends keyof T> = Omit<T, K> & {
  [SubKey in K]: Maybe<T[SubKey]>
}
export type MakeEmpty<
  T extends { [key: string]: unknown },
  K extends keyof T
> = { [_ in K]?: never }
export type Incremental<T> =
  | T
  | {
      [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never
    }
const defaultOptions = {} as const
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: { input: string; output: string }
  String: { input: string; output: string }
  Boolean: { input: boolean; output: boolean }
  Int: { input: number; output: number }
  Float: { input: number; output: number }
}

export type Answer = {
  __typename?: 'Answer'
  id: Scalars['ID']['output']
  questionId: Scalars['ID']['output']
  value: Scalars['String']['output']
}

export type AnswerInput = {
  questionId: Scalars['ID']['input']
  value: Scalars['String']['input']
}

export type Form = {
  __typename?: 'Form'
  description?: Maybe<Scalars['String']['output']>
  id: Scalars['ID']['output']
  questions: Array<Question>
  title: Scalars['String']['output']
}

export type Mutation = {
  __typename?: 'Mutation'
  createForm: Form
  submitResponse?: Maybe<UserResponse>
}

export type MutationCreateFormArgs = {
  description?: InputMaybe<Scalars['String']['input']>
  questions?: InputMaybe<Array<InputMaybe<QuestionInput>>>
  title: Scalars['String']['input']
}

export type MutationSubmitResponseArgs = {
  answers: Array<AnswerInput>
  formId: Scalars['ID']['input']
}

export type Query = {
  __typename?: 'Query'
  form?: Maybe<Form>
  forms: Array<Form>
  responses?: Maybe<Array<UserResponse>>
}

export type QueryFormArgs = {
  id: Scalars['ID']['input']
}

export type QueryResponsesArgs = {
  formId: Scalars['ID']['input']
}

export type Question = {
  __typename?: 'Question'
  id: Scalars['ID']['output']
  options: Array<Scalars['String']['output']>
  question: Scalars['String']['output']
  type: QuestionType
}

export type QuestionInput = {
  options?: InputMaybe<Array<Scalars['String']['input']>>
  question: Scalars['String']['input']
  type: QuestionType
}

export enum QuestionType {
  Checkbox = 'CHECKBOX',
  Date = 'DATE',
  MultipleChoice = 'MULTIPLE_CHOICE',
  Text = 'TEXT'
}

export type UserResponse = {
  __typename?: 'UserResponse'
  answers: Array<Answer>
  formId: Scalars['ID']['output']
  id: Scalars['ID']['output']
}

export type CreateFormMutationVariables = Exact<{
  title: Scalars['String']['input']
  description?: InputMaybe<Scalars['String']['input']>
  questions?: InputMaybe<
    Array<InputMaybe<QuestionInput>> | InputMaybe<QuestionInput>
  >
}>

export type CreateFormMutation = {
  __typename?: 'Mutation'
  createForm: {
    __typename?: 'Form'
    id: string
    title: string
    description?: string | null
    questions: Array<{
      __typename?: 'Question'
      id: string
      type: QuestionType
      question: string
    }>
  }
}

export type SubmitResponseMutationVariables = Exact<{
  formId: Scalars['ID']['input']
  answers: Array<AnswerInput> | AnswerInput
}>

export type SubmitResponseMutation = {
  __typename?: 'Mutation'
  submitResponse?: {
    __typename?: 'UserResponse'
    id: string
    formId: string
  } | null
}

export type FormResponsesQueryVariables = Exact<{
  formId: Scalars['ID']['input']
}>

export type FormResponsesQuery = {
  __typename?: 'Query'
  form?: {
    __typename?: 'Form'
    id: string
    title: string
    questions: Array<{
      __typename?: 'Question'
      id: string
      question: string
      type: QuestionType
    }>
  } | null
  responses?: Array<{
    __typename?: 'UserResponse'
    id: string
    answers: Array<{
      __typename?: 'Answer'
      id: string
      questionId: string
      value: string
    }>
  }> | null
}

export type FormQueryVariables = Exact<{
  id: Scalars['ID']['input']
}>

export type FormQuery = {
  __typename?: 'Query'
  form?: {
    __typename?: 'Form'
    id: string
    title: string
    description?: string | null
    questions: Array<{
      __typename?: 'Question'
      id: string
      type: QuestionType
      question: string
      options: Array<string>
    }>
  } | null
}

export type FormsQueryVariables = Exact<{ [key: string]: never }>

export type FormsQuery = {
  __typename?: 'Query'
  forms: Array<{
    __typename?: 'Form'
    id: string
    title: string
    description?: string | null
    questions: Array<{
      __typename?: 'Question'
      id: string
      type: QuestionType
      question: string
    }>
  }>
}

export const CreateFormDocument = gql`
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

/**
 * __useCreateFormMutation__
 *
 * To run a mutation, you first call `useCreateFormMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useCreateFormMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [createFormMutation, { data, loading, error }] = useCreateFormMutation({
 *   variables: {
 *      title: // value for 'title'
 *      description: // value for 'description'
 *      questions: // value for 'questions'
 *   },
 * });
 */
export function useCreateFormMutation(
  baseOptions?: ApolloReactHooks.MutationHookOptions<
    CreateFormMutation,
    CreateFormMutationVariables
  >
) {
  const options = { ...defaultOptions, ...baseOptions }
  return ApolloReactHooks.useMutation<
    CreateFormMutation,
    CreateFormMutationVariables
  >(CreateFormDocument, options)
}
export type CreateFormMutationHookResult = ReturnType<
  typeof useCreateFormMutation
>
export const SubmitResponseDocument = gql`
  mutation SubmitResponse($formId: ID!, $answers: [AnswerInput!]!) {
    submitResponse(formId: $formId, answers: $answers) {
      id
      formId
    }
  }
`

/**
 * __useSubmitResponseMutation__
 *
 * To run a mutation, you first call `useSubmitResponseMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useSubmitResponseMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [submitResponseMutation, { data, loading, error }] = useSubmitResponseMutation({
 *   variables: {
 *      formId: // value for 'formId'
 *      answers: // value for 'answers'
 *   },
 * });
 */
export function useSubmitResponseMutation(
  baseOptions?: ApolloReactHooks.MutationHookOptions<
    SubmitResponseMutation,
    SubmitResponseMutationVariables
  >
) {
  const options = { ...defaultOptions, ...baseOptions }
  return ApolloReactHooks.useMutation<
    SubmitResponseMutation,
    SubmitResponseMutationVariables
  >(SubmitResponseDocument, options)
}
export type SubmitResponseMutationHookResult = ReturnType<
  typeof useSubmitResponseMutation
>
export const FormResponsesDocument = gql`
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

/**
 * __useFormResponsesQuery__
 *
 * To run a query within a React component, call `useFormResponsesQuery` and pass it any options that fit your needs.
 * When your component renders, `useFormResponsesQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useFormResponsesQuery({
 *   variables: {
 *      formId: // value for 'formId'
 *   },
 * });
 */
export function useFormResponsesQuery(
  baseOptions: ApolloReactHooks.QueryHookOptions<
    FormResponsesQuery,
    FormResponsesQueryVariables
  > &
    (
      | { variables: FormResponsesQueryVariables; skip?: boolean }
      | { skip: boolean }
    )
) {
  const options = { ...defaultOptions, ...baseOptions }
  return ApolloReactHooks.useQuery<
    FormResponsesQuery,
    FormResponsesQueryVariables
  >(FormResponsesDocument, options)
}
export function useFormResponsesLazyQuery(
  baseOptions?: ApolloReactHooks.LazyQueryHookOptions<
    FormResponsesQuery,
    FormResponsesQueryVariables
  >
) {
  const options = { ...defaultOptions, ...baseOptions }
  return ApolloReactHooks.useLazyQuery<
    FormResponsesQuery,
    FormResponsesQueryVariables
  >(FormResponsesDocument, options)
}
// @ts-ignore
export function useFormResponsesSuspenseQuery(
  baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<
    FormResponsesQuery,
    FormResponsesQueryVariables
  >
): ApolloReactHooks.UseSuspenseQueryResult<
  FormResponsesQuery,
  FormResponsesQueryVariables
>
export function useFormResponsesSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        FormResponsesQuery,
        FormResponsesQueryVariables
      >
): ApolloReactHooks.UseSuspenseQueryResult<
  FormResponsesQuery | undefined,
  FormResponsesQueryVariables
>
export function useFormResponsesSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<
        FormResponsesQuery,
        FormResponsesQueryVariables
      >
) {
  const options =
    baseOptions === ApolloReactHooks.skipToken
      ? baseOptions
      : { ...defaultOptions, ...baseOptions }
  return ApolloReactHooks.useSuspenseQuery<
    FormResponsesQuery,
    FormResponsesQueryVariables
  >(FormResponsesDocument, options)
}
export type FormResponsesQueryHookResult = ReturnType<
  typeof useFormResponsesQuery
>
export type FormResponsesLazyQueryHookResult = ReturnType<
  typeof useFormResponsesLazyQuery
>
export type FormResponsesSuspenseQueryHookResult = ReturnType<
  typeof useFormResponsesSuspenseQuery
>
export const FormDocument = gql`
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

/**
 * __useFormQuery__
 *
 * To run a query within a React component, call `useFormQuery` and pass it any options that fit your needs.
 * When your component renders, `useFormQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useFormQuery({
 *   variables: {
 *      id: // value for 'id'
 *   },
 * });
 */
export function useFormQuery(
  baseOptions: ApolloReactHooks.QueryHookOptions<
    FormQuery,
    FormQueryVariables
  > &
    ({ variables: FormQueryVariables; skip?: boolean } | { skip: boolean })
) {
  const options = { ...defaultOptions, ...baseOptions }
  return ApolloReactHooks.useQuery<FormQuery, FormQueryVariables>(
    FormDocument,
    options
  )
}
export function useFormLazyQuery(
  baseOptions?: ApolloReactHooks.LazyQueryHookOptions<
    FormQuery,
    FormQueryVariables
  >
) {
  const options = { ...defaultOptions, ...baseOptions }
  return ApolloReactHooks.useLazyQuery<FormQuery, FormQueryVariables>(
    FormDocument,
    options
  )
}
// @ts-ignore
export function useFormSuspenseQuery(
  baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<
    FormQuery,
    FormQueryVariables
  >
): ApolloReactHooks.UseSuspenseQueryResult<FormQuery, FormQueryVariables>
export function useFormSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<FormQuery, FormQueryVariables>
): ApolloReactHooks.UseSuspenseQueryResult<
  FormQuery | undefined,
  FormQueryVariables
>
export function useFormSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<FormQuery, FormQueryVariables>
) {
  const options =
    baseOptions === ApolloReactHooks.skipToken
      ? baseOptions
      : { ...defaultOptions, ...baseOptions }
  return ApolloReactHooks.useSuspenseQuery<FormQuery, FormQueryVariables>(
    FormDocument,
    options
  )
}
export type FormQueryHookResult = ReturnType<typeof useFormQuery>
export type FormLazyQueryHookResult = ReturnType<typeof useFormLazyQuery>
export type FormSuspenseQueryHookResult = ReturnType<
  typeof useFormSuspenseQuery
>
export const FormsDocument = gql`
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

/**
 * __useFormsQuery__
 *
 * To run a query within a React component, call `useFormsQuery` and pass it any options that fit your needs.
 * When your component renders, `useFormsQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useFormsQuery({
 *   variables: {
 *   },
 * });
 */
export function useFormsQuery(
  baseOptions?: ApolloReactHooks.QueryHookOptions<
    FormsQuery,
    FormsQueryVariables
  >
) {
  const options = { ...defaultOptions, ...baseOptions }
  return ApolloReactHooks.useQuery<FormsQuery, FormsQueryVariables>(
    FormsDocument,
    options
  )
}
export function useFormsLazyQuery(
  baseOptions?: ApolloReactHooks.LazyQueryHookOptions<
    FormsQuery,
    FormsQueryVariables
  >
) {
  const options = { ...defaultOptions, ...baseOptions }
  return ApolloReactHooks.useLazyQuery<FormsQuery, FormsQueryVariables>(
    FormsDocument,
    options
  )
}
// @ts-ignore
export function useFormsSuspenseQuery(
  baseOptions?: ApolloReactHooks.SuspenseQueryHookOptions<
    FormsQuery,
    FormsQueryVariables
  >
): ApolloReactHooks.UseSuspenseQueryResult<FormsQuery, FormsQueryVariables>
export function useFormsSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<FormsQuery, FormsQueryVariables>
): ApolloReactHooks.UseSuspenseQueryResult<
  FormsQuery | undefined,
  FormsQueryVariables
>
export function useFormsSuspenseQuery(
  baseOptions?:
    | ApolloReactHooks.SkipToken
    | ApolloReactHooks.SuspenseQueryHookOptions<FormsQuery, FormsQueryVariables>
) {
  const options =
    baseOptions === ApolloReactHooks.skipToken
      ? baseOptions
      : { ...defaultOptions, ...baseOptions }
  return ApolloReactHooks.useSuspenseQuery<FormsQuery, FormsQueryVariables>(
    FormsDocument,
    options
  )
}
export type FormsQueryHookResult = ReturnType<typeof useFormsQuery>
export type FormsLazyQueryHookResult = ReturnType<typeof useFormsLazyQuery>
export type FormsSuspenseQueryHookResult = ReturnType<
  typeof useFormsSuspenseQuery
>
