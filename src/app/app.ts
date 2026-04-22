import { Component, signal } from '@angular/core';
// import { RouterOutlet } from '@angular/router';
// import { RouterOutlet } from '@angular/router';
import { SearchBar } from './search-bar/search-bar';
import { PageList } from './page-list/page-list';
import { Wikipedia } from './wikipedia';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [ SearchBar ,PageList ,NgIf],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('wikipediasearch');

  pages: { title: string; wordcount: string; snippet: string ; pageid: string }[] = [];

  constructor(private wikipedia: Wikipedia) {

  }

  onSearchSubmitted(term: string) {
    this.wikipedia.search(term).subscribe((response : any) => {
      this.pages = response.query?.search || [];
    });
  }

}
