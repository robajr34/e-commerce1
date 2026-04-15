import React from "react";
import { CreditCard, Lock, Save, HelpCircle } from "lucide-react"; // Added Save for checkbox
import "./Styles/Checkout.css";
import { useCart } from "../context/CartContext";
import Nav from "../components/layout/Nav";
import Footer from "../components/layout/Footer";

const Checkout = () => {
  const { state } = useCart();
  return (
    <>
      <Nav />
      <div className="checkout-container">
        <header className="checkout-header">
          <div className="steps">
            <span className="step">01 CART</span>
            <span className="step active">02 PAYMENT</span>
            <span className="step">03 REVIEW</span>
          </div>
        </header>

        <main className="checkout-main">
          <div className="payment-details-section">
            <h1>Payment method</h1> {/* Updated heading */}
            {/* <p className="subtitle">Please provide your MasterCard details to complete your order.</p> Removed subtitle */}
            <div className="payment-card-input-container">
              {" "}
              {/* New container for the dark card fields */}
              <div className="form-group-dark full-width">
                <label htmlFor="cardNumberDark">Card number</label>
                <div className="card-input-wrapper">
                  <input
                    type="text"
                    id="cardNumberDark"
                    placeholder="**** **** **** ****"
                    maxLength="19"
                  />
                  <div className="card-icons">
                    {/* We'll only show MasterCard, but conceptually could show others */}
                    <img
                      src="https://upload.wikimedia.org/wikipedia/commons/thumb/2/2a/Mastercard-logo.svg/1280px-Mastercard-logo.svg.png"
                      alt="MasterCard"
                    />
                    {/* Removed other card types as per instruction to only support MasterCard conceptually */}
                  </div>
                </div>
              </div>
              <div className="form-row-dark">
                <div className="form-group-dark">
                  <label htmlFor="expiryDateDark">Expiration date</label>
                  <input
                    type="text"
                    id="expiryDateDark"
                    placeholder="MM/YY"
                    maxLength="5"
                  />
                </div>
                <div className="form-group-dark">
                  <label htmlFor="securityCodeDark">Security code</label>
                  <div className="security-code-wrapper">
                    <input
                      type="text"
                      id="securityCodeDark"
                      placeholder="***"
                      maxLength="4"
                    />
                    <CreditCard size={18} className="cvv-icon" />{" "}
                    {/* Placeholder icon for CVV */}
                  </div>
                </div>
              </div>
              <div className="save-info-checkbox">
                <input type="checkbox" id="saveInfo" />
                <label htmlFor="saveInfo">
                  Save my information for faster checkout
                </label>
              </div>
            </div>
            {/* This is the existing "continue button" section, adapted to fit */}
            <div className="continue-button-container">
              <button type="submit" className="continue-button">
                PAY NOW
              </button>
              <span className="secure-entry">
                Your payment is secured by SSL encryption.
              </span>
            </div>
          </div>

          <aside className="order-summary">
            <h2>YOUR SELECTION</h2>
            <div className="item-list">
              {state.items.map((item) => (
                <div className="item-card">
                  <img src={item.thumbnail} alt="Archive Sneaker" />
                  <div className="item-details">
                    <h3>{item.title}</h3>
                    <p></p>
                    <p className="price">${item.price}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="summary-details">
              <div className="summary-row">
                <span>SUBTOTAL</span>
                <span>${state.total.toFixed(2)}</span>
              </div>
              <div className="summary-row">
                <span>SHIPPING</span>
                <span>$10.00</span>
              </div>
              <div className="summary-row">
                <span>TAXES (5%)</span>
                <span>${state.total * 0.05}</span>
              </div>
              <div className="summary-row total">
                <span>Total</span>
                <span>
                  ${(state.total * 0.05 + state.total + 10).toFixed(2)}
                </span>
              </div>
            </div>

            <div className="guaranteed-safety">
              <Lock size={30} />
              <div className="safety-text">
                <h4>GUARANTEED SAFETY</h4>
                <p>
                  Your transaction is protected by 256-bit SSL encryption. We
                  never store your full payment details in our archive.
                </p>
              </div>
            </div>
          </aside>
        </main>
      </div>
      <Footer />
    </>
  );
};

export default Checkout;
