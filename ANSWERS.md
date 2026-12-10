# Laboratory 6 — Answers to Questions

**Name:** ______________________  **Course/Section:** ______________  **Date:** __________

---

## Q1. Why does React Native use `View` and `Text` instead of `div` and `p`?

Because React Native does not render a web page inside a browser. There is no DOM and no
HTML engine — the JavaScript code talks directly to the **native UI toolkit** of the phone
(Android Views / iOS UIKit). `View` is a **mapping to a native container widget**, and
`Text` maps to a native text widget, so the operating system draws real, native controls
instead of browser-drawn boxes.

Other reasons:

- **Only a small, fixed set of components exist.** HTML has hundreds of tags with built-in
  behaviour (tables, lists, forms, headings). React Native gives you a few primitives
  (`View`, `Text`, `Image`, `ScrollView`, `TextInput`, …) and you *compose* the rest
  yourself, which keeps the API small and consistent across Android and iOS.
- **Every component is styleable with the same Flexbox model.** `div` and `p` carry default
  browser styles (margins, font sizes, display types) that you would have to reset. A
  `View`/`Text` starts with almost no styling, so the layout is predictable on both
  platforms.
- **Text is handled differently.** In HTML, text can sit directly inside any container. In
  React Native, a raw string outside a `Text` component is an error, so the framework
  forces all text into `Text`. This is why the lab says "all text must be inside a `Text`
  component" — the native text widget is the only thing that knows how to render and
  measure glyphs.
- **Performance.** Native widgets are drawn by the platform's own compositor, so scrolling
  and animations stay smooth and the app feels like a real phone app rather than a wrapped
  website.

In short: web tags describe *document structure*, while React Native components describe
*native UI widgets*. `View` and `Text` are the smallest set of widgets that can build any
screen on both Android and iOS.

---

## Q2. Why do we use `StyleSheet.create()` instead of plain JavaScript objects?

`StyleSheet.create()` still produces style objects, but it gives you several advantages
over writing inline objects every time:

1. **Validation and consistency.** Styles are created once, so React Native can validate
   them immediately and warn you about typos or invalid values (for example a misspelled
   property) instead of failing silently at render time.
2. **Style objects are created only once.** With an inline object such as
   `style={{ padding: 16 }}`, a brand-new object is allocated on **every render**. Inside
   `StyleSheet.create()` the objects are registered a single time and reused, which reduces
   memory churn, especially in long lists or animated screens.
3. **Comparison by reference.** Because the same object reference is reused, React can tell
   that a component's styles did **not** change and skip unnecessary re-renders. New inline
   objects always look "changed".
4. **Cleaner, reusable code.** All styles live in one place, named like CSS classes
   (`styles.header`, `styles.avatar`), so you can reuse them across components and combine
   them with arrays: `style={[styles.card, styles.cardActive]}`.
5. **Better structure and readability.** The JSX stays focused on *what* is on the screen,
   while the style block at the bottom describes *how* it looks — the same separation of
   concerns you get from a CSS file on the web, but in camelCase JavaScript.

The lab therefore asks you to move every style into `StyleSheet.create()` instead of
leaving inline `{ ... }` objects in the components.

---

## Q3. What is the default `flexDirection` in React Native, and how is it different from the web?

The default `flexDirection` in React Native is **`"column"`** — children stack from **top to
bottom**.

On the web (CSS Flexbox) the default is **`"row"`** — children flow from **left to right**.

| | Web (CSS) | React Native |
|---|---|---|
| Default `flexDirection` | `row` | `column` |
| Default main axis | horizontal | vertical |
| `flex: 1` | shorthand for `1 1 0%` | a number only; `flex: 1` means "fill the remaining space along the main axis" |
| `justifyContent` | along the row | along the column (vertical) |
| `alignItems` | vertical alignment | horizontal alignment |

Practical effect: in React Native a plain `<View>` with three children already stacks them
vertically, so you write `flexDirection: "row"` when you want them side by side (for
example the footer in this lab, which puts the label and the year on one line). On the web
you would do the opposite — you would write `flex-direction: column` to get a vertical
stack.

Because the default is `column`, laying out a typical mobile screen (header on top, body in
the middle, footer at the bottom) needs almost no work: give the root `flex: 1`, let the
body use `flex: 1` so it takes all the leftover height, and the footer naturally stays at
the bottom.
