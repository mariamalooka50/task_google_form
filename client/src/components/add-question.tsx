import { QuestionType } from 'gql/graphql'
import { BuilderQuestion } from 'pages/form-builder'
import { Dispatch, SetStateAction } from 'react'

type AddQuestionProps = {
  question: BuilderQuestion
  questionIndex: number
  setQuestions: Dispatch<SetStateAction<BuilderQuestion[]>>
}

export const AddQuestion = ({
  question,
  questionIndex,
  setQuestions
}: AddQuestionProps) => {
  const supportsOptions =
    question.type === QuestionType.MultipleChoice ||
    question.type === QuestionType.Checkbox

  const removeQuestion = () => {
    setQuestions((prev) => prev.filter((_, i) => i !== questionIndex))
  }

  const updateQuestionTitle = (title: string) => {
    setQuestions((prev) =>
      prev.map((q, i) => (i === questionIndex ? { ...q, title } : q))
    )
  }

  const updateQuestionType = (type: QuestionType) => {
    setQuestions((prev) =>
      prev.map((q, i) =>
        i === questionIndex ? { ...q, type, options: [''] } : q
      )
    )
  }

  const addOption = () => {
    setQuestions((prev) =>
      prev.map((q, i) =>
        i === questionIndex ? { ...q, options: [...q.options, ''] } : q
      )
    )
  }

  const removeOption = (optionIndex: number) => {
    setQuestions((prev) =>
      prev.map((q, i) =>
        i === questionIndex
          ? {
              ...q,
              options: q.options.filter((_, index) => index !== optionIndex)
            }
          : q
      )
    )
  }

  const updateOption = (optionIndex: number, optionValue: string) => {
    setQuestions((prev) =>
      prev.map((q, i) =>
        i === questionIndex
          ? {
              ...q,
              options: q.options.map((option, index) =>
                index === optionIndex ? optionValue : option
              )
            }
          : q
      )
    )
  }

  return (
    // TODO: check next tag!
    <article className="flex flex-col gap-3 rounded border p-3">
      <div className="flex items-center justify-between gap-3">
        <p className="font-medium">Question {questionIndex + 1}</p>
        <button
          className="rounded-md  p-1 text-sm font-light  shadow-xl duration-300 hover:scale-105 hover:shadow-xl active:scale-95"
          type="button"
          onClick={() => removeQuestion()}
        >
          {/* TODO: Use library instead */}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth="1.5"
            stroke="currentColor"
            className="size-5 text-gray-600"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0"
            />
          </svg>
        </button>
      </div>

      <input
        className="rounded border px-3 py-2"
        placeholder="Question text"
        value={question.title}
        onChange={(event) => updateQuestionTitle(event.target.value)}
      />

      <select
        className="rounded border px-3 py-2"
        value={question.type}
        onChange={(event) =>
          updateQuestionType(event.target.value as QuestionType)
        }
      >
        <option value={QuestionType.Text}>Text Input</option>
        <option value={QuestionType.MultipleChoice}>Multiple Choice</option>
        <option value={QuestionType.Checkbox}>Checkboxes</option>
        <option value={QuestionType.Date}>Date</option>
      </select>

      {supportsOptions ? (
        <div className="flex flex-col gap-2 rounded border p-3">
          <p className="font-medium">Options</p>

          {question.options.map((option, optionIndex) => (
            <div className="flex gap-2" key={`${questionIndex}-${optionIndex}`}>
              <input
                className="w-full rounded border px-3 py-2"
                placeholder={`Option ${optionIndex + 1}`}
                value={option}
                onChange={(event) =>
                  updateOption(optionIndex, event.target.value)
                }
              />
              <button
                className="rounded-md  p-1 text-sm font-light  duration-300 hover:scale-105 hover:shadow-xl active:scale-95"
                type="button"
                onClick={() => removeOption(optionIndex)}
              >
                {/* TODO: use library for icon instead */}
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="1.5"
                  stroke="currentColor"
                  className="size-5 text-gray-500"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0"
                  />
                </svg>
              </button>
            </div>
          ))}
          <button
            className="w-fit rounded-xl border px-2 py-1 text-sm shadow-sm duration-300 hover:scale-105 active:scale-95"
            type="button"
            onClick={() => addOption()}
          >
            Add Option
          </button>
        </div>
      ) : null}
    </article>
  )
}
