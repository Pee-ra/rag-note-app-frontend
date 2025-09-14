import React from 'react'
import { note } from '@/data/note'
import { useParams } from 'react-router-dom'
import { RainbowButton } from '@/components/magicui/rainbow-button';

const ViewNote = () => {
    const {id} = useParams();
    const selectedNote = note.find((note) => note.id === parseInt(id));
    console.log(selectedNote);
  return (
    <div>
        <div>
            <h1>{selectedNote.title}</h1>
        </div>

        <div>
            <p>{selectedNote.content}</p>
        </div>

        <div>
            <p>{selectedNote.tags}</p>
        </div>
        <div>
            <RainbowButton>Edit Note</RainbowButton>
        </div>
    </div>
  )
}

export default ViewNote