import {useState} from "react";
import {useNavigate} from "react-router-dom";

import Card from "../components/Card.tsx";
import CartModal from "../components/CartModal.tsx";
import Sidebar from "../components/Sidebar.tsx";
import Navigation from "../components/Navigation.tsx";

import { Squares2X2Icon, SparklesIcon} from "@heroicons/react/24/outline";

import { products} from "../types/products";
import type { Product, CartItem } from "../types/products";

const categories = [
    { id: 'All', name: 'All', icon: <Squares2X2Icon /> },
    { id: 'Shoes', name: 'Shoes', icon: <SparklesIcon /> },
    { id: 'T-shirts', name: 'T-shirts', icon: <SparklesIcon /> }
];




function ShopPage() {

    const [activeCategory, setActiveCategory] = useState('All')
    const [isCartOpen, setIsCartOpen] = useState(false)
    const [cart, setCart] = useState<CartItem[]>([])
    const [isSidebarOpen, setIsSidebarOpen] = useState(false)

    const currentCategory = categories.find(cat => cat.id === activeCategory);
    const categoryTitle = currentCategory ? currentCategory.name : activeCategory;

    const addToCart = (product) => {
        setCart((prevCart) => {
            const itemExists = prevCart.find((item) => item.id === product.id);

            if (itemExists) {
                return prevCart.map((item) =>
                    item.id === product.id
                        ? {...item, quantity: item.quantity + 1}
                        : item
                );
            }
            return [...prevCart, { ...product, quantity: 1 }];
        })
    }
    const removeItemFromCart = (id) => {
        setCart((prevCart) =>
        prevCart.filter((item) => item.id !== id))
    }

    const updateQuantity = (id, quantity) => {
        setCart((prevCart) =>
            prevCart.map((item) =>
                item.id === id ? { ...item, quantity } : item
            )
        );
    };

    const filtredProducts = activeCategory === 'All'
        ? products
        : products.filter(product => product.category === activeCategory)

    const navigate = useNavigate();
    const goHome = () => {
        navigate("/");
    }
    return (
        <>
        <Navigation cart={cart} onCartClick={() => setIsCartOpen(true)}
            onMenuClick={() => setIsSidebarOpen(true)}/>

            <Sidebar
                isOpen={isSidebarOpen}
                onClose={() => setIsSidebarOpen(false)}
                categories={categories}
                activeCategory={activeCategory}
                onSelectCategory={setActiveCategory}
                onHomeClick={goHome}
            />
        <main className="max-w-6xl mx-auto px-4 py-8">

            <div className="mb-6">
                <h1 className="text-3xl font-bold text-gray-900 tracking-tight capitalize">
                {categoryTitle}
                </h1>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {filtredProducts.map(item => (
                    <Card key={item.id} product={item} onAddToCart={addToCart} />

                ))}
            </div>

            <CartModal
                isOpen={isCartOpen}
                onClose={() => setIsCartOpen(false)}
                cartItems={cart}
                onRemove={removeItemFromCart}
                onUpdateQuantity={updateQuantity}
            />
        </main>
        </>
    )
}
export default ShopPage;