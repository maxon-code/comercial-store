export default function Content() {
    return (
        <section className="relative min-h-screen w-full flex flex-col justify-end px-6 pb-12 md:px-16 md:pb-20 bg-cover bg-center bg-no-repeat selection:bg-rose-500 selection:text-white">
            <img
                src="/Group%201.png"
                alt="Background"
                className="absolute inset-0 w-full h-full object-cover z-0"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-rose-800/70 via-black/30 to-transparent" />


                <div className="relative z-10 w-full mx-auto max-w-7xl flex flex-col md:flex-row md:items-end md:justify-between gap-8">

                    <div className="max-w-2xl space-y-6">
                            <h1 className="text-4xl md:text-6xl font-light text-white tracking-tight leading-[1.1]">
                                A calm ritual for your life
                            </h1>
                            <p className="text-base md:text-xl font-light text-zinc-300 tracking-wide">
                                Premium shoes for your daily routine
                            </p>
                        </div>



                    <div className="flex flex-wrap items-center gap-4 pt-2">
                        <a href="/shop" className="relative px-8 py-2 rounded-md bg-white isolation-auto z-10 border-2 border-red-700 before:absolute before:w-full before:transition-all before:duration-700 before:hover:w-full hover:text-white before:-right-full before:hover:right-0 before:rounded-full before:bg-[#A12347] before:-z-10 before:aspect-square before:hover:scale-150 overflow-hidden before:hover:duration-700 inline-flex items-center justify-center px-4 py-3 text-sm font-semibold text-black bg-white border border-gray-200 rounded-lg shadow-sm gap-x-2 hover:bg-gray-50 disabled:opacity-50 disabled:pointer-events-none">
                            Go to shop
                        </a>
                    </div>
                </div>
        </section>
    )
}