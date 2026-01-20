import api from "./api";


export async function getAllCategories() {
    const result = await api.get('/category/all')
    .then((res)=>{
        return res.data.categories;
    })
    .catch(()=>{
        throw new Error('An error ocurred while trying to make a request.')
    });
    return result;
};

export async function insertCategory(categoryName){
    const result = await api.post('/category/registerCategory',{categoryName})
    .then(()=>{
        return true
    })
    .catch(()=>{
        return false
    });
    return result;
};