import { useEffect } from "react"
import { useNotesContext } from "../hooks/useNotesContext"

// components
import NoteDetails from "../components/NoteData"
import NoteForm from "../components/NoteForm"

const Home = () => {
  const { notes, dispatch } = useNotesContext()

  useEffect(() => {
    const fetchNotes = async () => {
      const response = await fetch('/api/notes')
      const json = await response.json()

      if (response.ok) {
        dispatch({type: 'SET_NOTES', payload: json})
      }
    }

    fetchNotes()
  }, [dispatch])

  return (
    <div className="home container">
      {/* Welcome Section from Assignment 4 */}
      <div className="card">
        <h2>Welcome to Notes System</h2>
        <p>Manage your notes efficiently using this MERN stack application.</p>
      </div>

      <div className="content-layout">
        {/* Left Side: List of Notes */}
        <div className="notes-list">
          <h3>Your Notes</h3>
          {notes && notes.map((note) => (
            <NoteDetails key={note._id} note={note} />
          ))}
          {!notes && <p>Loading notes...</p>}
        </div>

        {/* Right Side: The Form to Add New Notes */}
        <div className="form-container">
          <NoteForm />
        </div>
      </div>
    </div>
  )
}

export default Home