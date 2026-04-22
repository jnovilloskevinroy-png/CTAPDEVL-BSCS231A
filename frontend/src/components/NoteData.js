const NoteData = ({ note }) => {
  return (
    <div className="note-data">
      <h4>{note.title}</h4>
      <p><strong>Content: </strong>{note.content}</p>
      <p>{note.createdAt}</p>
    </div>
  )
}

export default NoteData