import React, { useEffect } from "react";
import { useParams,  useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { getProductDetails } from "../redux/actions/productActions";
import { addToCart } from "../redux/actions/cartActions";



const ProductDetail = () => {
     const {id} = useParams();
     const dispatch = useDispatch();
     const navigate = useNavigate();

     const productDetails = useSelector((state)=> state.productDetails);
     const {loading, error, product} = productDetails;

     useEffect(()=> {
        if(id)dispatch(getProductDetails(id));

     },[dispatch, id ]);


     const handleAddToCart = () => {
           dispatch(addToCart(id, 1)); // add 1 quantity
            navigate("/cart");
         };



    return (
        <div className="container mx-auto p-6">
            <button 
            onClick={()=> navigate(-1)}
            className="mb-4 bg-grey-200 px-3 py-1 rounded"
            >
             ← Back
            </button>

            {loading ? (
        <p>Loading...</p>
      ) : error ? (
        <p className="text-red-500">{error}</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 bg-white p-6 rounded shadow">
          <div className="md:col-span-1">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-80 object-cover object-top rounded"
            />
          </div>
          <div className="md:col-span-2">
            <h1 className="text-2xl font-bold mb-2">{product.name}</h1>
            <p className="text-gray-700 mb-4">{product.desc}</p>
            <div className="text-2xl font-semibold mb-4">${product.price}</div>

            <div className="flex gap-3">
              <button 
                onClick={handleAddToCart}
                className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
                Add to Cart
              </button>
              <button className="bg-gray-200 px-4 py-2 rounded" onClick={()=>window.scrollTo(0,0)}>
                Scroll top
              </button>
            </div>
          </div>
        </div>
       )}

    </div>
    );

};

export default ProductDetail;