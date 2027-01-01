# a1cooke.com

Plain static HTML, no build step. Edit the pages directly.

- `/` home, `/talks/`, `/puddlejumpers/`, `/freshtracks/`, `/support/`, `/privacy/`, `404.html`
- `css/site.css` is shared; each page has its own colours in `css/<page>.css` (`text.css` for privacy, support and 404)
- `js/site.js`: light/dark button, phone menu, the airport and run pickers
- `app-ads.txt`: the AdMob account's authorised seller line, for every game that lists this domain
- `CNAME` and `.nojekyll` are for GitHub Pages
- Fonts are self-hosted (Figtree and Bungee, OFL), so pages make no third-party requests

Preview: `python3 -m http.server 8080`

When a game starts collecting something new, update `privacy/index.html` and its date first.
At the App Store launch, replace "Coming soon to iPhone" in `puddlejumpers/index.html` with the store link.

Privacy and support are linked only from the game pages (and each other), and left out of the sitemap. Keep their addresses: the App Store listings link straight to them.
