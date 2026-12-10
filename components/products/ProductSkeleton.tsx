export default function ProductSkeleton() {
  return (
    <main
      id="main"
      aria-busy="true"
      aria-label="Loading product details"
      className="max-w-[var(--max)] [margin-inline:auto] pt-[calc(var(--nav-h)_+_36px)] pb-16 px-[var(--gutter)]"
    >
      <div className="mb-8 flex items-center gap-2">
        <div className="skeleton h-3 w-12" />
        <span className="text-[color:var(--c-line-2)]" aria-hidden="true">/</span>
        <div className="skeleton h-3 w-24" />
        <span className="text-[color:var(--c-line-2)]" aria-hidden="true">/</span>
        <div className="skeleton h-3 w-36" />
      </div>

      <div className="pdetail grid grid-cols-1 md:grid-cols-2 gap-[clamp(24px,4vw,56px)] items-start">
        <div className="w-full">
          <div className="skeleton aspect-[1] w-full mb-4" />
          <div className="grid grid-cols-4 sm:grid-cols-5 gap-3">
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="skeleton aspect-[1] w-full" />
            ))}
          </div>
        </div>

        <div className="pt-1 w-full">
          <div className="flex items-center gap-2.5 mb-3">
            <div className="skeleton h-3 w-20" />
            <div className="skeleton h-3 w-28" />
          </div>

          <div className="space-y-2.5 mb-5">
            <div className="skeleton h-9 w-4/5" />
            <div className="skeleton h-9 w-3/5" />
          </div>

          <div className="flex items-center gap-4 mb-6">
            <div className="skeleton h-7 w-28" />
            <div className="skeleton h-6 w-20" />
          </div>

          <div className="flex flex-wrap items-center gap-3.5 mb-8">
            <div className="skeleton h-11 w-40" />
            <div className="skeleton h-11 w-36" />
          </div>

          <div className="[border-top:1px_solid_var(--c-line)] divide-y divide-[var(--c-line)]">
            {[0, 1, 2, 3, 4, 5].map((row) => (
              <div key={row} className="py-3 flex items-center justify-between gap-4">
                <div className="skeleton h-3 w-24" />
                <div className="skeleton h-3 w-32" />
              </div>
            ))}
          </div>
        </div>
      </div>

      <section className="mt-20 pt-12 [border-top:1px_solid_var(--c-line)]" aria-hidden="true">
        <div className="flex justify-between items-end mb-[clamp(24px,3vw,40px)]">
          <div className="skeleton h-8 w-56" />
          <div className="skeleton h-10 w-36" />
        </div>
        <div className="products gap-[clamp(12px,1.6vw,22px)] grid-cols-[repeat(4,minmax(0,1fr))] grid">
          {[0, 1, 2, 3].map((card) => (
            <div key={card} className="space-y-2.5">
              <div className="skeleton aspect-[1] w-full" />
              <div className="skeleton h-4 w-4/5" />
              <div className="skeleton h-3 w-20" />
              <div className="skeleton h-3 w-16" />
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
