import { cleanup } from '@testing-library/react';
import { afterEach } from 'vitest';
import '@testing-library/jest-dom/vitest';

// Auto-cleanup relies on a global `afterEach`, which we don't enable (test.globals: false).
afterEach(cleanup);

// jsdom doesn't implement scrollTo; useHashRoute calls it on every route change.
window.scrollTo = () => {};
