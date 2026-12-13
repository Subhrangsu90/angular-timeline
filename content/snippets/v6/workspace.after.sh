# One repository with two apps and a shared library
ng new my-company
cd my-company
ng generate application admin
ng generate library design-system

# Work on one project by its name
ng serve admin
ng build design-system
