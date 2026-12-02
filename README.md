# Dweenie — artist website

A responsive static website built with HTML, CSS, and vanilla JavaScript. No build step or package installation is required.

## Preview

Open `index.html` in a browser. Click **Gallery** in the navigation to open `gallery.html` with the five photos in `assets/images/gallery/`. The page uses Google Fonts when a network connection is available and falls back to system fonts otherwise.

## Live chat

The Tawk.to chat widget is loaded on the homepage and gallery. Sign in to Tawk.to to answer visitor messages from its dashboard or mobile app.

## Add real links

Edit the `artistLinks` object near the top of `js/main.js`:

- Add URLs under `releases` to show listen buttons beside each release. Each release has its own streaming links.
- Add URLs under `socials` to show social links in the footer.
- Add a real email under `bookingEmail` to enable the booking email button.

Leave a value empty to keep that link hidden until it is ready.

## Add music or images

The current release artwork is made from HTML and CSS, so the site does not depend on image files. Use `assets/images/` for supplied artist photography or release artwork. Use `assets/music/` for audio files if you later decide to add an on-page player.

## Connect public reviews

The review form uses Supabase so submissions can be shared between visitors:

1. Create a Supabase project and run `supabase/reviews.sql` in its SQL Editor.
2. In `js/reviews.js`, set `supabaseUrl` and `supabasePublishableKey` using the project URL and its `sb_publishable_...` key.
3. Never put a `sb_secret_...`, `service_role`, or other secret key in this website. The SQL policies allow public reading and submitting, but not editing or deleting reviews.

Reviews are published immediately. This basic setup does not include spam protection or moderation; add those before sharing the form widely if needed.

## Update artist details

Edit the copy, release information, and show status in `index.html`. Replace any temporary or general wording with confirmed artist details before publishing.
