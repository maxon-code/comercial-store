import { Bars3Icon, MagnifyingGlassIcon, ShoppingCartIcon} from "@heroicons/react/24/solid";
import type {NavigationProps} from "../types/products";

export default function Navigation({ cart = [], onCartClick, onMenuClick}:  NavigationProps & {onCartClick: () => void}, ) {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0 );
    return (
        <nav className="bg-white border-b border-gray-100 sticky top-0 z-30">
            <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

                <div className="flex items-center gap-4">
                    <button
                        onClick={onMenuClick}
                        className="p-2 hover:bg-gray-50 rounded-lg transition-colors">
                        <Bars3Icon className="w-6 h-6 text-gray-900" />
                    </button>
                    <a href="/" className="text-xl font-bold text-gray-900 tracking-tight">
                        Store
                    </a>
                </div>


                <div className="flex items-center gap-3">
                    <button className="p-2 hover:bg-gray-50 rounded-lg transition-colors">
                        <MagnifyingGlassIcon className="w-6 h-6 text-gray-900" />
                    </button>
                    <button onClick={onCartClick} className="p-2 hover:bg-gray-50 rounded-lg transition-colors relative group">
                        <ShoppingCartIcon className="w-6 h-6 text-gray-900" />


                        {totalItems > 0 && (
                            <span className="absolute -top-1 -right-1 bg-red-600 text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center animate-in fade-in zoom-in duration-200">
                            {totalItems}
                        </span>
                        )}
                    </button>
                </div>
            </div>
        </nav>
    );
}