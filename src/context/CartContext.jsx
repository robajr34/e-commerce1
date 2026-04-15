import React, { createContext, useContext, useReducer } from "react";
import reducer from "./cartReducer";
const cartContext = createContext();
const initialState = {
  items: [],
  total: 0,
};
function CartContext({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);
  return (
    <cartContext.Provider value={{ state, dispatch }}>
      {children}
    </cartContext.Provider>
  );
}
export function useCart() {
  return useContext(cartContext);
}
export default CartContext;
