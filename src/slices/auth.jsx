import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';
export const loginUser = createAsyncThunk(
    'auth/loginUser',
    async(credentials,{rejectWithValue})=>{
        try{
            console.log("hitting")
        const response = await axios.post('http://localhost:8080/auth/login', credentials, {
            withCredentials: true,
        });
        console.log(">>>> ",response)
        return response?.data || {}
        }catch(error){
        return rejectWithValue(error);
        }
    }
)

export const getloggedInUser = createAsyncThunk(
    'auth/getloggedInUser',
    async(_,{rejectWithValue})=>{
        try{
            console.log("hitting")
        const response = await axios.get('http://localhost:8080/api/users/getLoggedInUser', {
            withCredentials: true,
        });
        console.log(">>>> ",response)
        return response?.data || {}
        }catch(err){
            console.log("err" , err)
        return rejectWithValue(err.response?.data?.message || err.message);
        }
    }
)


const authSlice = createSlice({
    name:'auth',
    initialState:{
        authUser:{},
        loggedInUser:{},
        loading:false,
        loggedInUserLoader:false,
        loggedInUserError:null,
        error:null
    },
    reducers:{
        clearAuthState:(state)=>{
            state.loading=false
            state.error=null
            state.authUser={}
        }
    },
    extraReducers:(builder)=>{
        builder.addCase(loginUser.pending,(state)=>{
            state.loading=true;
            state.error=false;
        })
        builder.addCase(loginUser.fulfilled,(state,action)=>{
            state.authUser = action.payload;
            state.loading=false;
            state.error=false;
        })
        builder.addCase(loginUser.rejected,(state,action)=>{
            state.loading=false;
            state.error=action.payload;
        })
        builder.addCase(getloggedInUser.pending,(state)=>{
            state.loggedInUserLoader=true;
            state.error=false;
        })
        builder.addCase(getloggedInUser.fulfilled,(state,action)=>{
            state.loggedInUser = action.payload;
            state.loading=false;
            state.error=false;
        })
        builder.addCase(getloggedInUser.rejected,(state,action)=>{
            state.loading=false;
            state.loggedInUserError=action.payload;
        })
    }
})
export default authSlice.reducer;
