import axios from "axios";

export const fetchProducts = () => async (dispatch) => {
  try {
    dispatch({ type: "FETCH_PRODUCTS_REQUEST" });
    const { data } = await axios.get("http://localhost:5000/api/products");
    dispatch({ type: "FETCH_PRODUCTS_SUCCESS", payload: data });
  } catch (error) {
    dispatch({
      type: "FETCH_PRODUCTS_FAIL",
      payload: error.message,
    });
  }
};


export const getProductDetails =(id) => async (dispatch)=> {
  try{
    dispatch({type: "PRODUCT_DETAILS_REQUEST"});
    const {data} = await axios.get(`http://localhost:5000/api/products/${id}`);
    dispatch({type: "PRODUCT_DETAILS_SUCCESS", payload: data});

  } catch (error){
    dispatch({
      type: "PRODUCT_DETAILS_FAIL",
      payload:
        error.response && error.response.data.message
          ? error.response.data.message
          : error.message,
    });
  }
};
