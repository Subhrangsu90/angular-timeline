var app = angular.module('app', []);

app.service('heroApi', [
  '$http',
  function ($http) {
    this.getAll = function () {
      return $http.get('/api/heroes');
    };
  },
]);

app.controller('HeroListCtrl', [
  '$scope',
  'heroApi', // AngularJS finds it and passes it in
  function ($scope, heroApi) {
    heroApi.getAll().then(function (response) {
      $scope.heroes = response.data;
    });
  },
]);
