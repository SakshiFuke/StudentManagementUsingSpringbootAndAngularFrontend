import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule,FormsModule,CommonModule,RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login implements OnInit{

  loginform!:FormGroup
  constructor(private fb:FormBuilder){}
  ngOnInit(): void {
    console.log("login page");

    this.loginform=this.fb.group({
      username: new FormControl('',[Validators.required,Validators.minLength(5)]),
      password: new FormControl('',[Validators.required,Validators.minLength(6)]),
    })
  }
loginSubmit(){
  console.log("login form");
  console.log(this.loginform.valid);
  if(this.loginform.valid){
    console.log("data: ",this.loginform.value);
    alert("login successfull.....")
  }
  else{
    alert("login failed...")
  }
}
}
