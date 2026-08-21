# Portfolio — Full-Stack Application (COMP229 Assignment 3)

Lianghan Jiang — 301529821

A MERN-stack personal portfolio site with JWT authentication, Admin/User roles, and full
CRUD for Projects, Education/Qualifications, and Contact messages.

## What changed from the previous submission

The prior submission still used the unmodified course-provided skeleton in several
places, and was missing the assignment's core requirements. Fixed in this version:

- **Authentication (was completely missing)** — added `POST /auth/signin`,
  `GET /auth/signout`, a `requireSignin` JWT-verification middleware, and an `isAdmin`
  middleware. Passwords are now properly salted + hashed (`server/models/user.model.js`
  previously stored the plaintext password directly).
- **User roles (was completely missing)** — `User` model now has a `role` field
  (`user` | `admin`, defaults to `user`). On first server startup, a hardcoded Admin
  account is auto-created in MongoDB (see credentials below) — this satisfies the
  assignment's "hardcode the Admin credentials" requirement. Everyone else signs up
  normally and gets `role: "user"`.
- **Project API (was completely missing)** — the frontend's `project.jsx` was calling
  `GET /api/projects`, but there was no `Project` model, controller, or route at all.
  Added all three, plus Admin-only create/update/delete.
- **Education/Qualification (was a single empty `<p>` tag)** — built out a full page:
  public list view + an Admin-only form to create/edit/delete entries, backed by a new
  `Qualification` model/controller/route.
- **Contact form (was a static uncontrolled HTML form)** — rewritten as a controlled
  React form (`useState` + `onChange`), now actually submits to `POST /api/contacts`.
  Also fixed two bugs in `contact.controller.js` where `read` and `remove` returned
  `null` instead of the actual document. Admin can now also view/delete submitted
  messages from the same page.
- **SignIn / SignUp pages (were missing)** — added `client/src/signin.jsx` and
  `signup.jsx`, wired into `MainRouter.jsx` at `/signin` and `/signup`. The nav bar
  (`layout.jsx`) now shows Sign In/Sign Up when logged out, and the user's name + Sign
  Out button when logged in.
- **Personalization** — `Home.jsx` still had the original template author's name
  ("Blessing Ajiboye") and `about.jsx` still had literal placeholder copy ("This is a
  demo text, you can write your own content here."). Both rewritten with real content
  about this project/author.
- **Middleware ordering bug** — in `server/express.js`, `cors()`/`helmet()` were
  registered *after* the routes, so they had no effect. Moved before route mounting.
- **Repo hygiene** — `node_modules` was committed (no root `.gitignore` existed), and a
  VS Code `.history` folder with 1600+ auto-saved file snapshots was also committed.
  Added a proper root `.gitignore` and removed both.

## Hardcoded Admin credentials

Auto-created in MongoDB the first time the server connects to the database (see
`seedAdmin()` in `server.js`). Change these via environment variables if you want
different values — see `.env.example`.

```
Email:    admin@portfolio.com
Password: Admin@2026
```

Sign in with these to see the Admin-only create/edit/delete controls on Project,
Education, and Contact. Anyone else can sign up via `/signup` and will only be able to
view/read those sections (per the assignment's role requirement).

## Local setup

```bash
# 1. Install dependencies
npm install
npm install --prefix client

# 2. Configure environment
cp .env.example .env
# edit .env if you want a different MongoDB URI, JWT secret, or admin credentials

# 3. Make sure MongoDB is running locally (or point MONGODB_URI at Atlas)

# 4. Run client + server together
npm run dev
```

Client runs on **http://localhost:5173** (Vite default), server on
**http://localhost:3000**.

## Testing the CRUD operations (for your Word doc screenshots)

1. **Sign Up** as a normal user at `/signup` — screenshot the form + success message.
2. **Sign In** as that user at `/signin` — screenshot the nav bar now showing your name
   and Sign Out (no Admin controls visible).
3. **Sign Out**, then **Sign In as Admin** using the credentials above — screenshot the
   nav bar showing "(Admin)".
4. **Create** — on `/project` or `/education`, fill out the Admin form and submit —
   screenshot the new item appearing in the list.
5. **Read** — screenshot the public list view (works whether signed in or not).
6. **Update** — click Edit on an item, change a field, save — screenshot the updated
   value in the list.
7. **Delete** — click Delete on an item — screenshot it disappearing from the list.
8. **Contact** — submit the Contact form while signed out (as a visitor), then sign in
   as Admin and screenshot the "Submitted Messages" table showing it, plus deleting one.

## Submitting

- Zip archive of this project (exclude `node_modules`)
- GitHub repo link (push these changes first)
- Word doc with the screenshots from the CRUD walkthrough above
