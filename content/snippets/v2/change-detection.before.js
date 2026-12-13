angular.module('app').controller('ClockCtrl', [
  '$scope',
  function ($scope) {
    setInterval(function () {
      // Without $apply, the page would not update.
      $scope.$apply(function () {
        $scope.now = new Date();
      });
    }, 1000);
  },
]);
