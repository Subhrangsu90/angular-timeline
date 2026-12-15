import { Topic } from './models';

export const TOPICS: readonly Topic[] = [
  { id: 'components', title: 'Components', summary: 'From NgModules to standalone by default.' },
  { id: 'forms', title: 'Forms', summary: 'From untyped form groups to Signal Forms.' },
  {
    id: 'templates',
    title: 'Templates',
    summary: 'From *ngIf and *ngFor to built-in @if and @for.',
  },
  {
    id: 'change-detection',
    title: 'Change detection',
    summary: 'From Zone.js to zoneless apps and OnPush by default.',
  },
  { id: 'state', title: 'State', summary: 'From RxJS subjects to signals.' },
  { id: 'http', title: 'HTTP', summary: 'From the first Http service to httpResource.' },
  { id: 'services', title: 'Services', summary: 'From providers arrays to @Service.' },
  {
    id: 'rendering',
    title: 'Rendering',
    summary: 'From the first page built on a server to incremental hydration.',
  },
  { id: 'compiler', title: 'Compiler', summary: 'From the first compiler to Ivy.' },
  {
    id: 'ai',
    title: 'Working with AI',
    summary: 'From an MCP server in your editor to tools for agents in the browser.',
  },
];

export function findTopic(id: string): Topic | undefined {
  return TOPICS.find((topic) => topic.id === id);
}
