import React, { useState, useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux';
import { removeFromPastes } from '../redux/pasteSlice';
import toast from 'react-hot-toast';

const Paste = () => {

  const pastes = useSelector((state) => state.paste.pastes);
  const [searchTerm, setSearchTerm] = useState('');
  const [results, setResults] = useState(pastes);
  const dispatch = useDispatch();

  useEffect(() => {
    setResults(pastes);
  }, [pastes]);

  function handleSearch() {
    if (!searchTerm.trim()) {
      setResults(pastes);
      return;
    }

    const filtered = pastes.filter(paste =>
      paste?.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      paste?.content?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    setResults(filtered);
  }

  function handleDelete(pasteId) {
    dispatch(removeFromPastes(pasteId));
    toast.success("Paste deleted");
  }

  function handleShare(pasteId) {
    const url = `${window.location.origin}/pastes/${pasteId}`;
    const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(url)}`;
    window.open(whatsappUrl, "_blank");
  }

  return (
    <>

      <h1 className="text-3xl font-semibold tracking-wide mb-6 text-center">
        📂 Your Pastes
      </h1>

      <div className="flex gap-3 mb-8">
        <input
          className="flex-1 bg-gray-900 border border-gray-800 rounded-xl px-4 py-2 outline-none 
          focus:ring-2 focus:ring-blue-500 focus:border-blue-500 placeholder-gray-400 transition"
          type="search"
          placeholder="Search pastes..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          onKeyDown={(e)=> e.key === 'Enter' && handleSearch()}
        />

        <button
          className="bg-blue-600 hover:bg-blue-500 transition-all px-5 py-2 rounded-lg font-medium 
          shadow-md hover:shadow-blue-700/30"
          onClick={handleSearch}
        >
          Search
        </button>
      </div>

      <div className="flex flex-col gap-6">

        {results?.length > 0 ? results.map((paste) => (
          <div
            key={paste?._id}
            className="bg-gray-900 border border-gray-800 rounded-2xl shadow-xl p-6 relative
            hover:border-blue-800/60 transition"
          >

            <div className="absolute top-4 right-4 flex gap-2">

              <a href={`/?pasteId=${paste?._id}`}>
                <button className="bg-gray-800 border border-gray-700 rounded-full w-9 h-9 flex items-center justify-center hover:bg-gray-700 transition" title="Edit">
                  ✏️
                </button>
              </a>

              <a href={`/pastes/${paste?._id}`}>
                <button className="bg-gray-800 border border-gray-700 rounded-full w-9 h-9 flex items-center justify-center hover:bg-gray-700 transition" title="View">
                  👁️
                </button>
              </a>

              <button
                className="bg-gray-800 border border-gray-700 rounded-full w-9 h-9 flex items-center justify-center hover:bg-gray-700 transition"
                title="Copy"
                onClick={() => {
                  navigator.clipboard.writeText(paste?.content);
                  toast.success("Content copied!");
                }}
              >
                📋
              </button>

              <button
                className="bg-red-600 hover:bg-red-500 rounded-full w-9 h-9 flex items-center justify-center transition"
                title="Delete"
                onClick={() => handleDelete(paste?._id)}
              >
                🗑️
              </button>

              <button
                className="bg-green-600 hover:bg-green-500 text-white rounded-full w-9 h-9 flex items-center justify-center transition"
                title="Share on WhatsApp"
                onClick={() => handleShare(paste?._id)}
              >
                🟢
              </button>

            </div>

            <h2 className="text-xl font-semibold pr-32">
              {paste?.title}
            </h2>

            <p className="text-gray-300 mt-3 leading-relaxed">
              {paste?.content}
            </p>

            <div className="text-sm text-gray-500 mt-3">
              {new Date(paste?.createdAt).toLocaleString()}
            </div>

          </div>
        )) : (
          <p className="text-gray-400 text-center mt-10">
            No pastes found 😶
          </p>
        )}

      </div>

    </>
  )
}

export default Paste
