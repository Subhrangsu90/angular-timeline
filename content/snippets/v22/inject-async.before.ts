import { Component, inject, Injector } from '@angular/core';

@Component({
  selector: 'app-report',
  template: `<button (click)="export()">Export</button>`,
})
export class Report {
  private readonly injector = inject(Injector);

  async export() {
    const { ReportExporter } = await import(
      './report-exporter'
    );
    this.injector.get(ReportExporter).export();
  }
}
