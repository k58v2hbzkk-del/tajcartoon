/*
  Free files, one per X post.
  To add one: copy a block, put the post's number (the digits after /status/ in the link),
  a title, a one-line description, and where the file lives (a link, or a file in /files/).
*/
window.RESOURCES = {
  // Waiting for its post link: replace "dossier-pending" with the post number to switch it on.
  "dossier-pending": {
    title: "Dossier — 3D documentary skill",
    desc: "Make cinematic black-and-gold 3D documentary videos in Claude for $0: globe dives, exploded 3D diagrams, evidence boards, timelines, synced captions and an original soundtrack.",
    url: "files/dossier.zip",
    download: true,
    cta: "Download dossier.zip",
    tag: "Claude skill · ZIP",
    steps: [
      "Upload <b>dossier.zip</b> to Claude as a skill (don't unzip it).",
      "Ask: <b>/dossier make a 35s documentary on how the Hoover Dam was cooled</b>",
      "Optional: send Claude your voiceover MP3 and it syncs captions and motion to your words.",
    ],
    prompt: "/dossier make a 35s documentary on how the Hoover Dam was cooled",
  },
  // Waiting for its post link: replace "2134888140653379977" with the post number to switch it on.
  "2134888140653379977": {
    title: "Cartoon Shorts Kit — Tajudeen edition",
    desc: "Make 60-second cartoon skits with Claude: 2D characters acting in a 3D world, voiceover and captions. Built on @caesarscales' open-source kit, with my setup guide, gold captions, 30 skit ideas and a hook pack.",
    url: "files/cartoon-shorts-kit-tajudeen-edition.zip",
    download: true,
    cta: "Download the kit",
    tag: "Claude kit · ZIP · 23 MB",
    steps: [
      "Unzip it and open <b>START_HERE_TAJUDEEN_EDITION.md</b>.",
      "Install the tools it lists (Python, Node, ffmpeg, Blender) — it needs a computer with a graphics card.",
      "Open the folder in <b>Claude Code</b> and say: <b>set up this kit and run a quick test render</b>",
      "Then: <b>make a 60 second cartoon short using idea #3 from packs/30_SKIT_IDEAS.md</b>",
    ],
    prompt: "make a 60 second cartoon short using idea #3 from packs/30_SKIT_IDEAS.md",
    credit: "Original kit by @caesarscales (MIT licence)",
  },
  // Collab drop with @g_o_a_t_onchain — share as ?drop=private-ai
  "private-ai": {
    title: "5 private AI chats",
    short: "the private AI list",
    headline: 'unlock <span class="f">private AI</span> right now.',
    anyPostFrom: ["Tajudeen", "g_o_a_t_onchain"],
    follows: ["Tajudeen", "g_o_a_t_onchain", "xleeking"],
    tag: "Free list · 18+",
    desc: "AI chats you can use without an account, that say they don't keep your chats.",
    items: [
      { name: "Duck.ai", url: "https://duck.ai", line: "DuckDuckGo's free AI chat — ChatGPT, Claude and open models, no account." },
      { name: "nokeep.ai", url: "https://nokeep.ai", line: "Private chat, images, voice and video. Free daily tier, no account or card." },
      { name: "notrack.ai", url: "https://notrack.ai", line: "Free uncensored chat in 46 languages, plus iOS and Android apps. 18+." },
      { name: "unbottled.ai", url: "https://unbottled.ai", line: "150+ models for chat, images, video and music; free monthly credits." },
      { name: "uncensored.chat", url: "https://uncensored.chat", line: "Unfiltered chat and AI characters; 2,000 free tokens to start. 18+." },
    ],
    note: "Privacy promises are each company's own claims. Some of these are uncensored — 18+ only.",
  },
};
