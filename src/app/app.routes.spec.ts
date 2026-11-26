import { Type } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { routes } from './app.routes';
import { AboutComponent } from './features/about/about.component';
import { ContactComponent } from './features/contact/contact.component';
import { HomeComponent } from './features/home/home.component';
import { MegaHairCourseComponent } from './features/mega-hair-course/mega-hair-course.component';
import { NotFoundComponent } from './features/not-found/not-found.component';
import { ReviewsComponent } from './features/reviews/reviews.component';
import { ServicesComponent } from './features/services/services.component';
import { InstitutionalLayoutComponent } from './layout/institutional/institutional-layout.component';

describe('routes', () => {
  let harness: RouterTestingHarness;

  beforeEach(async () => {
    TestBed.configureTestingModule({
      providers: [provideRouter(routes)],
    });

    harness = await RouterTestingHarness.create();
  });

  it('keeps the institutional pages inside the institutional layout', async () => {
    const pages: Array<{ url: string; component: Type<unknown>; heading: string }> = [
      { url: '/', component: HomeComponent, heading: 'Espaço Lounge Estúdio de Beleza' },
      { url: '/servicos', component: ServicesComponent, heading: 'Serviços' },
      { url: '/sobre', component: AboutComponent, heading: 'Sobre' },
      { url: '/avaliacoes', component: ReviewsComponent, heading: 'Avaliações' },
      { url: '/contato', component: ContactComponent, heading: 'Contato' },
    ];

    for (const page of pages) {
      await harness.navigateByUrl(page.url);

      expect(harness.fixture.debugElement.query(By.directive(page.component))).not.toBeNull();
      expect(harness.fixture.debugElement.query(By.directive(InstitutionalLayoutComponent))).not.toBeNull();
      expect(headingText(harness, page.component)).toBe(page.heading);
    }
  });

  it('keeps the course page outside the institutional layout', async () => {
    await harness.navigateByUrl('/curso-megahair');

    expect(harness.fixture.debugElement.query(By.directive(MegaHairCourseComponent))).not.toBeNull();
    expect(harness.fixture.debugElement.query(By.directive(InstitutionalLayoutComponent))).toBeNull();
    expect(headingText(harness, MegaHairCourseComponent)).toBe('Curso Mega Hair');
  });

  it('shows the not-found page inside the institutional layout for an unknown URL', async () => {
    await harness.navigateByUrl('/rota-inexistente');
    const homeLink = harness.fixture.debugElement.query(By.css('app-not-found a'));

    expect(harness.fixture.debugElement.query(By.directive(NotFoundComponent))).not.toBeNull();
    expect(harness.fixture.debugElement.query(By.directive(InstitutionalLayoutComponent))).not.toBeNull();
    expect(headingText(harness, NotFoundComponent)).toBe('Página não encontrada');
    expect(homeLink.nativeElement.getAttribute('href')).toBe('/');
  });
});

function headingText(harness: RouterTestingHarness, component: Type<unknown>): string | null {
  return harness.fixture.debugElement.query(By.directive(component)).query(By.css('h1')).nativeElement.textContent;
}
