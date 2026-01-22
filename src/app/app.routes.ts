import { Routes } from '@angular/router';
import { CollegeList } from './pages/college-list/college-list';
import { CollegeDetail } from './pages/college-detail/college-detail';

export const routes: Routes = [
  { path: '', component: CollegeList },
  { path: 'college/:id', component: CollegeDetail }
];
