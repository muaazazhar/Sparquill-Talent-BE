import { ArgumentsHost } from '@nestjs/common';
import { GlobalExceptionFilter } from './global-exception.filter';

// Regression: unexpected errors must not leak their internal message to the
// client (e.g. "pdfParse is not a function", library/stack details).
describe('GlobalExceptionFilter', () => {
  const run = (exception: unknown) => {
    const json = jest.fn();
    const status = jest.fn().mockReturnValue({ json });
    const host = {
      switchToHttp: () => ({ getResponse: () => ({ status }) }),
    } as unknown as ArgumentsHost;
    new GlobalExceptionFilter().catch(exception, host);
    return { status, body: json.mock.calls[0]?.[0] };
  };

  it('returns a generic 500 for an unexpected error', () => {
    const { status, body } = run(new Error('pdfParse is not a function'));
    expect(status).toHaveBeenCalledWith(500);
    expect(body.message).toBe('Internal server error');
    expect(JSON.stringify(body)).not.toContain('pdfParse');
  });
});
