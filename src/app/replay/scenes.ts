/* The pictures on this home's GitHub page, files of this site, and the page's words in each language. Written
   by my-template's scripts/make-replay.py from the profile README; run it again rather than editing. */
export const replay = {
  "home": "Entheo Community",
  "langs": {
    "en": {
      "title": "Play it again",
      "button": "Play it again",
      "lede": "The pictures on the GitHub page of Entheo Community, each with a button that plays it from the start whenever you like.",
      "description": "The pictures on the GitHub page of Entheo Community, each with a button that plays it again.",
      "calm": "Your device asks for less motion, so every picture here shows finished and holds still, as it does on GitHub. That is on purpose: the buttons say so instead of playing.",
      "saidCalm": "Shown finished: your device asks for less motion, so the picture holds still.",
      "saidPlay": "Playing from the start.",
      "note": "Nothing on this page is fetched from elsewhere: every picture is a file of this site.",
      "noscript": "The buttons need the page's small script. Without it, reloading the page plays every picture again.",
      "saidLost": "The picture could not be fetched again. Reloading the page plays it from the start."
    }
  },
  "scenes": [
    {
      "name": {
        "en": "The banner"
      },
      "where": {
        "en": "at the top of the profile"
      },
      "how": {
        "en": "on GitHub it plays once, then again by itself every three minutes"
      },
      "alt": "Entheo Community's own mark, twelve green petals around a six-pointed star inside a red ring, comes together from puzzle pieces that slide in and click into place, beside the community's name and its own first sentence: Entheo Community is a nationwide fellowship of individuals for whom entheogens and nature immersion are part of a spiritual way of life. In its own words, from entheo.community.",
      "altLang": "en",
      "width": 1280,
      "height": 400,
      "light": "/assets/replay/banner-light.svg",
      "dark": "/assets/replay/banner-dark.svg"
    },
    {
      "name": {
        "en": "The constellation"
      },
      "where": {
        "en": "at the foot of the profile"
      },
      "how": {
        "en": "on GitHub it plays once"
      },
      "alt": "EntheoCommunity on GitHub as a constellation: small stars arrive one by one and join into a single constellation, in the community's leaf green and wine on a dark olive ground, beside the words Entheo Community's corner of GitHub, its own home is entheo.community.",
      "altLang": "en",
      "width": 1200,
      "height": 260,
      "light": "/assets/replay/banner.svg",
      "dark": null
    }
  ]
} as const;

export type Lang = keyof typeof replay.langs;
