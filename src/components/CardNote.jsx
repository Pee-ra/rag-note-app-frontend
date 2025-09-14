// import React from 'react'
// import { note } from '../assets/data/note'

// const CardNote = () => {
//   return (
//     <div>
//         <div className='grid grid-cols-3 gap-4 bg-blue-100'>
//             {note.map((note) => (
//                 <div>
//                     <div className='bg-white p-4 rounded-lg shadow'>{note.title}</div>
//                 </div>
//             ))}
//         </div>    
//     </div>
//   )
// }

// export default CardNote

import React, { use } from "react";
import { note as notes } from "@/data/note";
import { useState } from "react";
import { useEffect } from "react";

 // เปลี่ยนชื่อท้องถิ่นเป็น notes ให้ชัด

const CardNote = () => {
  const [data, setData] = useState(notes);
  useEffect(() => {
    
  })

  return (
    <div className="p-4">
      <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        {notes.map((item, idx) => (
          <div key={idx} className="bg-white p-4 rounded-lg shadow">
            <div className="flex items-start justify-between">
              <h3 className="font-semibold text-lg">{item.title}</h3>
              {item.pinned && (
                <span className="text-xs px-2 py-0.5 rounded bg-yellow-100">
                  Pinned
                </span>
              )}
            </div>

            <p className="mt-2 text-sm text-slate-600 line-clamp-3">
              {item.content}
            </p>

            <div className="mt-3 flex flex-wrap gap-2">
              {item.tags?.map((tag) => (
                <span
                  key={tag}
                  className="text-xs px-2 py-0.5 rounded bg-slate-100"
                >
                  #{tag}
                </span>
              ))}
            </div>

            <div className="mt-3 text-xs text-slate-500">
              Created on: {item.createOn}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CardNote;
