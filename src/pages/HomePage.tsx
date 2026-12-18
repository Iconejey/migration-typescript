import Footer from '../components/layout/Footer';
import ShoppingList from '../components/ShoppingList';
import type { CartItem } from '../types';
import '../styles/Layout.css';

interface HomePageProps {
	cart: CartItem[];
	addToCart: (item: { name: string; price: number }) => void;
}

function HomePage({ cart, addToCart }: HomePageProps) {
	return (
		<div>
			<div className="lmj-layout-inner">
				<ShoppingList cart={cart} addToCart={addToCart} />
			</div>
			<Footer />
		</div>
	);
}

export default HomePage;
