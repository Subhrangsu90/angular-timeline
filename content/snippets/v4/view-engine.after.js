// Angular 4.0 output for: <p>Hello {{ name }}</p>
// (shortened: the whole file is 3.6 kB)
function View_HelloComponent_0() {
  return viewDef(
    0,
    [elementDef('p'), textDef(['Hello ', ''])],
    null,
    (check, view) => {
      check(view, 1, 0, view.component.name);
    }
  );
}
