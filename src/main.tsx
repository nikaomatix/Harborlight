import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './styles/theme.css';
import { Button } from './components/Button';

// A minimal playground page. Storybook (npm run storybook) is the main workbench.
function Playground() {
  return (
    <main className="mx-auto flex max-w-3xl flex-col gap-4 p-8">
      <h1 className="font-display text-3xl font-bold">Harborlight design system</h1>
      <p className="text-text-secondary">Run npm run storybook to see every component and state.</p>
      <div className="flex gap-3">
        <Button>Book class</Button>
        <Button variant="secondary">View details</Button>
      </div>
    </main>
  );
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Playground />
  </StrictMode>,
);
