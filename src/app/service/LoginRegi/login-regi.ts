import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class LoginRegi {
  
  constructor(private _http:HttpClient){}

  register(data:any){
    console.log("data from login regi service ");
    console.log(data);
    
    return this._http.post('http://localhost:8080/auth/register', data)
  }
}
