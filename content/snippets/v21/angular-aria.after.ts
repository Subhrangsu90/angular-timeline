import {
  Tab,
  TabContent,
  TabList,
  TabPanel,
  Tabs,
} from '@angular/aria/tabs';
import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-help',
  imports: [Tabs, TabList, Tab, TabPanel, TabContent],
  template: `
    <div ngTabs>
      <ul ngTabList [(selectedTab)]="selected">
        <li ngTab value="orders">Orders</li>
        <li ngTab value="returns">Returns</li>
      </ul>
      <div ngTabPanel value="orders">
        <ng-template ngTabContent>
          We send your order on the same day.
        </ng-template>
      </div>
      <div ngTabPanel value="returns">
        <ng-template ngTabContent>
          You have 30 days.
        </ng-template>
      </div>
    </div>
  `,
  // Angular Aria has no design. You write the CSS.
  styles: `
    [aria-selected='true'] {
      text-decoration: underline;
    }
  `,
})
export class Help {
  readonly selected = signal<string | undefined>('orders');
}
