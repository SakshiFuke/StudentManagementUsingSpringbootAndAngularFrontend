import { TestBed } from '@angular/core/testing';

import { LoginRegi } from './login-regi';

describe('LoginRegi', () => {
  let service: LoginRegi;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(LoginRegi);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
