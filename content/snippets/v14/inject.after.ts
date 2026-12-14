import { HttpClient } from '@angular/common/http';
import {
  Component,
  Directive,
  inject,
} from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Directive()
export abstract class PageBase {
  protected http = inject(HttpClient);
  protected route = inject(ActivatedRoute);
}

@Component({ selector: 'app-user', template: 'User' })
export class UserComponent extends PageBase {}
