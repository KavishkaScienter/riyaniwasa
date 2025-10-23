import { Component } from '@angular/core';

@Component({
  selector: 'app-homepage',
  standalone: true,
  templateUrl: './homepage.component.html',
  styleUrls: ['./homepage.component.scss']
})
export class HomepageComponent {

  onSearch() {
    // This can be expanded to trigger API or route navigation
    console.log('Search initiated!');
  }

}
