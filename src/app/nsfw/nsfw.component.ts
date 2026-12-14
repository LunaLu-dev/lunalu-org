import { Component } from '@angular/core';
import {NgOptimizedImage} from '@angular/common';
import {ActivatedRoute} from '@angular/router';

@Component({
  selector: 'app-nsfw',
  imports: [
    NgOptimizedImage,
  ],
  templateUrl: './nsfw.component.html',
  styleUrl: './nsfw.component.css'


})
export class NsfwComponent {

  btn_OF:string = "";
  btn_BD:string = "";
  btn_NW:string = "";

  constructor(private route: ActivatedRoute) { }

  ngOnInit() {
    const lang = this.route.snapshot.paramMap.get('lang');
    this.setLang(lang);
    if (lang && lang !== "" && lang !== null){
      window.localStorage.setItem('lang', lang.toString());
    }
    if (lang == "" && lang == null && lang == undefined){
      window.localStorage.setItem('lang', "en");
      window.location.pathname = "/en/nsfw";
    }
  }

  links: { name: string, url: string }[] = [
    {
      name: 'Real OnlyFans',
      url: 'https://onlyfans.com/lunalunsfw'
    },
    {
      name: 'BDSM',
      url: 'https://www.bdsmtest.org/r/jgeqMMPW'
    },
    {
      name: 'NSFW Wishlist',
      url: 'https://wishlist.lunalu.org/category/nsfw'
    }
  ]

  linkClick(index:number){
    window.open(this.links[index].url, '_blank');
  }

  async setLang(lang:any){

    const trans = await fetch(`/lang/nsfw/${lang}.json`);
    const data = await trans.json();

    this.btn_OF = data[0];
    this.btn_BD = data[1];
    this.btn_NW = data[2];
  }

  protected readonly window = window;
}
