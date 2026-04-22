import { NgFor } from '@angular/common';
import { Component , Input} from '@angular/core';

@Component({
  selector: 'app-page-list',
  imports: [NgFor],
  templateUrl: './page-list.html',
  styleUrl: './page-list.css',
})
export class PageList {
@Input() pages : { title: string; wordcount: string ; snippet: string ; pageid: string }[] = [];
}
