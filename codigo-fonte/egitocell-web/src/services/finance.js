import api from "./api";

export async function getAllFinances() {
    const result = await api.get('/finance/all')
    .then((res)=>{
        return res.data.finances;
    })
    .catch(()=>{
        throw new Error('An error ocurred while trying to make a request.')
    });
    return result;
};