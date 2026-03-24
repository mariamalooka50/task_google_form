import { useFormsQuery } from 'gql/graphql'
import { Link } from 'react-router-dom'

export const HomePage = () => {
  const { data, loading, error } = useFormsQuery()

  if (loading) {
    return <h1 className="p-10 text-xl">Loading forms...</h1>
  }
  if (error) {
    return <h1 className="p-10 text-xl text-red-700">Failed to load forms</h1>
  }

  const forms = data?.forms ?? []

  return (
    <div className="mx-auto flex min-h-screen w-full max-w-4xl flex-col gap-6 p-10">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-semibold text-green-900">All Forms</h1>
        <Link
          className="rounded-xl bg-green-900 px-4 py-2 font-medium text-gray-100 shadow-xl duration-300 hover:scale-105 hover:shadow-2xl active:scale-95"
          to="/forms/new"
        >
          New Form
        </Link>
      </div>
      {forms.length === 0 ? (
        <p className="rounded-md border border-dashed p-6 text-gray-600">
          No forms created yet.
        </p>
      ) : (
        <div className="m-8 flex flex-col gap-4">
          {forms.map((form) => (
            <article
              className="rounded-md border shadow-xl transition-shadow duration-300 hover:shadow-2xl"
              key={form.id}
            >
              <h2 className="bg-blue-100 p-2 text-xl font-medium ">
                {form.title}
              </h2>
              <p className="p-2 text-base text-gray-700">
                {form.description ?? 'No description'}
              </p>
              <div className="mt-4 flex gap-4 p-2">
                <Link
                  className="text-sm font-light text-green-800 underline hover:text-green-900"
                  to={`/forms/${form.id}/fill`}
                >
                  View Form
                </Link>
                <Link
                  className="text-sm font-light text-green-800 underline hover:text-green-900"
                  to={`/forms/${form.id}/responses`}
                >
                  View Responses
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  )
}
