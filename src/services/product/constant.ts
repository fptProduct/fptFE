export const ProductsEndPoints = {
    GetProducts: '/api/products',
    GetProductsDetail: (id: string) => `/api/products/${id}`,
    createProduct: '/api/products',
    updateProduct: (id: string | number) => `/api/products/${id}`,
    deleteProduct: (id: string | number) => `/api/products/${id}`,
}