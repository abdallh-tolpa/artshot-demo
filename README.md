# Art Shot — live demo (static)

Static demo of the Art Shot site and dashboard. No server, no database: the pages run on GitHub Pages and the sample data lives in your browser's localStorage.

**Live:** https://abdallh-tolpa.github.io/artshot-demo/

## What works here
- Public site in Arabic and English (RTL/LTR toggle), six services with detail pages.
- Login with a demo account (the page lists them; one-tap quick login).
- Dashboard: stats, orders chart, services list (add / edit / delete / activate), users list (role, disable, delete), orders with status changes, activity log. Every change is saved in localStorage and shows on the public pages too.
- Role permissions are enforced in the demo: a staff account does not see the users screen.

## What needs the real server
Real accounts and passwords (bcrypt), sessions, database storage, image uploads, email, and permissions that hold across devices. That is the full application, kept in a private repository.

Demo accounts (password `artshot123`):
`owner@artshot.demo` · `admin@artshot.demo` · `staff@artshot.demo` · `client@artshot.demo`
