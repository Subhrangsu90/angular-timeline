// Angular 2.4 output for: <p>Hello {{ name }}</p>
// (shortened: the whole file is 6.6 kB)
class View_HelloComponent0 extends AppView {
  createInternal() {
    const root = this.renderer.createViewRoot(this.parent);
    this.el_0 = createRenderElement(
      this.renderer, root, 'p'
    );
    this.text_1 = this.renderer.createText(this.el_0, '');
    this.init(null, [this.el_0, this.text_1], null);
  }

  detectChangesInternal(throwOnChange) {
    const value = inlineInterpolate(
      1, 'Hello ', this.context.name, ''
    );
    if (checkBinding(throwOnChange, this.expr_2, value)) {
      this.renderer.setText(this.text_1, value);
      this.expr_2 = value;
    }
  }
}
