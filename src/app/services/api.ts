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

  getAll(){
     return this.http.get("https://hotelbooking.stepprojects.ge/api/Hotels/GetAll")
  }

  getHotelById(id : number){
    return this.http.get(`https://hotelbooking.stepprojects.ge/api/Hotels/GetHotel/${id}`)
  }

  getRoomById(id : number){
     return this.http.get(`https://hotelbooking.stepprojects.ge/api/Rooms/GetRoom/${id}`)
  }
  

  bookRoom(room : any){
    return this.http.post("https://hotelbooking.stepprojects.ge/api/Booking", room, {responseType : 'text'})
  }

}



