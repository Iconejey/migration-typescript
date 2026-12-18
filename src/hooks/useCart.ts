import { useState, useEffect } from 'react';
import type { CartItem } from '../types';

export const useCart = () => {
	const [cart, set_cart] = useState<CartItem[]>([]);

	// Charger le panier depuis localStorage au montage
	useEffect(() => {
		const saved_cart = localStorage.getItem('cart');
		if (saved_cart) {
			try {
				set_cart(JSON.parse(saved_cart));
			} catch (error) {
				console.error('Erreur lors du chargement du panier:', error);
				set_cart([]);
			}
		}
	}, []);

	// Sauvegarder le panier dans localStorage à chaque changement
	useEffect(() => {
		localStorage.setItem('cart', JSON.stringify(cart));
	}, [cart]);

	const addToCart = (plant: Partial<CartItem> & { name: string }) => {
		set_cart(prev_cart => {
			const existing_item = prev_cart.find(item => item.name === plant.name);

			if (existing_item) {
				// Augmenter la quantité si l'article existe déjà
				return prev_cart.map(item => (item.name === plant.name ? { ...item, amount: item.amount + 1 } : item));
			} else {
				// Ajouter un nouvel article
				const new_item: CartItem = {
					id: plant.id ?? '',
					name: plant.name,
					category: plant.category ?? '',
					light: plant.light ?? 1,
					water: plant.water ?? 1,
					cover: plant.cover ?? '',
					price: plant.price ?? 0,
					description: plant.description,
					amount: 1
				};
				return [...prev_cart, new_item];
			}
		});
	};

	const removeFromCart = (plant_name: string) => {
		set_cart(prev_cart => prev_cart.filter(item => item.name !== plant_name));
	};

	const updateQuantity = (plant_name: string, new_amount: number) => {
		if (new_amount <= 0) {
			removeFromCart(plant_name);
			return;
		}

		set_cart(prev_cart => prev_cart.map(item => (item.name === plant_name ? { ...item, amount: new_amount } : item)));
	};

	const clearCart = () => {
		set_cart([]);
	};

	const getTotal = () => {
		return cart.reduce((total, item) => total + item.price * item.amount, 0);
	};

	const getItemCount = () => {
		return cart.reduce((count, item) => count + item.amount, 0);
	};

	const getCartItem = (plant_name: string) => {
		return cart.find(item => item.name === plant_name);
	};

	return {
		cart,
		addToCart,
		removeFromCart,
		updateQuantity,
		clearCart,
		getTotal,
		getItemCount,
		getCartItem
	};
};
