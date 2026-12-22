export interface Product {
    id: number;
    name: string;
    price: number;
    category: string;
    image: string;
}

export const products: Product[] = [
    {
        id: 1,
        name: 'Rick Owens Vintage',
        price: 1300,
        category: 'Shoes',
        image: "/Shoes/Ricks.png",
    },
    {
        id: 2,
        name: 'Rick Owens Moncler',
        price: 1200,
        category: 'Shoes',
        image: "/Shoes/Ricks+Moncler.png",
    },
    {
        id: 3,
        name: 'Rick Owens Ramones',
        price: 1200,
        category: 'Shoes',
        image: "/Shoes/Ricks+Ramones.png",
    },
    {
        id: 4,
        name: 'Rick Owens Runner',
        price: 1200,
        category: 'Shoes',
        image: "/Shoes/Ricks+Runner.png",
    },
    {
        id: 5,
        name: 'T-shirt Enfants Riches Déprimés',
        price: 500,
        category: 'T-shirts',
        image: "/T-shirts/Erd.png",
    },
    {
        id: 6,
        name: 'T-shirt Balenciaga',
        price: 800,
        category: 'T-shirts',
        image: "/T-shirts/Balenciaga.png",
    },
]
export interface CartItem extends Product {
    quantity: number;
}
export interface NavigationProps {
    cart: { quantity: number }[];
    onCartClick: () => void;
    onMenuClick: () => void;
}