import { PriceList } from './price-list';

describe('PriceList', () => {
  it('tells others about a new price', () => {
    const listener = jasmine.createSpy('listener');
    const list = new PriceList();
    list.onChange(listener);

    list.set('tea', 4);

    expect(listener).toHaveBeenCalledWith('tea', 4);
  });
});
