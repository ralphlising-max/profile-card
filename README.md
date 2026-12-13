# Laboratory 6 — React Native (Expo) Layout and Display Components

A profile screen built with the required display components. The project is **already
scaffolded and installed** — you only need to change your details and run it.

| Requirement | Where it is in `App.js` |
|---|---|
| `View` + `Text` only (no HTML tags) | `header`, `card`, `footer` views |
| Local image `require("./assets/profile.png")` | circular avatar in the header |
| Online image `source={{ uri: "..." }}` | banner image inside the body |
| `StyleSheet.create()` | `styles` block at the bottom |
| Flexbox header / body / footer | `flex: 1` root + `flex: 1` ScrollView + footer |
| `ScrollView` | body with long bio + list of hobbies |
| `SafeAreaView` + `StatusBar` | root wrapper + `<StatusBar barStyle="light-content" />` |

> **Note:** `SafeAreaView` from `react-native-safe-area-context` throws
> "No safe area value available" unless the app is wrapped in `SafeAreaProvider`. That is
> why `App` renders `<SafeAreaProvider><ProfileScreen /></SafeAreaProvider>`.

---

## Screenshots

Taken on the phone in Expo Go:

| Top of the screen | Scrolled content |
|---|---|
| ![Top of the screen](screenshots/screenshot-1.png) | ![Scrolled content](screenshots/screenshot-2.png) |

---

## 1. Personalise it (5 minutes)

Open `App.js` and edit the constants at the top:

```js
const NAME = "Juan Dela Cruz";
const COURSE = "BS Information Technology – 3A";
const SCHOOL = "Cavite State University";
const ONLINE_IMAGE = "https://picsum.photos/id/1015/800/400";
```

Then replace `assets/profile.png` with your own photo (a square PNG/JPG looks best — it is
cropped into a circle by `borderRadius`).

## 2. Run it on your phone

```bash
cd profile-card
npx expo start
```

Scan the QR code with **Expo Go** (Android) or the **Camera** app (iOS). The phone and the
computer must be on the same Wi-Fi network.

> If Expo Go says "SDK version mismatch", update Expo Go from the app store.

Optional: `npx expo start --web` opens the same screen in your browser, which is handy for
a quick layout check without a phone.

If you ever see a dependency warning:

```bash
npx expo install --fix
```

---

## 3. Screenshots to submit

Take these on your phone (power button + volume down, or the phone's screenshot gesture):

1. **Top of the screen** — circular profile picture, name, course, and the start of the bio.
   This also proves the content does **not** overlap the notch/status bar.
2. **Scrolled down** — the online image and the hobbies list, with the footer still visible
   at the bottom.

Save them as `screenshots/screenshot-1.png` and `screenshots/screenshot-2.png`.

---

## 4. Push to GitHub

Git is already initialised in this folder and the first commit is done, so you only need a
remote:

1. Create an **empty** repository on GitHub named `profile-card` (no README, no .gitignore).
2. Then:

```bash
git remote add origin https://github.com/<your-username>/profile-card.git
git branch -M main
git push -u origin main
```

If you change anything after that:

```bash
git add .
git commit -m "Update profile details"
git push
```

---

## 5. Self-check against the rubric

- [ ] No `div`, `p`, `span`, `img`, or `h1` anywhere — only `View`, `Text`, `Image`.
- [ ] Avatar is a **circle** (`borderRadius` = half of `width`/`height` → 48 on a 96px image).
- [ ] Online image has an explicit `width` **and** `height`.
- [ ] Every style is inside `StyleSheet.create()` (no inline style objects left).
- [ ] `flexDirection`, `justifyContent`, `alignItems`, and `flex` are all used.
- [ ] The body scrolls; the header and footer stay fixed.
- [ ] `SafeAreaView` comes from `react-native-safe-area-context`; `StatusBar` from
      `react-native`.
- [ ] Q1–Q3 answered — see `ANSWERS.md`.
- [ ] Screenshots taken on the phone, repository pushed.

Point values: View/Text 15 · Images 15 · StyleSheet 15 · Flexbox 20 · ScrollView 10 ·
SafeAreaView/StatusBar 5 · Answers 15 · Neatness 5 = **100**
