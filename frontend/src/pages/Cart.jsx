import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { removeFromCart } from "../redux/actions/cartActions";
import { useNavigate } from "react-router-dom";



export const Cart = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    
    const cart = useSelector((state)=> state.cart);
    const { cartItems } = cart;

    const removeFromCartHandler = (id) =>{
        dispatch(removeFromCart(id));
    };

    // const checkoutHandler = () => {
    //   navigate("/shipping");
    //  };

    const checkoutHandler = () => {
  const userInfo = localStorage.getItem("userInfo");

  if (!userInfo) {
     
    navigate("/login");
  } else {
   
    navigate("/shipping");
  }
 };

    return (
    <div className="container mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">Shopping Cart</h1>

      {cartItems.length === 0 ? (
        <p>
          Your cart is empty.{" "}
          <button
            onClick={() => navigate("/")}
            className="text-blue-500 underline"
          >
            Go Shopping
          </button>
        </p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Cart Items */}
          <div className="md:col-span-2 space-y-4">
            {cartItems.map((item) => (
              <div
                key={item.product}
                className="flex items-center justify-between bg-white p-4 rounded shadow"
              >
                <div className="flex items-center gap-4">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-16 h-16 object-cover rounded"
                  />
                  <div>
                    <h2 className="font-semibold">{item.name}</h2>
                    <p className="text-gray-600">${item.price}</p>
                  </div>
                </div>
                <button
                  onClick={() => removeFromCartHandler(item.product)}
                  className="text-red-500 hover:underline"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>

          {/* Summary */}
          <div className="bg-gray-100 p-4 rounded shadow">
            <h2 className="text-xl font-semibold mb-4">Order Summary</h2>
            <p>
              Total Items: <strong>{cartItems.length}</strong>
            </p>
            <p className="mb-4">
              Total Price:{" "}
              <strong>
                $
                {cartItems
                  .reduce((acc, item) => acc + item.price * item.qty, 0)
                  .toFixed(2)}
              </strong>
            </p>
            <button
              onClick={checkoutHandler}
              className="bg-green-600 text-white px-4 py-2 w-full rounded hover:bg-green-700"
            >
              Checkout
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;
