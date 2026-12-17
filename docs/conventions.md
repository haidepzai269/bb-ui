# UI conventions

## Close buttons

The "X" in a modal, dialog, or sheet is `<Button variant="ghost" size="icon-sm">`. Never add your own background classes such as `bg-secondary` or `bg-muted`; the ghost hover state is enough. `DialogContent` and `SheetContent` already render it.

## Texts

Components never hard-code user-facing text for screen readers or tooltips. They read it from `useUiLabels()` (`ui-labels.tsx`), so apps can translate it with `UiLabelsProvider`.

## Adding a component

Add it with the shadcn CLI (`components.json`, style `base-rhea`), then format it with `vp check --fix`. Import other components of the package with relative paths, not with the package name. Add a section for it in `apps/example`.

## Differences from stock shadcn

Check these when upgrading shadcn or re-adding a component with the CLI; the CLI overwrites them.

| Component          | Change                                                                                                                         |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------------ |
| `button`           | `secondary` keeps shadcn's `bg-secondary` token. `ghost` has no background until hover.                                        |
| `dialog`           | Moves with the on-screen keyboard (`keyboard-motion`), keeps clear of the safe area, and takes `closeLabel`.                   |
| `dropdown-menu`    | As wide as its widest item (8rem to 20rem) and takes `anchor`.                                                                 |
| `slider`           | Single value; `children` render inside the track (tick marks); takes `aria-label`.                                             |
| `item`             | `ItemGroup` marks its items as `listitem` and draws outline items as one hairline list.                                        |
| `field`            | `min-w-0` on the field group.                                                                                                  |
| `message-scroller` | Built on `@shadcn/react/message-scroller`, which is patched (`patches/`) and bundled into the build, so consumers get the fix. |

Not in shadcn at all: `message`, `bubble`, `trace`, `attachment`, `marker`, `message-scroller`, `code-block`, `ui-labels`.
