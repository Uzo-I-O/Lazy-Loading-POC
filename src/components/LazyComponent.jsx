import { lazy, Suspense } from 'react';

const LazyComponent = ({ component, props }) => {
  const Comp = lazy(() => import(`./${component}.jsx`));

  return (
    <Suspense fallback={<div>Loading…</div>}>
      <Comp {...props} />
    </Suspense>
  );
};

export default LazyComponent;

