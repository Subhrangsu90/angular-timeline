function HeroList() {
  // The class creates its own helper,
  // so a test can't replace it.
  var api = new HeroApi('/api/heroes');

  this.load = function () {
    return api.getAll();
  };
}
