angular.module('app').directive('heroDetail', function () {
  return {
    restrict: 'E',
    scope: {},
    bindToController: { hero: '=' },
    controller: function () {},
    controllerAs: '$ctrl',
    template: '<h2>{{ $ctrl.hero.name }}</h2>',
  };
});
