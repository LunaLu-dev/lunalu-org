import { Component, OnInit } from '@angular/core';
import {ActivatedRoute, RouterLink} from '@angular/router';

@Component({
  selector: 'app-main-menu',
  imports: [
    RouterLink
  ],
  templateUrl: './main-menu.component.html',
  styleUrl: './main-menu.component.css'
})
export class MainMenuComponent implements OnInit {

  btn_soc:string = "";
  btn_pro:string = "";
  langf:string = "";

  constructor(private route: ActivatedRoute) { }

  ngOnInit() {
    const lang = this.route.snapshot.paramMap.get('lang');
    this.setLang(lang);
    if (lang && lang !== "" && lang !== null){
      this.langf = lang;
      window.localStorage.setItem('lang', lang.toString());
    }
    if (lang == "" && lang == null && lang == undefined){
      window.localStorage.setItem('lang', "en");
      this.langf = "en";
      window.location.pathname = "/en";
    }
  }

  async setLang(lang:any){

    const trans = await fetch(`/lang/main-menu/${lang}.json`);
    const data = await trans.json();

    this.btn_soc = data[0];
    this.btn_pro = data[1];



  }

}
