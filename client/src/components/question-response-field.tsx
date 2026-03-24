import { Question, QuestionType } from 'gql/graphql'
import { FormResponse } from 'pages/form-filler'
import { Dispatch, SetStateAction } from 'react'

type QuestionResponseFieldProps = {
  question: Question
  response: FormResponse
  setResponse: Dispatch<SetStateAction<FormResponse>>
}

export const QuestionResponseField = ({
  question,
  response,
  setResponse
}: QuestionResponseFieldProps) => {
  const handleValueChange = (value: string) => {
    setResponse((prev) => ({ ...prev, [question.id]: value }))
  }

  const handleCheckboxChange = (option: string, checked: boolean) => {
    setResponse((prev) => {
      const currentRaw = prev[question.id]
      const current = Array.isArray(currentRaw) ? currentRaw : []

      return {
        ...prev,
        [question.id]: checked
          ? [...current, option]
          : current.filter((item) => item !== option)
      }
    })
  }

  return (
    <div className="flex flex-col gap-2">
      <label className="font-medium">{question.question}</label>

      {question.type === QuestionType.Date ? (
        <input
          className="rounded border px-3 py-2"
          type="date"
          value={response[question.id] ?? ''}
          onChange={(event) => handleValueChange(event.target.value)}
        />
      ) : question.type === QuestionType.MultipleChoice ? (
        <div className="flex flex-col gap-2">
          {question.options.map((option) => (
            <label className="flex items-center gap-2" key={option}>
              <input
                checked={response[question.id] === option}
                name={question.id}
                type="radio"
                value={option}
                onChange={(event) => handleValueChange(event.target.value)}
              />
              <span>{option}</span>
            </label>
          ))}
        </div>
      ) : question.type === QuestionType.Checkbox ? (
        <div className="flex flex-col gap-2">
          {question.options.map((option) => {
            const selected = Array.isArray(response[question.id])
              ? response[question.id]
              : []

            return (
              <label className="flex items-center gap-2" key={option}>
                <input
                  checked={selected.includes(option)}
                  type="checkbox"
                  value={option}
                  onChange={(event) =>
                    handleCheckboxChange(option, event.target.checked)
                  }
                />
                <span>{option}</span>
              </label>
            )
          })}
        </div>
      ) : (
        <input
          className="rounded border px-3 py-2"
          placeholder="Your answer"
          type="text"
          value={response[question.id] ?? ''}
          onChange={(event) => handleValueChange(event.target.value)}
        />
      )}
    </div>
  )
}
