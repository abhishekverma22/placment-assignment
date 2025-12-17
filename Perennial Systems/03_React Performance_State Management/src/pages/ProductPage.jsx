import { useEffect, useState, useMemo, useCallback } from "react";
import { useCart } from "../context/CartContext";
import ProductCard from "../components/ProductCard";

function ProductPage() {
  // Earlier: cart state was local → caused prop drilling & re-renders
  //  Now: cart is moved to CartContext (global state)
  const { addToCart, calculateTotal } = useCart();

  const [products, setProducts] = useState([]);

  const [filters, setFilters] = useState({
    category: "",
    minPrice: 0,
    maxPrice: 100000,
    searchText: "",
  });

  // ✅ Added loading & error state (missing earlier)
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // DATA FETCHING
  useEffect(() => {
    setLoading(true); // show loader while fetching

    fetch("/api/products")
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch(() => setError("Failed to load products")) // ✅ error handling
      .finally(() => setLoading(false)); // ✅ stop loader
  }, []);

  // PERFORMANCE OPTIMIZATION
  /**
    Earlier:
    - Filtering happened on every render
    - Very expensive when products list is large
   
   * ✅ Now:
   * - useMemo caches filtered result
   * - Recalculates ONLY when products or filters change
   */
  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      const matchesCategory =
        !filters.category || p.category === filters.category;

      const matchesPrice =
        p.price >= filters.minPrice && p.price <= filters.maxPrice;

      const matchesSearch = p.name
        .toLowerCase()
        .includes(filters.searchText.toLowerCase());

      return matchesCategory && matchesPrice && matchesSearch;
    });
  }, [products, filters]);

  // MEMOIZED CALLBACKS

  /**
   Earlier:
    - Inline arrow functions created on every render
    - Triggered unnecessary re-renders in child components
   *
   * ✅ Now:
   * - useCallback keeps function reference stable
   */

  const handleSearch = useCallback((text) => {
    setFilters((prev) => ({ ...prev, searchText: text }));
  }, []);

  const handleCategory = useCallback((cat) => {
    setFilters((prev) => ({ ...prev, category: cat }));
  }, []);

  const handlePrice = useCallback((min, max) => {
    setFilters((prev) => ({
      ...prev,
      minPrice: min,
      maxPrice: max,
    }));
  }, []);

  // CONDITIONAL RENDERING

  // Prevents UI crash while data is loading
  if (loading) return <p>Loading products...</p>;

  // Shows  error message
  if (error) return <p>{error}</p>;

  return (
    <div>
      {/* Filters */}
      <SearchBar onSearch={handleSearch} />
      <CategoryFilter onChange={handleCategory} />
      <PriceRangeFilter onChange={handlePrice} />

      {/* Earlier: calculateTotal() executed on every render
          Now: total calculation is inside context */}
      <h3>Cart Total: ₹{calculateTotal()}</h3>

      {/*  Earlier: index used as key
          Now: stable MongoDB _id used */}
      {filteredProducts.map((product) => (
        <ProductCard
          key={product._id}
          product={product}
          onAddToCart={() => addToCart(product)}
        />
      ))}
    </div>
  );
}

export default ProductPage;
