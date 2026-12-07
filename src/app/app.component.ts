import { Component, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {

  @ViewChild('LoginForm') LoginForm! : NgForm
  title = 'Forms';


  onLogin(eve: Event){
    console.log(this.LoginForm)
   
  }

}
