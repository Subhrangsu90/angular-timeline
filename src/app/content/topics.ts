import { Topic } from './models';

export const TOPICS: readonly Topic[] = [
  { id: 'components', title: 'Components', summary: 'From NgModules to standalone by default.' },
  { id: 'forms', title: 'Forms', summary: 'From untyped form groups to Signal Forms.' },
  { id: 'templates', title: 'Templates', summary: 'From *ngIf to built-in @if, @for and @defer.' },
  {
    id: 'change-detection',
    title: 'Change detection',
    summary: 'From Zone.js to zoneless apps and OnPush by default.',
  },
  { id: 'state', title: 'State', summary: 'From RxJS subjects to signals.' },
  { id: 'http', title: 'HTTP', summary: 'From the first Http service to httpResource.' },
  { id: 'services', title: 'Services', summary: 'From providers arrays to @Service.' },
  { id: 'rendering', title: 'Rendering', summary: 'From full hydration to incremental hydration.' },
  { id: 'compiler', title: 'Compiler', summary: 'From View Engine to Ivy.' },
];

export function findTopic(id: string): Topic | undefined {
  return TOPICS.find((topic) => topic.id === id);
}
