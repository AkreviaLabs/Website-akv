// The six situations a visitor can be in. Copy follows CLAUDE.md §5.
// Timelines carry the placeholder marker (see content-guard) until the founders confirm them.

export type ServiceSlug = "automation" | "custom-software" | "websites" | "mobile-apps" | "mvp" | "ai";

export interface Faq {
  question: string;
  answer: string;
  /** One-line answer shown without clicking on the homepage FAQ. */
  short?: string;
}

export interface Service {
  slug: ServiceSlug;
  chipLabel: string;
  /** Short name used in the navbar "What we build" panel, phone menu and footer. */
  menuLabel: string;
  title: string;
  headline: string;
  subhead: string;
  /** One-line description of the service. Not shown on the homepage any more (the build table uses say/answer). */
  summary: string;
  /** What the visitor says, shown in quotes in the homepage build table. */
  say: string;
  /** What we'd usually build for them, shown in the table pill. */
  answer: string;
  timeline: string;
  signs: string[];
  weBuild: string[];
  faqs: Faq[];
  seo: { title: string; description: string };
}

export const SERVICES: readonly Service[] = [
  {
    slug: "automation",
    chipLabel: "Too much manual work",
    menuLabel: "Automation",
    title: "Automation",
    headline: "The same order gets typed into WhatsApp, Excel and Tally.",
    subhead:
      "We connect the tools you already use so that work happens on its own. Your staff get those hours back for work that needs a person.",
    summary:
      "If someone copies data between WhatsApp, Excel and your accounts software every day, that work can usually run by itself. We set it up with the tools you already have.",
    say: "Orders are all over WhatsApp and Excel.",
    answer: "An automation",
    timeline: "TODO: confirm (usually 1 to 3 weeks)",
    signs: [
      "Orders come in on WhatsApp and someone types each one into Excel.",
      "Every month a person spends days putting the same reports together by hand.",
      "Invoices, reminders and follow-ups go out only when someone remembers.",
      "Your staff check two systems against each other to find what doesn't match.",
    ],
    weBuild: [
      "WhatsApp orders that land in your sheet or system without anyone retyping them.",
      "Invoices and payment reminders that go out on their own.",
      "Daily or weekly reports that arrive on email or WhatsApp, already filled in.",
      "Links between the software you already pay for, like Tally, Google Sheets and your CRM, so data is entered once.",
      "Sometimes the answer is smaller than you think: a few rules in Google Sheets or a feature already in software you own. If that does the job, we'll tell you.",
    ],
    faqs: [
      {
        question: "Do we have to change the software we use now?",
        answer:
          "Usually not. We start from what you already use, whether that's Excel, Google Sheets, Tally or WhatsApp, and connect it. We only suggest new software when the current setup can't do the job.",
      },
      {
        question: "How do I know what's worth automating?",
        answer:
          "Tell us on the call what your staff do every day. We'll point out which tasks a computer can take over and which still need a person. Some won't be worth automating, and we'll say so.",
      },
      {
        question: "What happens if an automation stops working?",
        answer:
          "TODO: confirm (We set it up to alert us when a step fails, and we fix it.) Looking after what we've built is part of our ongoing support.",
      },
      {
        question: "Will my staff need training?",
        answer:
          "Mostly they keep working the way they do now, without the retyping. Where something new appears, like a dashboard, we walk them through it.",
      },
    ],
    seo: {
      title: "Business automation for manual work | Akrevia",
      description:
        "Orders retyped from WhatsApp into Excel, reports made by hand every month. Akrevia connects the tools you already use so that work runs on its own. Based in Delhi.",
    },
  },
  {
    slug: "custom-software",
    chipLabel: "Running on spreadsheets / need custom software",
    menuLabel: "Custom software",
    title: "Custom software",
    headline: "Your business runs on Excel sheets that only the person who made them understands.",
    subhead:
      "We build the CRM, inventory system or dashboard your business needs, around the way it already works, so everyone works from one place.",
    summary:
      "When the business has outgrown its spreadsheets, we build one system for your customers, stock, orders or staff, set up the way you already work.",
    say: "We've outgrown our spreadsheets.",
    answer: "Custom software",
    timeline: "TODO: confirm (usually 6 to 12 weeks)",
    signs: [
      "Customer details, orders and payments sit in different Excel files, and they don't match.",
      "Only the person who set up the main spreadsheet knows how it works, and things stop when they're on leave.",
      "You tried a ready-made CRM, and your staff went back to Excel within a month.",
      "You can't see today's sales, stock or pending work without calling someone.",
    ],
    weBuild: [
      "A CRM that holds every customer, enquiry and follow-up, shared across branches or companies.",
      "Inventory and order systems that keep stock counts right across warehouses and shops.",
      "Dashboards that show today's numbers without anyone putting a report together.",
      "Apps for field staff to log visits, jobs and photos from their phones.",
      "Sometimes the answer is smaller than you think: a cleaned-up shared sheet or a ready-made tool set up properly. If that's enough, we'll say so before building anything.",
    ],
    faqs: [
      {
        question: "Why not just buy ready-made software?",
        answer:
          "If a ready-made product fits how you work, use it, and we'll tell you which one. Custom software makes sense when you keep working around those products, or when several branches or companies need to work from one place.",
      },
      {
        question: "Can you move our existing Excel data into the new system?",
        answer:
          "Yes. We import your current sheets so you start with your history, and we check the numbers with you before you switch over.",
      },
      {
        question: "Can our field staff use it on their phones?",
        answer:
          "Yes. We've built a CRM that field technicians use on their phones. It keeps working without signal and syncs when they're back online.",
      },
      {
        question: "Who owns the software?",
        answer: "TODO: confirm (You do. The code and the data are yours.)",
      },
    ],
    seo: {
      title: "Custom CRM and business software | Akrevia",
      description:
        "For businesses running on Excel sheets that don't match. Akrevia builds custom CRMs, inventory systems and dashboards around the way you already work. Based in Delhi.",
    },
  },
  {
    slug: "websites",
    chipLabel: "Need a website",
    menuLabel: "Websites",
    title: "Websites",
    headline: "People look up your business and find nothing, or an old site nobody can edit.",
    subhead:
      "We build a fast website that says what you do, shows your work and makes it easy for people to call or WhatsApp you.",
    summary:
      "A website that loads quickly on a phone, explains what you do in plain words and makes it easy to call or message you.",
    say: "Customers can't find us online.",
    answer: "A website",
    timeline: "TODO: confirm (usually 2 to 4 weeks)",
    signs: [
      "Customers ask for your website, and you send them an Instagram link instead.",
      "Your current site was made years ago and nobody knows how to change it.",
      "The site looks fine on a laptop but breaks on a phone.",
      "People visit, but nobody calls, messages or fills in the form.",
    ],
    weBuild: [
      "A business website that explains what you do and makes it easy to call, WhatsApp or book.",
      "Portfolio sites that show your projects properly, like the animated site we built for an interior design studio.",
      "Web apps with logins, where customers place orders, track requests or download invoices.",
      "A rebuild of your current site that keeps your web address and the pages Google already knows.",
      "Sometimes the answer is smaller than you think: a properly set-up Google Business Profile and a one-page site may be all you need for now.",
    ],
    faqs: [
      {
        question: "Will I be able to update the site myself?",
        answer:
          "If you'll change text, photos or products often, we set up a simple editor for it. If changes are rare, we make them for you.",
      },
      {
        question: "Will it show up on Google?",
        answer:
          "We build it so Google can read it properly, with fast pages and clear titles and descriptions, and we help set up your Google Business Profile. Ranking for busy searches takes time and content, and we'll be straight with you about what to expect.",
      },
      {
        question: "Do you handle the domain and hosting?",
        answer:
          "Yes. We can set up the domain, hosting and business email for you. TODO: confirm (They are registered in your name.)",
      },
      {
        question: "Can customers pay or book through the site?",
        answer:
          "Yes. We can add online payments, appointment booking and enquiry forms that go straight to your WhatsApp or email.",
      },
    ],
    seo: {
      title: "Business website design and development | Akrevia",
      description:
        "Fast business websites that work on phones, explain what you do and make it easy for customers to call or WhatsApp you. Built by Akrevia in Delhi.",
    },
  },
  {
    slug: "mobile-apps",
    chipLabel: "Need an app",
    menuLabel: "Mobile apps",
    title: "Mobile apps",
    headline: "Your staff in the field report back through calls and WhatsApp photos.",
    subhead:
      "We build Android and iPhone apps for your own staff or for your customers. Apps for field work keep working where the signal drops, and sync later.",
    summary:
      "Apps for Android and iPhone, for your staff or your customers. We've built a field app that keeps working without signal and syncs when the phone is back online.",
    say: "Our staff need it on their phones.",
    answer: "A mobile app",
    timeline: "TODO: confirm (usually 8 to 12 weeks)",
    signs: [
      "Field staff send updates as WhatsApp photos, and someone in the office types them up.",
      "You can't tell which jobs are done today without calling your people.",
      "Customers keep asking for an app to order, book or track things.",
      "Your staff work where the network is poor, and online-only tools fail there.",
    ],
    weBuild: [
      "Field apps for visit logs, job updates, photos and signatures that work offline and sync later.",
      "Customer apps for ordering, booking appointments or tracking a request.",
      "One app built once for both Android and iPhone, which keeps the cost of building and updating it down.",
      "The admin panel behind the app, where your office sees everything that comes in.",
      "Sometimes the answer is smaller than you think: a website that works well on phones can do the job without the Play Store or App Store at all.",
    ],
    faqs: [
      {
        question: "Android, iPhone or both?",
        answer:
          "Usually both, built once for the two platforms. If nearly all your users are on Android, we can start there and add iPhone later.",
      },
      {
        question: "Will it work without internet?",
        answer:
          "It can. We've built a field CRM where staff log visits and photos with no signal, and everything syncs when the network returns. We'll tell you on the call whether your app needs this.",
      },
      {
        question: "Do you put the app on the Play Store and App Store?",
        answer:
          "Yes. We handle the submission and the review process. TODO: confirm (The app is published under your own store accounts.)",
      },
      {
        question: "Do I really need an app?",
        answer:
          "Not always. If people would only use it once in a while, a website that works well on phones is cheaper and easier to keep up. We'll tell you which fits.",
      },
    ],
    seo: {
      title: "Mobile app development for Android and iOS | Akrevia",
      description:
        "Android and iPhone apps for your staff or customers, including field apps that keep working without signal. Built by Akrevia in Delhi.",
    },
  },
  {
    slug: "mvp",
    chipLabel: "Have an idea, need an MVP",
    menuLabel: "MVPs for founders",
    title: "MVP",
    headline: "You have an idea for a product and need a first version people can use.",
    subhead:
      "We help you cut the idea down to what has to exist first, then build it so you can put it in front of real users and see what they do.",
    summary:
      "We help you decide what the first version needs, leave out the rest, and build something real users can sign up for and use.",
    say: "I have an idea, but nothing built yet.",
    answer: "A first version (MVP)",
    timeline: "TODO: confirm (usually 4 to 8 weeks)",
    signs: [
      "You've explained the idea many times, but there's nothing to show yet.",
      "You have a long feature list and don't know what to build first.",
      "You've spoken to agencies, and each one describes a different product.",
      "You're not technical and want the trade-offs explained in plain words.",
    ],
    weBuild: [
      "A first version with only the features needed to test the idea with real users.",
      "A web app, a mobile app or both, depending on where your users are.",
      "Sign-up, payments and an admin panel, so you can run it day to day.",
      "Basic tracking so you can see who signs up and what they use.",
      "Sometimes the answer is smaller than you think: a landing page with a waitlist, or a manual version run on forms and WhatsApp, can test the idea before a real build.",
    ],
    faqs: [
      {
        question: "What should go into the first version?",
        answer:
          "Only what you need to find out whether people want it. On the first call we go through your list and mark what can wait. The list usually gets a lot shorter.",
      },
      {
        question: "Will I own the code?",
        answer: "TODO: confirm (Yes. The code, the data and the accounts it runs on are yours.)",
      },
      {
        question: "What happens after the first version launches?",
        answer:
          "We can keep building with you as users give feedback, or hand the code and notes over to the people you hire.",
      },
      {
        question: "Will you sign an NDA?",
        answer:
          "TODO: confirm (Yes. If you'd like one before sharing details, send it over and we'll sign it before the call.)",
      },
    ],
    seo: {
      title: "MVP development for founders | Akrevia",
      description:
        "For founders with a product idea and nothing built yet. Akrevia helps you decide what the first version needs and builds it, web or mobile, so you can test it with real users.",
    },
  },
  {
    slug: "ai",
    chipLabel: "Want to use AI",
    menuLabel: "AI assistants",
    title: "AI",
    headline: "You keep hearing about AI and want to know what it can do for your business.",
    subhead:
      "We look at where your staff's time goes and add AI where it saves real work, like answering routine customer questions or reading documents.",
    summary:
      "We find the tasks where AI saves real time, like replying to routine customer messages or pulling details out of invoices, and build it into the tools you use. If AI isn't the right fit, we'll say so.",
    say: "We answer the same questions all day.",
    answer: "An AI assistant",
    timeline: "TODO: confirm (usually 2 to 6 weeks)",
    signs: [
      "Your staff answer the same customer questions on WhatsApp all day.",
      "Someone reads invoices, forms or PDFs and types the details into a sheet.",
      "You use ChatGPT for work and want something like it connected to your own data.",
      "You've heard AI could help but don't know where to start.",
    ],
    weBuild: [
      "A support bot that answers routine questions on WhatsApp or your website and passes harder ones to a person.",
      "Document reading that pulls details from invoices, forms or PDFs into your system.",
      "A search tool over your own documents, where staff ask a question and get the answer with its source.",
      "AI steps inside a larger automation, like sorting incoming enquiries or drafting replies for someone to check.",
      "Sometimes the answer is smaller than you think: a plain automation with no AI is often cheaper and more reliable. We'll tell you when that's the case.",
    ],
    faqs: [
      {
        question: "Do you train your own AI models?",
        answer:
          "No. We build on established models from the large AI providers and connect them to your data and tools. That is what most business tasks need.",
      },
      {
        question: "Is our data safe if we use AI?",
        answer:
          "TODO: confirm (We use providers and settings that don't train on your data, and we give the AI access only to what the task needs. Before building, we show you where your data goes.)",
      },
      {
        question: "What if the AI gets something wrong?",
        answer:
          "It will, sometimes, so we plan for it. A person checks anything that matters, like payments or promises to customers, and the AI hands over when it isn't sure.",
      },
      {
        question: "Is AI worth it for a business our size?",
        answer:
          "It depends on the task. If something takes your staff hours each week and follows a pattern, it's worth a look. If not, we'll suggest something simpler.",
      },
    ],
    seo: {
      title: "AI for your business: support bots, documents and agents | Akrevia",
      description:
        "Akrevia adds AI to your business where it saves real time: WhatsApp support bots, invoice and document reading, and search over your own files. Based in Delhi.",
    },
  },
];

export function getService(slug: string): Service | undefined {
  return SERVICES.find((s) => s.slug === slug);
}
