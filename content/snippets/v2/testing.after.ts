import { TestBed } from '@angular/core/testing';
import { BannerComponent } from './banner.component';

describe('BannerComponent', () => {
  it('shows the title', () => {
    TestBed.configureTestingModule({
      declarations: [BannerComponent],
    });
    const fixture = TestBed.createComponent(BannerComponent);

    fixture.detectChanges();

    const h1 = fixture.nativeElement.querySelector('h1');
    expect(h1.textContent).toBe('Test Tour of Heroes');
  });
});
