import { Component, OnInit } from '@angular/core';
import {NgOptimizedImage} from '@angular/common';
import {ActivatedRoute} from '@angular/router';

@Component({
  selector: 'app-pronouns',
  imports: [
    NgOptimizedImage
  ],
  templateUrl: './pronouns.component.html',
  styleUrl: './pronouns.component.css'
})
export class PronounsComponent implements OnInit{
  today:Date = new Date();
  time: string = "00:00:00 AM";
  current_time:string = "";
  current_age:string = "";
  origin:string = "";
  pronounce:string = "";
  more_about_me:string = "";
  spectrum:string = "";
  attraction:string = "";

  constructor(private route: ActivatedRoute) { }

  ngOnInit() {
    const lang = this.route.snapshot.paramMap.get('lang');
    this.setLang(lang);
    if (lang && lang !== "" && lang !== null){
      window.localStorage.setItem('lang', lang.toString());
    }
    if (lang == "" && lang == null && lang == undefined){
      window.localStorage.setItem('lang', "en");
      window.location.pathname = "/en/pronouns";
    }
    this.setTime();
  }

  setTime(): void {
    setInterval(() => {
      this.today = new Date();
      this.time = this.today.toLocaleTimeString("en-US", {hour: "2-digit", minute: "2-digit", second: "2-digit", timeZone: "Europe/Stockholm"});
    }, 1000);
  }

  async setLang(lang:any){

    const trans = await fetch(`/lang/pronouns/${lang}.json`);
    const data = await trans.json();

    this.current_time = data[0];
    this.current_age = data[1];
    this.origin = data[2];
    this.pronounce = data[3];
    this.more_about_me = data[4];
    this.spectrum = data[5];
    this.attraction = data[6];
  }

  links: {name: string, url: string}[] = [
    {
      name: 'Personality Test',
      url: 'https://www.16personalities.com/profiles/infp-t/o/dhjxp3rqw'
    },
    {
      name: 'Spectrum',
      url: 'https://spectrum.avris.it/AjXK'
    },
    {
      name: 'Attraction Layer Cake',
      url: 'https://cake.avris.it/pB5'
    }
  ]

  linkClick(index: number) {

    window.open(this.links[index].url, '_blank');
  }
  born:Date = new Date(2004, 4, 24);
  age:number = this.today.getFullYear() - this.born.getFullYear()
  protected readonly window = window;
}
