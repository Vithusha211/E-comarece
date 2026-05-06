// 


import { Fragment, useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import ProductCard from '../componets/ProductCard';

export default function Home() {
    const [products, setProducts] = useState([]);
    const [searchParams] = useSearchParams();

    useEffect(() => {
        const url = process.env.REACT_APP_API_URL + '/products' + (searchParams.toString() ? '?' + searchParams.toString() : '');
        console.log("Fetching from:", url);

        fetch(url)
            .then(res => res.json())
            .then(res => {
                console.log("API response:", res);
                
                // Make sure the API response has a 'products' array
                if (res.products) {
                    setProducts(res.products);
                } else {
                    console.error('No products found in API response');
                }
            })
            .catch(err => console.error("Fetch error:", err));
    }, [searchParams]);

    return (
        <Fragment>
            <h1 id="products_heading">Latest Products</h1>

            <section id="products" className="container mt-5">
                <div className="row">
                    {products.length > 0 ? (
                        products.map(product => (
                            <ProductCard key={product._id} product={product} />
                        ))
                    ) : (
                        <p>No products available.</p>
                    )}
                </div>
            </section>
        </Fragment>
    );
}
