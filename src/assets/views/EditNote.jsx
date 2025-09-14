import React from 'react'
import { note } from '@/data/note'
import { useParams } from 'react-router-dom'

const EditNote = () => {
    const {id} = useParams();
    const selectedNote = note.find((note) => note.id === parseInt(id));
    if (!selectedNote) {
        return <div className='flex justify-center font-bold text-3xl mt-50'>Note not found</div>;
    }

  return (
    <div>
        <div>
            <input type="text" value={selectedNote.title} />
        </div>

        <div>
            <input type="text" value={selectedNote.content} />
        </div>

        <div>
            <input type="text" value={selectedNote.tags} />
        </div>

        <div>
            <button>Save Note</button>
        </div>

    </div>
  )
}

export default EditNote