import { FormBuilder } from 'pages/form-builder'
import { FormFiller } from 'pages/form-filler'
import { FormResponses } from 'pages/form-responses'
import { HomePage } from 'pages/home-page'
import { Route, Routes } from 'react-router-dom'

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/forms/new" element={<FormBuilder />} />
      <Route path="/forms/:id/fill" element={<FormFiller />} />
      <Route path="/forms/:id/responses" element={<FormResponses />} />
    </Routes>
  )
}

export default App
