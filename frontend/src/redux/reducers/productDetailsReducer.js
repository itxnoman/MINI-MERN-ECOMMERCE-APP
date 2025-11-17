const initialState ={
    product: {},
    loading: false,
    error: null,
}

export const productDetailsReducer = (state = initialState, action) =>{
    switch(action.type){
        case "PRODUCT_DETAILS_REQUEST":
            return{...state, loading: true};
        case "PRODUCT_DETAILS_SUCCESS":
            return { loading: false, product: action.payload, error: null};
        case "PRODUCT_DETAILS_FAIL":
            return { loading: false, error: action.payload, product: {}};
        default:
            return state;           
    }
};