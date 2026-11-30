import {HttpInterceptorFn, HttpResponse} from '@angular/common/http';
import {delay, of} from 'rxjs';

/** Lets the HttpClient upload demo work standalone; browser E2E routes still override this endpoint. */
export const uploadDemoStubInterceptor: HttpInterceptorFn = (request, next) => {
  if (request.method !== 'POST' || !(request.body instanceof Blob) || !request.url.startsWith('/api/upload/')) {
    return next(request);
  }
  const stubDisabled =
    typeof window !== 'undefined' && (window as unknown as {__uploadDemoStub?: boolean}).__uploadDemoStub === false;
  if (stubDisabled) return next(request);
  return of(new HttpResponse({status: 200, body: 'ok'})).pipe(delay(150));
};
