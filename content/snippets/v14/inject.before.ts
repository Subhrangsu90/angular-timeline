import { HttpClient } from '@angular/common/http';
import { Component, Directive } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Directive()
export abstract class PageBase {
  constructor(
    protected http: HttpClient,
    protected route: ActivatedRoute
  ) {}
}

@Component({ selector: 'app-user', template: 'User' })
export class UserComponent extends PageBase {
  // Every page has to repeat what the base class needs
  constructor(http: HttpClient, route: ActivatedRoute) {
    super(http, route);
  }
}
