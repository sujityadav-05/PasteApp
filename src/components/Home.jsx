import React, { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { updateToPastes, addToPastes } from '../redux/pasteSlice';

const Home = () => {

  const [title, setTitle] = useState('');
  const [value, setValue] = useState('');
  const [searchParams, setSearchParams] = useSearchParams();
  const pasteId = searchParams.get('pasteId');

  const dispatch = useDispatch();
  const allPastes = useSelector((state) => state.paste.pastes);

  useEffect(() => {
    if (pasteId) {
      const existingPaste = allPastes.find(p => p._id === pasteId);
      if (existingPaste) {
        setTitle(existingPaste.title);
        setValue(existingPaste.content);
      }
    }
  }, [pasteId]);

  function createPaste() {

    const paste = {
      title,
      content: value,
      _id: pasteId || Date.now().toString(36),
      createdAt: new Date().toISOString()
    }

    if (pasteId) dispatch(updateToPastes(paste));
    else dispatch(addToPastes(paste));

    setTitle('');
    setValue('');
    setSearchParams({});
  }

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100 px-4 py-10">

      <div className="max-w-4xl mx-auto">

        {/* Header */}
        <h1 className="text-3xl font-semibold tracking-wide mb-6">
          {pasteId ? '✏️ Update Your Paste' : '📝 Create a New Paste'}
        </h1>

        {/* Card */}
        <div className="bg-gray-900/90 border border-gray-800 rounded-2xl shadow-2xl p-8 backdrop-blur">

          {/* Title + Button */}
          <div className="flex flex-col md:flex-row gap-4 mb-6">

            <input
              className="flex-1 bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 
              outline-none placeholder-gray-400
              focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
              type="text"
              placeholder="Enter title here..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />

            <button
              onClick={createPaste}
              className="bg-blue-600 hover:bg-blue-500 transition-all px-6 py-2.5 
              rounded-lg font-medium shadow-md hover:shadow-blue-700/30"
            >
              {pasteId ? 'Update My Paste' : 'Create My Paste'}
            </button>
          </div>

          {/* Textarea */}
          <textarea
            value={value}
            onChange={(e) => setValue(e.target.value)}
            rows={18}
            className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 
            outline-none placeholder-gray-400 resize-none leading-relaxed
            focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
            placeholder="Write your paste content here..."
          />
        </div>
      </div>
    </div>
  )
}

export default Home
