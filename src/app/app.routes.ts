import { Routes } from '@angular/router';
import{ CounterPageComponent } from './pages/counter/counter.component';
import { SecondComponent } from './pages/second/second.component';
import { DragonballPageComponent } from './pages/dragonball-page/dragonball-page.component';
import { DragonballSuperPagecomponent } from './pages/dragonball-super/dragonball-super-page.component';

export const routes: Routes = [

    {
        path: '',
        component: CounterPageComponent

    },

    {
        path: 'second',
        component: SecondComponent
    },

    {
        path: 'dragonball',
        component: DragonballPageComponent
    },

    {
    path:'dragonballSuper',
    component:DragonballSuperPagecomponent
    },

    {
        path: '**',
        redirectTo: ''
    }

];
