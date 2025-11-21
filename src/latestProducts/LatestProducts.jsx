import React, { use } from 'react';
import Product from '../components/Product/product';


const LatestProducts = ({ latestProductsPromise }) => {
    const products = use(latestProductsPromise);
    console.log(products)
    return (
        <div>
            <h2 className='text-4xl text-center mb-5'>Recent <span className='text-primary'>Products</span></h2>

            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
                {
                    products.map(product => <Product key={product._id} product={product}></Product>)
                }
            </div>
        </div>
    );
};

export default LatestProducts;