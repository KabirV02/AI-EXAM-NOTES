import { setUserData } from "../redux/userSlice"
import API from "./axios"

// Get User
export const getCurrentUser = async(dispatch)=>{
    try {
        const result = await API.get('/api/user/currentuser')
        dispatch(setUserData(result.data))
    } catch (error) {
        console.error(error)
    }
}

// Generate Notes
export const generateNotes = async (payload) => {
    try {
        const result = await API.post(
            '/api/notes/generate-notes',
            payload
        );

        return result.data;

    } catch (error) {

        console.error("Generate Notes Error:", error);

        throw error?.response?.data || error;
    }
}

// To download PDFs
export const downloadPDF = async(result)=>{
    console.log(result)
    try {
        const response = await API.post('/api/pdf/generate-pdf',{result},{
            responseType:"blob",
            withCredentials:true
        })

        const blob = new Blob([response.data],{
            type : "application/pdf"
        });

        const url  = window.URL.createObjectURL(blob)
        const link = document.createElement("a");
        link.href = url;
        link.download = "AIExamNotes.pdf";
        link.click();

        window.URL.revokeObjectURL(url);
        
    } catch (error) {
        console.error(error)
        throw new Error("PDF download failed");
    }
}

// Get Notes History 
export const getNotes = async()=>{
    try {
        const response = await API.get('/api/notes/getnotes');
        return response;
    } catch (error) {
        console.error(error)   
    }
}

// Get Single Note  
export const getSingleNote = async(id)=>{
    try {
        const response = await API.get(`/api/notes/${id}`);
        return response;
    } catch (error) {
        console.error(error);
    }
}

// Buy Credits
export const buyCredits = async(amount)=>{
    try {
        const response = await API.post('/api/credit/order',{amount});
        return response;
    } catch (error) {
        console.error(error);
    }
}