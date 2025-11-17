import axios from "axios";

export const createOrder = (orderData) => async (dispatch) => {
  try {
    dispatch({ type: "ORDER_CREATE_REQUEST" });

    const { data } = await axios.post("http://localhost:5000/api/orders", orderData);

    dispatch({ type: "ORDER_CREATE_SUCCESS", payload: data });
  } catch (error) {
    dispatch({
      type: "ORDER_CREATE_FAIL",
      payload: error.response?.data?.message || error.message,
    });
  }
};
