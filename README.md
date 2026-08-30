
# Pages

- **Home** (`/`) — header + nav, hero section, about section, three service
  cards, footer.
- **Contact** (`/contact`) — contact form (Full Name, Email, Phone, Subject,
  Message) with live client-side validation and an in-page confirmation
  message on successful submission (no page refresh).

## Tech stack

- React 18 (functional components + hooks)
- React Router (client-side routing between the two pages)
- Vite (dev server / build tool)
- Plain CSS with design tokens (no framework)

## React concepts demonstrated

| Concept | Where |
|---|---|
| Functional components | every file in `src/components` and `src/pages` |
| JSX | throughout |
| Props | `ServiceCard` receives `index`, `title`, `description` |
| `useState` | `Header` (mobile menu toggle), `Contact` (form fields, errors, submitted state) |
| `useEffect` | `App.jsx` (sets `document.title` per route), `Contact.jsx` (live re-validation as the user types) |
| Form handling | `Contact.jsx` — controlled inputs, `onChange`, `onSubmit`, `preventDefault` |
| Component composition | `Home.jsx` and `Contact.jsx` compose `Header`, `Footer`, and (on Home) `ServiceCard` |

## Reusable components

- `Header` — sticky nav with active-link highlighting and a responsive
  hamburger toggle on mobile.
- `Footer` — contact/route summary, reused on both pages.
- `ServiceCard` — prop-driven card, rendered three times on Home from a
  `SERVICES` array.

## Form validation rules

- **Full Name** — required, minimum 3 characters.
- **Email** — required, must match a standard email pattern.
- **Phone** — required, must match an 8-digit Lesotho number (with or
  without the `+266` prefix).
- **Subject** — required.
- **Message** — required, minimum 10 characters (live character counter).

Errors appear under each field and clear as soon as the field becomes valid.
On a valid submit, the form resets and a confirmation banner appears at the
top of the form — all handled in React state, without reloading the page.

## Getting started

```bash
npm install
npm run dev
```

Then open the local URL Vite prints (typically `http://localhost:5173`).

To build for production:

```bash
npm run build
npm run preview
```

## Project structure

```
maloti-cabs/
├── index.html
├── package.json
├── vite.config.js
├── src/
│   ├── main.jsx
│   ├── App.jsx
│   ├── index.css
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── Footer.jsx
│   │   └── ServiceCard.jsx
│   └── pages/
│       ├── Home.jsx
│       └── Contact.jsx
```

## Git workflow

This repo was built with incremental, meaningful commits, roughly:

1. `chore: scaffold Vite + React project`
2. `feat: add Header and Footer components`
3. `feat: build Home page (hero, about, services)`
4. `feat: add ServiceCard component and wire up services grid`
5. `feat: build Contact page with controlled form`
6. `feat: add client-side form validation and confirmation state`
7. `style: responsive layout and design tokens`
8. `docs: add README`

