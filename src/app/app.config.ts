import { ApplicationConfig, provideBrowserGlobalErrorListeners, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { HashLocationStrategy, LocationStrategy } from '@angular/common';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    
    // Para usar rutas con hash (ejemplo: http://localhost:4200/#/dragonball-super) 
    // en lugar de rutas sin hash (ejemplo: http://localhost:4200/dragonball-super)  
    //y no de error 404 al recargar la página o acceder directamente a una ruta específica en producción
    {
      provide: LocationStrategy,
      useClass: HashLocationStrategy
    }

  ]
};
