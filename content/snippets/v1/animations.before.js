// Remove the item only after the animation has finished.
$scope.remove = function (hero, $event) {
  $($event.target).closest('li').fadeOut(300, function () {
    $scope.$apply(function () {
      $scope.heroes.splice($scope.heroes.indexOf(hero), 1);
    });
  });
};
