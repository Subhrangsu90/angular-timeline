import { Component, injectAsync } from '@angular/core';

@Component({
  selector: 'app-report',
  template: `<button (click)="export()">Export</button>`,
})
export class Report {
  private readonly exporter = injectAsync(() =>
    import('./report-exporter').then(
      (m) => m.ReportExporter,
    ),
  );

  async export() {
    (await this.exporter()).export();
  }
}
