export type BlogSection = {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
};

export type BlogPost = {
  id: string;
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  content: { introduction: string; sections: BlogSection[]; conclusion: string };
  featuredImage: string;
  publishedDate: string;
  readingTime: string;
  altText: string;
};

export const BLOG_CATEGORIES = [
  "All Articles",
  "Website Development",
  "UI/UX Design",
  "eCommerce",
  "Web Performance",
  "Digital Strategy",
] as const;

export const BLOG_POSTS: BlogPost[] = [
  {
    id: "professional-website",
    slug: "why-every-business-needs-a-professional-website",
    title: "Why Every Business Needs a Professional Website",
    category: "Website Development",
    excerpt: "A considered website gives people a clear way to understand your business, explore what you offer, and take the next step.",
    featuredImage: "/images/iv-01.jpg",
    publishedDate: "2026-10-20",
    readingTime: "5 min read",
    altText: "A laptop displaying a modern digital workspace",
    content: {
      introduction: "A website is often the first detailed introduction someone has to a business. It gives visitors a place to learn, compare, ask questions, and decide whether to get in touch. A professional website makes those steps feel clear and trustworthy.",
      sections: [
        { heading: "Make a clear first impression", paragraphs: ["Visitors should be able to understand what your business does without searching through a maze of pages. A focused message, consistent visual identity, and thoughtful photography help people orient themselves quickly.", "Professional does not have to mean complicated. The strongest pages often use a clear headline, useful details, and one obvious next step."] },
        { heading: "Be available when customers need you", paragraphs: ["A website gives people a place to find your services, opening information, answers to common questions, or contact details at a time that suits them. It also gives you control over how your offer is explained.", "Unlike a social profile, your website can bring your service information, portfolio, and contact options together in one home that you manage."] },
        { heading: "Build a useful foundation", paragraphs: ["A website works best when its structure reflects real customer needs. Start by deciding what visitors need to know and which action matters most to your business."], bullets: ["Write concise service descriptions in plain language.", "Make contact details and calls to action easy to find.", "Check that pages work well on phones and load without unnecessary friction.", "Review content regularly so it stays accurate as the business changes."] },
      ],
      conclusion: "A professional website is a practical part of how a business communicates. With clear content, a considered design, and reliable development, it can help turn curiosity into a useful conversation.",
    },
  },
  {
    id: "ui-ux-principles",
    slug: "ui-ux-design-principles",
    title: "UI/UX Design Principles for Better User Experiences",
    category: "UI/UX Design",
    excerpt: "Good interface design helps people move through a product with confidence. Start with their needs, then make each interaction easier to understand.",
    featuredImage: "/images/iv-12.jpg",
    publishedDate: "2026-10-19",
    readingTime: "6 min read",
    altText: "Two colleagues discussing ideas around a table",
    content: {
      introduction: "A useful digital product feels understandable from the first interaction. User experience (UX) is the overall journey; user interface (UI) is the set of visual and interactive elements people use along the way. Strong products bring both together.",
      sections: [
        { heading: "Begin with the people using it", paragraphs: ["Before choosing colors or arranging screens, learn what users are trying to do. Talk with customers, review support questions, and map the steps people take today. These observations give design decisions a practical foundation.", "A design should serve the audience and the business goal at the same time. When those goals are clear, it is easier to prioritize features and remove distractions."] },
        { heading: "Make patterns predictable", paragraphs: ["Consistent labels, layouts, and controls reduce the effort required to learn an interface. Buttons should look like buttons, navigation should stay familiar, and important actions should have clear names.", "Visual hierarchy also matters. Size, spacing, contrast, and placement can guide attention without making every element compete for it."] },
        { heading: "Design for feedback and access", paragraphs: ["People need to know when an action worked, when something is loading, and how to fix an error. Helpful feedback makes a product feel responsive and reduces uncertainty."], bullets: ["Use plain language for instructions and error messages.", "Keep text readable and maintain strong color contrast.", "Support keyboard navigation and visible focus states.", "Test flows with real people and refine the parts that cause confusion."] },
      ],
      conclusion: "Better UI/UX comes from careful observation and iteration. A clear, consistent interface helps people complete tasks while giving the product a coherent visual character.",
    },
  },
  {
    id: "ecommerce-planning",
    slug: "planning-a-successful-ecommerce-website",
    title: "How to Plan a Successful eCommerce Website",
    category: "eCommerce",
    excerpt: "An online store needs more than product pages. A good plan connects the catalogue, buying journey, operations, and customer support.",
    featuredImage: "/images/iv-04.jpg",
    publishedDate: "2026-10-18",
    readingTime: "6 min read",
    altText: "A digital interface and devices arranged in a modern workspace",
    content: {
      introduction: "Planning an online store means designing both the customer experience and the systems behind it. Before development begins, define what you will sell, how customers will find products, and what must happen after an order is placed.",
      sections: [
        { heading: "Shape the catalogue around shoppers", paragraphs: ["Organize products using categories and filters that make sense to customers. Each product page should answer common questions with clear descriptions, useful images, options, and availability details.", "Think about how products relate to one another. Related items, bundles, and sensible category paths can help visitors explore without making the page feel crowded."] },
        { heading: "Map the buying journey", paragraphs: ["A straightforward path from product discovery to checkout helps customers stay focused. Explain delivery, returns, payment methods, and any extra costs before the final step so there are fewer surprises.", "Plan for mobile shopping from the start. Controls, product images, and forms should remain comfortable to use on a smaller screen."] },
        { heading: "Plan the operation behind the store", paragraphs: ["An eCommerce site depends on reliable processes for inventory, payments, fulfilment, and customer questions. Choose integrations that suit the way the business actually operates, and decide who will maintain product information."], bullets: ["Confirm payment and delivery requirements early.", "Prepare product images and accurate descriptions.", "Define how stock, cancellations, and returns will be handled.", "Test the complete order flow before launch."] },
      ],
      conclusion: "A successful store is easier to build when customer needs and business operations are planned together. Start with a focused catalogue and a clear purchase journey, then expand as you learn what shoppers need.",
    },
  },
  {
    id: "responsive-design",
    slug: "responsive-web-design-guide",
    title: "Responsive Web Design: A Complete Beginner's Guide",
    category: "Website Development",
    excerpt: "Responsive design helps a website adapt to different screens, input methods, and browsing contexts without losing its clarity.",
    featuredImage: "/images/iv-02.jpg",
    publishedDate: "2026-10-17",
    readingTime: "5 min read",
    altText: "Digital devices and interface elements in a workspace",
    content: {
      introduction: "People visit websites on phones, tablets, laptops, and large desktop screens. Responsive web design lets a page adjust to those different conditions while keeping its content readable and its controls usable.",
      sections: [
        { heading: "Let content guide the layout", paragraphs: ["A responsive layout uses flexible widths and spacing instead of assuming every visitor has the same screen. Content should reflow naturally, with columns stacking when they no longer have enough room.", "Designing from a small screen upward can help teams identify what matters most. It encourages a clear reading order before extra space is used for more elaborate layouts."] },
        { heading: "Use images and type that adapt", paragraphs: ["Images should scale without stretching and should not push essential content off screen. Responsive image sizes help provide an appropriate asset for the device, while readable type sizes and line lengths support comfortable reading.", "Navigation may need to change shape on narrow screens, but its labels and purpose should remain easy to understand."] },
        { heading: "Test real interactions", paragraphs: ["Responsive design includes more than fitting a page into a viewport. Touch targets, keyboard access, form fields, and menus should work with the input method people have available."], bullets: ["Check pages at several viewport widths, not only one phone size.", "Try navigation and forms using touch and keyboard.", "Look for overflow, overlapping text, and hard-to-tap controls.", "Compress and size images for the context where they appear."] },
      ],
      conclusion: "Responsive design is a way of building for varied browsing conditions. Flexible layouts, adaptable media, and hands-on testing help a website remain useful as screens and contexts change.",
    },
  },
  {
    id: "website-speed",
    slug: "why-website-speed-matters",
    title: "Website Performance: Why Speed Matters",
    category: "Web Performance",
    excerpt: "A fast, steady website feels easier to use. Thoughtful media, efficient code, and regular checks can keep the experience responsive.",
    featuredImage: "/images/iv-05.jpg",
    publishedDate: "2026-10-16",
    readingTime: "5 min read",
    altText: "A close view of a digital display in a workspace",
    content: {
      introduction: "Website speed shapes how a page feels. When content appears steadily and controls respond quickly, visitors can focus on what they came to do. Slow pages can interrupt that experience, especially on mobile networks or older devices.",
      sections: [
        { heading: "Performance is part of usability", paragraphs: ["A page that takes too long to become useful creates friction. Visitors may be trying to compare services, read an article, or complete a form; delays make each task feel harder.", "Performance also affects how stable a page feels. Avoiding layout shifts helps people keep their place and prevents controls from moving while they are being used."] },
        { heading: "Start with the largest opportunities", paragraphs: ["Large images, unnecessary scripts, and unoptimized fonts are common sources of extra page weight. Review what each page truly needs and make sure assets are sized for their actual display area.", "Measure before changing things. A performance check can show which pages or resources deserve attention first, and repeated checks help confirm that an improvement worked."] },
        { heading: "Keep performance in the workflow", paragraphs: ["Performance is easier to maintain when it is considered during design and development rather than left until launch. Teams can keep pages lean by reviewing new assets and dependencies as they are added."], bullets: ["Resize and compress images while preserving visible quality.", "Remove scripts and styles that are no longer needed.", "Load below-the-fold media only when it is needed.", "Recheck key pages after significant content or feature updates."] },
      ],
      conclusion: "A responsive website supports a calmer, more usable experience. Regular measurement and small, deliberate improvements help performance remain part of the product as it grows.",
    },
  },
  {
    id: "digital-presence",
    slug: "building-a-strong-digital-presence",
    title: "Building a Strong Digital Presence for Your Business",
    category: "Digital Strategy",
    excerpt: "A coherent digital presence helps people recognize your business and find useful information across the places they meet you online.",
    featuredImage: "/images/iv-03.jpg",
    publishedDate: "2026-10-15",
    readingTime: "5 min read",
    altText: "A bright contemporary workspace with connected digital devices",
    content: {
      introduction: "A business’s digital presence is the collection of places where people encounter it online. A useful website, accurate profiles, and relevant content can work together to explain what the business does and how to take the next step.",
      sections: [
        { heading: "Start with a clear position", paragraphs: ["Before choosing channels, decide who the business serves and what people should understand about its offer. A concise description makes it easier to keep messages consistent across a website, directory listing, or social profile.", "Consistency does not mean repeating identical copy everywhere. It means preserving the same core information and tone while adapting the format to each place."] },
        { heading: "Choose channels you can maintain", paragraphs: ["A smaller set of well-maintained channels can be more useful than a long list of inactive profiles. Prioritize the places your audience uses and make sure those listings point to current information.", "Your website can act as the central reference point for services, contact options, and deeper information. Other channels can guide people there when they want to learn more."] },
        { heading: "Make progress a regular habit", paragraphs: ["Digital presence improves through useful, steady maintenance. Review how customers find you, keep important details current, and publish material that answers real questions rather than filling a calendar."], bullets: ["Use the same business name and contact details across profiles.", "Keep service descriptions, hours, and links accurate.", "Create helpful content based on customer questions.", "Review engagement and enquiries to decide what to improve next."] },
      ],
      conclusion: "A strong digital presence comes from clear information and consistent care. By choosing the right channels and keeping them useful, a business makes it easier for people to understand and connect with it.",
    },
  },
  {
    id: "accessibility-basics",
    slug: "website-accessibility-basics",
    title: "Accessibility Basics Every Website Should Get Right",
    category: "UI/UX Design",
    excerpt: "An accessible website works for more people, in more situations. A few dependable habits make a noticeable difference.",
    featuredImage: "/images/iv-16.jpg",
    publishedDate: "2026-10-14",
    readingTime: "6 min read",
    altText: "A group of colleagues raising their hands together around a table",
    content: {
      introduction: "Accessibility means people can perceive, understand, and use a website regardless of ability, device, or circumstance. It helps people who use screen readers or keyboards, and it also helps anyone browsing in bright sunlight, on a small screen, or with one hand busy.",
      sections: [
        { heading: "Start with structure", paragraphs: ["Meaningful headings, lists, and landmarks give a page a shape that assistive technology can announce. When headings follow a logical order, people can skim a page and jump straight to the section they need.", "Use real buttons for actions and real links for navigation. Native elements come with keyboard support and sensible behaviour built in, which is far easier than recreating them later."] },
        { heading: "Make content perceivable", paragraphs: ["Text needs enough contrast against its background to stay readable, and information should never rely on color alone. An error shown only in red, for example, can be missed by people with color vision differences.", "Images that carry meaning need descriptive alternative text, while purely decorative images can be hidden from screen readers so they do not add noise."] },
        { heading: "Check it the way people use it", paragraphs: ["Automated checkers are a helpful starting point, but they cannot judge everything. A short manual review often reveals the issues that matter most."], bullets: ["Navigate key pages using only the keyboard and watch for a visible focus indicator.", "Zoom the page to 200% and confirm nothing overlaps or disappears.", "Label every form field and explain errors in plain language.", "Provide captions or transcripts for video and audio content."] },
      ],
      conclusion: "Accessibility is not a separate feature to add at the end; it is part of building a usable website. Small, consistent decisions make a site more welcoming for everyone who visits.",
    },
  },
  {
    id: "product-pages",
    slug: "product-pages-that-help-customers-decide",
    title: "Writing Product Pages That Help Customers Decide",
    category: "eCommerce",
    excerpt: "A good product page answers the questions a shopper would ask in a store. Clear details and honest information build the confidence to buy.",
    featuredImage: "/images/iv-08.jpg",
    publishedDate: "2026-10-13",
    readingTime: "5 min read",
    altText: "Bright strands of blue and violet light radiating from a centre point",
    content: {
      introduction: "Online shoppers cannot pick up a product, try it on, or ask a nearby assistant. The product page has to do that work instead, giving people enough information to feel sure about their choice.",
      sections: [
        { heading: "Lead with what matters most", paragraphs: ["Put the product name, price, key options, and the add-to-cart button where people can see them without hunting. Then support that summary with the details shoppers need to compare and decide.", "Write descriptions for customers rather than for a catalogue. Explain what the product does, who it suits, and how it is used, in plain and specific language."] },
        { heading: "Show the product clearly", paragraphs: ["Good images reduce uncertainty. Show the product from several angles, include a sense of scale, and display each variant so people know exactly what they will receive.", "Keep images consistent in style and lighting across the catalogue. A tidy, consistent presentation makes the whole store feel more trustworthy."] },
        { heading: "Answer questions before they are asked", paragraphs: ["Many abandoned purchases come down to unanswered questions. Anticipate them on the page so shoppers do not have to leave to find out."], bullets: ["State sizes, materials, dimensions, and compatibility clearly.", "Show stock status and expected delivery times.", "Link to returns, exchanges, and warranty information.", "Include genuine reviews or common questions where you have them."] },
      ],
      conclusion: "Product pages work best when they are written for the person deciding. Clear summaries, honest details, and helpful images turn browsing into confident buying.",
    },
  },
  {
    id: "image-optimization",
    slug: "optimizing-images-for-a-faster-website",
    title: "Optimizing Images for a Faster Website",
    category: "Web Performance",
    excerpt: "Images are often the heaviest part of a page. Choosing the right format, size, and loading strategy keeps them sharp without slowing visitors down.",
    featuredImage: "/images/iv-09.jpg",
    publishedDate: "2026-10-12",
    readingTime: "5 min read",
    altText: "A glowing blue network of connected points on a dark background",
    content: {
      introduction: "Photography and illustration bring a website to life, but large, unoptimized files can make pages slow to load, especially on mobile connections. The goal is simple: deliver images that look good at the size they are actually displayed.",
      sections: [
        { heading: "Size images for where they appear", paragraphs: ["A photo shown in a 400-pixel card does not need to be 4000 pixels wide. Export images close to their largest display size and let responsive image techniques serve smaller versions to smaller screens.", "Cropping also helps. Removing empty or irrelevant space reduces file size and often makes the composition stronger."] },
        { heading: "Choose modern formats", paragraphs: ["Formats such as WebP and AVIF usually produce much smaller files than older JPEG or PNG images at similar visual quality. Many frameworks and image services can generate these formats automatically.", "Use SVG for simple icons and logos. Vector graphics stay crisp at any size and are often tiny in file size."] },
        { heading: "Load images thoughtfully", paragraphs: ["Not every image needs to load immediately. Prioritize what visitors see first and let the rest arrive as they scroll."], bullets: ["Lazy-load images that appear below the fold.", "Give important above-the-fold images a higher loading priority.", "Always set width and height so the layout does not jump while images load.", "Write useful alt text so images remain meaningful if they fail to load."] },
      ],
      conclusion: "Image optimization is one of the most effective ways to speed up a website. With sensible sizes, modern formats, and careful loading, pages stay fast without sacrificing visual quality.",
    },
  },
  {
    id: "local-seo",
    slug: "local-seo-basics-for-service-businesses",
    title: "Local SEO Basics for Service Businesses",
    category: "Digital Strategy",
    excerpt: "When people search for services nearby, clear and consistent local information helps them find you. A few fundamentals go a long way.",
    featuredImage: "/images/iv-21.jpg",
    publishedDate: "2026-10-11",
    readingTime: "5 min read",
    altText: "A person on a hilltop pointing towards a bright point in the evening sky",
    content: {
      introduction: "Many customers look for a business by searching for a service and a location, or simply adding \"near me\". Local search optimization helps your business appear in those results with accurate details that make it easy to get in touch.",
      sections: [
        { heading: "Claim and complete your business profile", paragraphs: ["A complete business profile on major search and map platforms is often the first thing people see. Add your categories, service area, hours, photos, and a clear description of what you offer.", "Keep this information current. Changes to hours, phone numbers, or addresses should be updated promptly so customers are not left with outdated details."] },
        { heading: "Keep your details consistent", paragraphs: ["Your business name, address, and phone number should match across your website, profiles, and directories. Consistency helps search engines and customers trust that the information is correct.", "Your website should also make location information easy to find, ideally in the footer and on a dedicated contact page."] },
        { heading: "Create locally relevant content", paragraphs: ["Pages that clearly describe the services you provide and the areas you serve help search engines connect your business with local searches."], bullets: ["Describe each core service on its own page in plain language.", "Mention the neighbourhoods or cities you serve where it is genuinely relevant.", "Encourage satisfied customers to leave honest reviews, and respond to them.", "Make sure your site works well on phones, where most local searches happen."] },
      ],
      conclusion: "Local SEO is less about tricks and more about being accurate, consistent, and helpful. When your information is clear everywhere people look, it becomes easier for nearby customers to choose you.",
    },
  },
  {
    id: "website-technology",
    slug: "choosing-the-right-technology-for-your-website",
    title: "Choosing the Right Technology for Your Website",
    category: "Website Development",
    excerpt: "Website builders, content management systems, and custom builds each suit different needs. The right choice depends on your goals, content, and team.",
    featuredImage: "/images/iv-07.jpg",
    publishedDate: "2026-10-10",
    readingTime: "6 min read",
    altText: "Three-dimensional letters surrounded by flowing lines on a digital grid",
    content: {
      introduction: "There is no single best way to build a website. The right technology depends on what the site needs to do, who will update it, and how much it is expected to grow. Thinking about those questions early prevents costly rebuilds later.",
      sections: [
        { heading: "Website builders", paragraphs: ["Hosted website builders let you create pages with visual editors and ready-made templates. They can work well for small sites that need to launch quickly with limited custom functionality.", "The trade-off is flexibility. Custom features, unusual layouts, or deeper integrations can be difficult or impossible within the platform's limits."] },
        { heading: "Content management systems and custom builds", paragraphs: ["A content management system separates content from design, so your team can update text, images, and articles without touching code. It suits sites that publish regularly or have many pages.", "A custom-built website or web application offers the most control over design, performance, and functionality. It is a strong fit when your business has specific workflows, integrations, or performance needs."] },
        { heading: "Questions to ask before deciding", paragraphs: ["A short list of practical questions can make the decision much clearer."], bullets: ["Who will update the content, and how often?", "Which features or integrations does the site need now and in the next few years?", "How important are speed, security, and accessibility for your audience?", "What budget is available for building and for ongoing maintenance?"] },
      ],
      conclusion: "The best technology is the one that fits your goals and the people who will look after the site. A thoughtful choice at the start makes a website easier to grow and maintain.",
    },
  },
  {
    id: "form-design",
    slug: "designing-forms-people-finish",
    title: "Designing Forms People Actually Finish",
    category: "UI/UX Design",
    excerpt: "Forms are where many visitors become customers. Fewer fields, clear labels, and helpful errors make them easier to complete.",
    featuredImage: "/images/iv-19.jpg",
    publishedDate: "2026-10-09",
    readingTime: "5 min read",
    altText: "A balanced stack of smooth stones on a beach at sunset",
    content: {
      introduction: "Contact forms, sign-ups, and checkouts are often the most important moments on a website. A confusing or demanding form can stop someone who was ready to take the next step, so it is worth designing them with care.",
      sections: [
        { heading: "Ask only for what you need", paragraphs: ["Every extra field asks for more time and effort. Review each one and remove anything that is not essential for the next step; you can always gather more detail later in the conversation.", "Mark optional fields clearly, or better still, leave them out. Grouping related fields together also makes a longer form feel more manageable."] },
        { heading: "Make every field easy to understand", paragraphs: ["Use visible labels above each field rather than relying on placeholder text, which disappears as soon as someone starts typing. Labels should say exactly what is needed in plain words.", "Choose the right input types so phones show the appropriate keyboard, and support autofill so people can complete common details quickly."] },
        { heading: "Help people recover from mistakes", paragraphs: ["Errors are normal. What matters is how quickly someone can fix them and move on."], bullets: ["Explain what went wrong and how to fix it, next to the relevant field.", "Validate at sensible moments, not on every keystroke.", "Keep the information people have already entered if something fails.", "Confirm clearly when the form has been submitted successfully."] },
      ],
      conclusion: "A well-designed form feels quick and respectful of people's time. Fewer fields, clear labels, and supportive error handling help more visitors reach the finish line.",
    },
  },
  {
    id: "checkout-friction",
    slug: "reducing-checkout-friction",
    title: "Reducing Checkout Friction in Your Online Store",
    category: "eCommerce",
    excerpt: "Checkout is the last step between interest and an order. Removing small obstacles helps more shoppers complete their purchase.",
    featuredImage: "/images/iv-10.jpg",
    publishedDate: "2026-10-08",
    readingTime: "5 min read",
    altText: "A stream of blue fibre-optic light flowing across a dark background",
    content: {
      introduction: "By the time a shopper reaches checkout, they have already decided they want something. A smooth checkout respects that decision by making payment and delivery simple, predictable, and secure.",
      sections: [
        { heading: "Remove surprises", paragraphs: ["Unexpected costs are a common reason people abandon a purchase. Show delivery charges, taxes, and estimated delivery dates as early as possible, ideally before the final payment step.", "Make returns and support information easy to find from the checkout so shoppers do not need to leave to look for reassurance."] },
        { heading: "Keep the steps short and clear", paragraphs: ["Offer guest checkout so people are not forced to create an account before buying. Account creation can be suggested after the order is complete.", "Show progress through the checkout and keep the order summary visible, so shoppers always know what they are buying and how far they have to go."] },
        { heading: "Make payment feel safe and familiar", paragraphs: ["People are more comfortable paying with methods they already know and trust. A clean, consistent design also signals that the store is reliable."], bullets: ["Offer the payment methods your customers commonly use.", "Keep forms short and support address and card autofill.", "Show clear confirmation and send an order email straight away.", "Test the full checkout on mobile devices regularly."] },
      ],
      conclusion: "Small improvements at checkout can have a meaningful effect on completed orders. Clear costs, short steps, and familiar payment options help turn baskets into purchases.",
    },
  },
  {
    id: "core-web-vitals",
    slug: "core-web-vitals-explained",
    title: "Core Web Vitals Explained in Plain Language",
    category: "Web Performance",
    excerpt: "Core Web Vitals describe how quickly a page loads, responds, and settles. Understanding them helps you focus on improvements visitors will notice.",
    featuredImage: "/images/iv-06.jpg",
    publishedDate: "2026-10-07",
    readingTime: "6 min read",
    altText: "A burst of glowing blue fibre-optic strands against a dark background",
    content: {
      introduction: "Core Web Vitals are a set of measurements Google uses to describe real-world page experience. They focus on three things people notice: how quickly the main content appears, how fast the page responds to interaction, and how stable the layout is while it loads.",
      sections: [
        { heading: "Largest Contentful Paint (LCP)", paragraphs: ["LCP measures how long it takes for the largest visible element, often a hero image or main heading, to appear. A good target is within 2.5 seconds of the page starting to load.", "Optimizing large images, using fast hosting, and avoiding render-blocking resources usually improves LCP."] },
        { heading: "Interaction to Next Paint (INP) and Cumulative Layout Shift (CLS)", paragraphs: ["INP reflects how quickly a page responds when someone clicks, taps, or types. A good INP is 200 milliseconds or less. Heavy JavaScript running at the wrong moment is a common cause of slow responses.", "CLS measures unexpected movement of content as a page loads. A good score is 0.1 or less. Reserving space for images, embeds, and ads keeps layouts stable."] },
        { heading: "Where to start", paragraphs: ["You do not need to be a performance specialist to make progress. Measure first, then fix the biggest issues on your most important pages."], bullets: ["Check key pages with tools such as PageSpeed Insights.", "Compress and correctly size large images.", "Reduce or defer JavaScript that is not needed immediately.", "Set dimensions on media so content does not jump while loading."] },
      ],
      conclusion: "Core Web Vitals turn page experience into measurable targets. Focusing on loading, responsiveness, and stability helps create a website that feels fast and dependable.",
    },
  },
  {
    id: "website-analytics",
    slug: "measuring-what-matters-website-analytics",
    title: "Measuring What Matters: Website Analytics for Small Businesses",
    category: "Digital Strategy",
    excerpt: "Analytics can feel overwhelming. Focusing on a few meaningful measures shows what is working and where to improve next.",
    featuredImage: "/images/iv-20.jpg",
    publishedDate: "2026-10-06",
    readingTime: "5 min read",
    altText: "A stack of smooth stones beside a small green plant growing in sand",
    content: {
      introduction: "Website analytics tools collect a great deal of data, but not all of it is useful. For most small businesses, a handful of well-chosen measures is enough to understand how the website supports real goals.",
      sections: [
        { heading: "Start with your goals", paragraphs: ["Decide what you want the website to achieve, such as enquiries, bookings, or sales. These outcomes become your most important measurements.", "Set up tracking for those actions, such as form submissions or completed purchases, so you can see how often they happen and where they come from."] },
        { heading: "Focus on a few useful measures", paragraphs: ["Look at where visitors come from, which pages they visit most, and which pages lead to enquiries. Patterns over weeks and months are more meaningful than day-to-day changes.", "Pay attention to pages with plenty of visits but few next steps. They are often the best places to improve content or calls to action."] },
        { heading: "Turn data into decisions", paragraphs: ["Analytics is only valuable when it leads to action. Review it regularly and make small, deliberate changes."], bullets: ["Review key numbers monthly rather than every day.", "Compare similar time periods to account for seasonal changes.", "Change one thing at a time so you can see its effect.", "Respect privacy laws and be transparent about the data you collect."] },
      ],
      conclusion: "Good analytics helps you make calmer, better-informed decisions. By measuring what matters and acting on it, your website can keep improving alongside your business.",
    },
  },
];

export function getBlogPost(slug: string) {
  return BLOG_POSTS.find((post) => post.slug === slug);
}
