import React, { useState } from 'react';
import './App.css';
import ProductList from './components/ProductList';
import Cart from './components/Cart';
import Users from './components/Users';
import { useCart } from './context/CartContext';

function App(){
	const { itemsCount } = useCart();
	const [view, setView] = useState('products');

	return (
		<div className="app-container">
			<h1>Мій сайт</h1>
			<nav className="main-nav">
				<button onClick={() => setView('products')}>Товари</button>
				<button onClick={() => setView('cart')}>Кошик {itemsCount ? `(${itemsCount})` : ''}</button>
				<button onClick={() => setView('users')}>Користувачі</button>
			</nav>

			<div>
				{view === 'products' && <ProductList />}
				{view === 'cart' && <Cart />}
				{view === 'users' && <Users />}
			</div>
		</div>
	);
}

export default App;