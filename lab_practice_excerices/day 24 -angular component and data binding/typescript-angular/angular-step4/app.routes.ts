import { Routes } from '@angular/router';
import { AddStudent } from './add-student';
import { Home } from './home';
import { ReactiveForm } from './reactive-form';
import { StudentDetail } from './student-detail';
import { StudentList } from './student-list';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: Home },
  { path: 'students', component: StudentList },
  { path: 'students/:id', component: StudentDetail },
  { path: 'add-student', component: AddStudent },
  { path: 'reactive-form', component: ReactiveForm },
];
