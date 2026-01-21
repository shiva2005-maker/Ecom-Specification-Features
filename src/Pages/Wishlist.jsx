import React from "react";
import Layout from "../Components/Layout/Layout";
import { NavLink } from "react-router-dom";
import { useCart } from "../Context/CartContext";
import { useWishlist } from "../Context/WishlistContext"; // ✅ nuv create chesina context

const Wishlist = () => {
  const { addToCart } = useCart();
  const { wishlist, removeFromWishlist } = useWishlist();

  return (
    <Layout>
      <div className="w-full min-h-[82vh] flex flex-col p-2">
        {wishlist.length === 0 ? (
          <h1 className="text-center font-bold text-2xl">
            Wishlist Empty ❤️ <br />
            <a href="/" className="text-emerald-700 underline">
              Add products
            </a>
          </h1>
        ) : (
          <h1 className="text-center font-bold text-2xl">Wishlist Items</h1>
        )}

        
        <div className="my-[20px] w-[95%] md:w-[90%] mx-auto">
          <div className="flex flex-row flex-wrap justify-center md:justify-start gap-4">
            {wishlist.length > 0 &&
              wishlist.map((item) => (
                <div
                  key={item.id}
                  className="rounded-md p-2 w-[230px] flex flex-col bg-slate-100 text-black text-[18px] drop-shadow-md transition delay-150 duration-200 ease-in-out hover:-translate-y-1 hover:scale-105"
                >
                  <div>
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-[220px] object-contain rounded-xl"
                    />
                  </div>

                  
                  <div className="mb-[10px]">
                    <h3 className="font-medium line-clamp-2">{item.title}</h3>
                    <p>Price: ${item.price}</p>
                    <p className="text-sm text-slate-600">
                      {item.brand} • {item.category}
                    </p>
                  </div>

                  
                  <div className="mt-auto flex flex-col gap-2">
                    <button
                      onClick={() => addToCart(item)}
                      className="bg-emerald-700 hover:bg-emerald-800 px-[10px] py-[5px] rounded-md text-white font-medium"
                    >
                      Add to Cart
                    </button>

                    <button
                      onClick={() => removeFromWishlist(item.id)}
                      className="bg-slate-300 active:bg-slate-500 px-[10px] py-[5px] rounded-md text-black font-normal shadow-md"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
          </div>
        </div>

        
        {wishlist.length > 0 && (
          <div className="flex flex-col sm:flex-row gap-2 justify-end items-end sm:items-center mt-auto">
            <NavLink
              to="/cart"
              className="bg-emerald-700 hover:bg-emerald-800 px-[10px] py-[5px] rounded-md text-white font-medium"
            >
              Go to Cart
            </NavLink>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default Wishlist;
