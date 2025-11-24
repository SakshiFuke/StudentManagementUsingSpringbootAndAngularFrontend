import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { LoginRegi } from '../../../service/LoginRegi/login-regi';
import { error } from 'console';

@Component({
  selector: 'app-register',
  imports: [FormsModule,ReactiveFormsModule,CommonModule,RouterLink],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register implements OnInit{
  registerForm!:FormGroup
  constructor(private fb:FormBuilder, private loginRegiservice:LoginRegi){}
  ngOnInit(): void {
    console.log("register page");

    this.registerForm=this.fb.group({
      username: new FormControl('',[Validators.required,Validators.minLength(5)]),
      password: new FormControl('',[Validators.required,Validators.minLength(6)]),
    })
  }
  registerSubmit(){
    console.log(this.registerForm.value);
    
  if(this.registerForm.valid){
    this.loginRegiservice.register(this.registerForm.value).subscribe((data:any)=>{
      console.log(data);
      
    }, (error:any)=>{
      alert("server side error...")
        console.log(error);
        
      
    })
  }
  }
}
