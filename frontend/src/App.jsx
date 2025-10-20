  import React from 'react'
  import HomePage from './pages/HomePage'
  import NoteDetailPage from './pages/NoteDetailPage'
  import CreatePage from './pages/CreatePage' 
  import { Routes, Route} from 'react-router'
  import { toast } from 'react-hot-toast'


  const App = () => {
    return (
      <div data-theme="coffee">
        <Routes>
          <Route path = "/" element={<HomePage />} />
          <Route path = "/note/:id" element={<NoteDetailPage />} />
          <Route path = "/create" element={<CreatePage />} />
        </Routes>
      </div>
    )
  }

  export default App