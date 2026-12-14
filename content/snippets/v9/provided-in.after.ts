import { Injectable } from '@angular/core';

// One copy for the main app, and one more
// for every part that loads later.
@Injectable({ providedIn: 'any' })
export class DraftStore {}

// One copy, shared by all Angular apps on the page.
@Injectable({ providedIn: 'platform' })
export class LoginSession {}
