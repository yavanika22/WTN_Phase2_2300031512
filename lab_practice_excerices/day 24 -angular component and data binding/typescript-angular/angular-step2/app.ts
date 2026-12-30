import { Component } from '@angular/core';
import { Header } from './header';
import { Footer } from './footer';
import { Home } from './home';
import { StudentComponent } from './student';
import { ParentComponent } from './parent';

@Component({
  selector: 'app-root',
  imports: [Header, Footer, Home, StudentComponent, ParentComponent],
  templateUrl: './app.html',
})
export class App {}
