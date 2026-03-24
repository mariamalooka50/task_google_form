import { AddQuestion } from 'components/add-question'
import { QuestionType, useCreateFormMutation } from 'gql/graphql'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

// TODO: Probably may use quick local ID
export type BuilderQuestion = {
  title: string
  type: QuestionType
  options: string[]
}

const createQuestion = (): BuilderQuestion => ({
  title: '',
  type: QuestionType.Text,
  options: ['']
})

export const FormBuilder = () => {
  const navigate = useNavigate()
  const [createForm, { loading: isSaving, error: saveError }] =
    useCreateFormMutation()
  const [formTitle, setFormTitle] = useState('')
  const [formDescription, setFormDescription] = useState('')
  const [questions, setQuestions] = useState<BuilderQuestion[]>([])
  const [validationError, setValidationError] = useState('')

  const addQuestion = () => {
    setQuestions((prev) => [...prev, createQuestion()])
  }

  const handleSaveTemplate = async () => {
    const title = formTitle.trim()
    if (!title) {
      setValidationError('Form title is required')
      return
    }

    const preparedQuestions = questions
      .map((question) => ({
        ...question,
        title: question.title.trim(),
        options: question.options.map((option) => option.trim()).filter(Boolean)
      }))
      .filter((question) => question.title.length > 0)

    if (preparedQuestions.length === 0) {
      setValidationError('Add at least one question with text')
      return
    }

    setValidationError('')

    await createForm({
      variables: {
        title,
        description: formDescription.trim() || undefined,
        questions: preparedQuestions.map((question) => ({
          question: question.title,
          type: question.type,
          options:
            question.type === QuestionType.MultipleChoice ||
            question.type === QuestionType.Checkbox
              ? question.options
              : []
        }))
      },
      refetchQueries: ['Forms']
    })

    navigate('/')
  }

  return (
    <div className="mx-auto flex min-h-screen w-full max-w-4xl flex-col gap-6 p-10">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-semibold text-green-900">
          Create New Form
        </h1>
        <Link
          className="text-sm font-semibold text-green-800 underline hover:text-green-900"
          to="/"
        >
          Back to Home
        </Link>
      </div>

      <section className="flex flex-col gap-3 rounded-md border p-4 shadow-lg">
        <h2 className="text-lg font-medium">Form Details</h2>
        <input
          className="rounded border px-3 py-2"
          placeholder="Form title"
          value={formTitle}
          onChange={(event) => setFormTitle(event.target.value)}
        />
        <textarea
          className="rounded border px-3 py-2"
          placeholder="Form description"
          value={formDescription}
          onChange={(event) => setFormDescription(event.target.value)}
        />
      </section>

      <section className="flex flex-col gap-3 rounded-md border p-4 shadow-lg">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-medium">Questions</h2>
          <button
            className="rounded-xl bg-green-900 p-2 text-base font-medium text-gray-100 shadow-xl duration-300 hover:scale-105 hover:shadow-2xl active:scale-95"
            type="button"
            onClick={addQuestion}
          >
            Add Question
          </button>
        </div>

        {!questions.length ? (
          <p className="text-gray-400">No questions yet.</p>
        ) : (
          <div className="flex flex-col gap-3 text-gray-600">
            {questions.map((question, questionIndex) => (
              <AddQuestion
                key={questionIndex}
                question={question}
                setQuestions={setQuestions}
                questionIndex={questionIndex}
              />
            ))}
          </div>
        )}
      </section>

      <div>
        <button
          className="rounded-xl bg-green-900 px-4 py-2 font-medium text-gray-100 shadow-xl duration-300 hover:scale-105 hover:shadow-2xl active:scale-95"
          type="button"
          onClick={handleSaveTemplate}
          disabled={isSaving}
        >
          {isSaving ? 'Saving...' : 'Save Form'}
        </button>
        {validationError ? (
          <p className="mt-2 text-sm text-red-700">{validationError}</p>
        ) : null}
        {saveError ? (
          <p className="mt-2 text-sm text-red-700">{saveError.message}</p>
        ) : null}
      </div>
    </div>
  )
}
