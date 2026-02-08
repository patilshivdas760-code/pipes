import { Component, OnInit } from '@angular/core';
import { Ifilter } from '../../model/filter';
import { usersarr } from '../../const/filter';

@Component({
  selector: 'app-filter',
  templateUrl: './filter.component.html',
  styleUrls: ['./filter.component.scss'],
})
export class FilterComponent implements OnInit {
  filterarr: Ifilter[] = usersarr;

  searchval: string = '';


  number : number = 12345
  

  constructor() {}

  ngOnInit(): void {}
}
