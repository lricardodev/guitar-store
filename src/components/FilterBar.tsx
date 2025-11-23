import { Dispatch, useMemo, useState } from "react";
import { CartActions } from "../reducers/cart-reducers";
import type { FilterState, SortOption } from "../types";
import { db } from "../data/db";

type FilterBarProps = {
  filters: FilterState;
  dispatch: Dispatch<CartActions>;
  resultCount: number;
};

export default function FilterBar({
  filters,
  dispatch,
  resultCount,
}: FilterBarProps) {
  const [isOpen, setIsOpen] = useState(false);

  // Get unique categories from database
  const categories = useMemo(() => {
    const uniqueCategories = [...new Set(db.map((guitar) => guitar.category))];
    return uniqueCategories.sort();
  }, []);

  // Get min and max prices
  const prices = useMemo(() => {
    const allPrices = db.map((g) => g.price);
    return {
      min: Math.min(...allPrices),
      max: Math.max(...allPrices),
    };
  }, []);

  const activeFilterCount = useMemo(() => {
    let count = 0;
    if (filters.searchQuery) count++;
    if (
      filters.priceRange[0] !== prices.min ||
      filters.priceRange[1] !== prices.max
    )
      count++;
    if (filters.selectedCategories.length > 0) count++;
    return count;
  }, [filters, prices]);

  return (
    <div className="filter-bar">
      <div className="filter-bar-header">
        {activeFilterCount > 0 && (
          <button
            className="btn-clear-filters"
            onClick={() => dispatch({ type: "clear-filters" })}
          >
            Limpiar filtros
          </button>
        )}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "1rem",
            marginLeft: "auto",
          }}
        >
          <h3 style={{ color: "var(--color-primary)", margin: 0 }}>
            Filtros
            {activeFilterCount > 0 && (
              <span className="filter-count-badge">{activeFilterCount}</span>
            )}
          </h3>
          <button
            className="accordion-toggle"
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? "Contraer filtros" : "Expandir filtros"}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
              style={{
                transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
                transition: "transform 0.3s ease",
              }}
            >
              <path
                d="M5 7.5L10 12.5L15 7.5"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
      </div>

      {/* Accordion Content */}
      <div
        className={`filter-accordion-content ${isOpen ? "open" : ""}`}
        style={{
          maxHeight: isOpen ? "2000px" : "0",
          overflow: "hidden",
          transition: "max-height 0.3s ease",
        }}
      >
        {/* Search */}
        <div className="filter-section">
          <label htmlFor="search" className="filter-label">
            Buscar
          </label>
          <input
            id="search"
            type="text"
            className="filter-input"
            placeholder="Buscar por nombre, marca o descripción..."
            value={filters.searchQuery}
            onChange={(e) =>
              dispatch({
                type: "set-search",
                payload: { query: e.target.value },
              })
            }
          />
        </div>

        {/* Price Range */}
        <div className="filter-section">
          <label className="filter-label">
            Rango de Precio: ${filters.priceRange[0]} - ${filters.priceRange[1]}
          </label>
          <div className="price-range-inputs">
            <input
              type="number"
              className="filter-input-small"
              placeholder="Min"
              value={filters.priceRange[0]}
              min={prices.min}
              max={prices.max}
              onChange={(e) =>
                dispatch({
                  type: "set-price-range",
                  payload: {
                    range: [Number(e.target.value), filters.priceRange[1]],
                  },
                })
              }
            />
            <span style={{ color: "var(--color-text-secondary)" }}>-</span>
            <input
              type="number"
              className="filter-input-small"
              placeholder="Max"
              value={filters.priceRange[1]}
              min={prices.min}
              max={prices.max}
              onChange={(e) =>
                dispatch({
                  type: "set-price-range",
                  payload: {
                    range: [filters.priceRange[0], Number(e.target.value)],
                  },
                })
              }
            />
          </div>
          <input
            type="range"
            className="price-slider"
            min={prices.min}
            max={prices.max}
            value={filters.priceRange[1]}
            onChange={(e) =>
              dispatch({
                type: "set-price-range",
                payload: {
                  range: [filters.priceRange[0], Number(e.target.value)],
                },
              })
            }
          />
        </div>

        {/* Categories */}
        <div className="filter-section">
          <label className="filter-label">Categorías</label>
          <div className="category-checkboxes">
            {categories.map((category) => (
              <label key={category} className="checkbox-label">
                <input
                  type="checkbox"
                  checked={filters.selectedCategories.includes(category)}
                  onChange={() =>
                    dispatch({
                      type: "toggle-category",
                      payload: { category },
                    })
                  }
                />
                <span>{category}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Sort */}
        <div className="filter-section">
          <label htmlFor="sort" className="filter-label">
            Ordenar por
          </label>
          <select
            id="sort"
            className="filter-select"
            value={filters.sortBy}
            onChange={(e) =>
              dispatch({
                type: "set-sort",
                payload: { sortBy: e.target.value as SortOption },
              })
            }
          >
            <option value="name-asc">Nombre (A-Z)</option>
            <option value="name-desc">Nombre (Z-A)</option>
            <option value="price-asc">Precio (Menor a Mayor)</option>
            <option value="price-desc">Precio (Mayor a Menor)</option>
          </select>
        </div>

        {/* Results Count */}
        <div className="filter-results">
          <p style={{ color: "var(--color-text-secondary)", margin: 0 }}>
            {resultCount}{" "}
            {resultCount === 1
              ? "guitarra encontrada"
              : "guitarras encontradas"}
          </p>
        </div>
      </div>
    </div>
  );
}
