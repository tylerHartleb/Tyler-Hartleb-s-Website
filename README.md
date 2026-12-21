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

AWS Amplify Gen 3 deploys `main` to [www.tylerhartleb.ca](https://www.tylerhartleb.ca)
from the `tyler-hartleb-website` app in `us-east-2`. The root domain uses
an HTTP 302 redirect to www. Route 53 manages the DNS records.

The build in `amplify.jsonc` publishes `dist/` and falls back to
`/index.html` for Vue Router. No AWS client configuration or backend
credentials are required. Check the [default deployment URL](https://tyler-hartleb-website.amplify.app)
to troubleshoot the build independently of the custom domain.
