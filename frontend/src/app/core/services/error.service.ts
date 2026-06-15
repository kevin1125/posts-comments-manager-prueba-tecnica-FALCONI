import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ErrorService {

  handle(error: any) {

    let message = 'Ocurrió un error inesperado';

    if (error?.error?.message) {
      message = error.error.message;
    }

    alert(message);

    console.error(error);
  }
}
