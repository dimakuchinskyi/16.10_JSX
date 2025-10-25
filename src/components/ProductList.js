import React from 'react';
import { useCart } from '../context/CartContext';

export default function ProductList() {
  const { products, addToCart } = useCart();

  return (
    <div>
      <h2>Товари</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))', gap: 12 }}>
        {products.map((p) => (
          <div key={p.id} className="card">
            <h4>{p.name}</h4>
            <p>{p.price} грн</p>
            <button onClick={() => addToCart(p)}>Додати в кошик</button>
          </div>
        ))}
      </div>
    </div>
  );
}
