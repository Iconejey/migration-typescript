export interface Plant {
	id: string;
	name: string;
	category: string;
	light: number;
	water: number;
	cover: string;
	price: number;
	description?: string;
}

export interface CartItem extends Plant {
	amount: number;
}
