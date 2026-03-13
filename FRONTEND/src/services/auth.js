import API from "./axios.js"

export const googleAuth = async(name, email)=>{
    try {
        const response = await API.post('/api/auth/google',{name, email})
        return response;
    } catch (error) {
        console.error(error)
    }
} 

export const signOut = async()=>{
    try {
        await API.post('/api/auth/logout')
    } catch (error) {
        console.error(error)
    }
}