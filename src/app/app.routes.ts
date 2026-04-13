import { Routes } from '@angular/router';

export const routes: Routes = [
    {path: '', loadComponent: () => import('./features/home/home').then(m => m.Home)},
    {path: 'todo-view', loadComponent:()=>import("./features/todo-view/todo-view").then(m=>m.TodoView)},
    {path: '**', redirectTo: ''}
];
