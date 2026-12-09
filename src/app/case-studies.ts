/**
 * Editorial companions to the project facts in data.ts.
 * Keep claims grounded in supplied portfolio material and the current résumé.
 * Source notes and open questions live in docs/source-audit.md, not public copy.
 */
export interface CaseStudy {
  title: string;
  shortTitle: string;
  premise: string;
  problem: string;
  decisionTitle: string;
  decision: string;
  result: string;
  captions: Record<string, string>;
}

export const caseStudies: Record<string, CaseStudy> = {
  inkfire: {
    title: "From roster to ready.",
    shortTitle: "Artwork meets production.",
    premise:
      "I led the full-stack work on Inkfire, a workspace that turns uniform artwork and roster data into print-ready files.",
    problem:
      "A jersey is more than a design. Names, numbers, sizes, artwork, and order details all have to agree before it reaches production. I worked across the interface and data architecture to bring those parts into one workflow.",
    decisionTitle: "Keep the artwork close to the data.",
    decision:
      "I designed live personalization tools that put editable player details beside the garment preview. I paired that work with roster validation, SVG and PDF previews, and asynchronous print validation. The person preparing an order can work with the design and its production details in the same workspace.",
    result:
      "I brought templates, personalization, assets, orders, and production output together. The resulting workspace supports the path from a reusable design to an individual player’s garment and its production files.",
    captions: {
      "/projects/inkfire/template-workspace.png":
        "The template workspace: front and back artwork, editable styles, and reusable design controls. Local test data.",
      "/projects/inkfire/personalization-editor.png":
        "Player details beside the garment: number, positioning, and guides in the personalization editor. Local test data.",
      "/projects/inkfire/paired-garment-workflow.png":
        "A paired garment workflow brings the jersey and shorts into the same production view. Local test data.",
      "/projects/inkfire/order-management.png":
        "Order management connects the design work to the items being prepared for production. Local test data.",
      "/projects/inkfire/font-library.png":
        "A shared font library supports the artwork used across templates and orders. Local test data.",
    },
  },
  pga: {
    title: "Three systems. One booking.",
    shortTitle: "A clearer path to the first lesson.",
    premise:
      "I led the React booking experience for PGA TOUR Superstore, connecting its commerce platform with the uSchedule API.",
    problem:
      "Booking a lesson means choosing a service, a date, a time, and an instructor. Those choices needed to work together inside a Salesforce Commerce Cloud storefront while connecting to a separate scheduling service.",
    decisionTitle: "Make the integration feel like one journey.",
    decision:
      "I built the React flow and connected Salesforce Commerce Cloud with uSchedule. The experience moves from service selection to availability, review, and confirmation within the storefront. A final review brings the appointment details together before the customer books.",
    result:
      "Customers could book fittings and lessons through one responsive experience. I delivered the React application and integration work with the Capgemini team, bringing the storefront and scheduler into a shared customer journey.",
    captions: {
      "/screenshots/pga.png":
        "The PGA TOUR Superstore storefront provides the context for the appointment-booking experience.",
      "/projects/pga.png":
        "Nearby stores appear within the booking panel so the customer can choose a location.",
      "/projects/pga-2.png":
        "Service selection starts the booking flow with the type of lesson the customer wants.",
      "/projects/pga-3.png":
        "The calendar lets the customer choose a date before continuing through the appointment flow.",
      "/projects/pga-4.png":
        "The final review brings the service, location, date, time, instructor, and payment details together.",
      "/projects/pga-5.png":
        "The confirmation page closes the journey with a booked lesson and a route to the customer’s bookings.",
    },
  },
  asics: {
    title: "Different markets. Shared foundations.",
    shortTitle: "Forms that travel well.",
    premise:
      "I built reusable contact and warranty forms for ASICS, connecting regional content to shared interface and validation patterns.",
    problem:
      "Contact and warranty experiences need to accommodate regional content while maintaining a consistent brand experience. I worked on the forms that bring those requirements together.",
    decisionTitle: "Share the behavior. Let the content vary.",
    decision:
      "I built dynamic forms with Next.js and Material UI, using Contentstack for regional content. Shared components and validation patterns gave the forms a common foundation while allowing content to adapt across markets.",
    result:
      "Contact and warranty flows became easier to adapt across global markets. I delivered the form implementation with the Capgemini team and contributed reusable patterns for the people building and maintaining those experiences.",
    captions: {
      "/screenshots/asics.png":
        "The ASICS storefront: the wider brand context for the customer-support experience.",
      "/projects/asics.png":
        "Contact-detail fields apply the shared interface patterns to a detailed customer-support form.",
      "/projects/asics-1.png":
        "The help center connects customer questions to the relevant support routes.",
      "/projects/asics-2.png":
        "A contact form carries the same interface foundation into another customer-support flow.",
    },
  },
  "groove-motive": {
    title: "A catalogue you can enter.",
    shortTitle: "A place for the music.",
    premise:
      "I designed and built an immersive home for Groove Motive Records, bringing its music catalogue into an interactive listening room.",
    problem:
      "The Los Angeles label needed a home for releases, events, and video. I took on the design and frontend development, connecting those parts through a responsive visual system.",
    decisionTitle: "Give the catalogue a sense of place.",
    decision:
      "I created a WebGL listening room with React, Three.js, and GSAP, placing the catalogue inside a space visitors can explore. Alongside that experience, I built dedicated views for releases, events, and videos so the label’s work has a clear editorial structure.",
    result:
      "The label’s catalogue became a responsive visual world, with a listening room at its center and a connected home for its wider activity. I designed and built the core experience through Chize LLC.",
    captions: {
      "/projects/groove-motive/hero-2026.jpg":
        "Current live capture, December 2026: the Listening Room opening turns release artwork into an explorable gallery.",
      "/projects/groove-motive/gallery-controls-2026.jpg":
        "Current live capture, December 2026: the gallery entry explains how to move, look, listen, and collect before entering the room.",
      "/projects/groove-motive/releases-2026.jpg":
        "Current live capture, December 2026: the release catalogue pairs cover artwork with artist details and direct listening and purchase links.",
      "/projects/groove-motive/events-2026.jpg":
        "Current live capture, December 2026: event listings bring dates, venues, descriptions, and event artwork into a shared editorial layout.",
      "/projects/groove-motive/videos-2026.jpg":
        "Current live capture, December 2026: the video page presents a Dateless performance at Tiki’s alongside its event title.",
      "/projects/groove-motive/hero.jpg":
        "The listening room turns release artwork into an explorable gallery.",
      "/projects/groove-motive/gallery-controls.jpg":
        "The gallery entry introduces the listening room and its navigation controls.",
      "/projects/groove-motive/releases.jpg":
        "The release archive gives the catalogue a direct, artwork-led browsing view.",
      "/projects/groove-motive/events.jpg":
        "Events connect the label’s recorded music with its live activity.",
      "/projects/groove-motive/videos.jpg":
        "The video section gives performances and label content a dedicated home.",
      "/projects/groove-motive/about.jpg":
        "The About page introduces the people and intent behind the label.",
    },
  },
  ugg: {
    title: "One platform. Many storefronts.",
    shortTitle: "The work before checkout.",
    premise:
      "I built commerce features for Deckers’ shared North American platform and led the pre-checkout engineering team.",
    problem:
      "My work at Deckers spanned a family of brands, including UGG. I worked on the storefront features that help customers move from browsing toward a purchase, while coordinating in-house engineers and delivery partners.",
    decisionTitle: "Make the shared work reusable.",
    decision:
      "I developed reusable SFRA features and turned product requirements into technical plans and acceptance criteria. The work included StoreConnect pickup, back-in-stock notifications, and TerraCycle features across the Deckers portfolio. My role combined implementation with giving the team a clear account of what needed to be built.",
    result:
      "I shipped production storefront work while leading the North American pre-checkout team. The shared platform supported features across multiple brands, with reusable implementation patterns and defined requirements for the engineers delivering them.",
    captions: {
      "/screenshots/ugg.png":
        "The UGG storefront, shown as brand context for my work on the shared Deckers commerce platform.",
      "/projects/ugg.png":
        "UGG product browsing: category filters, product imagery, color choices, and wishlist controls.",
      "/projects/ugg-1.png":
        "A UGG campaign view pairs brand photography with routes into the product collection.",
    },
  },
  prana: {
    title: "Commerce through a transition.",
    shortTitle: "Shopping and publishing, together.",
    premise:
      "I helped modernize prAna’s commerce platform and built shopping tools, editorial experiences, and publishing workflows.",
    problem:
      "My work at prAna covered both sides of the storefront: the tools customers use to shop and the tools the team uses to publish. I contributed to the Columbia Sportswear multi-brand migration to SFRA while developing features for prAna’s own experience.",
    decisionTitle: "Build for the people maintaining the site, too.",
    decision:
      "Alongside shopping tools, fit guides, and interactive editorial content, I created publishing tools with PHP and AEM. I also partnered with UX, merchandising, and site teams on Optimizely experiments. That work connected the customer-facing interface to the team’s ongoing publishing and testing needs.",
    result:
      "I contributed to the commerce migration and delivered tools that supported shopping, content updates, and experimentation. The work gave the brand a Salesforce commerce foundation alongside the publishing workflows needed to keep its storefront evolving.",
    captions: {
      "/screenshots/prana.png":
        "The prAna storefront combines campaign imagery with direct routes into shopping.",
      "/projects/prana.png":
        "Category navigation and product filters help customers move through the women’s clothing collection.",
      "/projects/prana-1.png":
        "The men’s shorts listing shows product filters, sorting, color options, and a shared card layout.",
      "/projects/prana-2.png":
        "A product-detail view brings fit, size, color, and purchase controls beside the garment imagery.",
      "/projects/prana-3.png":
        "The checkout view groups shipping information and delivery choices beside the order summary.",
    },
  },
  disney: {
    title: "The details before payment.",
    shortTitle: "Storefront work that reaches checkout.",
    premise:
      "I built reusable SFRA storefront components and led the Apple Pay integration for Disney’s commerce experience with the Capgemini team.",
    problem:
      "My work covered both the visible storefront and the payment integration behind checkout. I developed interface components, established shared frontend standards, and worked through the requests and responses involved in adding Apple Pay.",
    decisionTitle: "Validate the integration as well as the interface.",
    decision:
      "I led the Apple Pay integration for SFRA checkout and used Postman to validate payment requests and responses. Alongside that work, I built reusable interface components and shared frontend standards. The scope reached from the customer-facing screen to the integration it depended on.",
    result:
      "I helped deliver Apple Pay checkout and reusable storefront work with the Capgemini team. Shared frontend standards supported a consistent implementation approach for the people building and maintaining the experience.",
    captions: {
      "/screenshots/disney.png":
        "The Disney Store homepage provides the wider storefront context for my commerce work.",
      "/projects/disney.png":
        "A clothing category view with product filters, color options, and quick-shop controls.",
      "/projects/disney-1.png":
        "The wishlist presents a themed view with selectable character artwork.",
      "/projects/disney-2.png":
        "The checkout payment step, shown as storefront context, with payment choices beside the order summary.",
      "/projects/disney-3.png":
        "A personalized product-detail view brings the artwork, product information, and personalization control together.",
      "/projects/disney-4.png":
        "The shopping bag keeps the personalized item and order summary visible before checkout.",
    },
  },
  "there-is-a-light": {
    title: "From mission to application.",
    shortTitle: "A public site with a working CMS behind it.",
    premise:
      "I built the Next.js site and Payload CMS for There Is A Light Foundation, connecting its public stories with publishing and grant workflows.",
    problem:
      "The foundation’s platform needed to bring scholarships, resources, stories, and impact into one site. I worked across the public interface and the content system, including the workflows for applications, video submissions, and donations.",
    decisionTitle: "Give the content a structure the team can use.",
    decision:
      "I modeled programs, reports, profiles, and testimonials in Payload CMS, then connected that structure to the Next.js site. The public experience could present the foundation’s work while the CMS supported the content and grant workflows behind it.",
    result:
      "I delivered a responsive public site with custom publishing and grant workflows. The platform brings the foundation’s programs, stories, and application routes into a connected experience, backed by content models the team can maintain.",
    captions: {
      "/projects/there-is-a-light/hero.jpg":
        "The foundation’s opening view introduces its education mission and offers routes to apply or donate.",
      "/projects/there-is-a-light/mission.jpg":
        "The mission section groups internships, tuition support, online learning, and mentorship into distinct program areas.",
      "/projects/there-is-a-light/impact-feature.jpg":
        "An editorial feature connects the foundation’s education work with a longer account of its mission.",
      "/projects/there-is-a-light/scholar-story.jpg":
        "A testimonial and mission feature give the foundation’s purpose a human context.",
      "/projects/there-is-a-light/scholar-archive.jpg":
        "The scholar archive brings participant stories into an image-led browsing view.",
      "/projects/there-is-a-light/grant-process.jpg":
        "The grant page explains the application, approval, and video-submission sequence before the application form.",
    },
  },
  sackcloth: {
    title: "A storefront with purpose.",
    shortTitle: "The product and the story behind it.",
    premise:
      "I built a custom Shopify theme for Sackcloth & Ashes, bringing product shopping and the brand’s mission into the same storefront.",
    problem:
      "The work needed to support the everyday details of shopping while leaving room for the brand’s story. My role was the Shopify implementation: the theme, reusable publishing sections, and branded interactions.",
    decisionTitle: "Make the editorial pieces reusable.",
    decision:
      "I used Liquid and JavaScript to build the custom theme and its components. Reusable sections gave the storefront flexible publishing tools for product and editorial content, while branded interactions connected those sections to the shopping experience.",
    result:
      "I delivered a tailored storefront with flexible publishing sections. Customers can move between the product range, the brand’s founding story, and its local-impact message within the same Shopify experience.",
    captions: {
      "/screenshots/sackcloth.png":
        "The storefront opening pairs the collection with the brand’s local-impact message.",
      "/projects/sackcloth.png":
        "A blanket product page places detailed photography beside price, materials, and purchasing information.",
      "/projects/sackcloth-1.png":
        "The About page combines a landscape-led opening with the brand’s founding story.",
      "/projects/sackcloth-2.png":
        "An editorial section explains the local-impact mission alongside documentary photography.",
      "/projects/sackcloth-3.png":
        "The cart drawer keeps the current product in view while showing the basket and a route to checkout.",
    },
  },
};
