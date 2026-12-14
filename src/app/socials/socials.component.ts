import {Component, OnInit} from '@angular/core';
import {NgOptimizedImage} from '@angular/common';
import {ActivatedRoute} from '@angular/router';

@Component({
  selector: 'app-socials',
  imports: [
    NgOptimizedImage
  ],
  templateUrl: './socials.component.html',
  styleUrl: './socials.component.css'
})

export class SocialsComponent implements OnInit {

  OnlyFans = "";
  Discord = "";
  Twitch = "";
  VRChat = "";
  Reddit = "";
  GitHub = "";
  YouTube = "";
  Twitter = "";
  Planet_Minecraft = "";
  Pinterest = "";
  Wishlist = "";
  Steam = "";
  Spotify = "";
  mal = "";
  bsky = "";
  Music = "";
  Fluxer = "";
  Email = "";

  constructor(private route: ActivatedRoute) {
  }

  ngOnInit() {
    const lang = this.route.snapshot.paramMap.get('lang');
    this.setLang(lang);
    if (lang && lang !== "" && lang !== null){
      window.localStorage.setItem('lang', lang.toString());
    }
    if (lang == "" && lang == null && lang == undefined){
      window.localStorage.setItem('lang', "en");
      window.location.pathname = "/en/socials";
    }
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

  async setLang(lang: any) {

    const trans = await fetch(`/lang/socials/${lang}.json`);
    const data = await trans.json();

    this.OnlyFans = data[0];
    this.Discord = data[1];
    this.Twitch = data[2];
    this.VRChat = data[3];
    this.Reddit = data[4];
    this.GitHub = data[5];
    this.YouTube = data[6];
    this.Twitter = data[7];
    this.Planet_Minecraft = data[8];
    this.Pinterest = data[9];
    this.Wishlist = data[10];
    this.Steam = data[11];
    this.Spotify = data[12];
    this.mal = data[13];
    this.bsky = data[14];
    this.Music = data[15];
    this.Fluxer = data[16];
    this.Email = data[17];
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
