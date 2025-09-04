import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useSearchParams } from 'react-router-dom';
import { addToPastes, updateToPastes } from '../redux/pasteSlice';

const Home = () => {
  const [tittle, settittle] = useState('');
  const [value, setValue] = useState('');
  const [searchParams, setSearchParams] = useSearchParams(); // ✅ lowercase
  const pasteId = searchParams.get('pasteId');
  const dispatch = useDispatch();
  const allPastes = useSelector((state) => state.paste.pastes);

  useEffect(() => {
    if (pasteId) {
      const paste = allPastes.find((p) => p._id === pasteId); // ✅ strict equality
      if (paste) {
        settittle(paste.tittle);
        setValue(paste.content);
      }
    }
  }, [pasteId, allPastes]);

  function createPaste() {
    const paste = {
      tittle,
      content: value,
      _id: pasteId || Date.now().toString(36),
      createdAt: new Date().toISOString(), // ✅ spelling
    };

    if (pasteId) {
      dispatch(updateToPastes(paste));
    } else {
      dispatch(addToPastes(paste));
    }

    settittle('');
    setValue('');
    setSearchParams({});
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <div className="w-full max-w-3xl bg-white shadow-lg rounded-xl p-6 space-y-6">
        <div className="flex flex-col md:flex-row items-center gap-4">
          <input
            type="text"
            placeholder="Enter your title"
            value={tittle}
            onChange={(e) => settittle(e.target.value)}
            className="flex-1 border border-gray-300 px-4 py-2 rounded-full focus:outline-none focus:ring-2 focus:ring-pink-400"
          />

          <button
            onClick={createPaste}
            className="bg-pink-600 text-white px-6 py-2 rounded-full hover:bg-pink-700 transition duration-300"
          >
            {pasteId ? 'Update My Paste' : 'Create My Paste'}
          </button>
        </div>

        <div>
          <textarea
            value={value}
            placeholder="Enter your content here..."
            onChange={(e) => setValue(e.target.value)}
            className="w-full min-h-[300px] border border-pink-400 p-4 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-pink-400"
          />
        </div>
      </div>
    </div>
  );
};

export default Home;
