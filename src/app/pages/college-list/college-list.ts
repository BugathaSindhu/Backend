import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { MatCardModule } from '@angular/material/card';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';

import { colleges } from '../../data/colleges';

@Component({
  selector: 'app-college-list',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatCardModule,
    MatInputModule,
    MatButtonModule
  ],
  templateUrl: './college-list.html',
  styleUrls: ['./college-list.css']
})
export class CollegeList {

  searchText = '';
  colleges = colleges;

  constructor(private router: Router) {}

  get filteredColleges() {
    return this.colleges.filter(college =>
      college.name.toLowerCase().includes(this.searchText.toLowerCase())
    );
  }

  openCollege(id: number) {
    this.router.navigate(['/college', id]);
  }
}
