import { QuestionResponseField } from 'components/question-response-field'
import { Question, useFormQuery, useSubmitResponseMutation } from 'gql/graphql'
import { useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'

export type FormResponse = Record<string, string | string[]>

export const FormFiller = () => {
  const params = useParams()
  const id = params.id ?? ''

  const [response, setResponse] = useState<FormResponse>({})
  const [successMessage, setSuccessMessage] = useState('')
  const [submitError, setSubmitError] = useState('')

  const { data, loading, error } = useFormQuery({
    variables: { id },
    skip: !id
  })

  const [submitResponse, { loading: isSubmitting }] =
    useSubmitResponseMutation()

  const form = data?.form

  const orderedQuestions = useMemo(
    () => form?.questions ?? [],
    [form?.questions]
  )

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!id || !form) return

    const answers = orderedQuestions
      .map((question: { id: string }) => {
        const rawValue = response[question.id]
        const value = Array.isArray(rawValue)
          ? rawValue.join(', ')
          : (rawValue ?? '').trim()

        return {
          questionId: question.id,
          value
        }
      })
      .filter((answer: { value: string }) => answer.value.length > 0)

    if (answers.length === 0) {
      setSubmitError('Please fill at least one answer')
      return
    }

    setSubmitError('')
    await submitResponse({
      variables: {
        formId: id,
        answers
      }
    })

    setSuccessMessage('Form submitted successfully!')
    setResponse({})
  }

  if (!id) {
    return <p className="p-10 text-red-700">Form id is missing.</p>
  }

  if (loading) {
    return <p className="p-10">Loading form...</p>
  }

  if (error) {
    return <p className="p-10 text-red-700">Failed to load form.</p>
  }

  if (!form) {
    return <p className="p-10 text-red-700">Form not found.</p>
  }

  return (
    <div className="mx-auto flex min-h-screen w-full max-w-4xl flex-col gap-4 p-10">
      <h1 className="text-3xl font-semibold">{form.title}</h1>
      <p className="text-gray-700">{form.description ?? 'No description'}</p>

      <form
        className="flex flex-col gap-4 rounded border p-4"
        onSubmit={handleSubmit}
      >
        {orderedQuestions.map((question: Question) => (
          <QuestionResponseField
            key={question.id}
            question={question}
            response={response}
            setResponse={setResponse}
          />
        ))}

        <button
          className="w-fit rounded bg-green-900 px-4 py-2 text-white"
          type="submit"
          disabled={isSubmitting}
        >
          {isSubmitting ? 'Submitting...' : 'Submit'}
        </button>
      </form>

      {submitError ? <p className="text-red-700">{submitError}</p> : null}
      {successMessage ? (
        <p className="text-green-700">{successMessage}</p>
      ) : null}

      <Link className="text-blue-700 underline hover:text-blue-900" to="/">
        Back to Home
      </Link>
    </div>
  )
}
