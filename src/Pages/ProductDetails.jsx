import React from 'react'
import { useParams } from 'react-router-dom'
import products from '../data/products';
import { useCart } from '../Context/CartContext';
import Layout from '../Components/Layout/Layout';
import Button from '@mui/material/Button';

const ProductDetails = () => {
    const { id } = useParams();
    const { cart, addToCart, removeFromCart } = useCart();

    const product = products.find((p) => p.id === Number(id));

    const isaddedtocart = cart.find((p) => p.id === Number(id));
    return (
        <>
            <Layout>

                {!product ? <p>Product not found</p> :
                    <div className='w-full min-h-screen'>
                        <div className='w-full flex flex-col md:flex-row  p-4 '>
                            <div className='w-full md:w-[50%] h-[200px] p-4'>
                                <img
                                    src={product.image}
                                    alt={product.title}
                                    className="w-full h-[300px] object-contain rounded-xl"
                                    loading="lazy"
                                    onError={(e) => {
                                        e.currentTarget.src = "https://loremflickr.com/300/300/product?lock=999";
                                    }}
                                />

                            </div>
                            <div className='w-full md:w-[50%] p-4 flex flex-col gap-2  '>
                                <h1>{product.title}</h1>
                                <p>{product.brand}-{product.category}</p>
                                <p>{product.price}-{product.discountPercent}%</p>
                                <p>{product.rating}⭐</p>
                                <p>{product.description}</p>
                                <div className='flex flex-col md:flex-row gap-4'>
                                    <Button size="small" variant='contained' color="primary" onClick={() => addToCart(product)}>
                                        Add To Cart
                                    </Button>
                                    {isaddedtocart ? <Button size="small" variant='contained' color="primary" onClick={() => removeFromCart(product.id)}>
                                        Remove From Cart
                                    </Button> : ""}
                                </div>
                            </div>
                        </div>
                    </div>

                }
            </Layout>
        </>
    )
}

export default ProductDetails
