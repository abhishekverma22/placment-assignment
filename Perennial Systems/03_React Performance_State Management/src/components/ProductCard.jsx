import { memo, useState } from "react";

/**
 Earlier:
 ProductCard re-rendered even when product didn't change

 Now:
 React.memo prevents re-render unless props change
 */
const ProductCard = memo(({ product, onAddToCart }) => {
  // Local UI state → acceptable
  const [imageLoaded, setImageLoaded] = useState(false);

  return (
    <div>
      <img
        src={product.imageUrl}
        alt={product.name}
        onLoad={() => setImageLoaded(true)}
      />

      {/* show message while loading best error handle */}
      {!imageLoaded && <p>Loading image...</p>}

      <h3>{product.name}</h3>
      <p>₹{product.price}</p>

      {/* Earlier: Expensive component re-rendered unnecessarily
          Now: re-renders only when product.rating changes */}
      <ExpensiveRatingComponent rating={product.rating} />

      <button onClick={onAddToCart}>Add to Cart</button>
    </div>
  );
});

export default ProductCard;
