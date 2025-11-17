import React from "react";
import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addToCart } from "../redux/actions/cartActions";

const ProductCard = ({ product }) => {

  const dispatch = useDispatch();

const addToCartHandler = () => {
  dispatch(addToCart(product._id, 1)); // default quantity = 1
};


  return (
    <div className=" rounded-lg  hover:shadow-lg transition p-3">

      {/* IMAGE CONTAINER WITH HOVER BUTTONS */}
      <div className="relative group w-full h-80 overflow-hidden rounded-lg">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-110"
        />

        {/* HOVER BUTTONS */}
        <div className="absolute inset-0 bg-black bg-opacity-40 
                 flex flex-col items-center justify-end gap-3 
                opacity-0 group-hover:opacity-100 transition duration-300 pb-5">


           <button 
            onClick={addToCartHandler}
            className="bg-white text-black px-4 py-2 rounded-lg font-semibold hover:bg-gray-200 w-40"
>
               Add to Cart
            </button>
            
 

          <Link
            to={`/product/${product._id}`}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg font-semibold text-center hover:bg-blue-700 w-40"
          >
            View Product
          </Link>

        </div>
      </div>

      {/* PRODUCT TEXT */}
      <div className="mt-3">
        <h3 className="font-semibold text-lg">{product.name}</h3>
        <p className="text-gray-600 mt-1">${product.price}</p>
      </div>
    </div>
  );
};

export default ProductCard;

