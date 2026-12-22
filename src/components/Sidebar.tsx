import { HomeIcon, XMarkIcon, Squares2X2Icon } from "@heroicons/react/24/outline";

export default function Sidebar({ isOpen, onClose, categories, activeCategory, onSelectCategory, onHomeClick}) {

    return (
        <>

            <div onClick={onClose} className={`fixed inset-0 z-40 bg-black/40 transition-opacity duration-300 ${
                isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`} >

            </div>

            <aside className={`fixed left-0 top-0 z-50 flex h-full w-80 flex-col border-r border-gray-100 bg-white transition-transform duration-300 ease-in-out ${
                isOpen ? 'translate-x-0' : '-translate-x-full'
                }`}
                aria-label="Sidebar navigation"
            >
                <div className="flex items-center justify-between border-gray-100 px-5 py-4">
                    <span className="text-xl font-bold tracking-tight text-gray-900">
                        Store
                    </span>
                    <button onClick={onClose} aria-label="Close sidebar" className="rounded-lg p-2 text-gray-500 transition-colors hover:bg-gray-50 hover:text-gray-900">
                        <XMarkIcon className="h-5 w-5" />
                    </button>
                </div>

                <div className="px-4 pt-4">
                    <button
                        onClick={onHomeClick}
                        className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-gray-950 hover:bg-gray-100 transition-all duration-200"
                    >
                        <HomeIcon className="h-5 w-5 shrink-0" />
                        Home
                    </button>
                </div>


                <nav className="flex-1 overflow-y-auto px-4 py-6">
                    <p className="mb-3 px-3 text-[11px] font-bold uppercase tracking-wider text-gray-400">
                        Categories
                    </p>
                    <ul className="space-y-1">
                        {categories.map((category) => {
                            const isActive = activeCategory === category.id;
                            return (
                                <li key={category.id}>
                                    <button
                                        onClick={() => {
                                            onSelectCategory(category.id);
                                            onClose();
                                        }}
                                        className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all duration-200 ${
                                            isActive
                                                ? 'bg-gray-100 text-gray-950 font-semibold'
                                                : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                                        }`}
                                    >

                                        <span className={`h-5 w-5 shrink-0 transition-colors ${isActive ? 'text-gray-900' : 'text-gray-400'}`}>
                                            {category.icon ?? <Squares2X2Icon />}
                                        </span>

                                        <span>{category.name}</span>

                                        {isActive && (
                                            <span className="ml-auto h-1.5 w-1.5 rounded-full bg-gray-900 shrink-0" />
                                        )}
                                    </button>
                                </li>
                            );
                        })}
                    </ul>
                </nav>

                {/* Footer */}
                <div className="border-t border-gray-100 px-6 py-4">
                    <p className="text-xs text-gray-400">© 2026 Store. All rights reserved.</p>
                </div>
            </aside>
        </>
    );
}