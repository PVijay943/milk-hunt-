import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { DelarService } from '../service/delar.service';

@Component({
  selector: 'app-delars',
  templateUrl: './delars.component.html',
  styleUrl: './delars.component.css'
})
export class DelarsComponent {
  dealer: any;

  constructor(private route: ActivatedRoute, private service: DelarService) {}

  ngDoCheck() {
    const dealerId = this.route.snapshot.paramMap.get('id');
    this.dealer = this.service.getDealerById(Number(dealerId));
  }

}
