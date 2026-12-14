import {
  Component,
  input,
  resource,
  ResourceStreamItem,
  signal,
} from '@angular/core';

@Component({
  selector: 'app-price',
  template: '{{ price.value() }}',
})
export class PriceComponent {
  readonly product = input.required<string>();

  readonly price = resource({
    request: () => this.product(),
    defaultValue: '…',
    stream: async ({ request, abortSignal }) => {
      const item = signal<ResourceStreamItem<string>>({
        value: '…',
      });
      const source = new EventSource(`/prices/${request}`);
      source.onmessage = (event) =>
        item.set({ value: event.data });
      abortSignal.addEventListener('abort', () =>
        source.close(),
      );
      return item;
    },
  });
}
