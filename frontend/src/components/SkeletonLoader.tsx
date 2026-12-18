export function SkeletonLoader() {
  return (
    <div className="mx-auto max-w-[1000px] px-5 py-12 sm:px-8" aria-busy="true" aria-label="Loading portfolio">
      <div className="animate-pulse space-y-12">
        <div className="space-y-4 border-b border-[var(--border)] pb-10">
          <div className="h-16 w-16 rounded-xl bg-[var(--bg-subtle)]" />
          <div className="h-9 w-72 rounded bg-[var(--bg-subtle)]" />
          <div className="h-5 w-96 max-w-full rounded bg-[var(--bg-subtle)]" />
          <div className="h-16 w-full max-w-2xl rounded bg-[var(--bg-subtle)]" />
          <div className="flex flex-wrap gap-3 pt-2">
            <div className="h-9 w-28 rounded-md bg-[var(--bg-subtle)]" />
            <div className="h-9 w-28 rounded-md bg-[var(--bg-subtle)]" />
            <div className="h-9 w-28 rounded-md bg-[var(--bg-subtle)]" />
          </div>
        </div>

        <div className="space-y-3">
          <div className="h-7 w-40 rounded bg-[var(--bg-subtle)]" />
          <div className="h-24 w-full rounded-lg bg-[var(--bg-subtle)]" />
        </div>

        <div className="space-y-4">
          <div className="h-7 w-48 rounded bg-[var(--bg-subtle)]" />
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="h-44 rounded-xl bg-[var(--bg-subtle)]" />
            <div className="h-44 rounded-xl bg-[var(--bg-subtle)]" />
          </div>
        </div>
      </div>
    </div>
  );
}
