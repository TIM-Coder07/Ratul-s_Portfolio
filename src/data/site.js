export const contact = {
  email: "asikurrahman044@gmail.com",
  phone: "+880 1956-922469",
  instagram: "https://www.instagram.com/ig_raatul/",
  whatsapp:
    "https://wa.me/8801956922469?text=" +
    encodeURIComponent("Hi Ashikur, here is my brief.\n\nProduct:\nAudience:\nOffer:\nWebsite:\nAds I like:"),
};

// Add a brand: copy a line, change the name and link.
// Add its logo: put the file in public/logos, named like the brand in small letters with dashes.
// "Liquid London" is liquid-london.svg (or .png, .webp). It shows by itself. No file, then the name shows.
export const brands = [
  { name: "Liquid London", href: "https://liquid.london/" },
  { name: "Primal Queen", href: "https://primalqueen.com/" },
  { name: "Hollow Socks", href: "https://hollowsocks.com/" },
  { name: "Purely Nutrient", href: "https://purelynutrient.com/" },
  { name: "MTRX Media", href: "https://mtrxmedia.com/", note: "Agency" },
];

// To add a real video: put drama.mp4 in public/videos and set video: "/videos/drama.mp4".
// The card then plays on hover and opens with sound on click.
export const tracks = [
  {
    name: "Realistic",
    note: "AI people, real situations",
    formats: [
      { art: "drama", name: "AI drama", video: "" },
      { art: "debate", name: "AI debate", video: "" },
      { art: "interview", name: "AI interview", video: "" },
      { art: "podcast", name: "AI podcast", video: "" },
      { art: "stage", name: "AI stage", video: "" },
      { art: "ugc", name: "AI UGC", video: "" },
      { art: "news", name: "AI news", video: "" },
    ],
  },
  {
    name: "Animation",
    note: "Any world your product fits",
    formats: [
      { art: "pixar", name: "Pixar style", video: "" },
      { art: "three", name: "3D animation", video: "" },
      { art: "disney", name: "Disney style", video: "" },
      { art: "cardboard", name: "Cardboard style", video: "" },
      { art: "clay", name: "Claymation", video: "" },
      { art: "vector", name: "Vector animation", video: "" },
    ],
  },
  {
    name: "Story ads",
    note: "Built around the edit",
    formats: [
      { art: "mashup", name: "Mashup", video: "" },
      { art: "documentary", name: "Documentary style", video: "" },
      { art: "vsl", name: "VSL", video: "" },
      { art: "song", name: "Song ad", video: "" },
    ],
  },
];

export const questions = [
  ["The person", "Who is your customer, and what is happening in their life?"],
  ["The tension", "What problem, fear or wish do they rarely say out loud?"],
  ["The turn", "How does your product honestly change the situation?"],
  ["The feeling", "What should people remember about your brand afterwards?"],
];

export const arc = ["Retention", "Connection", "Struggle", "Solution", "Sales"];

export const steps = [
  ["Brief", "You send the product, the audience, the offer and any ads you like."],
  ["Story and plan", "I write the story and script, then send them with the characters and the shot plan."],
  ["Test", "I make a few clips first, so you can judge how real the look and the voices feel."],
  ["Produce", "I create the remaining scenes and check each one for realism."],
  ["Edit and deliver", "You get the final ad with hooks, captions, sound and music, ready to upload."],
];

export const tools = [
  ["Editing", ["Adobe Premiere Pro", "Adobe After Effects"]],
  ["AI generation", ["Claude", "Seedance", "Seedream", "ElevenLabs", "Suno"]],
];

export const faq = [
  ["Do I need to film anything?", "No. For AI ads I just need product photos, your offer and a brief. For real UGC editing, send the raw footage."],
  ["Can you work from our script?", "Yes. I can use your script, improve it, or help develop one from an idea."],
  ["Can you match an ad we like?", "I can study its pace, structure and style, then make an original ad for your brand."],
  ["What do I receive?", "A finished vertical video for Meta and TikTok, with captions and the agreed hook versions. Other sizes can be arranged."],
  ["How long does it take, and what does it cost?", "It depends on the length, the number of scenes and the number of hooks. Send me the brief and I’ll reply with a price and a delivery date."],
];