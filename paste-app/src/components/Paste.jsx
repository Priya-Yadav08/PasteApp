import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { removeToPastes } from '../redux/pasteSlice';
import toast from 'react-hot-toast';

const Paste = () => {
  const pastes = useSelector((state) => state.paste.pastes);
  const [searchTerm, setSearchTerm] = useState('');
  const dispatch = useDispatch();

  const filterData = pastes.filter((paste) =>
    paste.tittle.toLowerCase().includes(searchTerm.toLowerCase())
  );

  function handleDelete(pastedId) {
    dispatch(removeToPastes(pastedId));
   
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      {/* Search Input */}
      <div className="flex justify-center mb-6">
        <input
          className="border-2 border-pink-600 px-4 py-2 rounded-full w-full max-w-md shadow-sm focus:outline-none focus:ring-2 focus:ring-pink-400"
          type="search"
          placeholder="Search by title..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {/* Paste Cards */}
      <div className="flex flex-col gap-6 max-w-4xl mx-auto">
        {filterData.length > 0 ? (
          filterData.map((paste) => (
            <div
              key={paste?._id}
              className="relative bg-white p-6 rounded-xl shadow-md border-l-4 border-pink-500"
            >
              {/* Top-Right Buttons */}
              <div className="absolute top-4 right-4 flex flex-wrap justify-end gap-1 text-xs">
                <a
                  href={`/?pasteId=${paste._id}`}
                  className="bg-pink-100 text-pink-700 px-2 py-0.5 rounded border hover:bg-pink-200 transition"
                >
                  ✏️
                </a>
                <a
                  href={`/pastes/${paste._id}`}
                  className="bg-blue-100 text-blue-700 px-2 py-0.5 rounded border hover:bg-blue-200 transition"
                >
                  👁️
                </a>
                <button
                  onClick={() => handleDelete(paste._id)}
                  className="bg-red-100 text-red-700 px-2 py-0.5 rounded border hover:bg-red-200 transition"
                >
                  🗑️
                </button>
                <button
                  onClick={() => {
                    navigator.clipboard.writeText(paste?.content);
                    toast.success('Copied!');
                  }}
                  className="bg-green-100 text-green-700 px-2 py-0.5 rounded border hover:bg-green-200 transition"
                >
                  📋
                </button>
                <button
                  onClick={() => {
                    if (navigator.share) {
                      navigator.share({
                        title: paste.tittle,
                        text: paste.content,
                        url: window.location.href + `pastes/${paste._id}`,
                      });
                    } else {
                      const url = window.location.href + `pastes/${paste._id}`;
                      navigator.clipboard.writeText(url);
                      toast.success("Link copied!");
                    }
                  }}
                  className="bg-yellow-100 text-yellow-700 px-2 py-0.5 rounded border hover:bg-yellow-200 transition"
                >
                  📤
                </button>
              
              </div>

              {/* Paste Title */}
              <h2 className="text-lg font-semibold text-pink-600 mb-2">{paste.tittle}</h2>

              {/* Paste Content */}
              <p className="text-gray-700 whitespace-pre-wrap mb-4 text-sm">
                {paste.content.length > 400
                  ? paste.content.slice(0, 400) + '...'
                  : paste.content}
              </p>

              {/* Timestamp */}
              <p className="text-xs text-gray-500">
                🕒 {new Date(paste.createAt).toLocaleString()}
                
              </p>
            </div>
          ))
        ) : (
          <div className="text-center text-gray-600 mt-10 text-xl">
            No pastes found
          </div>
        )}
      </div>
    </div>
  );
};

export default Paste;


