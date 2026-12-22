import { PlusIcon } from "@heroicons/react/24/outline";
export default function Card({product, onAddToCart}) {

    return (
        <div key={product.id}
             className="bg-white rounded-lg overflow-hidden border border-gray-100 hover:shadow-lg hover:border-gray-200 transition-shadow group cursor-pointer duration-300">

            <div className="aspect-square overflow-hidden bg-gray-50">
                <img src={product.image} alt={product.name}
                     className="w-full h-full object-cover object-center"
                />

            </div>

            <div className="p-3">

                <span className="text-xs text-red-600 uppercase tracking-wide">{product.category}</span>

                <h3 className="font-medium text-gray-900 mt-1 text-sm">{product.name}</h3>

                <div className="flex items-center justify-between mt-2">

                    <span className="font-bold text-gray-900">${product.price}</span>

                    <button
                        onClick={() => onAddToCart(product)}
                        className="p-2 rounded-full bg-red-600 hover:bg-red-700 text-white transition-colors duration-300">

                        <PlusIcon className="w-5 h-5" />

                    </button>
                </div>

            </div>

        </div>
    )
}