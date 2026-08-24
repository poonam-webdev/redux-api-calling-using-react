import { createSlice } from "@reduxjs/toolkit"
import { toast, Zoom } from "react-toastify"

const initialState = {
  items: JSON.parse(localStorage.getItem('collection')) || []
}

const collectionSlice = createSlice({
  name: "collection",
  initialState,
  reducers:{
    addCollection:(state,action)=>{
      console.log("added collection")
      let alreadyExists = state.items.find(item=>item.id == action.payload)
      if (!alreadyExists) {
        state.items.push(action.payload);
        localStorage.setItem('collection',JSON.stringify(state.items))
      }
    },
    removeCollection:(state,action)=>{
      console.log("removed")
      state.items = state.items.filter(
        item=>item.id !== action.payload.id
      ) 
      localStorage.setItem('collection', JSON.stringify(state.items))
    },
    clearCollection:(state,action)=>{
      state.items = []
      localStorage.removeItem('collection')
    },
    addedToast:()=>{
      toast.success('Added to Collection!', {
      position: "top-center",
      autoClose: 2000,
      hideProgressBar: true,
      closeOnClick: true,
      pauseOnHover: false,
      draggable: true,
      progress: undefined,
      theme: "dark",
      transition: Zoom,
      });
    },
    removeToast:()=>{
      toast('Removed from collection', {
      position: "top-center",
      autoClose: 2000,
      hideProgressBar: true,
      closeOnClick: false,
      pauseOnHover: true,
      draggable: false,
      progress: undefined,
      theme: "dark",
      transition: Zoom,
      });
    },
    clearToast:()=>{
      toast.info('Cleared Collection', {
      position: "top-center",
      autoClose: 2000,
      hideProgressBar: true,
      closeOnClick: false,
      pauseOnHover: true,
      draggable: false,
      progress: undefined,
      theme: "dark",
      transition: Zoom,
      });
    }
  }
})

export const { addCollection, removeCollection, clearCollection, addedToast, removeToast, clearToast } = collectionSlice.actions
export default collectionSlice.reducer