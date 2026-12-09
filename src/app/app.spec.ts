import { TestBed } from '@angular/core/testing';
import { provideNoopAnimations } from '@angular/platform-browser/animations';
import { provideRouter } from '@angular/router';
import { App } from './app';
import { PORTFOLIO_PROJECTS, PORTFOLIO_PROFILE } from './core/data/portfolio.data';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter([]), provideNoopAnimations()],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render the toaster root without badges or cards', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('k-toaster')).toBeTruthy();
    expect(compiled.querySelectorAll('[k-badge], k-card').length).toBe(0);
  });

  it('should define Irish John De Roxas portfolio data cleanly', () => {
    expect(PORTFOLIO_PROFILE.brand).toBe('Irish John De Roxas');
    expect(PORTFOLIO_PROFILE.githubUrl).toBe('https://github.com/IrishJohnDeRoxas');
    expect(PORTFOLIO_PROJECTS.length).toBeGreaterThanOrEqual(3);
  });
});
