# Aunua GT — Grow Together

The collaboration platform of [aunua.org](https://aunua.org): members share ideas, show interest in each other's ideas, and collaborate through posts, groups, direct messages, and meetings.

## Stack

Static HTML/CSS/JS (no build step) backed by Firebase:

- **Firebase Auth** (email/password) — self-serve registration in `register.html`
- **Cloud Firestore** — data store; security rules live in `firestore.rules`
- **EmailJS** — review-decision notification emails (configured in `dashboard.html`)

## Pages

| Page | Purpose |
|---|---|
| `index.html` | Public landing page with approved community ideas |
| `register.html` | Create a free member account |
| `signin.html` | Member and admin sign-in |
| `submit-idea.html` | Members submit ideas for admin review |
| `dashboard.html` | Member dashboard, profile, and admin idea review |
| `roar.html` | Browse approved ideas by ROAR category; send collab requests |
| `collaboration.html` | Community feed + collab request inbox (accept/decline, sent tracking) |
| `messages.html` | Direct messages (`?with=<uid>` deep-links a conversation) |
| `groups.html` | Group spaces and group chat |
| `meetings.html` | Meetings |

## Deploying rule changes

After editing `firestore.rules`, paste its contents into Firebase Console → Firestore Database → Rules and publish. The web app config in `firebase-config.js` is public by design; access control is enforced by the Firestore rules.
