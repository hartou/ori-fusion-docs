# Ori Fusion documentation

The documentation of [Ori Fusion](https://github.com/hartou/ori-fusion-releases), for the people who use it. Each page is a Markdown file in [docs](docs), and [Docusaurus](https://docusaurus.io) makes a website of them.

## Change a page

Edit its file in `docs`. A new page also goes in `sidebars.ts`.

- All pictures are in [images](images). Show one with `![What it shows](../../images/name.png)`, so that it also works on GitHub.
- Write for people who do not write code. Use the words of the menus and buttons, in **bold**.
- Follow the steps yourself, from the first to the last, before you publish them.
- Say which version of Ori Fusion a page needs when it is about something new.

## See the website

Needs Node.js 20 or later.

```sh
npm ci
npm start       # shows changes at once
npm run check   # what has to pass: types, and a build that finds broken links
```

To put it online, build with its address: `SITE_URL`, such as `https://docs.example.com`, and `BASE_URL` when it is not at the top of that address.

© 2026 Ireti Technologies, Inc.
