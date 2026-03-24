import { useFormResponsesQuery } from 'gql/graphql'
import { Link, useParams } from 'react-router-dom'

export const FormResponses = () => {
  const params = useParams()
  const id = params.id ?? ''

  const { data, loading, error } = useFormResponsesQuery({
    variables: { formId: id },
    skip: !id
  })

  if (!id) {
    return <p className="p-10 text-red-700">Form id is missing.</p>
  }

  if (loading) {
    return <p className="p-10">Loading responses...</p>
  }

  if (error) {
    return <p className="p-10 text-red-700">Failed to load responses.</p>
  }

  if (!data?.form) {
    return <p className="p-10 text-red-700">Form not found.</p>
  }

  const responses = data.responses ?? []
  const questionById = new Map(
    data.form.questions.map((question) => [question.id, question.question])
  )

  return (
    <div className="mx-auto flex min-h-screen w-full max-w-4xl flex-col gap-4 p-10">
      <h1 className="text-2xl font-semibold text-green-900">
        Responses: {data.form.title}
      </h1>
      <p className="text-gray-500">Total responses: {responses.length}</p>

      {responses.length === 0 ? (
        <p className="rounded border border-dashed p-4 text-gray-600">
          No responses yet.
        </p>
      ) : (
        <div className="flex flex-col gap-4 rounded-lg shadow-xl">
          {responses.map((response, index) => (
            <article className="rounded border p-4" key={response.id}>
              <h2 className="text-base font-medium">Response #{index + 1}</h2>
              <div className="mt-3 flex flex-col gap-2">
                {response.answers.map((answer) => (
                  <div className="rounded bg-gray-50 p-2" key={answer.id}>
                    <p className="font-medium text-gray-700">
                      {questionById.get(answer.questionId) ??
                        'Unknown question'}
                    </p>
                    <p className="font-light text-gray-700">{answer.value}</p>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      )}

      <Link className="text-green-900 underline" to="/">
        Back to Home
      </Link>
    </div>
  )
}
