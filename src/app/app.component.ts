import {Component, OnInit} from '@angular/core';
import {ActivatedRoute, RouterLink, RouterOutlet} from '@angular/router';
import {NgOptimizedImage} from '@angular/common';
import {FooterComponent} from './footer/footer.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, NgOptimizedImage, FooterComponent, RouterLink],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements OnInit {

  constructor(private route: ActivatedRoute) { }
  title = 'lunalu-org';

  imagePath: string = `/luna_300x300.webp`;

  imgWidth: number = 300;
  imgHeight: number = 300;

  langf: any = "";

  ngOnInit(): void {
    this.setImgDim();
    window.addEventListener('resize', () => this.setImgDim());
    this.langf = this.route.snapshot.paramMap.get('lang');
    console.log(window.location.pathname);
  }

  private setImgDim() {
    const width = window.innerWidth;

    //Mobile View
    if (width < 600) {
      this.imagePath = `/assets/luna_200x200.webp`;
      this.imgWidth = 200;
      this.imgHeight = 200;
    } else {//Desktop View
      this.imagePath = `/assets/luna_300x300.webp`;
      this.imgWidth = 300;
      this.imgHeight = 300;
    }
  }
}
