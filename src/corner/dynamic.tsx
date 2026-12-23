import { lazy, Suspense, type ComponentType, type ReactNode } from "react";

/** next/dynamic, outside Next.js. The box is in the same file, so it is there at once. */
export default function dynamic<P extends object>(load: () => Promise<{ default: ComponentType<P> }>, { loading }: { ssr?: boolean; loading: () => ReactNode }) {
  const Part = lazy(load) as unknown as ComponentType<P>;
  return function Dynamic(props: P) {
    return (
      <Suspense fallback={loading()}>
        <Part {...props} />
      </Suspense>
    );
  };
}
