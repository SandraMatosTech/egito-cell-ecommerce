import api from "./api";


export async function registerSale(products,paymentType,totalValue,saleDate,saleHour){
    const result = await api.post('/sale/registerSale',{products,paymentType,totalValue,saleDate,saleHour})
    .then(()=>{
        return true;
    })
    .catch(()=>{
        return false;
    });
    return result;
};

export async function getAllSales() {
    const result = await api.get('/sale/allSales')
    .then((res)=>{
        return res.data.sales;
    })
    .catch(()=>{
        throw new Error('An error ocurred while trying to make a request.')
    });
    return result;
};