/**
 * =========================================================================
 *  @kgourav1 / KOGO — EASY SITE CONFIGURATION
 *  To add/remove/reorder ANY link, song, video, or show later:
 *  edit ONLY this file, save, and push/re-upload. No HTML editing needed!
 * =========================================================================
 */

window.SITE_CONFIG = {
  profile: {
    name: "Kumar Gourav",
    artistAlias: "Kogo",
    handle: "@kgourav1",
    roleLine: "Hindi Spoken-Word Poet • Songwriter • Software Dev",
    tagline: "Code by day. Kavita by night.",
    bio: "10+ years turning mythology, modern love, and real scars into poems & original songs. Writing for overthinkers and quiet hearts.",
    location: "Kolkata • Open to Travel & Virtual",
    availabilityBadge: "Open for Shows & Collabs",
    email: "kgouravofficial@gmail.com",
    instagramUrl: "https://www.instagram.com/kgourav1/",
    avatar: "avatar.png",
    credentials: [
      "Best Performer — Kolkata Kommune",
      "10 Released Original Songs (Kogo)",
      "10+ Yrs Writing",
    ],
  },

  // Primary buttons right below the profile header
  primaryActions: [
    {
      label: "DM on Instagram (Bookings & Collabs)",
      sub: "Fastest reply for shows, open mics & partnerships",
      url: "https://www.instagram.com/kgourav1/",
      icon: "ig",
      style: "gold",
    },
    {
      label: "Email: kgouravofficial@gmail.com",
      sub: "Tap to open mail or use Copy button beside",
      url: "mailto:kgouravofficial@gmail.com?subject=Show%20%2F%20Collaboration%20Inquiry%20%E2%80%94%20Kumar%20Gourav",
      icon: "mail",
      style: "dark",
      copyValue: "kgouravofficial@gmail.com",
    },
    {
      label: "Listen to Kogo on Spotify",
      sub: "10 original Hindi songs streaming now",
      url: "https://open.spotify.com/artist/4E5L5VxbdL5XJ6SwDUUEee",
      icon: "spotify",
      style: "dark",
    },
  ],

  // Upcoming live show / ticket banner (set active: true when announcing a show!)
  upcomingShow: {
    active: false,
    title: "Upcoming Live Show — City Name",
    date: "Date • Time • Venue",
    ticketUrl: "https://example.com/tickets",
    cta: "Book Seats",
  },

  // Kogo Music Section — add your remaining 5 Spotify tracks anytime!
  music: {
    sectionTitle: "Kogo — Original Music",
    sectionSub: "Written & performed by Kumar Gourav • Tap ▶ to preview inline or open on Spotify",
    artistUrl: "https://open.spotify.com/artist/4E5L5VxbdL5XJ6SwDUUEee",
    // Optional extra platform chips (set url to enable, leave "" to hide!)
    platforms: [
      { name: "Spotify", url: "https://open.spotify.com/artist/4E5L5VxbdL5XJ6SwDUUEee" },
      { name: "Apple Music", url: "" },   // paste URL later
      { name: "JioSaavn", url: "" },      // paste URL later
      { name: "Amazon Music", url: "" },  // paste URL later
      { name: "YouTube Music", url: "" }, // paste URL later
    ],
    // To add songs 6–10: copy any object below and swap title/tag/spotifyTrackId/url
    songs: [
      {
        title: "Darbadar Bhatakta Ladka",
        mood: "Dreamer Anthem",
        spotifyTrackId: "311lklEuMEz7UPWVQA95Gl",
        url: "https://open.spotify.com/track/311lklEuMEz7UPWVQA95Gl",
      },
      {
        title: "Pyar Karta Ladka",
        mood: "Unrequited Love",
        spotifyTrackId: "0pnkWONNeE9VEWCX7n7YIG",
        url: "https://open.spotify.com/track/0pnkWONNeE9VEWCX7n7YIG",
      },
      {
        title: "Neend Chahiye",
        mood: "Late-Night Peace",
        spotifyTrackId: "1WvpaoiRuR8WqSGCEesYH9",
        url: "https://open.spotify.com/track/1WvpaoiRuR8WqSGCEesYH9",
      },
      {
        title: "Tu Rukna Nahi",
        mood: "Resilience",
        spotifyTrackId: "4GHL6z3ARACNI9tqRko0YU",
        url: "https://open.spotify.com/track/4GHL6z3ARACNI9tqRko0YU",
      },
      {
        title: "Umeed",
        mood: "Hope",
        spotifyTrackId: "1Rm2JKgo2WKCJNoauLMmAq",
        url: "https://open.spotify.com/track/1Rm2JKgo2WKCJNoauLMmAq",
      },
      // --- PASTE SONGS 6–10 BELOW (uncomment to show) ---
      // { title: "Kayar", mood: "Karma", spotifyTrackId: "TRACK_ID", url: "https://open.spotify.com/track/TRACK_ID" },
      // { title: "Kala-kaar", mood: "Artist Life", spotifyTrackId: "TRACK_ID", url: "https://open.spotify.com/track/TRACK_ID" },
    ],
  },

  // Main YouTube Channel + Featured Poetry Videos
  youtube: {
    sectionTitle: "Featured Poetry & Performances",
    mainChannelName: "Kumar Gourav on YouTube",
    mainChannelUrl: "https://www.youtube.com/@kgourav",
    featuredVideos: [
      {
        title: "Ho Waqt Agar Tere Paas",
        tag: "Poem",
        youtubeId: "qsi_37ZLbbA",
        url: "https://youtu.be/qsi_37ZLbbA",
      },
      {
        title: "Meri Mohabbat",
        tag: "Poem",
        youtubeId: "z2RCKdInBmk",
        url: "https://youtu.be/z2RCKdInBmk",
      },
      {
        title: "My First Open Mic",
        tag: "Where It Started",
        youtubeId: "oeNMZPI2c_0",
        url: "https://youtu.be/oeNMZPI2c_0",
      },
    ],
  },

  // Other YouTube Channels (Poetry + Tech/Coding Teaching Side!)
  channels: {
    sectionTitle: "Explore My Other Worlds",
    items: [
      {
        name: "Reply Poetry by Gourav",
        desc: "Poetic responses & creative collaborations",
        url: "https://www.youtube.com/@ReplyPoetrybyGourav",
        badge: "Poetry",
      },
      {
        name: "TiFin Poetry",
        desc: "Bite-sized Hindi poetry & storytelling",
        url: "https://www.youtube.com/@TiFinPoetry",
        badge: "Poetry",
      },
      {
        name: "Let's Practice Together",
        desc: "My study channel — coding, problem-solving & teaching",
        url: "https://www.youtube.com/@letspracticetogether",
        badge: "Coding",
      },
    ],
  },

  // Optional Press / Newspaper Features (add links when ready!)
  press: {
    sectionTitle: "Press & Recognition",
    items: [
      // { title: "Published Feature — Newspaper Name", date: "2026", url: "https://..." },
    ],
  },

  // Extra Social Icons / Links (add X, LinkedIn, Threads anytime!)
  socials: [
    { name: "Instagram", url: "https://www.instagram.com/kgourav1/" },
    { name: "Spotify", url: "https://open.spotify.com/artist/4E5L5VxbdL5XJ6SwDUUEee" },
    { name: "YouTube", url: "https://www.youtube.com/@kgourav" },
    // { name: "LinkedIn", url: "https://linkedin.com/in/..." },
    // { name: "X / Twitter", url: "https://x.com/..." },
  ],
};
