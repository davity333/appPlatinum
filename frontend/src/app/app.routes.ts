import { Routes } from '@angular/router';
import { HomeComponent } from './Pages/home/home.component';
import { LoginComponent } from './Pages/login/login.component';
import { StudentComponent } from './Pages/student/student.component';
import { StudentFormComponent } from './Pages/student-form/student-form.component';
import { HomeworksComponent } from './Pages/homeworks/homeworks.component';
import { HomeworkFormComponent } from './Pages/homework-form/homework-form.component';
export const routes: Routes = [
    { path: '', component: LoginComponent },
    { path: 'home', component: HomeComponent },
    { path: 'student', component: StudentComponent},
    { path: 'student/form', component: StudentFormComponent},
    { path: 'homeworks/getAll', component: HomeworksComponent},
    { path: 'homework/Edit/id', component: HomeworkFormComponent}
];
