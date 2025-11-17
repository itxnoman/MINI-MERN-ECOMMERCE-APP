import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { createOrder } from "../redux/actions/orderActions";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";

const Checkout = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const cart = useSelector((state) => state.cart);
  const { cartItems } = cart;

  const total = cartItems.reduce((acc, item) => acc + item.price * item.qty, 0);

  useEffect(() => {
    const userInfo = localStorage.getItem("userInfo");
    if (!userInfo) {
      navigate("/login?redirect=checkout");
    }
  }, [navigate]);

  const handlePlaceOrder = () => {
    const orderData = {
      orderItems: cartItems.map((item) => ({
        name: item.name,
        qty: item.qty,
        image: item.image,
        price: item.price,
        product: item.product,
      })),
      shippingAddress: {
        address: "123 Street",
        city: "Lahore",
        postalCode: "54000",
        country: "Pakistan",
      },
      paymentMethod: "Cash on Delivery",
      totalPrice: total,
    };

    dispatch(createOrder(orderData));
    alert("Order placed successfully!");
    localStorage.removeItem("cartItems");
    navigate("/");
    console.log(orderData);
  };

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Checkout</h1>
      <div className="bg-white p-4 rounded shadow">
        <h2 className="text-xl mb-3">Order Summary</h2>
        <p>Total Items: {cartItems.length}</p>
        <p>Total Price: ${total.toFixed(2)}</p>
        <button
          onClick={handlePlaceOrder}
          className="bg-green-600 text-white px-4 py-2 rounded mt-4 hover:bg-green-700"
        >
          Place Order
        </button>
      </div>
    </div>
  );
};

export default Checkout;
