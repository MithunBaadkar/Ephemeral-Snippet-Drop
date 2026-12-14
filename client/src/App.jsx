import { useState } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import CreateSnippet from './pages/CreateSnippet';
import ViewSnippet from './pages/ViewSnippet';
import './App.css'

function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<CreateSnippet />} />
        <Route path="/s/:slug" element={<ViewSnippet />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
