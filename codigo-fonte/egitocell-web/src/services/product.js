import api from "./api";

export async function getAllProducts() {
    try {
        const res = await api.get('/product/all');
        return res.data.products;
    } catch (err) {
        throw new Error('An error occurred while trying to make a request.');
    }
};

export async function getAllProductsFromCategory(categoryName) {
    try {
        const res = await api.get(`/product/${categoryName}/all`);
        return res.data.products;
    } catch (err) {
        throw new Error('An error occurred while trying to make a request.');
    }
};

export async function deleteProduct(productName) {
    try {
        await api.post(`/product/deleteProduct`, { productName });
        return true;
    } catch (err) {
        return false;
    }
};

export async function updateProduct(productName, newProductName = undefined, quantity = undefined, basePrice = undefined, image = undefined, category = undefined) {
    const updatedProduct = {
        productName,
        newProductName,
        quantity,
        basePrice,
        category,
        image
    };
    try {
        await api.patch('/product/updateProduct', {...updatedProduct });
        return true;
    } catch (err) {
        return false;
    }
};

export async function registerProduct(productName, basePrice, quantity, category, image) {
    const body = {
        productName,
        basePrice,
        quantity,
        category,
        image
    };

    try {
        await api.post('/product/registerProduct', body);
        return true;
    } catch (err) {
        return false;
    }
}
