angular.module('app').controller('HeroListCtrl', [
  '$scope',
  '$http',
  function ($scope, $http) {
    $http.get('api/heroes').then(function (response) {
      $scope.heroes = response.data;
    });
  },
]);
