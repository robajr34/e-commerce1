import React from "react";
import "./Styles/Cart.css";
import { Plus, Minus, Trash2, Type} from "lucide-react";
import { useCart } from "../context/CartContext";
import {Link} from 'react-router-dom'
import Footer from "../components/layout/Footer";
import Nav from "../components/layout/Nav";
import useAuth from "../hooks/useAuth";
function Cart() {
  const {loggedIn} = useAuth()
  const { state, dispatch } = useCart();
  const discount = 0.05;
  const shipping = 10;
  const pData = state.items;
  if (!pData.length === 0) (<div>Cart is Empty</div>);
  return (
    <>
    <Nav/>
    <div className="cart-page">
      <h1>Your Shopping Cart</h1>
      <p className="subtitle">
        A curated selection of your upcoming acquisitions.
      </p>

      <div className="cart-container">
        {/* LEFT */}
        <div className="cart-items">
          {state.items.map((item) => (
            <div className="cart-item" key={item.id}>
              <div className="img-divv">
                <img src={item.thumbnail} alt={item.title} />
              </div>

              <div className="item-info">
                <h2>{item.title}</h2>
                <p className="info-price">${item.price}</p>

                <div className="quantity">
                  <button
                    onClick={() =>
                      dispatch({ type: "DECREMENT", payload: item.id })
                    }
                  >
                    <Minus size={16} />
                  </button>

                  <span>{item.quantity}</span>

                  <button
                    onClick={() =>
                      dispatch({ type: "INCREMENT", payload: item.id })
                    }
                  >
                    <Plus size={16} />
                  </button>
                </div>
              </div>

              <div className="item-right">
                <p className="total-p">
                  ${(item.price * item.quantity).toFixed(2)}
                </p>

                <button className="remove" onClick={()=> dispatch({type:'REMOVE', payload:item.id})}>
                  <Trash2 size={16} /> REMOVE
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* RIGHT */}
        <div className="summary">
          <h3>Order Summary</h3>

          <div className="summary-row">
            <span>Subtotal</span>
            <span>${state.total.toFixed(2)}</span>
          </div>

          <div className="summary-row">
            <span>Shipping</span>
            <span>${shipping}</span>
          </div>

          <div className="summary-row">
            <span>Estimated Taxes</span>
            <span>{discount * 100}%</span>
          </div>

          <hr />

          <div className="summary-total">
            <span>Total</span>
            <span>${(((state.total).toFixed(2)*discount) + state.total + shipping).toFixed(2) }</span>
          </div>

          <Link to={loggedIn ? '/checkout': '/login'} className="link">
            <button className="checkout">PROCEED TO CHECKOUT</button>
          </Link>

          <p className="note">
            Shipping and discounts calculated at checkout. Curated orders are
            shipped in signature additional packages.
          </p>
        </div>
      </div>
    </div>
    <Footer/>
    </>
    
  );
}

export default Cart;
