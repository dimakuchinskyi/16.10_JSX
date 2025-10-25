import React from 'react';
import { useCart } from '../context/CartContext';

export default function Cart() {
  const { cart, removeFromCart, clearCart, total, itemsCount } = useCart();

  return (
    <div>
      <h2>Кошик {itemsCount > 0 ? `(${itemsCount})` : ''}</h2>
      {cart.length === 0 ? (
        <p>Кошик порожній</p>
      ) : (
        <div>
          <ul>
            {cart.map((i) => (
              <li key={i.id} className="card" style={{ marginBottom: 8 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <strong>{i.name}</strong>
                    <div>{i.price} грн * {i.quantity}</div>
                  </div>
                  <div>
                    <button onClick={() => removeFromCart(i.id)}>Видалити з кошика</button>
                  </div>
                </div>
              </li>
            ))}
          </ul>

          <div className="total">Загалом: {total} грн</div>
          <div style={{ marginTop: 8 }}>
            <button onClick={clearCart}>Очистити кошик</button>
          </div>
        </div>
      )}
    </div>
  );
}
