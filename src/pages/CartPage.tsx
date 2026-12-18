import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import PaymentForm from '../components/PaymentForm';
import type { CartItem } from '../types';
import '../styles/CartPage.css';

interface PaymentSuccessResult {
	success: boolean;
	transactionId?: string;
	transaction_id?: string;
	amount?: number;
	timestamp?: string | number;
}

interface CartPageProps {
	cart: CartItem[];
	clearCart: () => void;
	updateQuantity: (name: string, quantity: number) => void;
}

function CartPage({ cart, clearCart, updateQuantity }: CartPageProps) {
	const total = cart.reduce((acc, plant_type) => acc + plant_type.amount * plant_type.price, 0);
	const [show_payment_form, set_show_payment_form] = useState(false);
	const [payment_result, set_payment_result] = useState<PaymentSuccessResult | null>(null);

	useEffect(() => {
		document.title = `LMJ: ${total}€ d'achats`;
	}, [total]);

	return (
		<>
			<div className="cart-page">
				<div className="cart-page-header">
					<Link to="/" className="back-button">
						← Retour à la boutique
					</Link>
					<h1>Mon Panier</h1>
				</div>

				<div className="cart-page-content">
					{cart.length > 0 ? (
						<>
							<div className="cart-items">
								{cart.map(({ name, price, amount }, index) => (
									<div key={`${name}-${index}`} className="cart-item">
										<div className="cart-item-info">
											<h3>{name}</h3>
											<p className="cart-item-price">{price}€</p>
										</div>
										<div className="cart-item-actions">
											<div className="quantity-controls">
												<button onClick={() => updateQuantity(name, amount - 1)} className="quantity-btn">
													-
												</button>
												<span className="quantity">{amount}</span>
												<button onClick={() => updateQuantity(name, amount + 1)} className="quantity-btn">
													+
												</button>
											</div>
											<p className="cart-item-total">{price * amount}€</p>
										</div>
									</div>
								))}
							</div>

							<div className="cart-summary">
								<div className="cart-total">
									<h2>Total: {total}€</h2>
								</div>
								<div className="cart-actions">
									<button onClick={clearCart} className="clear-cart-btn">
										Vider le panier
									</button>
									<button className="checkout-btn" onClick={() => set_show_payment_form(true)}>
										Commander
									</button>
								</div>
							</div>
						</>
					) : (
						<div className="empty-cart">
							<div className="empty-cart-icon">🛒</div>
							<h2>Votre panier est vide</h2>
							<p>Découvrez nos plantes et ajoutez-les à votre panier !</p>
							<Link to="/" className="shop-button">
								Voir les plantes
							</Link>
						</div>
					)}
				</div>
			</div>

			{/* Formulaire de paiement */}
			{show_payment_form && (
				<PaymentForm
					amount={total}
					onSuccess={result => {
						set_payment_result(result as PaymentSuccessResult);
						set_show_payment_form(false);
						clearCart();
					}}
					onCancel={() => set_show_payment_form(false)}
				/>
			)}

			{/* Modal de confirmation de paiement */}
			{payment_result && (
				<div className="payment-success-overlay">
					<div className="payment-success-modal">
						<div className="success-icon">✅</div>
						<h2>Paiement réussi !</h2>
						<p>Votre commande a été traitée avec succès.</p>
						<div className="transaction-details">
							<p>
								<strong>Transaction ID:</strong> {payment_result.transactionId || payment_result.transaction_id}
							</p>
							<p>
								<strong>Montant:</strong> {payment_result.amount}€
							</p>
							<p>
								<strong>Date:</strong> {payment_result.timestamp ? new Date(payment_result.timestamp).toLocaleString('fr-FR') : ''}
							</p>
						</div>
						<button onClick={() => set_payment_result(null)} className="success-close-btn">
							Fermer
						</button>
					</div>
				</div>
			)}
		</>
	);
}

export default CartPage;
