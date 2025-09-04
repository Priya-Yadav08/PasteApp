import { createSlice } from '@reduxjs/toolkit'
import toast from 'react-hot-toast';

const initialState ={
  pastes:localStorage.getItem("pastes")
  ? JSON.parse(localStorage.getItem("pastes"))
  : []
}

export const pasteSlice = createSlice({
  name: 'paste',
  initialState,
  reducers: {

    addToPastes: (state , action) => {
    const paste = action.payload;
     state.pastes.push(paste);
     localStorage.setItem("pastes", JSON.stringify(state.pastes));
toast.success("paste create successfullyy")
    },


    updateToPastes: (state , action) => {
      const paste = action.payload 
      const index = state.pastes.findIndex((item) => item._id === paste._id)

      if(index >= 0 ){
        state.pastes(index) = paste

        localStorage.setitem("pastes" , JSON.stringify(state.pastes))

        toast.success("paste updated");
      }





    },
    resetAllPastes: (state, action) => {
      state.pastes = [];

      localStorage.removeItem("pastes");



    },
     removeToPastes: (state , action) => {
      const pasteId = action.payload;
      console.log(pasteId);
      const index = state.pastes.findIndex((item) => item._id === pasteId)
if (index >= 0){
  state.pastes.splice(index , 1);
  localStorage.setItem("pastes" , JSON.stringify(state.pastes));

  toast.success("paste deleted successfully");

}     
    },
  },
})

// Action creators are generated for each case reducer function
export const {addToPastes , updateToPastes , resetAllPastes , removeToPastes } = pasteSlice.actions

export default pasteSlice.reducer