import { useState } from "react";
import { CartActions } from "../reducers/cart-reducers";
import type { Guitar } from "../types";

type GuitarProps = {
  guitar: Guitar;
  dispatch: React.Dispatch<CartActions>;
};

export default function Guitar({ guitar, dispatch }: GuitarProps) {
  const { name, image, description, price } = guitar;
  const [showMessage, setShowMessage] = useState(false);

  const handleAddToCart = () => {
    dispatch({ type: "add-to-cart", payload: { item: guitar } });
    setShowMessage(true);
    setTimeout(() => {
      setShowMessage(false);
    }, 2000);
  };

  return (
    <div className="col-md-6 col-lg-4 my-4">
      <div
        className="product-card d-flex gap-4"
        style={{ minHeight: "100%", position: "relative" }}
      >
        {showMessage && (
          <div
            style={{
              position: "absolute",
              top: "10px",
              right: "10px",
              background:
                "linear-gradient(135deg, var(--color-primary), var(--color-primary-dark))",
              color: "var(--color-bg-dark)",
              padding: "0.5rem 1rem",
              borderRadius: "8px",
              fontWeight: "bold",
              fontSize: "0.85rem",
              zIndex: 10,
              boxShadow: "0 4px 12px rgba(0, 0, 0, 0.3)",
              animation: "fadeIn 0.3s ease-in-out",
            }}
          >
            Añadido al carrito
          </div>
        )}
        <div style={{ flex: "0 0 40%" }}>
          <img
            className="img-fluid w-100"
            src={`/img/${image}.jpg`}
            alt={`imagen ${name}`}
            style={{ borderRadius: "8px" }}
          />
        </div>
        <div
          style={{
            flex: "1",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
          }}
        >
          <h3
            className="fs-4 fw-bold text-uppercase mb-2"
            style={{ color: "var(--color-primary)" }}
          >
            {name}
          </h3>
          <p
            className="mb-3"
            style={{
              color: "var(--color-text-secondary)",
              fontSize: "0.95rem",
              lineHeight: "1.5",
              flex: "1",
            }}
          >
            {description}
          </p>
          <p
            className="fw-bold mb-3"
            style={{
              color: "var(--color-primary)",
              fontSize: "1.8rem",
              fontFamily: "var(--font-heading)",
            }}
          >
            ${price}
          </p>
          <button
            type="button"
            className="btn btn-dark w-100"
            style={{ padding: "0.5rem", fontSize: "0.85rem" }}
            onClick={handleAddToCart}
          >
            Agregar al Carrito
          </button>
        </div>
      </div>
    </div>
  );
}
