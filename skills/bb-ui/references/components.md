<!-- Copied from docs/components.md by scripts/sync-skill.mjs; edit the original. -->

# Components

Every component is one file: `@pp-techs/bb-ui/components/<name>`. Parts are named after their parent (`Dialog`, `DialogTrigger`, `DialogContent`…). The example app has a page for each; it is the quickest way to see variants and states.

## Pick by job

| I need to…                              | Use                                                         |
| --------------------------------------- | ----------------------------------------------------------- |
| Trigger an action                       | `button` (`Toggle` for on/off, `ToggleGroup` for a set)     |
| Ask a short question or confirm         | `dialog`                                                    |
| Show a form or details beside the page  | `sheet`                                                     |
| Show a menu of actions                  | `dropdown-menu`                                             |
| Pick one from a list                    | `select` (few), `command` (many, searchable), `radio-group` |
| Pick several / turn on                  | `checkbox`, `switch`                                        |
| Enter text                              | `input`, `textarea`, `input-group` (with buttons or icons)  |
| Lay out a labelled form                 | `field` (with `label`)                                      |
| Enter a number or a date                | `slider`, `calendar`                                        |
| Show a list of things as rows           | `item`                                                      |
| Show a short note, state or count       | `alert`, `badge`, `kbd`                                     |
| Explain an icon or truncated text       | `tooltip` (short), `hover-card` (rich preview)              |
| Show floating content next to a trigger | `popover`                                                   |
| Fold away detail                        | `collapsible`                                               |
| Switch between views of the same data   | `tabs`                                                      |
| Say nothing is here yet                 | `empty`                                                     |
| Say something is loading                | `skeleton` (layout known), `spinner` (unknown)              |
| Tell the person what just happened      | `sonner` (toasts)                                           |
| Scroll a region with a styled scrollbar | `scroll-area`                                               |
| Build the app shell and navigation      | `sidebar`                                                   |
| Divide content                          | `separator`                                                 |

## Chat and agent blocks

These are not in stock shadcn. They compose for an agent conversation:

| Component          | What it is                                                                                                                            |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------------------- |
| `message`          | One turn: `MessageGroup` of `Message` with `MessageAvatar`, `MessageHeader`, `MessageContent`, `MessageFooter`.                       |
| `bubble`           | The coloured shape of a message: `BubbleGroup`, `Bubble`, `BubbleContent`, `BubbleReactions`.                                         |
| `message-scroller` | The scrolling transcript: keeps a sent message in place while the reply grows, shows a jump-to-end button.                            |
| `attachment`       | A file or image chip with media, title, description and actions; `AttachmentGroup` for a row.                                         |
| `marker`           | A divider (`variant="separator"`, "Today") or a status line ("Agent finished") inside a conversation.                                 |
| `trace`            | The agent's steps: `Trace` of `TraceLine` with icon, title, description and a collapsible detail.                                     |
| `code-block`       | Code with a header, line numbers, a copy button and a footer. Pass plain text, or your own highlighted lines through `CodeBlockLine`. |
| `ui-labels`        | Not visual: the texts the components render themselves, translatable (see ui-guidelines).                                             |

The "Blocks" section of the example app shows them together: chat, an agent run log, code, a settings form, and a confirm dialog plus sheet flow.

## Variants you will use most

**Button** `variant`: `default` (main action), `secondary` (quiet filled), `outline`, `ghost` (toolbar and close buttons), `destructive`, `link`. `size`: `xs`, `sm`, `default`, `lg`, and square `icon-xs`, `icon-sm`, `icon`, `icon-lg` for icon-only buttons.

**Composition with `render`.** Base UI components take a `render` prop to change the element they draw, instead of shadcn's `asChild`:

```tsx
<DialogTrigger render={<Button variant="outline" />}>Open</DialogTrigger>
<Button render={<a href="/docs" />}>Docs</Button>
```

**State attributes.** Style states with Base UI's data attributes: `data-open`, `data-checked`, `data-disabled`, `data-highlighted`.
