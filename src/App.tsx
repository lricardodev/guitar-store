import { useEffect, useMemo, useReducer } from "react";
import Guitar from "./components/Guitar";
import Header from "./components/Header";
import FilterBar from "./components/FilterBar";
import {
  cartReducer,
  getFilteredGuitars,
  initialState,
} from "./reducers/cart-reducers";

const App = () => {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(state.cart));
  }, [state.cart]);

  // Get filtered guitars
  const filteredGuitars = useMemo(() => getFilteredGuitars(state), [state]);

  return (
    <>
      <Header cart={state.cart} dispatch={dispatch} />

      <main className="container-xl mt-5">
        <h2
          className="text-center mb-4"
          style={{
            color: "var(--color-primary)",
            fontFamily: "var(--font-heading)",
            fontSize: "3rem",
            fontWeight: 700,
            letterSpacing: "-0.02em",
          }}
        >
          Nuestra Colección
        </h2>

        {/* Filter Bar */}
        <FilterBar
          filters={state.filters}
          dispatch={dispatch}
          resultCount={filteredGuitars.length}
        />

        {/* Products Grid */}
        {filteredGuitars.length > 0 ? (
          <div className="row mt-5">
            {filteredGuitars.map((guitar) => (
              <Guitar key={guitar.id} guitar={guitar} dispatch={dispatch} />
            ))}
          </div>
        ) : (
          <div className="no-results">
            <p
              style={{
                color: "var(--color-text-secondary)",
                fontSize: "1.2rem",
              }}
            >
              No se encontraron guitarras que coincidan con los filtros
              seleccionados.
            </p>
            <button
              className="btn btn-dark"
              onClick={() => dispatch({ type: "clear-filters" })}
            >
              Limpiar filtros
            </button>
          </div>
        )}
      </main>

      <footer
        className="mt-5 py-5"
        style={{
          background: "var(--color-bg-darker)",
          borderTop: "2px solid var(--color-border)",
        }}
      >
        <div className="container-xl">
          <p
            className="text-center fs-5 mt-4 m-md-0"
            style={{ color: "var(--color-text-secondary)" }}
          >
            @GuitarRichStore - Todos los derechos Reservados
          </p>
        </div>
      </footer>
    </>
  );
};

export default App;
