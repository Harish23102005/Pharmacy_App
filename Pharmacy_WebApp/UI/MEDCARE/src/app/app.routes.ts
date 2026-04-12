import { Routes } from '@angular/router';
import { authGuard, adminGuard } from './guards/auth.guard';
import { LoginComponent } from './components/login/login.component';
import { SignupComponent } from './components/signup/signup.component';
import { LayoutComponent } from './components/layout/layout.component';
import { HomeComponent } from './components/home/home.component';
import { OrdersComponent } from './components/orders/orders.component';
import { AdminComponent } from './components/admin/admin.component';
import { PrescriptionsComponent } from './components/prescriptions/prescriptions.component';
import { ProductDetailsComponent } from './components/product-details/product-details.component';

export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: 'signup', component: SignupComponent },
  { 
    path: '', 
    component: LayoutComponent,
    children: [
      { path: '', redirectTo: 'home', pathMatch: 'full' },
      { path: 'home', component: HomeComponent },
      { path: 'product/:id', component: ProductDetailsComponent },
      { path: 'orders', component: OrdersComponent, canActivate: [authGuard] },
      { path: 'prescriptions', component: PrescriptionsComponent, canActivate: [authGuard] },
      { path: 'admin/products', component: AdminComponent, canActivate: [adminGuard] },
      { path: 'admin/categories', component: AdminComponent, canActivate: [adminGuard] },
      { path: 'admin/orders', component: AdminComponent, canActivate: [adminGuard] },
      { path: 'admin/deliveries', component: AdminComponent, canActivate: [adminGuard] },
      { path: 'admin/prescriptions', component: AdminComponent, canActivate: [adminGuard] },
    ]
  },
  { path: '**', redirectTo: 'home' }
];
