import React, { useEffect } from "react";
import "./Styles/Product.css";
import { ClipLoader } from "react-spinners";
import { useProducts } from "../hooks/queries/useProducts";
import { Heart, Star } from "lucide-react";
import {Link} from 'react-router-dom'
import { useCart } from "../context/CartContext";
import Nav from "../components/layout/Nav";
import Footer from "../components/layout/Footer";
function Products() {
  const { data, isPending, isError } = useProducts();
  const { state, dispatch } = useCart();
  useEffect(() => console.log(state), [state]);
  const products = data?.data.products || [];
  if (isPending) {
    return(
    <div className="products-main-div">
      <div className="loading-div">
      <ClipLoader className="loader" color="var(--primary)"/>
    </div>
    </div>
    );
  }

  if (isError) {
    return (
      <div className="error-div">
        <p style={{fontSize:'25px', color:'var(--primary)'}}>Error occured please try again</p>
      </div>
    );
  }
  return (
    <>
    <Nav/>
      <div className="products-main-div">
        <div className="products-div">
          {products?.map((p) => (
            <Link to={`/products/${p.id}`} className="link" key={p.id}>
            <div className="product-div" >
              <div className="image-container">
                <img
                  src={p.thumbnail}
                  alt={p.title}
                  className="product-image"
                />
                <Heart className="wishlist-icon" />
              </div>

              <div className="product-info">
                <span className="product-category">{p.category}</span>

                <h3 className="product-title">{p.title}</h3>

                <div className="rating">
                  <Star size={16} />
                  <span>{p.rating}</span>
                </div>

                <p className="product-price">${p.price}</p>

                <button
                  className="add-btn"
                  onClick={(e) => {
                    e.preventDefault()
                    e.stopPropagation()
                    dispatch({ type: "ADD_TO_CART", payload: p })
                  }}
                >
                  Add to Cart
                </button>
              </div>
            </div>
            </Link>
          ))}
        </div>
      </div>
      <Footer/>
    </>
  );
}

export default Products;
