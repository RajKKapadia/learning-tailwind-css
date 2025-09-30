export default function FlexAndGrid() {
    return (
        <main className="min-h-screen bg-white text-neutral-900 p-6 space-y-12">

            <h1 className="text-2xl font-bold">Tailwind Screen Sizing Lab</h1>

            <section className="border rounded p-4">
                <div className="text-sm text-neutral-600 mb-2">Resize the window</div>
                <div id="wread" className="font-mono text-sm"></div>
                <div className="mt-3 flex flex-wrap gap-2">
                    <span className="px-2 py-1 rounded bg-neutral-100">Active breakpoint:</span>
                    <span className="px-2 py-1 rounded bg-rose-100 block sm:hidden">base (&lt;640px)</span>
                    <span className="px-2 py-1 rounded bg-orange-100 hidden sm:block md:hidden">sm (≥640px)</span>
                    <span className="px-2 py-1 rounded bg-amber-100 hidden md:block lg:hidden">md (≥768px)</span>
                    <span className="px-2 py-1 rounded bg-green-100 hidden lg:block xl:hidden">lg (≥1024px)</span>
                    <span className="px-2 py-1 rounded bg-cyan-100 hidden xl:block 2xl:hidden">xl (≥1280px)</span>
                    <span className="px-2 py-1 rounded bg-indigo-100 hidden 2xl:block">2xl (≥1536px)</span>
                </div>
            </section>

            <section className="border rounded p-4">
                <h2 className="font-semibold mb-2">Responsive Typography</h2>
                <p className="text-base sm:text-lg md:text-xl lg:text-2xl">
                    This paragraph scales up at sm → md → lg.
                </p>
                <p className="text-sm text-neutral-600 mt-2">
                    classNamees stack: later breakpoints override earlier ones.
                </p>
            </section>

            <section className="border rounded p-4">
                <h2 className="font-semibold mb-2">Responsive Grid</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2">
                    <div className="h-14 bg-rose-300 rounded"></div>
                    <div className="h-14 bg-orange-300 rounded"></div>
                    <div className="h-14 bg-amber-300 rounded"></div>
                    <div className="h-14 bg-emerald-300 rounded"></div>
                    <div className="h-14 bg-cyan-300 rounded"></div>
                    <div className="h-14 bg-indigo-300 rounded"></div>
                    <div className="h-14 bg-fuchsia-300 rounded"></div>
                    <div className="h-14 bg-pink-300 rounded"></div>
                </div>
                <p className="text-sm text-neutral-600 mt-2">Cols: 1 → 2 → 3 → 4 as the screen widens.</p>
            </section>

            <section className="border rounded p-4">
                <h2 className="font-semibold mb-2">Fractions per Breakpoint</h2>
                <div className="flex flex-wrap gap-2">
                    <div className="h-12 bg-blue-400 rounded w-full sm:w-1/2 md:w-1/3 lg:w-1/4"></div>
                    <div className="h-12 bg-green-400 rounded w-full sm:w-1/2 md:w-1/3 lg:w-1/4"></div>
                    <div className="h-12 bg-amber-400 rounded w-full sm:w-1/2 md:w-1/3 lg:w-1/4"></div>
                    <div className="h-12 bg-purple-400 rounded w-full sm:w-1/2 md:w-1/3 lg:w-1/4"></div>
                </div>
                <p className="text-sm text-neutral-600 mt-2">Full on mobile, then 1/2, then 1/3, then 1/4.</p>
            </section>

            <section className="border rounded p-4">
                <h2 className="font-semibold mb-2">Container + max-w + mx-auto</h2>
                <div className="container mx-auto px-4">
                    <div className="max-w-2xl bg-neutral-100 border rounded p-4">
                        <p>
                            <code>container</code> sets responsive max-widths. Pair with <code>mx-auto</code> for centering,
                            and optionally cap inner blocks using <code>max-w-*</code>.
                        </p>
                    </div>
                </div>
                <p className="text-sm text-neutral-600 mt-2">
                    The container’s width grows stepwise at each breakpoint.
                </p>
            </section>

            <section className="border rounded p-4">
                <h2 className="font-semibold mb-2">Show/Hide Content</h2>
                <div className="space-y-1">
                    <div className="block sm:hidden bg-rose-100 p-2 rounded">Only on base (&lt;640px)</div>
                    <div className="hidden sm:block md:hidden bg-orange-100 p-2 rounded">Only on sm</div>
                    <div className="hidden md:block lg:hidden bg-amber-100 p-2 rounded">Only on md</div>
                    <div className="hidden lg:block xl:hidden bg-green-100 p-2 rounded">Only on lg</div>
                    <div className="hidden xl:block 2xl:hidden bg-cyan-100 p-2 rounded">Only on xl</div>
                    <div className="hidden 2xl:block bg-indigo-100 p-2 rounded">Only on 2xl</div>
                </div>
                <p className="text-sm text-neutral-600 mt-2">Great for swapping components per size.</p>
            </section>

            <section className="border rounded p-4">
                <h2 className="font-semibold mb-2">Viewport Units</h2>
                <div className="w-screen bg-neutral-100 p-3 rounded">
                    <code>w-screen</code> spans full viewport width (bleeds edge-to-edge).
                </div>
                <div className="h-40 bg-neutral-50 grid place-items-center rounded mt-2">
                    Use <code>h-screen</code> for full-height sections (heroes). Note: mobile browsers’ UI can affect exact height.
                </div>
            </section>

        </main>
    )
}