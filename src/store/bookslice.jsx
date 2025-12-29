import { createSlice,createAsyncThunk } from '@reduxjs/toolkit'
// asyn action [getdata]
export const getbook =createAsyncThunk("book/getbook", async (_,thunkapi)=>{
    try{
        const result = await fetch("http://localhost:30001/posts");
        const data= await result.json();
        return data;
    }
    catch(error){
        return thunkapi.rejectWithValue(error.message);
    }
});
// asyn action [insertdata]
export const insertdata=createAsyncThunk("book/insertdata",async (bookdata,thunkapi)=>{
   try {
  const result = await fetch("http://localhost:30001/posts", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(bookdata)
  });

  const data = await result.json();
  return data;

} catch(error){
        return thunkapi.rejectWithValue(error.message);
    }

})
// async delete action
export const deletedata = createAsyncThunk(
  "book/deletedata",
  async (id, thunkapi) => {
    try {
      await fetch(`http://localhost:30001/posts/${id}`, {
        method: "DELETE"
      });
      return id;

    } catch (error) {
      return thunkapi.rejectWithValue(error.message);
    }
  }
);

 const bookslice=createSlice({
    name:"book",
    initialState:{books:[],isloading:false,error:null},
   extraReducers: (builder) => {
  builder.addCase(getbook.pending, (state, action) => {
      state.isloading = true;
      console.log(action);
    }).addCase(getbook.fulfilled, (state, action) => {
        state.isloading = false;
      state.books = action.payload;
      console.log(action);
    }).addCase(getbook.rejected, (state, action) => {
      state.isloading = false;
      state.error=action.payload
      console.log(action);
    }).addCase(insertdata.pending, (state, action) => {
      state.isloading = true;
      console.log(action);
    }).addCase(insertdata.fulfilled, (state, action) => {
        state.isloading = false;
      state.books.push(action.payload)
      console.log(action);
    }).addCase(insertdata.rejected, (state, action) => {
      state.isloading = false;
      state.error=action.payload
      console.log(action);
    })
    .addCase(deletedata.pending, (state, action) => {
      state.isloading = true;
      console.log(action);
    }).addCase(deletedata.fulfilled, (state, action) => {
        state.isloading = false;
      state.books=state.books.filter((e)=> e.id !==action.payload)
      console.log(action.payload);
    }).addCase(deletedata.rejected, (state, action) => {
      state.isloading = false;
      state.error=action.payload
      console.log(action);
    })
},
 
})
 export default bookslice.reducer