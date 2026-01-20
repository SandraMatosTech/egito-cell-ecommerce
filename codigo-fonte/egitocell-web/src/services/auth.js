import api from "./api";

export async function authService(email,password) {
    const response = await api.post(`/auth`,{email,password})
    .then((res)=>{
        return res.data;
    })
    .catch(()=>{
        return false;
    });
    return response;
};


export async function checkToken(token){
    const response = await api.get('/auth/checkToken',{headers: {token}})
    .then((res)=>{
        console.log(res)
        return true;
    })
    .catch(()=>{
        return false;
    });
    return response;
};