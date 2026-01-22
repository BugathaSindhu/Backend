import { Component } from '@angular/core';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';

import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatListModule } from '@angular/material/list';

import { colleges } from '../../data/colleges';

@Component({
  selector: 'app-college-detail',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatCardModule,
    MatButtonModule,
    MatListModule
  ],
  templateUrl: './college-detail.html',
  styleUrls: ['./college-detail.css']
})
export class CollegeDetail{
  college: any;

  constructor(private route: ActivatedRoute) {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.college = colleges.find(c => c.id === id);
  }
}
