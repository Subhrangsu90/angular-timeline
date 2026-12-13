angular.module('app').service('HeroService', [
  '$http',
  function ($http) {
    this.getHeroes = function () {
      return $http.get('api/heroes');
    };
  },
]);
