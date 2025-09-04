
import React from 'react';
import { useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';

const ViewPaste = () => {
  const { id } = useParams();
  const allPastes = useSelector((state) => state.paste.pastes);
  const paste = allPastes.find((p) => p._id === id);

  if (!paste) {
    return (
      <div className="min-h-screen flex items-center justify-center text-red-500 text-xl">
        Paste not found 😕
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <div className="w-full max-w-3xl bg-white shadow-lg rounded-xl p-6 space-y-6">
        <div>
          <label className="block mb-2 text-gray-700 font-semibold">Title</label>
          <input
            type="text"
            value={paste.tittle}
            disabled
            className="w-full border border-gray-300 px-4 py-2 rounded-full bg-gray-100 text-gray-700 cursor-not-allowed"
          />
        </div>

        <div>
          <label className="block mb-2 text-gray-700 font-semibold">Content</label>
          <textarea
            value={paste.content}
            disabled
            placeholder="No content..."
            className="w-full min-h-[300px] border border-pink-400 p-4 rounded-lg bg-gray-100 text-gray-700 resize-none cursor-not-allowed"
          />
        </div>
      </div>
    </div>
  );
};

export default ViewPaste;
