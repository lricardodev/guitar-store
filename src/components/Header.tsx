import { useMemo, Dispatch, useState } from "react";
import type { CartItem } from "../types";
import { CartActions } from "../reducers/cart-reducers";

type HeaderProps = {
  cart: CartItem[];
  dispatch: Dispatch<CartActions>;
};

export default function Header({ cart, dispatch }: HeaderProps) {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const isEmpty = useMemo(() => cart.length === 0, [cart]);
  const cartTotal = useMemo(
    () => cart.reduce((total, item) => total + item.quantity * item.price, 0),
    [cart]
  );

  return (
    <>
      <header className="py-5 header">
        <div className="container-xl">
          <div className="row justify-content-center justify-content-md-between align-items-center">
            <div className="col-12 col-md-9">
              <a
                href="index.html"
                className="d-flex align-items-center justify-content-center justify-content-md-start gap-3"
                style={{ textDecoration: "none" }}
              >
                <img
                  className="img-fluid"
                  src="/for-the-love-of-guitar-logo-black-and-white.png"
                  alt="imagen logo"
                  style={{ width: 100 }}
                />
                <span
                  className="fs-1 fw-bold text-uppercase"
                  style={{
                    fontFamily: "var(--font-heading)",
                    color: "var(--color-primary)",
                    letterSpacing: "-0.02em",
                  }}
                >
                  Guitar Store
                </span>
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* Floating Cart Button */}
      <button
        className="floating-cart-btn"
        onClick={() => setIsCartOpen(!isCartOpen)}
        style={{
          position: "fixed",
          top: "20px",
          right: "20px",
          zIndex: 1000,
          background:
            "linear-gradient(135deg, var(--color-primary), var(--color-primary-dark))",
          border: "2px solid var(--color-primary)",
          borderRadius: "50%",
          width: "60px",
          height: "60px",
          cursor: "pointer",
          boxShadow: "0 4px 20px rgba(212, 175, 55, 0.4)",
          transition: "all 0.3s ease",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: 0,
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = "scale(1.1)";
          e.currentTarget.style.boxShadow =
            "0 6px 25px rgba(212, 175, 55, 0.6)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = "scale(1)";
          e.currentTarget.style.boxShadow =
            "0 4px 20px rgba(212, 175, 55, 0.4)";
        }}
      >
        <img
          src="/img/carrito.png"
          alt="carrito"
          style={{
            width: "35px",
            filter: "brightness(0) invert(1)",
          }}
        />
        {!isEmpty && (
          <span
            style={{
              position: "absolute",
              top: "-5px",
              right: "-5px",
              background: "#dc3545",
              color: "white",
              borderRadius: "50%",
              width: "24px",
              height: "24px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "0.75rem",
              fontWeight: "bold",
              border: "2px solid var(--color-bg-dark)",
            }}
          >
            {cart.length}
          </span>
        )}
      </button>

      {/* Floating Cart Panel */}
      {isCartOpen && (
        <>
          <div
            style={{
              position: "fixed",
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background: "rgba(0, 0, 0, 0.5)",
              zIndex: 999,
              animation: "fadeIn 0.3s ease",
            }}
            onClick={() => setIsCartOpen(false)}
          />
          <div
            className="floating-cart-panel"
            style={{
              position: "fixed",
              top: "90px",
              right: "20px",
              width: "min(400px, calc(100vw - 40px))",
              maxHeight: "calc(100vh - 120px)",
              overflowY: "auto",
              background:
                "linear-gradient(135deg, rgba(26, 26, 26, 0.98), rgba(15, 15, 15, 0.98))",
              borderRadius: "12px",
              border: "1px solid var(--color-border)",
              boxShadow: "0 8px 32px rgba(0, 0, 0, 0.5)",
              zIndex: 1001,
              padding: "20px",
              animation: "slideDown 0.3s ease",
            }}
          >
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h3
                style={{
                  color: "var(--color-primary)",
                  fontSize: "1.5rem",
                  margin: 0,
                  fontFamily: "var(--font-heading)",
                }}
              >
                Carrito
              </h3>
              <button
                onClick={() => setIsCartOpen(false)}
                style={{
                  background: "transparent",
                  border: "none",
                  color: "var(--color-text-primary)",
                  fontSize: "1.5rem",
                  cursor: "pointer",
                  padding: "0",
                  width: "30px",
                  height: "30px",
                }}
              >
                ✕
              </button>
            </div>

            {isEmpty ? (
              <p
                className="text-center fw-bold"
                style={{ color: "var(--color-text-secondary)" }}
              >
                El carrito está vacío
              </p>
            ) : (
              <>
                <table className="w-100 table table-hover">
                  <thead>
                    <tr>
                      <th>Guitarra</th>
                      <th>Nombre</th>
                      <th>Precio</th>
                      <th className="text-center">Cantidad</th>
                      <th></th>
                    </tr>
                  </thead>
                  <tbody>
                    {cart.map((guitar) => (
                      <tr key={guitar.id} className="align-middle">
                        <td style={{ width: "100px" }}>
                          <img
                            className="img-fluid"
                            src={`/img/${guitar.image}.jpg`}
                            alt="imagen guitarra"
                          />
                        </td>
                        <td
                          className="fw-medium"
                          style={{ color: "var(--color-text-primary)" }}
                        >
                          {guitar.name}
                        </td>
                        <td
                          className="fw-bold"
                          style={{ color: "var(--color-primary)" }}
                        >
                          ${guitar.price}
                        </td>
                        <td>
                          <div className="d-flex align-items-center justify-content-center gap-2">
                            <button
                              type="button"
                              className="btn btn-dark btn-sm"
                              onClick={() =>
                                dispatch({
                                  type: "decrease-quantity",
                                  payload: { id: guitar.id },
                                })
                              }
                            >
                              -
                            </button>
                            <span className="fw-bold px-2">
                              {guitar.quantity}
                            </span>
                            <button
                              type="button"
                              className="btn btn-dark btn-sm"
                              onClick={() =>
                                dispatch({
                                  type: "increase-quantity",
                                  payload: { id: guitar.id },
                                })
                              }
                            >
                              +
                            </button>
                          </div>
                        </td>
                        <td className="text-end">
                          <button
                            className="btn btn-danger rounded-circle"
                            type="button"
                            style={{
                              width: "32px",
                              height: "32px",
                              padding: 0,
                              lineHeight: 0,
                            }}
                            onClick={() =>
                              dispatch({
                                type: "remove-cart",
                                payload: { id: guitar.id },
                              })
                            }
                          >
                            X
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>

                <p className="text-end mt-2">
                  Total pagar:{" "}
                  <span
                    className="fw-bold"
                    style={{
                      color: "var(--color-primary)",
                      fontSize: "1.3rem",
                    }}
                  >
                    ${cartTotal}
                  </span>
                </p>
              </>
            )}

            <button
              className="btn btn-dark w-100 mt-3 p-2 fw-bold"
              style={{ color: "white" }}
              onClick={() => dispatch({ type: "clear-cart" })}
            >
              Vaciar Carrito
            </button>
          </div>
        </>
      )}
    </>
  );
}
