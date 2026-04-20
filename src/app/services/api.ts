import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Api {


  constructor(private http: HttpClient){
    
  }


  login(user : any){
     return this.http.post("https://rentcar.stepprojects.ge/api/Users/login", user)
  }
  register(user : any){
     return this.http.post("https://rentcar.stepprojects.ge/api/Users/register", user)
  }
  

}



