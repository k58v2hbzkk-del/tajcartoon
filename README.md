# Tajudeen — free files

Paste the link to a @Tajudeen post, follow, and get the file for that post.
Live at **tajcartoon.k58v2hbzkk.workers.dev** (Cloudflare Pages, deploys from `main`, no build step).

Add a file: put it in `files/` (under 25 MB) and add an entry to `resources.js` keyed by the post number.

## Drops (like a "goldmine" post)
A drop is unlocked by **any** post from the listed account(s), and can ask people to follow more than one account (collabs).
Share it as `https://<site>/?drop=<name>`. Example entry in `resources.js`:
```js
"remote-jobs": {
  title: "Remote jobs finder", short: "the free remote jobs tool",
  headline: 'unlock <span class="f">remote jobs</span> right now.',
  anyPostFrom: ["Tajudeen"],              // any post from these accounts unlocks it
  follows: ["Tajudeen", "partnerhandle"], // accounts to follow (1 or more)
  desc: "One line on what it does.", url: "https://the-tool.com", cta: "Open the tool", tag: "Free tool",
},
```
