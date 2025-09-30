export default function FlexAndGrid() {
    return (
        <main className="min-h-screen bg-white text-neutral-900 p-6 space-y-12">

            <h1 className="text-2xl font-bold">Flex vs Grid Lab</h1>

            <section>
                <h2 className="font-semibold mb-2">1) Flex Row</h2>
                <div className="flex gap-2 border rounded p-2">
                    <div className="w-16 h-16 bg-red-400"></div>
                    <div className="w-16 h-16 bg-blue-400"></div>
                    <div className="w-16 h-16 bg-green-400"></div>
                </div>
                <p className="text-sm text-neutral-600 mt-2">
                    <code>flex</code> arranges items in a single line (row by default).
                </p>
            </section>

            <section>
                <h2 className="font-semibold mb-2">2) Flex Column</h2>
                <div className="flex flex-col gap-2 border rounded p-2 w-32">
                    <div className="h-12 bg-red-400"></div>
                    <div className="h-12 bg-blue-400"></div>
                    <div className="h-12 bg-green-400"></div>
                </div>
                <p className="text-sm text-neutral-600 mt-2">
                    <code>flex-col</code> stacks children vertically.
                </p>
            </section>

            <section>
                <h2 className="font-semibold mb-2">3) Justify & Align (Flex)</h2>
                <div className="flex justify-evenly items-center border rounded p-2 h-24">
                    <div className="w-12 h-12 bg-red-400"></div>
                    <div className="w-12 h-12 bg-blue-400"></div>
                    <div className="w-12 h-12 bg-green-400"></div>
                </div>
                <p className="text-sm text-neutral-600 mt-2">
                    <code>justify-between</code> spreads items across the row.
                    <code>items-center</code> aligns them vertically.
                </p>
            </section>

            <section>
                <h2 className="font-semibold mb-2">4) Flex Grow / Shrink / Basis</h2>
                <div className="flex border rounded p-2 gap-2">
                    <div className="flex-none w-30 h-16 bg-red-400"></div>
                    <div className="flex-auto h-16 bg-blue-400"></div>
                    <div className="flex-1 h-16 bg-green-400"></div>
                </div>
                <p className="text-sm text-neutral-600 mt-2">
                    - <code>flex-none</code>: fixed size.
                    - <code>flex-auto</code>: can grow/shrink, fills remaining space.
                    - <code>flex-1</code>: share available space equally with others.
                </p>
            </section>

            <section>
                <h2 className="font-semibold mb-2">5) Grid Columns</h2>
                <div className="grid grid-cols-3 gap-2 border rounded p-2">
                    <div className="h-16 bg-red-400"></div>
                    <div className="h-16 bg-blue-400"></div>
                    <div className="h-16 bg-green-400"></div>
                    <div className="h-16 bg-purple-400"></div>
                    <div className="h-16 bg-amber-400"></div>
                    <div className="h-16 bg-cyan-400"></div>
                </div>
                <p className="text-sm text-neutral-600 mt-2">
                    <code>grid grid-cols-3</code> → 3 equal columns, items fill row by row.
                </p>
            </section>

            <section>
                <h2 className="font-semibold mb-2">6) Grid with Column Spans</h2>
                <div className="grid grid-cols-4 gap-2 border rounded p-2">
                    <div className="col-span-2 h-16 bg-red-400"></div>
                    <div className="h-16 bg-blue-400"></div>
                    <div className="h-16 bg-green-400"></div>
                    <div className="col-span-3 h-16 bg-purple-400"></div>
                </div>
                <p className="text-sm text-neutral-600 mt-2">
                    Use <code>col-span-*</code> to let items span multiple columns.
                </p>
            </section>

            <section>
                <h2 className="font-semibold mb-2">7) Grid Alignment</h2>
                <div className="grid grid-cols-3 place-items-center gap-2 border rounded p-2 h-40">
                    <div className="w-12 h-12 bg-red-400"></div>
                    <div className="w-12 h-12 bg-blue-400"></div>
                    <div className="w-12 h-12 bg-green-400"></div>
                </div>
                <p className="text-sm text-neutral-600 mt-2">
                    <code>place-items-center</code> centers items horizontally & vertically in each grid cell.
                </p>
            </section>

            <section>
                <h2 className="font-semibold mb-2">8) Flex vs Grid (Comparison)</h2>
                <div className="grid grid-cols-2 gap-6">

                    <div>
                        <h3 className="font-medium mb-1">Flex</h3>
                        <div className="flex gap-2 border rounded p-2">
                            <div className="flex-none w-16 h-16 bg-red-400"></div>
                            <div className="flex-auto h-16 bg-blue-400"></div>
                            <div className="flex-2 h-16 bg-green-400"></div>
                        </div>
                        <p className="text-xs text-neutral-600 mt-1">
                            One-dimensional: row <em>or</em> column.
                        </p>
                    </div>

                    <div>
                        <h3 className="font-medium mb-1">Grid</h3>
                        <div className="grid grid-cols-3 gap-2 border rounded p-2">
                            <div className="h-16 bg-red-400"></div>
                            <div className="h-16 bg-blue-400"></div>
                            <div className="h-16 bg-green-400"></div>
                        </div>
                        <p className="text-xs text-neutral-600 mt-1">
                            Two-dimensional: rows <em>and</em> columns.
                        </p>
                    </div>
                </div>
            </section>

        </main>
    )
}