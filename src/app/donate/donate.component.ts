import { Component, OnInit } from '@angular/core';
import {NgOptimizedImage} from '@angular/common';
import { ActivatedRoute } from '@angular/router';


@Component({
  selector: 'app-donate',
  imports: [
    NgOptimizedImage
  ],
  templateUrl: './donate.component.html',
  styleUrl: './donate.component.css'
})
export class DonateComponent implements OnInit {

  btn_PP = "";
  btn_RV = "";
  btn_SW = "";
  btn_WL = "";

  constructor(private route: ActivatedRoute) { }

  ngOnInit(): void {
    const lang = this.route.snapshot.paramMap.get('lang');
    this.setLang(lang);
    if (lang && lang !== "" && lang !== null){
      window.localStorage.setItem('lang', lang.toString());
    }

    if (window.localStorage.getItem('lang') === "null"){
      window.localStorage.setItem('lang', "en");
      window.location.pathname = "/en/donate";
    }
  }
  links: { name: string, url: string }[] = [
    {
      name: 'PayPal',
      url: 'https://paypal.me/lunalu04'
    },
    {
      name: 'Revolut',
      url: 'https://pay.lunalu.org'
    },
    {
      name: 'Swish',
      url: 'https://app.swish.nu/1/p/sw/?sw=0723150770&msg=&edit=msg&src=qr'
    },
    {
      name: 'Wishlist',
      url: 'https://wishlist.lunalu.org'
    }
  ]


  linkClick(index: number) {

    window.open(this.links[index].url, '_blank');
  }

  async setLang(lang:any){

    const trans = await fetch(`/lang/donate/${lang}.json`);
    const data = await trans.json();

    this.btn_PP = data[0];
    this.btn_RV = data[1];
    this.btn_SW = data[2];
    this.btn_WL = data[3];
  }

  protected readonly window = window;
}
