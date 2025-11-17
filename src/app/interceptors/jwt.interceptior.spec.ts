import { TestBed } from '@angular/core/testing';

import { JwtInterceptior } from './jwt.interceptior';

describe('JwtInterceptior', () => {
  let service: JwtInterceptior;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(JwtInterceptior);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
