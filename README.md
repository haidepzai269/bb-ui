# bb-ui

PP Techs UI kit: [shadcn](https://ui.shadcn.com) components on [Base UI](https://base-ui.com) (style `base-rhea`), the theme tokens, and chat blocks (message, bubble, trace, attachment, code block, message scroller). Published as `@pp-techs/bb-ui` on GitHub Packages.

- `packages/ui`: the package.
- `apps/example`: a web app that shows every component and block. Run it with `vp run dev`.
- `docs/`: guides for using, theming and contributing; start at [docs/README.md](docs/README.md).
- `skills/bb-ui`: an agent skill with the integration steps and UI rules.

## Use it in an app

1. Point the scope at GitHub Packages and give it a token that can read packages, in the app's `.npmrc`:

   ```ini
   @pp-techs:registry=https://npm.pkg.github.com
   //npm.pkg.github.com/:_authToken=${NODE_AUTH_TOKEN}
   ```

2. Install it with the peer dependencies it needs (React 19 and Tailwind CSS 4):

   ```bash
   vp add @pp-techs/bb-ui
   ```

3. Load the theme and let Tailwind see the component classes. In the app's main CSS file:

   ```css
   @import "@pp-techs/bb-ui/globals.css";
   ```

4. Import components one by one:

   ```tsx
   import { Button } from "@pp-techs/bb-ui/components/button";
   ```

Texts the components render themselves (close, copy, loading…) default to English. Wrap the app in `UiLabelsProvider` from `@pp-techs/bb-ui/components/ui-labels` to translate them.

## Work on it

```bash
vp install
vp run dev      # the example app
vp check        # format, lint, type check
vp run build    # build every package and app
```

Add a changeset (`vp run changeset`) for each change a consumer can notice. See [docs/releasing.md](docs/releasing.md).
