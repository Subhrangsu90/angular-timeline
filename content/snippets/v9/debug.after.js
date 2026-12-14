// Choose an element in the browser's Elements panel.
// In the console, $0 is that element.
const hero = ng.getComponent($0);

hero.name = 'Grace';
ng.applyChanges(hero);
