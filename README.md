<!-- readme-standard: 2026-11-02 -->
<div align="center">

<img src="assets/banner.svg" width="100%" alt="entheocommunity.github.io: an arch of stones in the community's leaf green and wine lights from both sides inward until its keystone is reached; one quiet page that points to entheo.community.">

# entheocommunity.github.io

*One quiet page that points to [entheo.community](https://www.entheo.community/), the community's own site. Set up by a member, and looked after by Christopher W (drasticstatic on GitHub).*

[![Site](https://img.shields.io/badge/Site-entheocommunity.github.io-853943?style=flat-square)](https://entheocommunity.github.io/)
![Looked after](https://img.shields.io/badge/Looked_after_by-a_member-721212?style=flat-square)
![Set up](https://img.shields.io/badge/Set_up-2026--12--15-384820?style=flat-square)
![For](https://img.shields.io/badge/For-Entheo_Community-64748b?style=flat-square)

<img src="assets/icons/map-pin.svg" width="16" height="16" alt=""> **You are here:** EntheoCommunity › `entheocommunity.github.io` · public · `main` is the working branch

</div>

## <img src="assets/icons/compass.svg" width="24" height="24" alt=""> TL;DR

1. <img src="assets/icons/sprout.svg" width="16" height="16" alt=""> **What this is.** A small website at [entheocommunity.github.io](https://entheocommunity.github.io/). Today it shows one quiet page: the community's name and its own mark, its own first sentence quoted word for word from [entheo.community](https://www.entheo.community/), one button to that site, and who set this up. It asks search engines not to list it.
2. <img src="assets/icons/users-round.svg" width="16" height="16" alt=""> **Who it is for.** Entheo Community. Christopher W ([@drasticstatic](https://github.com/drasticstatic)), a member of the community, set it up and looks after it. Nothing here speaks for Entheo Community, and the community decides what stays.
3. <img src="assets/icons/footprints.svg" width="16" height="16" alt=""> **Do this first.** Nothing. This page is the guide for the day someone wants to change it.

The community's own site is its front door, so this one stays small. Everything below is how the place works and who holds the keys. None of it needs doing.

## <img src="assets/icons/pencil-line.svg" width="24" height="24" alt=""> Change the words

Every word and every setting lives in one folder, [`src/data`](./src/data). Nothing else needs touching.

| To change | Open this file |
| --- | --- |
| The name, the line under it, the about paragraphs, what is offered, the contact links, the colours, the footer, the small words on buttons | [`src/data/site.ts`](./src/data/site.ts) |
| The questions page (`/faq/`): about this site, and Entheo Community in its own public words | [`src/data/faq.ts`](./src/data/faq.ts) |
| The handbook page (`/handbook/`): the deeper dives, quoted from the community's own handbook | [`src/data/handbook.ts`](./src/data/handbook.ts) |
| The Ask page (`/ask/`): its words and its standing answers | [`src/data/ask.ts`](./src/data/ask.ts) |
| The Ask page's first questions, each with an answer in the community's own quoted words, given at once with no model | [`src/data/kept.ts`](./src/data/kept.ts) |
| The day the community's pages were last read against every quotation here | [`src/data/read.ts`](./src/data/read.ts) |
| The Donate page (`/donate/`) and the window at the foot of every page, which show the same thing | [`src/data/give.ts`](./src/data/give.ts) |
| The *Play it again* page (`/replay/`): the moving pictures of the organisation's GitHub page, each with a button. Written by `my-template`'s `scripts/make-replay.py`; run it again, with `--files public/assets/replay`, when a banner changes | `src/app/replay/`, and the pictures in `public/assets/replay/` |
| The rooms in the navigation, and the Calendar (shown only when `calendarUrl` in `site.ts` is filled in) | [`src/data/nav.ts`](./src/data/nav.ts) |
| The list of work | [`src/data/work.ts`](./src/data/work.ts) |
| The list of pictures (the files themselves go in [`public/gallery/`](./public/gallery)) | [`src/data/gallery.ts`](./src/data/gallery.ts) |

Three settings in [`site.ts`](./src/data/site.ts) decide what the world sees:

| Switch | Today | What it does |
| --- | --- | --- |
| `ready` | `false` | While it is `false`, every address shows the one holding page. Change it to `true` and the real sections appear. |
| `indexable` | `false` | While it is `false`, search engines are told not to list the site. Change it to `true` when it should be found. |
| `supportAddress` and `supportNetwork` | empty | The support panel appears only when both are filled in: the owner's own address, and the network it is on, so nobody sends to the wrong one. While either is empty, the panel is not on the site at all. With both, it shows the address, the network and a button that copies the address. |

A section with nothing in it does not appear, so the site can be filled a little at a time.

**The examples.** In `site.ts`, `work.ts` and `gallery.ts`, each list holds an example whose lines start with two slashes (`//`). A line that starts with `//` is a note: it does not show on the site. To use an example, copy it, remove the two slashes at the start of each of its lines, and change the words between the quote marks.

**What is needed first.** A GitHub account, signed in, that is an owner of the [EntheoCommunity organisation](https://github.com/orgs/EntheoCommunity/people) (or that an owner has given write access to this repository). Without that, the pencil below is greyed out, or GitHub offers to make a copy instead of changing this one. An owner adds someone from **the organisation's people › Invite member**.

**In the browser, with the pencil.** No program to install:

1. Open the file on GitHub, for example [`src/data/site.ts`](./src/data/site.ts).
2. Press the pencil at the top right of the file (*Edit this file*).
3. Change the words between the quote marks. Leave the quote marks and the commas where they are.
4. Press **Commit changes…**, say in a few words what changed, and press **Commit changes** again.

**To add a picture:**

1. Make the picture about 2000 px on its long side, as a JPEG or WebP. For a quicker page, make a second copy about 800 px on its long side to use as its thumbnail. Give the files short names with no spaces, for example `harbour.jpg` and `harbour-thumb.jpg`.
2. Open [`public/gallery/`](./public/gallery), choose **Add file › Upload files**, drop the files in, and commit.
3. Open [`src/data/gallery.ts`](./src/data/gallery.ts) with the pencil, copy the example, remove its two slashes, and fill it in: `src` is `"/gallery/harbour.jpg"`, `thumb` is `"/gallery/harbour-thumb.jpg"`, and `width` and `height` are the full picture's size in pixels, so the grid keeps its shape. `alt` says what the picture shows, for someone who cannot see it.

Only put up a picture that is fine to stay public: see *Undo a change* below.

## <img src="assets/icons/eye.svg" width="24" height="24" alt=""> See it live

Every change to `main` starts a build. Open the [Actions](../../actions) tab to watch it. It takes about two minutes.

- **A green tick** means the change is live at [entheocommunity.github.io](https://entheocommunity.github.io/). If the old page still shows, refresh it.
- **A red cross** means the build stopped, usually over a missing quote mark or comma. Nothing breaks: the site that was live stays exactly as it was until a change builds cleanly.

## <img src="assets/icons/history.svg" width="24" height="24" alt=""> Undo a change

Nothing is ever lost. GitHub keeps every version of every file.

That cuts both ways. While this repository is public, anyone can read those earlier versions, and anyone can copy the repository. Words, a picture or an address that were published and then undone stay readable in the history, and making the repository private later does not take back copies already made. So put up only what is fine to stay public.

1. Open the file and press **History** at the top right.
2. Open the version from before the change, and copy the old words.
3. Go back to the file, press the pencil, put the old words back, and commit.

A helper with the repository on a computer can do the same with `git revert <commit>`. That adds a new change that undoes the old one, and erases nothing.

## <img src="assets/icons/key-round.svg" width="24" height="24" alt=""> Who owns this place

The EntheoCommunity organisation on GitHub, and everything in it, is Entheo Community's to own whenever it wants the keys. An owner can change anything, add or remove people, and delete all of it.

Christopher W ([@drasticstatic](https://github.com/drasticstatic)) set it up, with his helpers Alfred (Claude Code) and Littlebird. Today he is its only owner. Once the community holds the keys, he stays on as a second owner, a spare key, only if the community wants him to. He adds nothing about anyone to this site.

## <img src="assets/icons/user-round.svg" width="24" height="24" alt=""> Remove the second owner

Once the community holds the keys, the spare key can be taken back at any time, with no reason given and no hard
feelings.

1. Open [the organisation's people](https://github.com/orgs/EntheoCommunity/people).
2. Find `drasticstatic`, open the menu at the end of his row, and choose **Remove from organisation**.
3. Confirm. His helpers work under his account, so there is one name to remove.
4. To be thorough, open the organisation's **Settings › GitHub Apps** and remove any app that is not wanted.

GitHub keeps at least one owner on an organisation, so the last owner cannot be removed by mistake.

## <img src="assets/icons/trash-2.svg" width="24" height="24" alt=""> Take it all down

Three ways, from the lightest to the most final. Each needs only an owner.

1. **Take the site off the web and keep the files.** Two steps, in this order, because the next change to `main` would otherwise publish the site again:
   1. Stop the publishing. Open the [Actions](../../actions) tab, choose **Deploy to GitHub Pages** on the left, open the **…** menu at the top right, and choose **Disable workflow**.
   2. Open **Settings › Pages**, open the menu beside the live address, and choose **Unpublish site**.

   Or, in one step: **Settings › General**, down to the *Danger Zone*, **Change visibility › Make private**. On GitHub's free plan a private repository has no site, so the site comes down with it, and the files are then seen only by the people in the organisation. To bring the site back later, enable the workflow again (or make the repository public again) and run it from the Actions tab.
2. **Delete this repository.** **Settings › General**, down to the *Danger Zone*, **Delete this repository**. The site goes with it.
3. **Delete the whole organisation.** [The organisation's settings](https://github.com/organizations/EntheoCommunity/settings/profile), down to the *Danger zone*, **Delete this organisation**. Every repository in it goes too.

## <img src="assets/icons/eye.svg" width="24" height="24" alt=""> The Ask page: one box that searches and asks

**Search, always.** As a visitor types, the page searches this site in the visitor's own browser. The build writes the
index (`scripts/build-search.mjs`, with [Pagefind](https://pagefind.app)) into `out/pagefind/`: one record for each
question, each of the handbook's deeper dives, each section note and each page (`src/lib/records.ts`). A result opens
the very answer. The index covers this site only. The community's own site and the calendar are linked, not indexed.

**Ask, when the helper is there.** L.E.X.I. is the helper (a working name, and the community's to change; its service is
the `ask-desk` repository). A question takes these steps, in order:

1. A fixed guard (`src/lib/guard.ts`) runs in the page. A crisis, a dose, getting sacrament, a medical matter or the
   law gets the standing answer in `src/data/ask.ts`, and a crisis gets it while the person is still typing.
2. "What is Entheo Community?" gets one fixed answer at once, in the community's own words.
3. When `NEXT_PUBLIC_ASK_ENDPOINT` is set to an https address for the build (it is, since Dec 19, 2026), any other
   question goes there, with up to three earlier questions from the same tab.
4. When the service cannot answer (its limit, a time-out, no connection), the page says so in one line, and the search
   results stay.

Without the setting, the page is a search and nothing typed there leaves it. A link such as `/ask/?q=assembly` fills
the box and searches. It never asks by itself.

**On every other page** L.E.X.I. rests in the corner as a small bud (`src/components/Companion.tsx`). Pressed, it opens the
same box in a panel, or in a drawer on a phone. Made small with a question in it, it holds that question and says when the
answer has come. It opens by itself only on a wide screen where the visitor left it open. The bud is drawn for this site
and is not the community's mark. Its look and the Ask page's are part of the one global sheet (`src/app/globals.css`
imports them): a component must not import its own, or the order of the style layers turns round and pages lose their layout.

**On this home's other sites** (the calendar, the record and the reading room) the same corner rests on every page. They are
sites of their own at this same address, so `scripts/build-corner.mjs` writes the companion for them, from the same
components, into `out/lexi/`: `lexi.js`, `lexi.css`, `bud.svg`, and `corner.txt`, the markup a page carries. A change here
reaches all of them once it is published. A site puts `lexi.css` in its head, the markup and `lexi.js` at the end of its
body, and gives `#lexi` its own colours (the names are at the top of `src/corner/corner.css`). There the search says "the
front site" where it says "this site" here, because that is what it searches. The bundler is the webpack inside Next.js, so
no package was added; if a later Next.js drops it, the build stops and says so. Keep the names of these files: other sites
point at them.

**When a model is retired.** L.E.X.I. runs on free models, and a provider can withdraw one. The page then says that L.E.X.I.
could not answer, and links to this repository's issues. The fix is in `ask-desk`, `SUSTAINABILITY.md`.

## <img src="assets/icons/shield-check.svg" width="24" height="24" alt=""> What it never does

- No forms, no sign-in, no cookies, no analytics and no trackers. One word is kept on the visitor's own device: whether L.E.X.I. was left open. With the Global Privacy Control signal, not even that.
- A visitor's browser asks this site for its files and asks no other site for anything. The fonts are built in when the site is built, the icons are part of the code, and no picture is loaded from elsewhere.
- The contact page is a list of links.
- The support panel shows an address and copies it. It does not connect to a wallet, hold anything, take a payment or mint anything.

## <img src="assets/icons/layers.svg" width="24" height="24" alt=""> How it is built

For a helper, or for the curious. Next.js 16, React 19, Tailwind 4, TypeScript and Pagefind, written out as plain files and served by GitHub Pages.

```sh
npm ci                              # install, exactly as package-lock.json says
npm run lint
npm test                            # the Ask page's logic, with no browser and no network
npm run build                       # writes the site to out/, the search index to out/pagefind/, L.E.X.I.'s corner to out/lexi/
python3 -I scripts/check-links.py   # every link and file in out/ resolves; nothing loads from, redirects to or posts to elsewhere
```

| Path | What it holds |
| --- | --- |
| [`src/data/`](./src/data) | Every word and setting |
| [`src/app/`](./src/app) | The pages: `/`, `/about/`, `/work/`, `/contact/` and the page for a wrong address |
| [`src/components/`](./src/components) | The holding page, the sections, the picture grid and viewer, the support panel |
| [`src/app/globals.css`](./src/app/globals.css) | The look. Every colour is mixed from the six values in `site.ts`, for light and dark |
| [`scripts/build-search.mjs`](./scripts/build-search.mjs) | The search index, written after the build. It stops the build if a result would lead nowhere |
| [`tests/`](./tests) | The tests of the Ask page's logic |
| [`scripts/check-links.py`](./scripts/check-links.py) | The link check, in plain Python |
| [`.github/workflows/deploy.yml`](./.github/workflows/deploy.yml) | Builds and publishes on every change to `main` |
| [`AGENTS.md`](./AGENTS.md) | How any AI helper behaves here |

The picture viewer works from the keyboard: Escape closes it, the left and right arrows step through, Home and End go to the first and last, and closing it puts the keyboard back on the picture last shown. On a touch screen, swipe left or right. A screen reader hears the count, title and caption at each step. The grid loads each thumbnail only as it comes into view, and the full picture only when it is opened.

## <img src="assets/icons/git-pull-request.svg" width="24" height="24" alt=""> Suggest a change

Noticed something? Open an [issue](../../issues) or a pull request against `main`. Christopher reads them, the owner decides, and a person with the role merges with a merge commit, never a squash. Not on GitHub? Tell Christopher in your own words. Commit subjects start with one gitmoji ([GITMOJI.md](https://github.com/drasticstatic/my-template/blob/main/GITMOJI.md)); run `sh scripts/install-hooks.sh` once per clone.

<sub>The front door follows the living [README standard](https://github.com/drasticstatic/my-template/blob/main/README-STANDARD.md). No licence has been chosen for this repository: that is its owner's to decide. Icons: Lucide (ISC). Kept ready by the drasticstatic lab.</sub>
