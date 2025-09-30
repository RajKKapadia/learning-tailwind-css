export default function Positioning() {
    return (
        <main className="min-h-screen bg-white text-neutral-900 p-6 space-y-10">

            <h1 className="text-2xl font-bold">Tailwind Positioning Lab</h1>

            <section>
                <h2 className="font-semibold mb-2">1) Static (default flow)</h2>
                <div className="border rounded p-3 space-y-2">
                    <div className="bg-red-300 p-3">Box A (static)</div>
                    <div className="bg-blue-300 p-3">Box B (static)</div>
                    <div className="bg-green-300 p-3">Box C (static)</div>
                </div>
                <p className="text-sm text-neutral-600 mt-2">Elements stack naturally; no positioning classNamees needed.</p>
            </section>

            <section>
                <h2 className="font-semibold mb-2">2) Relative parent → Absolute child</h2>
                <div className="relative w-80 h-40 bg-neutral-100 border rounded">
                    <div className="absolute top-2 right-2 w-16 h-16 bg-purple-400 rounded"></div>
                    <div className="absolute bottom-2 left-1/4 w-16 h-16 bg-amber-400 rounded"></div>
                </div>
                <p className="text-sm text-neutral-600 mt-2">
                    The parent is <code>relative</code>, so absolutely positioned children are placed inside it.
                </p>
            </section>

            <section>
                <h2 className="font-semibold mb-2">3) Absolute without positioned ancestor</h2>
                <div className="w-full h-28 bg-neutral-100 border rounded grid place-items-center">
                    (Parent is NOT positioned)
                </div>
                <div className="absolute top-8 left-1/2 bg-cyan-400 px-2 py-1 rounded shadow">
                    I'm absolute relative to the page
                </div>
                <p className="text-sm text-neutral-600 mt-2">
                    Without a <code>relative/absolute/fixed</code> ancestor, <code>absolute</code> uses the page as its reference.
                </p>
            </section>

            <section>
                <h2 className="font-semibold mb-2">4) Fixed (anchored to viewport)</h2>
                <p className="text-sm text-neutral-600 mb-2">
                    Scroll the page; the green button stays at bottom-right.
                </p>
                <div className="fixed z-20 bottom-8 right-1/2 bg-emerald-500 text-white px-4 py-2 rounded shadow">
                    Fixed Button
                </div>
                <div className="space-y-3">
                    <div className="h-40 bg-neutral-50 rounded border"></div>
                    <div className="h-40 bg-neutral-50 rounded border"></div>
                    <div className="h-40 bg-neutral-50 rounded border"></div>
                </div>
            </section>

            <section>
                <h2 className="font-semibold mb-2">5) Sticky (relative → fixed while scrolling)</h2>
                <div className="h-56 overflow-y-auto border rounded">
                    <div className="sticky top-0 bg-yellow-300 p-2 font-medium border-b">I stick to the top</div>
                    <div className="p-3 space-y-3">
                        <p>Scroll inside me…</p>
                        <div className="h-40 bg-neutral-50 rounded border"></div>
                        <div className="h-40 bg-neutral-50 rounded border"></div>
                        <div className="h-40 bg-neutral-50 rounded border"></div>
                    </div>
                </div>
                <p className="text-sm text-neutral-600 mt-2">
                    <code>sticky top-0</code> sticks until the sticky element's parent scrolls out of view.
                </p>
            </section>

            <section>
                <h2 className="font-semibold mb-2">6) z-index (who's on top)</h2>
                <div className="relative h-40 border rounded bg-neutral-100">
                    <div className="absolute top-6 left-6 w-28 h-28 bg-blue-400 z-10 grid place-items-center rounded shadow">z-10</div>
                    <div className="absolute top-10 left-10 w-28 h-28 bg-pink-400 z-20 grid place-items-center rounded shadow">z-20</div>
                    <div className="absolute top-14 left-14 w-28 h-28 bg-lime-400 z-0 grid place-items-center rounded shadow">z-0</div>
                </div>
                <p className="text-sm text-neutral-600 mt-2">
                    Higher <code>z-*</code> appears above lower values when elements overlap.
                </p>
            </section>

            <section>
                <h2 className="font-semibold mb-2">7) Inset + centering absolute</h2>
                <div className="relative h-40 border rounded bg-neutral-100">
                    <div className="absolute inset-2 border-2 border-dashed border-neutral-300 rounded"></div>
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
                    w-32 h-16 bg-indigo-500 text-white grid place-items-center rounded shadow">
                        Centered
                    </div>
                </div>
                <p className="text-sm text-neutral-600 mt-2">
                    <code>inset-2</code> = top/right/bottom/left 0.5rem.
                    Absolute centering: move to 50% / 50% then translate by -50% on both axes.
                </p>
            </section>

            <section>
                <h2 className="font-semibold mb-2">8) Overlay / Modal pattern</h2>
                <div className="relative h-48 border rounded bg-neutral-50 grid place-items-center">
                    <button id="open" className="px-3 py-2 bg-black text-white rounded">Open Modal</button>

                    <div id="overlay" className="pointer-events-none opacity-0 transition
                                fixed inset-0 z-40">
                        <div className="absolute inset-0 bg-black/50"></div>
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
                      w-80 max-w-sm bg-white rounded-xl p-4 shadow-lg">
                            <h3 className="font-semibold">Modal Title</h3>
                            <p className="text-sm text-neutral-600 mt-1">I'm centered using absolute + transform.</p>
                            <div className="mt-3 flex justify-end gap-2">
                                <button id="close" className="px-3 py-1.5 rounded border">Close</button>
                                <button className="px-3 py-1.5 rounded bg-black text-white">Confirm</button>
                            </div>
                        </div>
                    </div>
                </div>
                <p className="text-sm text-neutral-600 mt-2">
                    Use <code>fixed inset-0</code> for full-screen overlay and a higher <code>z-*</code> than the page.
                </p>
            </section>

        </main>
    )
}