# Differences from stock shadcn

Check this before re-adding a component with the shadcn CLI, which overwrites these changes, and when upgrading shadcn.

## Changed

| Component                                              | Change                                                                                                                                                                             |
| ------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `button`                                               | `secondary` is shadcn's own (`bg-secondary`). `ghost` has no background until hover.                                                                                               |
| `dialog`, `sheet`                                      | Corner close button is `ghost` with no background class. `DialogContent` follows the on-screen keyboard (`keyboard-motion`), keeps clear of the safe area, and takes `closeLabel`. |
| `dropdown-menu`                                        | As wide as its widest item (8rem to 20rem, at least its trigger) and takes `anchor`.                                                                                               |
| `slider`                                               | Single value; `children` render inside the track (tick marks); takes `aria-label`.                                                                                                 |
| `item`                                                 | `ItemGroup` marks its items as `listitem` and draws outline items as one hairline list.                                                                                            |
| `field`                                                | `min-w-0` on the field group.                                                                                                                                                      |
| `spinner`, `sidebar`, `code-block`, `message-scroller` | Texts come from `useUiLabels()` instead of fixed English.                                                                                                                          |
| all                                                    | Imports between components are relative; formatting is the repository's (oxfmt, width 100).                                                                                        |

## Not in shadcn at all

`message`, `bubble`, `trace`, `attachment`, `marker`, `message-scroller`, `code-block`, `ui-labels`.

## Build-time difference

`message-scroller` uses `@shadcn/react/message-scroller`, which carries a patch (`patches/@shadcn__react@0.3.1.patch`). The build bundles the patched code into the package, so apps need no patch of their own and must not depend on `@shadcn/react` for it.
