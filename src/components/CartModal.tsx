import { XMarkIcon, TrashIcon, MinusIcon, PlusIcon } from '@heroicons/react/24/outline';

export default function CartModal ({ isOpen, onClose, cartItems, onUpdateQuantity, onRemove })  {
    if (!isOpen) return null;
    const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
    const shipping = 30.00;
    const total = subtotal + shipping;
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
            <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl">
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-2xl font-bold">Shopping Cart</h2>
                    <button onClick={onClose} className="p-1 rounded-full hover:bg-gray-100">
                        <XMarkIcon className="w-5 h-5" />
                    </button>
                </div>
                <div className="space-y-4 max-h-[60vh] overflow-y-auto">
                    {cartItems.map((item) => (
                        <div key={item.id} className="flex gap-4 pb-4">
                            <img src={item.image} alt={item.name} className="w-20 h-20 rounded-lg object-cover" />
                            <div className="flex-1">
                                <h3 className="font-semibold">{item.name}</h3>
                                <p className="text-sm text-green-600">In Stock</p>
                                <div className="flex items-center gap-4 mt-2">
                                    <button onClick={() => onRemove(item.id)} className="flex items-center gap-1 text-sm text-gray-500 hover:text-red-500">
                                        <TrashIcon className="w-5 h-5" /> Remove
                                    </button>
                                </div>
                            </div>
                            <div className="flex flex-col items-end gap-2">
                                <p className="font-bold">${item.price.toFixed(2)}</p>
                                <div className="flex items-center border rounded-lg">
                                    <button onClick={() => onUpdateQuantity(item.id, Math.max(1, item.quantity - 1))} className="p-1 hover:bg-gray-100"><MinusIcon className="w-5 h-5"/></button>
                                    <span className="px-3">{item.quantity}</span>
                                    <button onClick={() => onUpdateQuantity(item.id, item.quantity + 1)} className="p-1 hover:bg-gray-100"><PlusIcon className="w-5 h-5"/></button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
                <div className="mt-6 border-t pt-4 space-y-2">
                    <div className="flex justify-between text-gray-600"><span>Subtotal</span> <span>${subtotal.toFixed(2)}</span></div>
                    <div className="flex justify-between text-gray-600"><span>Shipping</span> <span>${shipping.toFixed(2)}</span></div>
                    <div className="flex justify-between text-xl font-bold pt-2"><span>Total</span> <span>${total.toFixed(2)}</span></div>
                </div>
            </div>
        </div>
    );
};

