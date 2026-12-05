import { Routes } from '@angular/router';
import { Page1 } from './pages/page1/page1';
import { Page2 } from './pages/page2/page2';
import { Page3 } from './pages/page3/page3';
import { Page4 } from './pages/page4/page4';
import { Home } from './home/home';



export const routes: Routes = [
    {
        path: '', component: Home,
        children: [
            { path: 'page1', component: Page1 },
            { path: 'page2', component: Page2 },
        ]
    },
    
    { path: 'page3', component: Page3 },
    { path: 'page4', component: Page4 }
];
