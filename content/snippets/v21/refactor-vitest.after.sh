# First set up Vitest in angular.json, then run this:
ng generate @schematics/angular:refactor-jasmine-vitest

# jasmine.createSpy()  becomes  vi.fn()
# spyOn(api, 'load')   becomes  vi.spyOn(api, 'load')
# xit('…')             becomes  it.skip('…')
