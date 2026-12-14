import { Category } from './models';

/** Every category with its name, in the order in which pages show them. */
export const CATEGORIES: readonly { readonly id: Category; readonly name: string }[] = [
  { id: 'components', name: 'Components' },
  { id: 'templates', name: 'Templates' },
  { id: 'forms', name: 'Forms' },
  { id: 'reactivity', name: 'Signals and change detection' },
  { id: 'http', name: 'HTTP' },
  { id: 'routing', name: 'Routing' },
  { id: 'di', name: 'Services and dependency injection' },
  { id: 'rendering', name: 'Rendering' },
  { id: 'tooling', name: 'Tools and build' },
  { id: 'testing', name: 'Testing' },
];
