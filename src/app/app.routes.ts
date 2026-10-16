import { Routes } from '@angular/router';
import { AboutComponent } from './features/about/about.component';
import { ContactComponent } from './features/contact/contact.component';
import { HomeComponent } from './features/home/home.component';
import { MegaHairCourseComponent } from './features/mega-hair-course/mega-hair-course.component';
import { NotFoundComponent } from './features/not-found/not-found.component';
import { ReviewsComponent } from './features/reviews/reviews.component';
import { ServicesComponent } from './features/services/services.component';
import { InstitutionalLayoutComponent } from './layout/institutional/institutional-layout.component';

export const routes: Routes = [
  {
    // O layout comercial do curso entra neste nível depois, fora do layout institucional.
    path: 'curso-megahair',
    children: [
      { path: '', component: MegaHairCourseComponent },
    ],
  },
  {
    path: '',
    component: InstitutionalLayoutComponent,
    children: [
      { path: '', component: HomeComponent },
      { path: 'servicos', component: ServicesComponent },
      { path: 'sobre', component: AboutComponent },
      { path: 'avaliacoes', component: ReviewsComponent },
      { path: 'contato', component: ContactComponent },
      { path: '**', component: NotFoundComponent },
    ],
  },
];
