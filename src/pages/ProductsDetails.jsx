import React from "react";
import "./Styles/ProductsDetails.css";
import { useProducts } from "../hooks/queries/useProducts";
import { useParams } from "react-router-dom";
import { useCart } from "../context/CartContext";
import Nav from "../components/layout/Nav";
import Footer from "../components/layout/Footer";
function ProductsDetails() {
  const { dispatch } = useCart();
  const { data } = useProducts();
  const { id } = useParams();
  const product = data?.data?.products?.find((p) => p.id === Number(id));
  return (
    <>
      <Nav />
      {product && (
        <div className="product-page">
          <div className="product-container">
            <div className="product-images">
              <img className="main-image" src={product.thumbnail} alt="coat" />

              <div className="thumbnail-row">
                <img src="https://via.placeholder.com/200" alt="" />
                <img src="https://via.placeholder.com/200" alt="" />
              </div>
            </div>

            {/* RIGHT SIDE */}
            <div className="product-info">
              <p className="collection">SEASONAL COLLECTION • OUTERWEAR</p>

              <h1>{product.title}</h1>

              <p className="price">${product.price}</p>

              <p className="description">{product.description}</p>

              {/* SIZE */}
              <div className="sizes">
                <p>SELECT SIZE</p>
                <div className="size-buttons">
                  <button>XS</button>
                  <button className="active">S</button>
                  <button>M</button>
                  <button>L</button>
                </div>
              </div>

              {/* BUTTONS */}
              <button
                className="add-cart"
                onClick={() =>
                  dispatch({ type: "ADD_TO_CART", payload: product })
                }
              >
                ADD TO CART
              </button>
              <button className="wishlist">SAVE TO WISHLIST</button>

              {/* ACCORDION (static for now) */}
              <div className="accordion">
                <div className="accordion-item">MATERIALS & CARE</div>
                <div className="accordion-item">SHIPPING & RETURNS</div>
              </div>
            </div>
          </div>

          {/* RELATED PRODUCTS */}
          <div className="related">
            <div className="related-header">
              <h3>RELATED PIECES</h3>
              <span>VIEW ALL</span>
            </div>

            <div className="related-grid">
              <div className="card">
                <img src="https://via.placeholder.com/200" alt="" />
                <p>ARCHIS LEATHER BOOT</p>
                <span>$420.00</span>
              </div>

              <div className="card">
                <img src="https://via.placeholder.com/200" alt="" />
                <p>RAW CASHMERE KNIT</p>
                <span>$350.00</span>
              </div>

              <div className="card">
                <img src="https://via.placeholder.com/200" alt="" />
                <p>PLEATED WOOL TROUSER</p>
                <span>$295.00</span>
              </div>

              <div className="card">
                <img src="https://via.placeholder.com/200" alt="" />
                <p>STRUCTURED DAY TOTE</p>
                <span>$550.00</span>
              </div>
            </div>
          </div>
        </div>
      )}
      <Footer />
    </>
  );
}

export default ProductsDetails;
