import { ComponentHarness } from '@angular/cdk/testing';

// Only this class knows the HTML of the component.
export class CounterHarness extends ComponentHarness {
  static hostSelector = 'app-counter';

  private button = this.locatorFor('button.add');
  private total = this.locatorFor('.total');

  async add() {
    await (await this.button()).click();
  }

  async text() {
    return (await this.total()).text();
  }
}

// In a test:
// const loader = TestbedHarnessEnvironment.loader(fixture);
// const counter = await loader.getHarness(CounterHarness);
// await counter.add();
// expect(await counter.text()).toBe('1');
