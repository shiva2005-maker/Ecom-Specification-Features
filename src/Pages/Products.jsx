import React, { useState } from 'react'
import products from '../data/products.js'
import CategoryDropdown from '../Components/Filters/CategoryDropdown.jsx';
import SortDropdown from '../Components/Filters/SortDropdown.jsx';
import BrandFilter from '../Components/Filters/BrandFilter.jsx';
import RatingFilter from '../Components/Filters/RatingFilter.jsx';
import PriceFilter from '../Components/Filters/PriceFilter.jsx';
import Layout from '../Components/Layout/Layout.jsx';
import { useCart } from '../Context/CartContext.jsx';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import CardActionArea from '@mui/material/CardActionArea';
import CardActions from '@mui/material/CardActions';
import { NavLink } from 'react-router-dom';
import { useWishlist } from '../Context/WishlistContext.jsx';

const Products = () => {

    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("All");
    const [sort, setSort] = useState("");
    const [brand, setBrand] = useState("All");
    const [rating, setRating] = useState("All");
    const [minprice, setMinprice] = useState("");
    const [maxprice, setMaxprice] = useState("");
    const [showFilters, setShowFilters] = useState(false);

    const { addToCart, cart, removeFromCart } = useCart();

    const { addToWishlist, wishlist, toggleWishlist } = useWishlist();

    let list = products.filter((product) => {
        return product?.title?.toLowerCase().includes(search.toLowerCase())
    });

    if (category !== "All") {
        list = list.filter((p) => p.category === category)
    }

    if (sort === 'priceLow') list.sort((a, b) => a.price - b.price)
    if (sort === 'priceHigh') list.sort((a, b) => b.price - a.price)

    if (brand !== "All") {
        list = list.filter(p => p.brand === brand)
    }

    if (rating !== "All") {
        list = list.filter(p => p.rating >= Number(rating));
    }

    if (minprice !== "") {
        list = list.filter(p => p.price >= Number(minprice));
    }

    if (maxprice !== "") {
        list = list.filter(p => p.price <= Number(maxprice));
    }

    const isWishlisted = (id) => wishlist.some((item) => item.id === id);





    return (
        <Layout>

            <div className='w-full overflow-x-hidden'>
                <div className='w-full flex flex-col items-center p-[15px]'>


                    <div className='m-[5px] mb-[20px] md:mb-[30px] w-full flex justify-center'>
                        <input
                            type="search"
                            name='search'
                            placeholder='search'
                            className='w-full max-w-[600px] border-2 px-2 py-3 rounded-md border-black'
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>


                    <div className='w-full'>
                        <button onClick={() => setShowFilters(true)}
                            className="md:hidden bg-emerald-700 px-[20px] py-[10px] rounded-md text-white font-medium w-full mb-[15px]">
                            Filters
                        </button>

                        <div className={`fixed inset-0 bg-black/40 z-50 md:static md:bg-transparent md:z-0
                            ${showFilters ? "block" : "hidden"} md:block`}
                            onClick={() => setShowFilters(false)}>

                            <div className="bg-white w-[90%] max-w-[320px] h-full p-[15px]
                                md:w-full md:max-w-none md:h-auto md:p-0"
                                onClick={(e) => e.stopPropagation()}>

                                <div className="flex justify-between items-center mb-[15px] md:hidden">
                                    <h2 className="font-bold text-[18px]">Filters</h2>
                                    <button className="text-red-600 font-bold text-[18px]"
                                        onClick={() => setShowFilters(false)}>
                                        ✕
                                    </button>
                                </div>


                                <div className="flex flex-wrap gap-2 items-center justify-center w-full">
                                    <CategoryDropdown category={category} setCategory={setCategory} />
                                    <SortDropdown sort={sort} setSort={setSort} />
                                    <BrandFilter brand={brand} setBrand={setBrand} list={list} />
                                    <RatingFilter rating={rating} setRating={setRating} />
                                    <PriceFilter
                                        minprice={minprice}
                                        maxprice={maxprice}
                                        setMinprice={setMinprice}
                                        setMaxprice={setMaxprice}
                                    />
                                    <button
                                        className="bg-emerald-700 px-[20px] py-[10px] rounded-md text-white font-medium md:w-auto w-full mt-2 "
                                        onClick={() => {
                                            setSearch("");
                                            setCategory("All");
                                            setSort("");
                                            setBrand("All");
                                            setRating("All");
                                            setMinprice("");
                                            setMaxprice("");
                                        }}
                                    >
                                        Clear Filters
                                    </button>
                                </div>



                            </div>
                        </div>
                    </div>

                    <p className='mt-2'>
                        {list.length === 0 ? "0 Results" : `${list.length} Results`}
                    </p>

                    {/* products */}
                    <div className='flex flex-row flex-wrap m-[20px] gap-4 justify-center'>
                        {list.length === 0 ? <p>no items found</p> : list.map((product) => (
                            <Card sx={{
                                maxWidth: 345,
                                minHeight: "220px",
                                display: "flex",
                                flexDirection: "column",

                            }} key={product.id} >
                                <CardActionArea  >
                                    <CardMedia
                                        component="img"
                                        height="220"
                                        image={product.image}
                                        alt={product.title}
                                        sx={{
                                            width: "100%",
                                            height: 220,
                                            objectFit: "contain"
                                        }}
                                    />

                                    <CardContent sx={{ flexGrow: 1 }}>
                                        <Typography gutterBottom variant="h6" component="div">
                                            {product.title}
                                        </Typography>
                                        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                                            {product.brand}
                                            {product.price}
                                            {product.description}
                                        </Typography>
                                    </CardContent>
                                </CardActionArea>
                                <div className='w-[100%] flex  flex-row mt-auto justify-between gap-4' >
                                    <CardActions sx={{ mt: "auto", p: 2 }}>
                                        <div className=' flex flex-row gap-2'>
                                            <Button size="small" variant='contained' color="primary" onClick={() => addToCart(product)}>
                                                Add To Cart
                                            </Button>
                                            <Button size="small" variant='contained' color="primary" onClick={() => addToWishlist(product)}>

                                                <NavLink to={`/product/${product.id}`} >View</NavLink>
                                            </Button>
                                        </div>
                                        <div >
                                            <button onClick={() => toggleWishlist(product)}className="text-2xl ">
                                                {isWishlisted(product.id) ? <i className="fa-solid fa-heart text-pink-700"></i> : <i className="fa-regular fa-heart"></i>}
                                            </button>

                                        </div>
                                    </CardActions>
                                </div>
                            </Card>
                        ))}
                    </div>

                </div>
            </div>
        </Layout>
    )
}

export default Products
