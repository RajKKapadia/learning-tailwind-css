export default function Home() {
  return (
    <>
      <section className="m-4 p-2">
        <h2 className="font-semibold mt-4 mb-4 text-center">Fixed size (absolute)</h2>
        <div className="flex items-end gap-4">
          <div className="w-16 h-16 bg-red-400"></div>
          <div className="w-24 h-12 bg-blue-400"></div>
          <div className="w-32 h-24 bg-emerald-400"></div>
        </div>
        <p className="text-sm text-neutral-600 mt-2">w-16 ≈ 4rem (64px), h-16 ≈ 64px, etc.</p>
      </section>

      <section className="m-4 p-2">
        <h2 className="font-semibold mt-4 mb-4 text-center">Fill parent: <code>w-full</code> / <code>h-full</code></h2>
        <div className="w-80 h-32 bg-neutral-100 p-2 rounded border border-neutral-200">
          <div className="w-full h-full bg-purple-400 rounded"></div>
        </div>
        <p className="text-sm text-neutral-600 mt-2">Parent is w-80 x h-32; child with w-full h-full fills it completely.</p>
      </section>

      <section className="m-4 p-2">
        <h2 className="font-semibold mt-4 mb-4 text-center">Fractions (percent widths)</h2>
        <div className="w-full max-w-2xl bg-neutral-100 p-2 rounded border border-neutral-200 space-y-2">
          <div className="w-1/2 h-8 bg-orange-400"></div>
          <div className="w-1/3 h-8 bg-cyan-400"></div>
          <div className="w-2/3 h-8 bg-pink-400"></div>
          <div className="w-1/4 h-8 bg-lime-400"></div>
        </div>
        <p className="text-sm text-neutral-600 mt-2">Fractions map to percentages of the parent’s width.</p>
      </section>

      <section className="m-4 p-2">
        <h2 className="font-semibold mt-4 mb-4 text-center">Viewport sizes: <code>w-screen</code> / <code>h-screen</code></h2>
        <div className="w-screen bg-yellow-200 text-sm p-3 rounded">
          This box spans the full viewport width (w-screen).
        </div>
        <div className="h-40 bg-yellow-100 grid place-items-center rounded mt-2">
          <span className="text-xs text-neutral-600">Keep h-screen for full-page sections (hero, splash). On mobile, browser UI can affect height a bit.</span>
        </div>
      </section>

      <section className="m-4 p-2">
        <h2 className="font-semibold mt-4 mb-4 text-center">Min/Max width & height</h2>
        <div className="max-w-sm bg-neutral-100 p-3 rounded border border-neutral-200">
          <div className="w-full min-h-24 bg-rose-300 rounded"></div>
          <p className="text-sm text-neutral-600 mt-2">min-h-24 ensures this never collapses shorter than ~96px.</p>
        </div>
        <div className="mt-3 w-full max-w-sm bg-neutral-100 p-3 rounded border border-neutral-200">
          <div className="w-full max-h-20 overflow-auto bg-sky-300 rounded p-2 text-sm">
            This box has <strong>max-h-20</strong> and scrolls if content grows.<br />
            Line 2<br />Line 3<br />Line 4<br />Line 5<br />Line 6
          </div>
          <p className="text-sm text-neutral-600 mt-2">Use max-h-* + overflow-* to cap height but allow scrolling.</p>
        </div>
      </section>
    </>
  )
}