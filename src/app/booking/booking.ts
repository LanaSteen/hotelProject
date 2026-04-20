import { ChangeDetectorRef, Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Api } from '../services/api';
import { Room } from '../models/hotel';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-booking',
  imports: [FormsModule],
  templateUrl: './booking.html',
  styleUrl: './booking.scss',
})
export class Booking {
  constructor(private router : ActivatedRoute, private cdr : ChangeDetectorRef, private api : Api) {
       this.router.queryParams.subscribe(data => {
        this.roomId = data['id']
       })
  }


   ngOnInit(){
    console.log(this.roomId);
    this.api.getRoomById(this.roomId).subscribe({
      next : (res : any) => {
        console.log(res);
        this.room = res;
        this.cdr.detectChanges();
      },
      error : (er) => alert(er.message)

    })
  }


  room : Room = new Room();
  roomId : number = 0

  book(form : any){
     
    let obj = {
       roomID : this.roomId,
       totalPrice : this.room.pricePerNight * 1,
       isConfirmed : true,
       ...form.value
    }

    this.api.bookRoom(obj).subscribe({
        next : (resp : any) => {
            console.log(resp);
            alert(resp);
            localStorage.setItem("bookingId", resp.split(" ")[5])
            
        },
        error : er => alert(er.message)
    })
  }


}


// Booking retrieved successfully. Booking Id 19055
