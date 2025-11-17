import axios from "axios";
 


export const addToCart =(id, qty =1) => async (dispatch, getState) => {
    try{
        const {data} = await axios.get(`http://localhost:5000/api/products/${id}`);
        dispatch({
            type: "CART_ADD_ITEM",
            payload:{
                product: data._id,
                name: data.name,
                image: data.image,
                price: data.price,
                qty,
            }
        });

        localStorage.setItem("cartitems", JSON.stringify(getState().cart.cartItems));

    } catch (error){
        console.error("add to cart error", error);
    }

};


export const removeFromCart = (id) => (dispatch, getState)=>{
    dispatch({
        type:"CART_REMOVE_ITEM",
        payload: id,
    });
    localStorage.setItem("cartitems", JSON.stringify(getState().cart.cartItems));
};