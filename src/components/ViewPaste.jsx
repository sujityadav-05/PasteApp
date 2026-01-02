import React from 'react'
import { useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';

const ViewPaste = () => {

  const { id } = useParams();
  const allPastes = useSelector((state) => state.paste.pastes);
  const paste = allPastes.find(p => p._id === id) || { title: '', content: '' };

  return (
    <div className="bg-gray-900 border border-gray-800 rounded-2xl shadow-xl p-8">

      <h1 className="text-2xl font-semibold mb-6 tracking-wide">
        📄 View Paste
      </h1>

      <input
        className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-gray-300"
        value={paste.title}
        disabled
      />

      <textarea
        className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 mt-4 text-gray-300 resize-none"
        rows={18}
        value={paste.content}
        disabled
      />
    </div>
  )
}

export default ViewPaste
