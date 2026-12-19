import { ResumesService } from './resumes.service';

// Regression: the resume upload must reject files with an executable extension
// (e.g. .html). They were stored and served from the app origin, so an .html
// resume ran as script in the page (stored XSS).
describe('ResumesService.validateFile', () => {
  const service = new ResumesService(
    {} as any,
    {} as any,
    {} as any,
    {} as any,
  );
  const validate = (file: any) =>
    (service as any).validateFile(file as any);

  const file = (originalname: string, mimetype: string) => ({
    originalname,
    mimetype,
    size: 1024,
  });

  it('rejects an .html file even with an allowed mimetype', () => {
    expect(() => validate(file('evil.html', 'text/plain'))).toThrow();
  });

  it('rejects an allowed extension carrying an html mimetype', () => {
    expect(() => validate(file('resume.pdf', 'text/html'))).toThrow();
  });

  it('accepts a real pdf', () => {
    expect(() => validate(file('cv.pdf', 'application/pdf'))).not.toThrow();
  });

  it('accepts a docx sent with a generic mimetype', () => {
    expect(() =>
      validate(file('cv.docx', 'application/octet-stream')),
    ).not.toThrow();
  });
});
