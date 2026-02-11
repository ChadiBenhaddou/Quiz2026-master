import { Routes } from '@angular/router';

export const routes: Routes = [
    { path: 'quiz', loadComponent: () => import('./core/quiz/quiz.component').then(m => m.QuizComponent) },
    { path: 'users', loadComponent: () => import('./g1/users/users.component').then(m => m.UsersComponent) },
    { path: '', redirectTo: 'quiz', pathMatch: 'full' }
];
