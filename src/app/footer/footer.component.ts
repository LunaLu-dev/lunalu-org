import {Component, OnInit} from '@angular/core';

@Component({
  selector: 'app-footer',
  imports: [],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.css'
})
export class FooterComponent implements OnInit {

  wai_text = "";
  ai_text = "";
  ai2_text = "";
  ai3_text = "";

  ngOnInit() {
    this.setLang();
    console.log("Footer Update");
  }

  async setLang() {
    const known_paths = [
      "donate",
      "main-menu",
      "nsfw",
      "socials",
      "pronouns"
    ]

    let lang = window.location.pathname.split("/")[1];
    if (known_paths.includes(lang) || lang == null || lang == "/" || lang == "") {
      lang = "en";
    }
    const trans = await fetch(`/lang/footer/${lang}.json`);
    const footer_data = await trans.json();
    this.wai_text = footer_data[0];
    this.ai_text = footer_data[1];
    this.ai2_text = footer_data[2];
    this.ai3_text = footer_data[3];
  }

}
