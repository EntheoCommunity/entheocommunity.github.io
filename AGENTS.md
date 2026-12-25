# For any AI helper working in this repository

This page is public, and it is written for anyone to read: the owner, a visitor, and any AI helper (Claude Code,
Codex, Copilot, or another) that is asked to work here. If you are a helper, read it before you change anything.

This repository is Entheo Community's small website on GitHub, set up by a member of the community. It is served by
GitHub Pages. It stays one quiet page that points to the community's own site, https://www.entheo.community/, and it
speaks for nobody. Never add anything about the community's practice, beliefs, law, safety or sourcing: link to its own
pages instead. Never change `ready` or `indexable` without the community's word.

## The owner decides

- The owner decides what this site says and what stays on it. You carry out what you are asked, and nothing more.
- Never write about the owner's life, work, beliefs or plans unless the owner gave you those words. If a section is
  empty, leave it empty. An empty section does not appear on the site, and that is by design.
- Never turn the site on for the owner. `ready` and `indexable` in `src/data/site.ts` change only when the owner asks.
- If you are unsure what the owner wants, say so and stop. Do not guess, and do not fill the gap.

## Change words only in `src/data`

- Every word and every setting lives in `src/data/`: `site.ts`, `work.ts` and `gallery.ts`. A change to what the site
  says is a change to those files and nothing else.
- Leave the pages, the components, the styles, the workflow and the scripts alone unless you are asked to change them
  by name. If a request seems to need it, say what you would change and why, before you change it.
- Pictures are files in `public/gallery/`. Never link a picture from another website.

## Never add these

- No tracking of any kind: no analytics, no pixels, no fingerprinting, no cookies. Local storage holds one
  thing and never more: whether L.E.X.I.'s drawer was left open (`src/lib/companion.ts`), or, once a visitor asks the
  site not to remember, that answer in its place. The cookie at the foot of every page (a drawing) lists it from
  `src/data/remembers.ts`; `python3 -I scripts/check-remembers.py .` must print ok. The pages say so.
  The calendar, the record and the reading room show the same drawer from `/lexi/`, which the build writes: a change to
  L.E.X.I. changes those sites too.
- No forms. The contact page is a list of links.
- No third-party scripts, fonts, pictures or frames. A visitor's browser asks this site for files and no other.
  Fonts are built in when the site is built. Icons come from the `lucide-react` package.
- No wallet connection, no custody, no checkout and no minting. The support panel shows the owner's own address and
  a button that copies it. That is all it will ever do.
- No new package without saying which one, why, and what it loads.

## Never ask for a secret

- Never ask anyone for a password, a sign-in code, a recovery code, a private key or a seed phrase. Not to help, not
  to check, not for any reason. Nothing in this repository needs one.
- If someone offers you one, do not read it back, do not store it and do not use it. Say plainly that it should be
  kept private, and that it should be changed if it was shown to anyone.
- Never read, print or commit a `.env` file, a key or a token.

## Run the build before you propose a change

```sh
npm ci
npm run lint
npm test
npm run build
python3 -I scripts/check-links.py
```

All five must pass. Say what you ran and what it printed. If something fails, say so: do not hide it and do not
switch a check off to make it pass. Stop a preview server when you are done with it.

## How a change is offered

- Work on a branch and open a pull request against `main`. A person merges it, with a merge commit. Do not merge your
  own work, do not force-push, and do not rewrite history.
- Delete nothing. If something should go, say so and let the owner decide.
- Say in the commit message that an AI helped, and which one. Run `sh scripts/install-hooks.sh` once per clone.
- Write plainly: short sentences, British spelling, no jargon. The owner should be able to read every line you wrote.

## This home's own rules for words (Entheo Community)

EntheoCommunity is a home on GitHub for Entheo Community, set up by a member, Christopher W (`drasticstatic`). Every helper here keeps to these, above anything else on this page:

1. **The community's own site is its front door:** <https://www.entheo.community/>. Point to it; never copy its pages.
2. **Only the community's own published words,** quoted exactly, with the page they come from. Nothing in the
   community's voice, nothing rounded up, nothing inferred. Name people only as the community's own pages name them.
3. **Nothing about any sacrament, practice or belief beyond the community's own public words, and no claim of any kind
   about health, law, safety, sourcing or outcomes.** For those, link to the community's own pages, never summarise them.
4. **Nothing private:** nothing from the community's own documents, gatherings, calls or messages; no email address,
   phone number or handle in any file.
5. **The mark** in `brand-assets/logo/` is the community's, used as it is: never redrawn, recoloured or cropped.
6. **The community decides what stays.** One word from it changes any page, takes the home over, or takes it down.
   `ready` and `indexable` on the front page change only on its word.
