import { Component } from '@angular/core';

@Component({
  selector: 'my-app',
  templateUrl: './app.component.html',
  styleUrls: [ './app.component.scss' ]
})
export class AppComponent  {
  clickMessage = '';

  onClickMe() {
    this.clickMessage = 'hello tu nombre aqui!';
  }	

  updateField(event): void {
    console.log('Field is updated! ', event.target.value);
    
  }

  updateField2(event): void {
    console.log(`The user pressed: ${event.key}`);
  }

  updateField3(event): void {
    if (event.key === 'Enter') {
      console.log('The user pressed enter in the text field.capturo ', event.target.value);
    }
  }

   updateField4(event: KeyboardEvent): void {
    const entrada = event.target as HTMLInputElement;
    console.log('The user pressed enter in the text field.', entrada.value );
  }
  
}
