# Tyler-Hartleb-personal-website

This is my personal website designed to showcase my projects and skills.

## Recommended IDE Setup

[VSCode](https://code.visualstudio.com/) + [Volar](https://marketplace.visualstudio.com/items?itemName=johnsoncodehk.volar) (and disable Vetur).

## Project Setup

Use Node.js 24 to match AWS Amplify Gen 3.

```sh
npm ci
```

### Compile and Hot-Reload for Development

```sh
npm run dev
```

### Compile and Minify for Production

```sh
npm run build
```

### Lint with [ESLint](https://eslint.org/)

```sh
npm run lint
```

## Deployment

Connect the GitHub repository to AWS Amplify Gen 3 as a static app with
`main` as the production branch. The build in `amplify.jsonc` publishes
`dist/` and falls back to `/index.html` for Vue Router. The site needs
no AWS client configuration or backend credentials.

Before transferring the domain, verify the generated deployment URL,
including the résumé link, and compare redirects with the existing host.
