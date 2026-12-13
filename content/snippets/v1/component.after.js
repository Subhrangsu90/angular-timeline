angular.module('app').component('heroDetail', {
  bindings: { hero: '<' },
  template: '<h2>{{ $ctrl.hero.name }}</h2>',
});
