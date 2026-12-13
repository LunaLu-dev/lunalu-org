import {Component, OnInit} from '@angular/core';
import {NgOptimizedImage} from '@angular/common';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-socials',
  imports: [
    NgOptimizedImage
  ],
  templateUrl: './socials.component.html',
  styleUrl: './socials.component.css'
})

export class SocialsComponent implements OnInit {

  constructor(private route: ActivatedRoute) { }

  ngOnInit() {
    const lang = this.route.snapshot.paramMap.get('lang');
    this.setLang(lang);
    // @ts-ignore
    window.localStorage.setItem('lang', lang.toString());
  }
  // Old Link: https://only-fans.uk/LunaLu
  // New Old Link: https://only-fans.uk/lunaluplayz
  links: { name: string, url: string }[] = [
    {
      name: 'OnlyFans',
      url: 'https://cdn.lunalu.org/rick.mp4'
    },
    {
      name: 'Discord',
      url: 'https://discord.com/users/1098996480011944017'
    },
    {
      name: 'Twitch',
      url: 'https://www.twitch.tv/lunaluplayz'
    },
    {
      name: 'VRChat',
      url: 'https://vrchat.com/home/user/usr_19d6e456-23a6-41d4-8d0a-cf0ddd305e47'
    },
    {
      name: 'Reddit',
      url: 'https://www.reddit.com/user/LunaLu_04'
    },
    {
      name: 'GitHub',
      url: 'https://github.com/LunaLu-dev'
    },
    {
      name: 'YouTube',
      url: 'https://www.youtube.com/@Luna_Lu1'
    },
    {
      name: 'X',
      url: 'https://x.com/LunaLuplayz'
    },
    {
      name: 'Planet Minecraft',
      url: 'https://www.planetminecraft.com/member/_luna04_/'
    },
    {
      name: 'Pinterest',
      url: 'https://www.pinterest.co.uk/lunaplayz04/'
    },
    {
      name: 'Wishlist',
      url: 'https://wishlist.lunalu.org/'
    },
    {
      name: 'Steam',
      url: 'https://steamcommunity.com/id/_LunaLu_/'
    },
    {
      name: 'Spotify',
      url: 'https://open.spotify.com/user/31jo3k6nxhloleusg3tidy7ctimq?si=93424dcbf62e47ea'
    },
    {
      name: 'MyAnimeList',
      url: 'https://myanimelist.net/profile/LunaLuPlayz'
    },
    {
      name: 'BlueSky',
      url: 'https://bsky.app/profile/lunaluplayz.bsky.social'
    },
    {
      name: 'Playlist',
      url: 'https://music.apple.com/se/playlist/lunas-list/pl.u-leyl0k8SMB1L32z'
    },
    {
      name: 'Fluxer',
      url: 'https://web.fluxer.app/channels/@me'
    }
  ]

  async setLang(lang:any){

    const trans = await fetch(`/lang/socials/${lang}.json`);
    const data = await trans.json();

    for(let i = 0; i < data.length; i++){
      // @ts-ignore
      document.getElementById(i).innerHTML = data[i];
    }
  }


  linkClick(index: number) {

    window.open(this.links[index].url, '_blank');
  }

  linkClick_fluxer(index: number) {

    navigator.clipboard.writeText("Luna_Lu#7009");

    alert("Copied to clipboard");

    window.open(this.links[index].url, '_blank');
  }

  protected readonly window = window;
}
