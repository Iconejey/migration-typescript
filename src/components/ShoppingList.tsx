import { useState } from 'react';
import { plantList } from '../datas/plantList';
import PlantItem from './ui/PlantItem';
import Categories from './Categories';
import type { CartItem } from '../types';
import '../styles/ShoppingList.css';

interface ShoppingListProps {
	cart?: CartItem[];
	addToCart: (item: { name: string; price: number }) => void;
}

function ShoppingList({ addToCart }: ShoppingListProps) {
	const [active_category, set_active_category] = useState('');
	const categories = plantList.reduce<string[]>((acc, plant) => (acc.includes(plant.category) ? acc : acc.concat(plant.category)), []);

	const handleAddToCart = (name: string, price: number) => {
		addToCart({ name, price });
	};

	return (
		<div className="lmj-shopping-list">
			<Categories categories={categories} setActiveCategory={set_active_category} activeCategory={active_category} />

			<ul className="lmj-plant-list">
				{plantList.map(({ id, cover, name, price, category }) =>
					!active_category || active_category === category ? (
						<li key={id}>
							<PlantItem id={id} cover={cover} name={name} price={price} onAddToCart={() => handleAddToCart(name, price)} />
						</li>
					) : null
				)}
			</ul>
		</div>
	);
}

export default ShoppingList;
