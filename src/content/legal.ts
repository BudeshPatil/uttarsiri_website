import type { Locale } from "@/lib/i18n/config";
import { SITE } from "@/constants/site";

export type LegalSection = {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
};

export type LegalDocument = {
  kicker: string;
  title: string;
  updatedLabel: string;
  updated: string;
  intro: string;
  sections: LegalSection[];
};

const contactLine = `${SITE.email} or ${SITE.phone}`;

const termsEn: LegalDocument = {
  kicker: SITE.name,
  title: "Terms & Conditions",
  updatedLabel: "Last updated",
  updated: "25 December 2026",
  intro:
    "These Terms & Conditions govern your use of the Uttar Siri website and your purchase of our products. By browsing the site, creating an account, or placing an order, you agree to these terms and to our Privacy Policy.",
  sections: [
    {
      heading: "1. Who we are",
      paragraphs: [
        `Uttar Siri sells traditional North Karnataka grains, millets, pulses, flours, spices and homemade specialities. We operate from ${SITE.address}. You can reach us at ${contactLine}.`,
        "In these terms, “we”, “us” and “our” mean Uttar Siri. “You” means the person using the website or placing an order.",
      ],
    },
    {
      heading: "2. Eligibility and accounts",
      paragraphs: [
        "You must be able to enter a binding contract under Indian law to place an order. If you are under 18, a parent or guardian must place the order and accept these terms.",
        "You are responsible for keeping your login details confidential and for activity on your account. Tell us promptly if you believe your account has been used without permission.",
      ],
      bullets: [
        "Provide accurate name, phone, email and delivery details.",
        "Use one account for your own orders, unless we agree otherwise in writing.",
        "Do not misuse the website, interfere with its security, or place orders that you do not intend to honour.",
      ],
    },
    {
      heading: "3. Products, weights and availability",
      paragraphs: [
        "We describe products as clearly as we can, including pack size, ingredients where shown, and price. Photographs are for illustration. Natural agricultural products can vary slightly in colour, texture and aroma from batch to batch.",
        "Stock, pack sizes and prices may change. If an item in your order is unavailable after you place it, we will contact you to adjust, substitute with your consent, or cancel and refund the unavailable item.",
        "Please read the pack label before use, including any allergen or storage information printed on it. If you have a medical condition or dietary restriction, check with a qualified professional before consuming a product.",
      ],
    },
    {
      heading: "4. Prices, taxes and offers",
      paragraphs: [
        "Prices are shown in Indian Rupees. The amount payable at checkout includes the product price and any delivery charge or tax shown in the order summary.",
        "Coupons and offers apply only as stated, for the stated period, and while stock or campaign limits last. We may withdraw an offer if it was listed in error.",
      ],
    },
    {
      heading: "5. Orders and acceptance",
      paragraphs: [
        "Placing an order is an offer to buy. An order is accepted when we confirm it and begin fulfilment. We may refuse or cancel an order if the product is unavailable, the delivery address is not serviceable, payment fails, the details appear incorrect, or we reasonably suspect fraud or misuse.",
        "Please check the delivery address, PIN code, quantities and payment method before you place the order.",
      ],
    },
    {
      heading: "6. Payment",
      paragraphs: [
        "You may pay by cash on delivery, where that option is offered for your order, or online through Razorpay using UPI, cards or net banking.",
        "Online payments are processed by Razorpay. We do not store your full card number, CVV or UPI PIN. An order paid online is confirmed only after the payment is successfully verified.",
        "For cash on delivery, please keep the payable amount ready. Repeated refusal of confirmed cash-on-delivery orders may lead us to limit that payment option for future orders.",
      ],
    },
    {
      heading: "7. Delivery",
      paragraphs: [
        "We deliver to serviceable PIN codes. Standard and express delivery are offered only where available. Delivery estimates are indicative and can change because of weather, holidays, address issues or courier delays.",
        "Please provide a complete address and a reachable phone number. If a delivery fails because the address is incomplete, nobody is available, or cash on delivery is refused without a valid reason, we may cancel the order or ask you to arrange a further delivery attempt.",
        "Risk in the goods passes to you on delivery to the address you provided, or to a person who accepts the parcel at that address.",
      ],
    },
    {
      heading: "8. Cancellation",
      paragraphs: [
        "You may cancel an order from your account while it has not been shipped, marked out for delivery, delivered, completed or refunded. Once the order has left for delivery, cancellation may not be possible.",
        "We may cancel an order for the reasons in section 5. If we cancel a prepaid order, we will refund the amount paid for the cancelled items through the original payment method, or as otherwise required by the payment provider.",
      ],
    },
    {
      heading: "9. Quality issues, returns and refunds",
      paragraphs: [
        "Food products are perishable or sensitive to handling. We do not accept returns for a change of mind once a pack has been opened, or where the product has been stored incorrectly after delivery.",
        "If you receive a damaged, leaking, expired, incorrect or missing item, contact us within 48 hours of delivery. Share your order number, a short description, and clear photos of the product, pack and label where possible.",
        "After we verify the issue, we will replace the item or refund the affected amount. Refunds for online payments are made to the original payment method. Refunds for cash on delivery are made by a method we confirm with you, such as UPI or bank transfer.",
        "This policy does not limit any rights you have under applicable Indian consumer law.",
      ],
    },
    {
      heading: "10. Acceptable use",
      paragraphs: [
        "You may use the website only for lawful personal or household purchases, or for a bulk enquiry that we agree to fulfil. You must not copy the site, scrape product data, introduce malware, attempt unauthorised access, or use our content to mislead others.",
      ],
    },
    {
      heading: "11. Intellectual property",
      paragraphs: [
        "The Uttar Siri name, logo, website design, text, photographs and other content belong to us or our licensors. You may not use them for commercial purposes without our written permission.",
      ],
    },
    {
      heading: "12. Third-party services",
      paragraphs: [
        "Payments, maps, social login, messaging and delivery may be provided by third parties such as Razorpay, Google, Facebook or courier partners. Their own terms apply to the service they provide. We are not responsible for a third-party service that is outside our reasonable control.",
      ],
    },
    {
      heading: "13. Liability",
      paragraphs: [
        "We take care to supply products as described and to deliver them safely. To the extent permitted by law, we are not liable for indirect or consequential loss, or for delay caused by events beyond our reasonable control.",
        "Nothing in these terms excludes liability that cannot be excluded under Indian law, including liability for fraud or for defective goods where the law does not allow that exclusion.",
      ],
    },
    {
      heading: "14. Privacy",
      paragraphs: [
        "Our Privacy Policy explains how we collect and use personal data when you use the website or place an order. It forms part of these terms.",
      ],
    },
    {
      heading: "15. Changes",
      paragraphs: [
        "We may update these terms to reflect changes in our service, the law, or how the website works. The updated version will be posted on this page with a new date. Continued use of the website after an update means you accept the revised terms.",
        "If a translation of these terms differs from the English version, the English version prevails.",
      ],
    },
    {
      heading: "16. Governing law and contact",
      paragraphs: [
        "These terms are governed by the laws of India. Courts in Karnataka have exclusive jurisdiction, subject to any right you have to approach a consumer forum or other authority under applicable law.",
        `Questions about these terms or an order can be sent to ${SITE.email} or made by phone at ${SITE.phone}. Our usual hours are ${SITE.hours.weekdays}. ${SITE.hours.saturday}.`,
      ],
    },
  ],
};

const privacyEn: LegalDocument = {
  kicker: SITE.name,
  title: "Privacy Policy",
  updatedLabel: "Last updated",
  updated: "25 December 2026",
  intro:
    "This Privacy Policy explains how Uttar Siri collects, uses, shares and protects personal data when you visit our website, create an account, place an order, or contact us. It is intended to meet the requirements of applicable Indian law, including the Digital Personal Data Protection Act, 2023, where it applies to us.",
  sections: [
    {
      heading: "1. Who is responsible",
      paragraphs: [
        `Uttar Siri is responsible for the personal data described in this policy. We operate from ${SITE.address}. For privacy questions or requests, contact us at ${contactLine}.`,
      ],
    },
    {
      heading: "2. Data we collect",
      paragraphs: ["We collect only the data we need to run the store, fulfil orders and support you."],
      bullets: [
        "Account details: name, email address, mobile number, password, and preferred language.",
        "Social login details: if you choose Google or Facebook sign-in, the name and email that provider shares with us for authentication.",
        "Order details: products, quantities, prices, coupons, payment method, payment status, delivery option and order history.",
        "Delivery details: recipient name, phone number, address and PIN code.",
        "Messages: information you send through the contact form, email, phone or WhatsApp.",
        "Newsletter: your email address, if you sign up for updates.",
        "Device and usage data: language preference, cart, wishlist, delivery PIN, recent searches and whether you dismissed an announcement. These may be stored in cookies or in your browser.",
        "Technical data: basic server logs such as IP address, browser type and the pages requested, used to keep the website secure and working.",
      ],
    },
    {
      heading: "3. Payment data",
      paragraphs: [
        "Online payments are processed by Razorpay. We receive payment status and a payment reference so we can confirm your order. We do not store your full card number, CVV, card expiry or UPI PIN.",
        "If you pay cash on delivery, we record that payment method and whether the order was paid.",
      ],
    },
    {
      heading: "4. How we use your data",
      paragraphs: ["We use personal data to:"],
      bullets: [
        "Create and manage your account.",
        "Process orders, payments, cancellations, replacements and refunds.",
        "Deliver orders and contact you about delivery.",
        "Respond to product, order and privacy enquiries.",
        "Send order updates and, if you asked for them, newsletter messages.",
        "Remember your language, cart, wishlist and delivery PIN.",
        "Prevent fraud, secure the website and meet legal obligations.",
      ],
    },
    {
      heading: "5. Consent and other grounds",
      paragraphs: [
        "We process personal data where you consent, where it is needed to fulfil your order or provide a service you asked for, or where Indian law requires or permits the processing.",
        "You may withdraw consent for optional uses, such as the newsletter, by contacting us. Withdrawal does not affect processing that already took place, or processing we still need for an open order, a refund, or a legal obligation.",
      ],
    },
    {
      heading: "6. Cookies and browser storage",
      paragraphs: [
        "We use a language cookie so the website can remember English, Kannada or Hindi. Your browser may also store your cart, wishlist, delivery PIN, login tokens, recent searches and announcement preference.",
        "You can clear cookies and site data in your browser. If you do, you may need to sign in again, and your guest cart or saved PIN may be removed.",
      ],
    },
    {
      heading: "7. Who we share data with",
      paragraphs: [
        "We do not sell your personal data. We share it only as needed to operate the store:",
      ],
      bullets: [
        "Payment processing with Razorpay, when you pay online.",
        "Delivery partners, so your order can reach the address you provided.",
        "Google or Facebook, only if you choose to sign in or link those accounts.",
        "Service providers who host the website or help us run it, under a duty to protect the data.",
        "Authorities, if the law requires disclosure or if it is necessary to protect our rights, customers or the public.",
      ],
    },
    {
      heading: "8. How long we keep data",
      paragraphs: [
        "We keep account and order records for as long as your account is active and for a further period needed for delivery support, refunds, accounting, dispute resolution and legal requirements.",
        "Guest cart, wishlist and PIN data stay in your browser until you clear them or they are no longer needed. Newsletter details are kept until you ask us to remove them.",
      ],
    },
    {
      heading: "9. Security",
      paragraphs: [
        "We use reasonable technical and organisational measures to protect personal data, including access controls and secure payment processing through Razorpay. No website or transmission is completely secure, so please keep your password confidential and contact us if you suspect misuse.",
      ],
    },
    {
      heading: "10. Children",
      paragraphs: [
        "The website is intended for adults shopping for household groceries. We do not knowingly create accounts for children under 18. If you believe a child has given us personal data, contact us and we will delete it where the law requires.",
      ],
    },
    {
      heading: "11. Your rights",
      paragraphs: [
        "Subject to applicable law, you may ask us to:",
      ],
      bullets: [
        "Confirm whether we hold your personal data and give you a summary of it.",
        "Correct inaccurate or incomplete details in your account.",
        "Delete personal data that we no longer need, unless we must keep it for a legal or order-related reason.",
        "Withdraw consent for optional processing.",
        "Nominate another person to exercise your rights if you are unable to do so, where the law provides for this.",
        "Raise a grievance about how we handle your personal data.",
      ],
    },
    {
      heading: "12. Grievance contact",
      paragraphs: [
        `To make a privacy request or raise a grievance, email ${SITE.email} or call ${SITE.phone}. Please include your name, the email or phone on the account, and enough detail for us to identify the request. We will respond within a reasonable time and in line with applicable law.`,
      ],
    },
    {
      heading: "13. Links and third parties",
      paragraphs: [
        "The website may link to Instagram, WhatsApp or other services. Their privacy practices are governed by their own policies. Please read those policies before you share data with them.",
      ],
    },
    {
      heading: "14. Changes to this policy",
      paragraphs: [
        "We may update this policy when our practices or the law change. The revised policy will be posted on this page with a new date.",
        "If a translation of this policy differs from the English version, the English version prevails.",
      ],
    },
    {
      heading: "15. Contact",
      paragraphs: [
        `${SITE.name}, ${SITE.address}. Email: ${SITE.email}. Phone: ${SITE.phone}.`,
      ],
    },
  ],
};

const termsKn: LegalDocument = {
  kicker: "ಉತ್ತರ ಸಿರಿ",
  title: "ನಿಯಮಗಳು ಮತ್ತು ಷರತ್ತುಗಳು",
  updatedLabel: "ಕೊನೆಯ ನವೀಕರಣ",
  updated: "25 ಡಿಸೆಂಬರ್ 2026",
  intro:
    "ಈ ನಿಯಮಗಳು ಉತ್ತರ ಸಿರಿ ವೆಬ್‌ಸೈಟ್ ಬಳಕೆ ಮತ್ತು ನಮ್ಮ ಉತ್ಪನ್ನಗಳ ಖರೀದಿಗೆ ಅನ್ವಯಿಸುತ್ತವೆ. ಸೈಟ್ ಬಳಸುವುದು, ಖಾತೆ ರಚಿಸುವುದು ಅಥವಾ ಆರ್ಡರ್ ಮಾಡುವುದರಿಂದ ನೀವು ಈ ನಿಯಮಗಳು ಮತ್ತು ಗೌಪ್ಯತಾ ನೀತಿಯನ್ನು ಒಪ್ಪುತ್ತೀರಿ.",
  sections: [
    {
      heading: "1. ನಾವು ಯಾರು",
      paragraphs: [
        `ಉತ್ತರ ಸಿರಿ ಸಾಂಪ್ರದಾಯಿಕ ಉತ್ತರ ಕರ್ನಾಟಕ ಧಾನ್ಯ, ಸಿರಿಧಾನ್ಯ, ಬೇಳೆ, ಹಿಟ್ಟು, ಮಸಾಲೆ ಮತ್ತು ಮನೆ ವಿಶೇಷತೆಗಳನ್ನು ಮಾರಾಟ ಮಾಡುತ್ತದೆ. ನಾವು ${SITE.address} ಇಂದ ಕಾರ್ಯನಿರ್ವಹಿಸುತ್ತೇವೆ. ನಮ್ಮನ್ನು ${SITE.email} ಅಥವಾ ${SITE.phone} ಮೂಲಕ ಸಂಪರ್ಕಿಸಬಹುದು.`,
        "ಈ ನಿಯಮಗಳಲ್ಲಿ “ನಾವು” ಎಂದರೆ ಉತ್ತರ ಸಿರಿ. “ನೀವು” ಎಂದರೆ ವೆಬ್‌ಸೈಟ್ ಬಳಸುವ ಅಥವಾ ಆರ್ಡರ್ ಮಾಡುವ ವ್ಯಕ್ತಿ.",
      ],
    },
    {
      heading: "2. ಅರ್ಹತೆ ಮತ್ತು ಖಾತೆಗಳು",
      paragraphs: [
        "ಆರ್ಡರ್ ಮಾಡಲು ಭಾರತೀಯ ಕಾನೂನಿನ ಪ್ರಕಾರ ಒಪ್ಪಂದ ಮಾಡಿಕೊಳ್ಳುವ ಸಾಮರ್ಥ್ಯ ನಿಮಗೆ ಇರಬೇಕು. ನಿಮಗೆ 18 ವರ್ಷಕ್ಕಿಂತ ಕಡಿಮೆ ವಯಸ್ಸಿದ್ದರೆ, ಪೋಷಕರು ಅಥವಾ ಪಾಲಕರು ಆರ್ಡರ್ ಮಾಡಿ ಈ ನಿಯಮಗಳನ್ನು ಒಪ್ಪಬೇಕು.",
        "ನಿಮ್ಮ ಲಾಗಿನ್ ವಿವರಗಳನ್ನು ಗೌಪ್ಯವಾಗಿಡುವುದು ಮತ್ತು ನಿಮ್ಮ ಖಾತೆಯ ಚಟುವಟಿಕೆ ನಿಮ್ಮ ಜವಾಬ್ದಾರಿ. ಖಾತೆಯನ್ನು ಅನುಮತಿಯಿಲ್ಲದೆ ಬಳಸಲಾಗಿದೆ ಎಂದು ತೋರಿದರೆ ನಮಗೆ ತಕ್ಷಣ ತಿಳಿಸಿ.",
      ],
      bullets: [
        "ಸರಿಯಾದ ಹೆಸರು, ಫೋನ್, ಇಮೇಲ್ ಮತ್ತು ಡೆಲಿವರಿ ವಿವರಗಳನ್ನು ನೀಡಿ.",
        "ನಾವು ಬರಹದಲ್ಲಿ ಒಪ್ಪದ ಹೊರತು, ನಿಮ್ಮ ಸ್ವಂತ ಆರ್ಡರ್‌ಗಳಿಗಾಗಿ ಒಂದು ಖಾತೆಯನ್ನು ಬಳಸಿ.",
        "ವೆಬ್‌ಸೈಟ್ ಅನ್ನು ದುರುಪಯೋಗಪಡಿಸಬೇಡಿ, ಭದ್ರತೆಗೆ ಅಡ್ಡಿಪಡಿಸಬೇಡಿ, ಅಥವಾ ಪೂರೈಸಲು ಉದ್ದೇಶವಿಲ್ಲದ ಆರ್ಡರ್ ಮಾಡಬೇಡಿ.",
      ],
    },
    {
      heading: "3. ಉತ್ಪನ್ನಗಳು, ತೂಕ ಮತ್ತು ಲಭ್ಯತೆ",
      paragraphs: [
        "ಪ್ಯಾಕ್ ಗಾತ್ರ, ತೋರಿಸಿದಲ್ಲಿ ಪದಾರ್ಥಗಳು ಮತ್ತು ಬೆಲೆಯನ್ನು ನಾವು ಸ್ಪಷ್ಟವಾಗಿ ವಿವರಿಸುತ್ತೇವೆ. ಛಾಯಾಚಿತ್ರಗಳು ವಿವರಣೆಗಾಗಿ ಮಾತ್ರ. ನೈಸರ್ಗಿಕ ಕೃಷಿ ಉತ್ಪನ್ನಗಳ ಬಣ್ಣ, ವಿನ್ಯಾಸ ಮತ್ತು ಪರಿಮಳ ಬ್ಯಾಚ್‌ನಿಂದ ಬ್ಯಾಚ್‌ಗೆ ಸ್ವಲ್ಪ ಬದಲಾಗಬಹುದು.",
        "ಸ್ಟಾಕ್, ಪ್ಯಾಕ್ ಗಾತ್ರ ಮತ್ತು ಬೆಲೆ ಬದಲಾಗಬಹುದು. ಆರ್ಡರ್ ನಂತರ ವಸ್ತು ಲಭ್ಯವಿಲ್ಲದಿದ್ದರೆ, ನಾವು ನಿಮ್ಮನ್ನು ಸಂಪರ್ಕಿಸಿ ಸರಿಪಡಿಸುತ್ತೇವೆ, ನಿಮ್ಮ ಒಪ್ಪಿಗೆಯೊಂದಿಗೆ ಬದಲಿ ನೀಡುತ್ತೇವೆ, ಅಥವಾ ಆ ವಸ್ತುವನ್ನು ರದ್ದುಮಾಡಿ ಮರುಪಾವತಿಸುತ್ತೇವೆ.",
        "ಬಳಸುವ ಮೊದಲು ಪ್ಯಾಕ್ ಲೇಬಲ್ ಓದಿ, ಅಲರ್ಜಿ ಅಥವಾ ಸಂಗ್ರಹಣೆ ಮಾಹಿತಿ ಇದ್ದರೆ ಅದನ್ನೂ ಪರಿಶೀಲಿಸಿ. ವೈದ್ಯಕೀಯ ಸ್ಥಿತಿ ಅಥವಾ ಆಹಾರ ನಿರ್ಬಂಧವಿದ್ದರೆ, ಸೇವಿಸುವ ಮೊದಲು ಅರ್ಹ ತಜ್ಞರನ್ನು ಸಂಪರ್ಕಿಸಿ.",
      ],
    },
    {
      heading: "4. ಬೆಲೆ, ತೆರಿಗೆ ಮತ್ತು ಆಫರ್‌ಗಳು",
      paragraphs: [
        "ಬೆಲೆಗಳನ್ನು ಭಾರತೀಯ ರೂಪಾಯಿಯಲ್ಲಿ ತೋರಿಸಲಾಗುತ್ತದೆ. ಚೆಕ್‌ಔಟ್‌ನಲ್ಲಿ ಪಾವತಿಸಬೇಕಾದ ಮೊತ್ತದಲ್ಲಿ ಉತ್ಪನ್ನ ಬೆಲೆ ಮತ್ತು ಆರ್ಡರ್ ಸಾರಾಂಶದಲ್ಲಿ ತೋರಿಸಿದ ಡೆಲಿವರಿ ಶುಲ್ಕ ಅಥವಾ ತೆರಿಗೆ ಸೇರಿರುತ್ತದೆ.",
        "ಕೂಪನ್ ಮತ್ತು ಆಫರ್‌ಗಳು ಹೇಳಿದ ಷರತ್ತು, ಅವಧಿ ಮತ್ತು ಸ್ಟಾಕ್ ಮಿತಿಯೊಳಗೆ ಮಾತ್ರ ಅನ್ವಯಿಸುತ್ತವೆ. ತಪ್ಪಾಗಿ ಪಟ್ಟಿ ಮಾಡಿದ ಆಫರ್ ಅನ್ನು ನಾವು ಹಿಂಪಡೆಯಬಹುದು.",
      ],
    },
    {
      heading: "5. ಆರ್ಡರ್ ಮತ್ತು ಸ್ವೀಕಾರ",
      paragraphs: [
        "ಆರ್ಡರ್ ಮಾಡುವುದು ಖರೀದಿಯ ಪ್ರಸ್ತಾವನೆ. ನಾವು ದೃಢೀಕರಿಸಿ ಪೂರೈಕೆ ಪ್ರಾರಂಭಿಸಿದಾಗ ಆರ್ಡರ್ ಸ್ವೀಕರಿಸಲಾಗುತ್ತದೆ. ಉತ್ಪನ್ನ ಲಭ್ಯವಿಲ್ಲದಿದ್ದರೆ, ವಿಳಾಸಕ್ಕೆ ಡೆಲಿವರಿ ಸಾಧ್ಯವಿಲ್ಲದಿದ್ದರೆ, ಪಾವತಿ ವಿಫಲವಾದರೆ, ವಿವರಗಳು ತಪ್ಪಾಗಿದ್ದರೆ, ಅಥವಾ ವಂಚನೆ ಅಥವಾ ದುರುಪಯೋಗದ ಸಮಂಜಸ ಅನುಮಾನವಿದ್ದರೆ ನಾವು ಆರ್ಡರ್ ನಿರಾಕರಿಸಬಹುದು ಅಥವಾ ರದ್ದುಮಾಡಬಹುದು.",
        "ಆರ್ಡರ್ ಮಾಡುವ ಮೊದಲು ಡೆಲಿವರಿ ವಿಳಾಸ, ಪಿನ್ ಕೋಡ್, ಪ್ರಮಾಣ ಮತ್ತು ಪಾವತಿ ವಿಧಾನವನ್ನು ಪರಿಶೀಲಿಸಿ.",
      ],
    },
    {
      heading: "6. ಪಾವತಿ",
      paragraphs: [
        "ನಿಮ್ಮ ಆರ್ಡರ್‌ಗೆ ಲಭ್ಯವಿದ್ದರೆ ಕ್ಯಾಶ್ ಆನ್ ಡೆಲಿವರಿ ಮೂಲಕ, ಅಥವಾ Razorpay ಮೂಲಕ UPI, ಕಾರ್ಡ್ ಅಥವಾ ನೆಟ್ ಬ್ಯಾಂಕಿಂಗ್ ಮೂಲಕ ಆನ್‌ಲೈನ್‌ನಲ್ಲಿ ಪಾವತಿಸಬಹುದು.",
        "ಆನ್‌ಲೈನ್ ಪಾವತಿಯನ್ನು Razorpay ನಿರ್ವಹಿಸುತ್ತದೆ. ನಿಮ್ಮ ಪೂರ್ಣ ಕಾರ್ಡ್ ಸಂಖ್ಯೆ, CVV ಅಥವಾ UPI ಪಿನ್ ಅನ್ನು ನಾವು ಸಂಗ್ರಹಿಸುವುದಿಲ್ಲ. ಪಾವತಿ ಯಶಸ್ವಿಯಾಗಿ ದೃಢಪಟ್ಟ ನಂತರವೇ ಆನ್‌ಲೈನ್ ಆರ್ಡರ್ ದೃಢೀಕರಿಸಲಾಗುತ್ತದೆ.",
        "ಕ್ಯಾಶ್ ಆನ್ ಡೆಲಿವರಿಗೆ ಪಾವತಿಸಬೇಕಾದ ಮೊತ್ತವನ್ನು ಸಿದ್ಧವಾಗಿಡಿ. ದೃಢೀಕೃತ ಕ್ಯಾಶ್ ಆನ್ ಡೆಲಿವರಿ ಆರ್ಡರ್‌ಗಳನ್ನು ಪದೇ ಪದೇ ನಿರಾಕರಿಸಿದರೆ, ಮುಂದಿನ ಆರ್ಡರ್‌ಗಳಿಗೆ ಆ ಪಾವತಿ ಆಯ್ಕೆಯನ್ನು ನಾವು ಮಿತಿಗೊಳಿಸಬಹುದು.",
      ],
    },
    {
      heading: "7. ಡೆಲಿವರಿ",
      paragraphs: [
        "ಸೇವೆ ಲಭ್ಯವಿರುವ ಪಿನ್ ಕೋಡ್‌ಗಳಿಗೆ ನಾವು ಡೆಲಿವರಿ ಮಾಡುತ್ತೇವೆ. ಸಾಮಾನ್ಯ ಮತ್ತು ಎಕ್ಸ್‌ಪ್ರೆಸ್ ಡೆಲಿವರಿ ಲಭ್ಯವಿರುವಲ್ಲಿ ಮಾತ್ರ ನೀಡಲಾಗುತ್ತದೆ. ಡೆಲಿವರಿ ಅಂದಾಜು ಸೂಚಕವಾಗಿದೆ; ಹವಾಮಾನ, ರಜೆ, ವಿಳಾಸ ಸಮಸ್ಯೆ ಅಥವಾ ಕೊರಿಯರ್ ವಿಳಂಬದಿಂದ ಬದಲಾಗಬಹುದು.",
        "ಪೂರ್ಣ ವಿಳಾಸ ಮತ್ತು ಸಂಪರ್ಕಿಸಬಹುದಾದ ಫೋನ್ ಸಂಖ್ಯೆ ನೀಡಿ. ವಿಳಾಸ ಅಪೂರ್ಣವಾಗಿದ್ದರೆ, ಯಾರೂ ಲಭ್ಯವಿಲ್ಲದಿದ್ದರೆ, ಅಥವಾ ಮಾನ್ಯ ಕಾರಣವಿಲ್ಲದೆ ಕ್ಯಾಶ್ ಆನ್ ಡೆಲಿವರಿ ನಿರಾಕರಿಸಿದರೆ, ನಾವು ಆರ್ಡರ್ ರದ್ದುಮಾಡಬಹುದು ಅಥವಾ ಮತ್ತೊಂದು ಡೆಲಿವರಿ ಪ್ರಯತ್ನವನ್ನು ಕೇಳಬಹುದು.",
        "ನೀವು ನೀಡಿದ ವಿಳಾಸಕ್ಕೆ ಅಥವಾ ಆ ವಿಳಾಸದಲ್ಲಿ ಪಾರ್ಸೆಲ್ ಸ್ವೀಕರಿಸುವ ವ್ಯಕ್ತಿಗೆ ಡೆಲಿವರಿ ಆದಾಗ ಸರಕಿನ ಅಪಾಯ ನಿಮಗೆ ವರ್ಗಾವಣೆಯಾಗುತ್ತದೆ.",
      ],
    },
    {
      heading: "8. ರದ್ದತಿ",
      paragraphs: [
        "ಆರ್ಡರ್ ರವಾನೆ, ಡೆಲಿವರಿಗೆ ಹೊರಟಿದೆ, ಡೆಲಿವರಿ, ಪೂರ್ಣ ಅಥವಾ ಮರುಪಾವತಿ ಆಗುವ ಮೊದಲು ನಿಮ್ಮ ಖಾತೆಯಿಂದ ರದ್ದುಮಾಡಬಹುದು. ಆರ್ಡರ್ ಡೆಲಿವರಿಗೆ ಹೊರಟ ನಂತರ ರದ್ದತಿ ಸಾಧ್ಯವಾಗದಿರಬಹುದು.",
        "ವಿಭಾಗ 5ರ ಕಾರಣಗಳಿಗಾಗಿ ನಾವು ಆರ್ಡರ್ ರದ್ದುಮಾಡಬಹುದು. ಮುಂಗಡ ಪಾವತಿಸಿದ ಆರ್ಡರ್ ನಾವು ರದ್ದುಮಾಡಿದರೆ, ರದ್ದಾದ ವಸ್ತುಗಳ ಮೊತ್ತವನ್ನು ಮೂಲ ಪಾವತಿ ವಿಧಾನಕ್ಕೆ ಅಥವಾ ಪಾವತಿ ಪೂರೈಕೆದಾರರು ಬಯಸುವ ರೀತಿಯಲ್ಲಿ ಮರುಪಾವತಿಸುತ್ತೇವೆ.",
      ],
    },
    {
      heading: "9. ಗುಣಮಟ್ಟ, ಹಿಂತಿರುಗಿಸುವಿಕೆ ಮತ್ತು ಮರುಪಾವತಿ",
      paragraphs: [
        "ಆಹಾರ ಉತ್ಪನ್ನಗಳು ಬೇಗನೆ ಕೆಡಬಹುದು ಅಥವಾ ನಿರ್ವಹಣೆಗೆ ಸೂಕ್ಷ್ಮವಾಗಿರುತ್ತವೆ. ಪ್ಯಾಕ್ ತೆರೆದ ನಂತರ, ಅಥವಾ ಡೆಲಿವರಿ ನಂತರ ತಪ್ಪಾಗಿ ಸಂಗ್ರಹಿಸಿದಾಗ, ಮನಸ್ಸು ಬದಲಾದ ಕಾರಣಕ್ಕೆ ಹಿಂತಿರುಗಿಸುವಿಕೆಯನ್ನು ನಾವು ಸ್ವೀಕರಿಸುವುದಿಲ್ಲ.",
        "ಹಾನಿಗೊಂಡ, ಸೋರುವ, ಅವಧಿ ಮೀರಿದ, ತಪ್ಪಾದ ಅಥವಾ ಕಾಣೆಯಾದ ವಸ್ತು ಬಂದರೆ, ಡೆಲಿವರಿಯ 48 ಗಂಟೆಗಳೊಳಗೆ ನಮ್ಮನ್ನು ಸಂಪರ್ಕಿಸಿ. ಆರ್ಡರ್ ಸಂಖ್ಯೆ, ಸಣ್ಣ ವಿವರಣೆ ಮತ್ತು ಸಾಧ್ಯವಾದಲ್ಲಿ ಉತ್ಪನ್ನ, ಪ್ಯಾಕ್ ಮತ್ತು ಲೇಬಲ್‌ನ ಸ್ಪಷ್ಟ ಫೋಟೋಗಳನ್ನು ಕಳುಹಿಸಿ.",
        "ಸಮಸ್ಯೆಯನ್ನು ಪರಿಶೀಲಿಸಿದ ನಂತರ ನಾವು ವಸ್ತುವನ್ನು ಬದಲಿಸುತ್ತೇವೆ ಅಥವಾ ಪರಿಣಾಮ ಬೀರಿದ ಮೊತ್ತವನ್ನು ಮರುಪಾವತಿಸುತ್ತೇವೆ. ಆನ್‌ಲೈನ್ ಪಾವತಿಯ ಮರುಪಾವತಿ ಮೂಲ ಪಾವತಿ ವಿಧಾನಕ್ಕೆ ಹೋಗುತ್ತದೆ. ಕ್ಯಾಶ್ ಆನ್ ಡೆಲಿವರಿಯ ಮರುಪಾವತಿಯನ್ನು UPI ಅಥವಾ ಬ್ಯಾಂಕ್ ವರ್ಗಾವಣೆಯಂತಹ ನಾವು ದೃಢಪಡಿಸುವ ವಿಧಾನದಲ್ಲಿ ಮಾಡುತ್ತೇವೆ.",
        "ಈ ನೀತಿ ಅನ್ವಯವಾಗುವ ಭಾರತೀಯ ಗ್ರಾಹಕ ಕಾನೂನಿನ ಹಕ್ಕುಗಳನ್ನು ಸೀಮಿತಗೊಳಿಸುವುದಿಲ್ಲ.",
      ],
    },
    {
      heading: "10. ಸ್ವೀಕಾರಾರ್ಹ ಬಳಕೆ",
      paragraphs: [
        "ಕಾನೂನುಬದ್ಧ ವೈಯಕ್ತಿಕ ಅಥವಾ ಮನೆ ಖರೀದಿಗಾಗಿ, ಅಥವಾ ನಾವು ಪೂರೈಸಲು ಒಪ್ಪುವ ಬೃಹತ್ ವಿಚಾರಣೆಗಾಗಿ ಮಾತ್ರ ವೆಬ್‌ಸೈಟ್ ಬಳಸಬಹುದು. ಸೈಟ್ ನಕಲು ಮಾಡುವುದು, ಉತ್ಪನ್ನ ಡೇಟಾ ಸಂಗ್ರಹಿಸುವುದು, ಮಾಲ್‌ವೇರ್ ಸೇರಿಸುವುದು, ಅನಧಿಕೃತ ಪ್ರವೇಶ ಪ್ರಯತ್ನಿಸುವುದು ಅಥವಾ ನಮ್ಮ ವಿಷಯವನ್ನು ಇತರರನ್ನು ತಪ್ಪುದಾರಿಗೆಳೆಯಲು ಬಳಸುವುದು ನಿಷೇಧ.",
      ],
    },
    {
      heading: "11. ಬೌದ್ಧಿಕ ಆಸ್ತಿ",
      paragraphs: [
        "ಉತ್ತರ ಸಿರಿ ಹೆಸರು, ಲೋಗೋ, ವೆಬ್‌ಸೈಟ್ ವಿನ್ಯಾಸ, ಪಠ್ಯ, ಛಾಯಾಚಿತ್ರಗಳು ಮತ್ತು ಇತರ ವಿಷಯ ನಮಗೆ ಅಥವಾ ನಮ್ಮ ಪರವಾನಗಿದಾರರಿಗೆ ಸೇರಿದೆ. ನಮ್ಮ ಬರಹದ ಅನುಮತಿಯಿಲ್ಲದೆ ವಾಣಿಜ್ಯ ಉದ್ದೇಶಕ್ಕೆ ಅವುಗಳನ್ನು ಬಳಸಬಾರದು.",
      ],
    },
    {
      heading: "12. ಮೂರನೇ ವ್ಯಕ್ತಿಯ ಸೇವೆಗಳು",
      paragraphs: [
        "ಪಾವತಿ, ನಕ್ಷೆ, ಸಾಮಾಜಿಕ ಲಾಗಿನ್, ಸಂದೇಶ ಮತ್ತು ಡೆಲಿವರಿಯನ್ನು Razorpay, Google, Facebook ಅಥವಾ ಕೊರಿಯರ್ ಪಾಲುದಾರರಂತಹ ಮೂರನೇ ವ್ಯಕ್ತಿಗಳು ನೀಡಬಹುದು. ಅವರ ಸೇವೆಗೆ ಅವರದೇ ನಿಯಮಗಳು ಅನ್ವಯಿಸುತ್ತವೆ. ನಮ್ಮ ಸಮಂಜಸ ನಿಯಂತ್ರಣದ ಹೊರಗಿನ ಮೂರನೇ ವ್ಯಕ್ತಿಯ ಸೇವೆಗೆ ನಾವು ಜವಾಬ್ದಾರರಲ್ಲ.",
      ],
    },
    {
      heading: "13. ಹೊಣೆಗಾರಿಕೆ",
      paragraphs: [
        "ವಿವರಿಸಿದಂತೆ ಉತ್ಪನ್ನಗಳನ್ನು ಪೂರೈಸಲು ಮತ್ತು ಸುರಕ್ಷಿತವಾಗಿ ತಲುಪಿಸಲು ನಾವು ಕಾಳಜಿ ವಹಿಸುತ್ತೇವೆ. ಕಾನೂನು ಅನುಮತಿಸುವಷ್ಟು, ಪರೋಕ್ಷ ನಷ್ಟಕ್ಕೆ ಅಥವಾ ನಮ್ಮ ಸಮಂಜಸ ನಿಯಂತ್ರಣದ ಹೊರಗಿನ ವಿಳಂಬಕ್ಕೆ ನಾವು ಹೊಣೆಗಾರರಲ್ಲ.",
        "ವಂಚನೆ ಅಥವಾ ಕಾನೂನು ಹೊರಗಿಡಲು ಅನುಮತಿಸದ ದೋಷಪೂರಿತ ಸರಕುಗಳ ಹೊಣೆಗಾರಿಕೆಯನ್ನು ಈ ನಿಯಮಗಳು ಹೊರಗಿಡುವುದಿಲ್ಲ.",
      ],
    },
    {
      heading: "14. ಗೌಪ್ಯತೆ",
      paragraphs: [
        "ನೀವು ವೆಬ್‌ಸೈಟ್ ಬಳಸಿದಾಗ ಅಥವಾ ಆರ್ಡರ್ ಮಾಡಿದಾಗ ವೈಯಕ್ತಿಕ ಡೇಟಾವನ್ನು ನಾವು ಹೇಗೆ ಸಂಗ್ರಹಿಸುತ್ತೇವೆ ಮತ್ತು ಬಳಸುತ್ತೇವೆ ಎಂಬುದನ್ನು ನಮ್ಮ ಗೌಪ್ಯತಾ ನೀತಿ ವಿವರಿಸುತ್ತದೆ. ಅದು ಈ ನಿಯಮಗಳ ಭಾಗವಾಗಿದೆ.",
      ],
    },
    {
      heading: "15. ಬದಲಾವಣೆಗಳು",
      paragraphs: [
        "ನಮ್ಮ ಸೇವೆ, ಕಾನೂನು ಅಥವಾ ವೆಬ್‌ಸೈಟ್ ಕಾರ್ಯವಿಧಾನ ಬದಲಾದಾಗ ಈ ನಿಯಮಗಳನ್ನು ನಾವು ನವೀಕರಿಸಬಹುದು. ನವೀಕೃತ ಆವೃತ್ತಿಯನ್ನು ಹೊಸ ದಿನಾಂಕದೊಂದಿಗೆ ಈ ಪುಟದಲ್ಲಿ ಪ್ರಕಟಿಸಲಾಗುತ್ತದೆ. ನವೀಕರಣದ ನಂತರ ವೆಬ್‌ಸೈಟ್ ಬಳಸುವುದು ಪರಿಷ್ಕೃತ ನಿಯಮಗಳನ್ನು ನೀವು ಒಪ್ಪುತ್ತೀರಿ ಎಂದರ್ಥ.",
        "ಈ ನಿಯಮಗಳ ಅನುವಾದ ಮತ್ತು ಇಂಗ್ಲಿಷ್ ಆವೃತ್ತಿಯ ನಡುವೆ ವ್ಯತ್ಯಾಸವಿದ್ದರೆ, ಇಂಗ್ಲಿಷ್ ಆವೃತ್ತಿ ಮಾನ್ಯವಾಗಿರುತ್ತದೆ.",
      ],
    },
    {
      heading: "16. ಅನ್ವಯವಾಗುವ ಕಾನೂನು ಮತ್ತು ಸಂಪರ್ಕ",
      paragraphs: [
        "ಈ ನಿಯಮಗಳು ಭಾರತದ ಕಾನೂನುಗಳಿಗೆ ಒಳಪಟ್ಟಿವೆ. ಅನ್ವಯವಾಗುವ ಕಾನೂನಿನಡಿ ಗ್ರಾಹಕ ವೇದಿಕೆ ಅಥವಾ ಇತರ ಪ್ರಾಧಿಕಾರವನ್ನು ಸಂಪರ್ಕಿಸುವ ನಿಮ್ಮ ಹಕ್ಕಿಗೆ ಒಳಪಟ್ಟು, ಕರ್ನಾಟಕದ ನ್ಯಾಯಾಲಯಗಳಿಗೆ ವಿಶೇಷ ಅಧಿಕಾರವಿರುತ್ತದೆ.",
        `ಈ ನಿಯಮಗಳು ಅಥವಾ ಆರ್ಡರ್ ಬಗ್ಗೆ ಪ್ರಶ್ನೆಗಳನ್ನು ${SITE.email} ಗೆ ಕಳುಹಿಸಬಹುದು ಅಥವಾ ${SITE.phone} ಗೆ ಕರೆ ಮಾಡಬಹುದು. ನಮ್ಮ ಸಾಮಾನ್ಯ ಸಮಯ ${SITE.hours.weekdays}. ${SITE.hours.saturday}.`,
      ],
    },
  ],
};

const privacyKn: LegalDocument = {
  kicker: "ಉತ್ತರ ಸಿರಿ",
  title: "ಗೌಪ್ಯತಾ ನೀತಿ",
  updatedLabel: "ಕೊನೆಯ ನವೀಕರಣ",
  updated: "25 ಡಿಸೆಂಬರ್ 2026",
  intro:
    "ನೀವು ನಮ್ಮ ವೆಬ್‌ಸೈಟ್‌ಗೆ ಭೇಟಿ ನೀಡಿದಾಗ, ಖಾತೆ ರಚಿಸಿದಾಗ, ಆರ್ಡರ್ ಮಾಡಿದಾಗ ಅಥವಾ ನಮ್ಮನ್ನು ಸಂಪರ್ಕಿಸಿದಾಗ ಉತ್ತರ ಸಿರಿ ವೈಯಕ್ತಿಕ ಡೇಟಾವನ್ನು ಹೇಗೆ ಸಂಗ್ರಹಿಸುತ್ತದೆ, ಬಳಸುತ್ತದೆ, ಹಂಚುತ್ತದೆ ಮತ್ತು ರಕ್ಷಿಸುತ್ತದೆ ಎಂಬುದನ್ನು ಈ ಗೌಪ್ಯತಾ ನೀತಿ ವಿವರಿಸುತ್ತದೆ. ನಮಗೆ ಅನ್ವಯವಾಗುವಲ್ಲಿ ಡಿಜಿಟಲ್ ವೈಯಕ್ತಿಕ ಡೇಟಾ ಸಂರಕ್ಷಣಾ ಕಾಯ್ದೆ, 2023 ಸೇರಿದಂತೆ ಅನ್ವಯವಾಗುವ ಭಾರತೀಯ ಕಾನೂನಿಗೆ ಇದು ಅನುಗುಣವಾಗಿರಲು ಉದ್ದೇಶಿಸಲಾಗಿದೆ.",
  sections: [
    {
      heading: "1. ಜವಾಬ್ದಾರರು ಯಾರು",
      paragraphs: [
        `ಈ ನೀತಿಯಲ್ಲಿ ವಿವರಿಸಿದ ವೈಯಕ್ತಿಕ ಡೇಟಾಗೆ ಉತ್ತರ ಸಿರಿ ಜವಾಬ್ದಾರವಾಗಿದೆ. ನಾವು ${SITE.address} ಇಂದ ಕಾರ್ಯನಿರ್ವಹಿಸುತ್ತೇವೆ. ಗೌಪ್ಯತೆ ಪ್ರಶ್ನೆ ಅಥವಾ ವಿನಂತಿಗಳಿಗೆ ${SITE.email} ಅಥವಾ ${SITE.phone} ಮೂಲಕ ಸಂಪರ್ಕಿಸಿ.`,
      ],
    },
    {
      heading: "2. ನಾವು ಸಂಗ್ರಹಿಸುವ ಡೇಟಾ",
      paragraphs: ["ಅಂಗಡಿ ನಡೆಸಲು, ಆರ್ಡರ್ ಪೂರೈಸಲು ಮತ್ತು ನಿಮಗೆ ಸಹಾಯ ಮಾಡಲು ಅಗತ್ಯವಿರುವ ಡೇಟಾವನ್ನು ಮಾತ್ರ ನಾವು ಸಂಗ್ರಹಿಸುತ್ತೇವೆ."],
      bullets: [
        "ಖಾತೆ ವಿವರಗಳು: ಹೆಸರು, ಇಮೇಲ್, ಮೊಬೈಲ್ ಸಂಖ್ಯೆ, ಪಾಸ್‌ವರ್ಡ್ ಮತ್ತು ಆದ್ಯತೆಯ ಭಾಷೆ.",
        "ಸಾಮಾಜಿಕ ಲಾಗಿನ್: Google ಅಥವಾ Facebook ಆಯ್ಕೆಮಾಡಿದರೆ, ದೃಢೀಕರಣಕ್ಕಾಗಿ ಆ ಪೂರೈಕೆದಾರ ಹಂಚುವ ಹೆಸರು ಮತ್ತು ಇಮೇಲ್.",
        "ಆರ್ಡರ್ ವಿವರಗಳು: ಉತ್ಪನ್ನಗಳು, ಪ್ರಮಾಣ, ಬೆಲೆ, ಕೂಪನ್, ಪಾವತಿ ವಿಧಾನ, ಪಾವತಿ ಸ್ಥಿತಿ, ಡೆಲಿವರಿ ಆಯ್ಕೆ ಮತ್ತು ಆರ್ಡರ್ ಇತಿಹಾಸ.",
        "ಡೆಲಿವರಿ ವಿವರಗಳು: ಸ್ವೀಕರಿಸುವವರ ಹೆಸರು, ಫೋನ್, ವಿಳಾಸ ಮತ್ತು ಪಿನ್ ಕೋಡ್.",
        "ಸಂದೇಶಗಳು: ಸಂಪರ್ಕ ಫಾರ್ಮ್, ಇಮೇಲ್, ಫೋನ್ ಅಥವಾ WhatsApp ಮೂಲಕ ನೀವು ಕಳುಹಿಸುವ ಮಾಹಿತಿ.",
        "ನ್ಯೂಸ್‌ಲೆಟರ್: ನವೀಕರಣಗಳಿಗೆ ನೀವು ಸೈನ್ ಅಪ್ ಮಾಡಿದರೆ ನಿಮ್ಮ ಇಮೇಲ್.",
        "ಸಾಧನ ಮತ್ತು ಬಳಕೆ ಡೇಟಾ: ಭಾಷೆ, ಕಾರ್ಟ್, ವಿಶ್‌ಲಿಸ್ಟ್, ಡೆಲಿವರಿ ಪಿನ್, ಇತ್ತೀಚಿನ ಹುಡುಕಾಟಗಳು ಮತ್ತು ಘೋಷಣೆಯನ್ನು ಮುಚ್ಚಿದ್ದೀರಾ ಎಂಬುದು. ಇವು ಕುಕೀ ಅಥವಾ ನಿಮ್ಮ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಉಳಿಯಬಹುದು.",
        "ತಾಂತ್ರಿಕ ಡೇಟಾ: IP ವಿಳಾಸ, ಬ್ರೌಸರ್ ಪ್ರಕಾರ ಮತ್ತು ಕೇಳಿದ ಪುಟಗಳಂತಹ ಮೂಲ ಸರ್ವರ್ ಲಾಗ್‌ಗಳು. ವೆಬ್‌ಸೈಟ್ ಸುರಕ್ಷಿತವಾಗಿ ಕೆಲಸ ಮಾಡಲು ಇವುಗಳನ್ನು ಬಳಸಲಾಗುತ್ತದೆ.",
      ],
    },
    {
      heading: "3. ಪಾವತಿ ಡೇಟಾ",
      paragraphs: [
        "ಆನ್‌ಲೈನ್ ಪಾವತಿಯನ್ನು Razorpay ನಿರ್ವಹಿಸುತ್ತದೆ. ಆರ್ಡರ್ ದೃಢೀಕರಿಸಲು ಪಾವತಿ ಸ್ಥಿತಿ ಮತ್ತು ಪಾವತಿ ಉಲ್ಲೇಖವನ್ನು ನಾವು ಪಡೆಯುತ್ತೇವೆ. ಪೂರ್ಣ ಕಾರ್ಡ್ ಸಂಖ್ಯೆ, CVV, ಅವಧಿ ಅಥವಾ UPI ಪಿನ್ ಅನ್ನು ನಾವು ಸಂಗ್ರಹಿಸುವುದಿಲ್ಲ.",
        "ಕ್ಯಾಶ್ ಆನ್ ಡೆಲಿವರಿ ಆಯ್ಕೆಮಾಡಿದರೆ, ಆ ಪಾವತಿ ವಿಧಾನ ಮತ್ತು ಆರ್ಡರ್ ಪಾವತಿಯಾಗಿದೆಯೇ ಎಂಬುದನ್ನು ನಾವು ದಾಖಲಿಸುತ್ತೇವೆ.",
      ],
    },
    {
      heading: "4. ನಿಮ್ಮ ಡೇಟಾವನ್ನು ನಾವು ಹೇಗೆ ಬಳಸುತ್ತೇವೆ",
      paragraphs: ["ವೈಯಕ್ತಿಕ ಡೇಟಾವನ್ನು ನಾವು ಇದಕ್ಕಾಗಿ ಬಳಸುತ್ತೇವೆ:"],
      bullets: [
        "ನಿಮ್ಮ ಖಾತೆಯನ್ನು ರಚಿಸಲು ಮತ್ತು ನಿರ್ವಹಿಸಲು.",
        "ಆರ್ಡರ್, ಪಾವತಿ, ರದ್ದತಿ, ಬದಲಿ ಮತ್ತು ಮರುಪಾವತಿಯನ್ನು ಪ್ರಕ್ರಿಯೆಗೊಳಿಸಲು.",
        "ಆರ್ಡರ್ ತಲುಪಿಸಲು ಮತ್ತು ಡೆಲಿವರಿ ಬಗ್ಗೆ ನಿಮ್ಮನ್ನು ಸಂಪರ್ಕಿಸಲು.",
        "ಉತ್ಪನ್ನ, ಆರ್ಡರ್ ಮತ್ತು ಗೌಪ್ಯತೆ ವಿಚಾರಣೆಗಳಿಗೆ ಉತ್ತರಿಸಲು.",
        "ಆರ್ಡರ್ ನವೀಕರಣಗಳನ್ನು ಮತ್ತು ನೀವು ಕೇಳಿದರೆ ನ್ಯೂಸ್‌ಲೆಟರ್ ಸಂದೇಶಗಳನ್ನು ಕಳುಹಿಸಲು.",
        "ನಿಮ್ಮ ಭಾಷೆ, ಕಾರ್ಟ್, ವಿಶ್‌ಲಿಸ್ಟ್ ಮತ್ತು ಡೆಲಿವರಿ ಪಿನ್ ನೆನಪಿಡಲು.",
        "ವಂಚನೆ ತಡೆಯಲು, ವೆಬ್‌ಸೈಟ್ ಭದ್ರಪಡಿಸಲು ಮತ್ತು ಕಾನೂನು ಬಾಧ್ಯತೆಗಳನ್ನು ಪೂರೈಸಲು.",
      ],
    },
    {
      heading: "5. ಒಪ್ಪಿಗೆ ಮತ್ತು ಇತರ ಆಧಾರಗಳು",
      paragraphs: [
        "ನೀವು ಒಪ್ಪಿಗೆ ನೀಡಿದಾಗ, ನಿಮ್ಮ ಆರ್ಡರ್ ಪೂರೈಸಲು ಅಥವಾ ನೀವು ಕೇಳಿದ ಸೇವೆ ನೀಡಲು ಅಗತ್ಯವಿದ್ದಾಗ, ಅಥವಾ ಭಾರತೀಯ ಕಾನೂನು ಅಗತ್ಯಪಡಿಸಿದಾಗ ಅಥವಾ ಅನುಮತಿಸಿದಾಗ ನಾವು ವೈಯಕ್ತಿಕ ಡೇಟಾವನ್ನು ಪ್ರಕ್ರಿಯೆಗೊಳಿಸುತ್ತೇವೆ.",
        "ನ್ಯೂಸ್‌ಲೆಟರ್‌ನಂತಹ ಐಚ್ಛಿಕ ಬಳಕೆಗೆ ನೀಡಿದ ಒಪ್ಪಿಗೆಯನ್ನು ನಮ್ಮನ್ನು ಸಂಪರ್ಕಿಸಿ ಹಿಂಪಡೆಯಬಹುದು. ಹಿಂಪಡೆಯುವಿಕೆ ಈಗಾಗಲೇ ನಡೆದ ಪ್ರಕ್ರಿಯೆಗೆ, ಅಥವಾ ತೆರೆದ ಆರ್ಡರ್, ಮರುಪಾವತಿ ಅಥವಾ ಕಾನೂನು ಬಾಧ್ಯತೆಗೆ ಇನ್ನೂ ಅಗತ್ಯವಿರುವ ಪ್ರಕ್ರಿಯೆಗೆ ಪರಿಣಾಮ ಬೀರುವುದಿಲ್ಲ.",
      ],
    },
    {
      heading: "6. ಕುಕೀಗಳು ಮತ್ತು ಬ್ರೌಸರ್ ಸಂಗ್ರಹ",
      paragraphs: [
        "ಇಂಗ್ಲಿಷ್, ಕನ್ನಡ ಅಥವಾ ಹಿಂದಿಯನ್ನು ನೆನಪಿಡಲು ನಾವು ಭಾಷಾ ಕುಕೀ ಬಳಸುತ್ತೇವೆ. ನಿಮ್ಮ ಕಾರ್ಟ್, ವಿಶ್‌ಲಿಸ್ಟ್, ಡೆಲಿವರಿ ಪಿನ್, ಲಾಗಿನ್ ಟೋಕನ್, ಇತ್ತೀಚಿನ ಹುಡುಕಾಟಗಳು ಮತ್ತು ಘೋಷಣೆ ಆದ್ಯತೆಯನ್ನು ನಿಮ್ಮ ಬ್ರೌಸರ್ ಸಂಗ್ರಹಿಸಬಹುದು.",
        "ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಕುಕೀ ಮತ್ತು ಸೈಟ್ ಡೇಟಾವನ್ನು ಅಳಿಸಬಹುದು. ಹಾಗೆ ಮಾಡಿದರೆ ಮತ್ತೆ ಸೈನ್ ಇನ್ ಮಾಡಬೇಕಾಗಬಹುದು, ಮತ್ತು ಅತಿಥಿ ಕಾರ್ಟ್ ಅಥವಾ ಉಳಿಸಿದ ಪಿನ್ ತೆಗೆದುಹೋಗಬಹುದು.",
      ],
    },
    {
      heading: "7. ಡೇಟಾವನ್ನು ನಾವು ಯಾರೊಂದಿಗೆ ಹಂಚುತ್ತೇವೆ",
      paragraphs: ["ನಿಮ್ಮ ವೈಯಕ್ತಿಕ ಡೇಟಾವನ್ನು ನಾವು ಮಾರಾಟ ಮಾಡುವುದಿಲ್ಲ. ಅಂಗಡಿ ನಡೆಸಲು ಅಗತ್ಯವಿದ್ದಾಗ ಮಾತ್ರ ಹಂಚುತ್ತೇವೆ:"],
      bullets: [
        "ಆನ್‌ಲೈನ್ ಪಾವತಿಸಿದಾಗ Razorpay ಜೊತೆ ಪಾವತಿ ಪ್ರಕ್ರಿಯೆ.",
        "ನೀವು ನೀಡಿದ ವಿಳಾಸಕ್ಕೆ ಆರ್ಡರ್ ತಲುಪಲು ಡೆಲಿವರಿ ಪಾಲುದಾರರು.",
        "ಆ ಖಾತೆಗಳಿಂದ ಸೈನ್ ಇನ್ ಅಥವಾ ಲಿಂಕ್ ಆಯ್ಕೆಮಾಡಿದರೆ ಮಾತ್ರ Google ಅಥವಾ Facebook.",
        "ವೆಬ್‌ಸೈಟ್ ಹೋಸ್ಟ್ ಮಾಡುವ ಅಥವಾ ನಡೆಸಲು ಸಹಾಯ ಮಾಡುವ ಸೇವಾ ಪೂರೈಕೆದಾರರು, ಡೇಟಾ ರಕ್ಷಿಸುವ ಕರ್ತವ್ಯದೊಂದಿಗೆ.",
        "ಕಾನೂನು ಬಹಿರಂಗಪಡಿಸುವಿಕೆಯನ್ನು ಅಗತ್ಯಪಡಿಸಿದರೆ, ಅಥವಾ ನಮ್ಮ ಹಕ್ಕು, ಗ್ರಾಹಕರು ಅಥವಾ ಸಾರ್ವಜನಿಕರನ್ನು ರಕ್ಷಿಸಲು ಅಗತ್ಯವಿದ್ದರೆ ಪ್ರಾಧಿಕಾರಗಳು.",
      ],
    },
    {
      heading: "8. ಡೇಟಾವನ್ನು ಎಷ್ಟು ಕಾಲ ಇಡುತ್ತೇವೆ",
      paragraphs: [
        "ನಿಮ್ಮ ಖಾತೆ ಸಕ್ರಿಯವಾಗಿರುವವರೆಗೆ ಮತ್ತು ಡೆಲಿವರಿ ಸಹಾಯ, ಮರುಪಾವತಿ, ಲೆಕ್ಕಪತ್ರ, ವಿವಾದ ಪರಿಹಾರ ಮತ್ತು ಕಾನೂನು ಅಗತ್ಯಗಳಿಗೆ ಬೇಕಾದ ಹೆಚ್ಚುವರಿ ಅವಧಿಗೆ ಖಾತೆ ಮತ್ತು ಆರ್ಡರ್ ದಾಖಲೆಗಳನ್ನು ನಾವು ಇಡುತ್ತೇವೆ.",
        "ಅತಿಥಿ ಕಾರ್ಟ್, ವಿಶ್‌ಲಿಸ್ಟ್ ಮತ್ತು ಪಿನ್ ಡೇಟಾ ನೀವು ಅಳಿಸುವವರೆಗೆ ಅಥವಾ ಇನ್ನು ಅಗತ್ಯವಿಲ್ಲದವರೆಗೆ ನಿಮ್ಮ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಉಳಿಯುತ್ತದೆ. ನ್ಯೂಸ್‌ಲೆಟರ್ ವಿವರಗಳನ್ನು ನೀವು ತೆಗೆದುಹಾಕಲು ಕೇಳುವವರೆಗೆ ಇಡಲಾಗುತ್ತದೆ.",
      ],
    },
    {
      heading: "9. ಭದ್ರತೆ",
      paragraphs: [
        "ಪ್ರವೇಶ ನಿಯಂತ್ರಣ ಮತ್ತು Razorpay ಮೂಲಕ ಸುರಕ್ಷಿತ ಪಾವತಿ ಸೇರಿದಂತೆ ವೈಯಕ್ತಿಕ ಡೇಟಾವನ್ನು ರಕ್ಷಿಸಲು ಸಮಂಜಸ ತಾಂತ್ರಿಕ ಮತ್ತು ಸಾಂಸ್ಥಿಕ ಕ್ರಮಗಳನ್ನು ನಾವು ಬಳಸುತ್ತೇವೆ. ಯಾವುದೇ ವೆಬ್‌ಸೈಟ್ ಅಥವಾ ಪ್ರಸರಣ ಸಂಪೂರ್ಣ ಸುರಕ್ಷಿತವಲ್ಲ. ಪಾಸ್‌ವರ್ಡ್ ಗೌಪ್ಯವಾಗಿಡಿ ಮತ್ತು ದುರುಪಯೋಗದ ಅನುಮಾನವಿದ್ದರೆ ನಮ್ಮನ್ನು ಸಂಪರ್ಕಿಸಿ.",
      ],
    },
    {
      heading: "10. ಮಕ್ಕಳು",
      paragraphs: [
        "ಈ ವೆಬ್‌ಸೈಟ್ ಮನೆ ದಿನಸಿ ಖರೀದಿಸುವ ವಯಸ್ಕರಿಗಾಗಿ. 18 ವರ್ಷಕ್ಕಿಂತ ಕಡಿಮೆ ವಯಸ್ಸಿನ ಮಕ್ಕಳಿಗೆ ನಾವು ತಿಳಿದೂ ಖಾತೆ ರಚಿಸುವುದಿಲ್ಲ. ಮಗು ನಮಗೆ ವೈಯಕ್ತಿಕ ಡೇಟಾ ನೀಡಿದೆ ಎಂದು ನೀವು ನಂಬಿದರೆ ನಮ್ಮನ್ನು ಸಂಪರ್ಕಿಸಿ; ಕಾನೂನು ಅಗತ್ಯಪಡಿಸಿದಲ್ಲಿ ನಾವು ಅದನ್ನು ಅಳಿಸುತ್ತೇವೆ.",
      ],
    },
    {
      heading: "11. ನಿಮ್ಮ ಹಕ್ಕುಗಳು",
      paragraphs: ["ಅನ್ವಯವಾಗುವ ಕಾನೂನಿಗೆ ಒಳಪಟ್ಟು, ನೀವು ನಮ್ಮನ್ನು ಈ ರೀತಿ ಕೇಳಬಹುದು:"],
      bullets: [
        "ನಿಮ್ಮ ವೈಯಕ್ತಿಕ ಡೇಟಾ ನಮ್ಮ ಬಳಿ ಇದೆಯೇ ಎಂದು ದೃಢಪಡಿಸಲು ಮತ್ತು ಅದರ ಸಾರಾಂಶ ನೀಡಲು.",
        "ನಿಮ್ಮ ಖಾತೆಯ ತಪ್ಪಾದ ಅಥವಾ ಅಪೂರ್ಣ ವಿವರಗಳನ್ನು ಸರಿಪಡಿಸಲು.",
        "ಕಾನೂನು ಅಥವಾ ಆರ್ಡರ್ ಕಾರಣಕ್ಕೆ ಇಡಬೇಕಾದುದನ್ನು ಹೊರತುಪಡಿಸಿ, ಇನ್ನು ಅಗತ್ಯವಿಲ್ಲದ ವೈಯಕ್ತಿಕ ಡೇಟಾವನ್ನು ಅಳಿಸಲು.",
        "ಐಚ್ಛಿಕ ಪ್ರಕ್ರಿಯೆಗೆ ನೀಡಿದ ಒಪ್ಪಿಗೆಯನ್ನು ಹಿಂಪಡೆಯಲು.",
        "ಕಾನೂನು ಅವಕಾಶ ನೀಡಿದರೆ, ನೀವು ಅಸಮರ್ಥರಾದಾಗ ನಿಮ್ಮ ಹಕ್ಕುಗಳನ್ನು ಚಲಾಯಿಸಲು ಇನ್ನೊಬ್ಬರನ್ನು ನಾಮನಿರ್ದೇಶನ ಮಾಡಲು.",
        "ನಿಮ್ಮ ವೈಯಕ್ತಿಕ ಡೇಟಾವನ್ನು ನಾವು ನಿರ್ವಹಿಸುವ ಬಗ್ಗೆ ದೂರು ನೀಡಲು.",
      ],
    },
    {
      heading: "12. ದೂರು ಸಂಪರ್ಕ",
      paragraphs: [
        `ಗೌಪ್ಯತೆ ವಿನಂತಿ ಅಥವಾ ದೂರಿಗೆ ${SITE.email} ಗೆ ಇಮೇಲ್ ಮಾಡಿ ಅಥವಾ ${SITE.phone} ಗೆ ಕರೆ ಮಾಡಿ. ನಿಮ್ಮ ಹೆಸರು, ಖಾತೆಯ ಇಮೇಲ್ ಅಥವಾ ಫೋನ್, ಮತ್ತು ವಿನಂತಿಯನ್ನು ಗುರುತಿಸಲು ಸಾಕಷ್ಟು ವಿವರ ಸೇರಿಸಿ. ಸಮಂಜಸ ಸಮಯದಲ್ಲಿ ಮತ್ತು ಅನ್ವಯವಾಗುವ ಕಾನೂನಿಗೆ ಅನುಗುಣವಾಗಿ ನಾವು ಉತ್ತರಿಸುತ್ತೇವೆ.`,
      ],
    },
    {
      heading: "13. ಲಿಂಕ್‌ಗಳು ಮತ್ತು ಮೂರನೇ ವ್ಯಕ್ತಿಗಳು",
      paragraphs: [
        "ವೆಬ್‌ಸೈಟ್ Instagram, WhatsApp ಅಥವಾ ಇತರ ಸೇವೆಗಳಿಗೆ ಲಿಂಕ್ ಮಾಡಬಹುದು. ಅವರ ಗೌಪ್ಯತೆ ಅಭ್ಯಾಸಗಳು ಅವರದೇ ನೀತಿಗಳಿಗೆ ಒಳಪಟ್ಟಿವೆ. ಅವರೊಂದಿಗೆ ಡೇಟಾ ಹಂಚುವ ಮೊದಲು ಆ ನೀತಿಗಳನ್ನು ಓದಿ.",
      ],
    },
    {
      heading: "14. ಈ ನೀತಿಯ ಬದಲಾವಣೆಗಳು",
      paragraphs: [
        "ನಮ್ಮ ಅಭ್ಯಾಸ ಅಥವಾ ಕಾನೂನು ಬದಲಾದಾಗ ಈ ನೀತಿಯನ್ನು ನಾವು ನವೀಕರಿಸಬಹುದು. ಪರಿಷ್ಕೃತ ನೀತಿಯನ್ನು ಹೊಸ ದಿನಾಂಕದೊಂದಿಗೆ ಈ ಪುಟದಲ್ಲಿ ಪ್ರಕಟಿಸಲಾಗುತ್ತದೆ.",
        "ಈ ನೀತಿಯ ಅನುವಾದ ಮತ್ತು ಇಂಗ್ಲಿಷ್ ಆವೃತ್ತಿಯ ನಡುವೆ ವ್ಯತ್ಯಾಸವಿದ್ದರೆ, ಇಂಗ್ಲಿಷ್ ಆವೃತ್ತಿ ಮಾನ್ಯವಾಗಿರುತ್ತದೆ.",
      ],
    },
    {
      heading: "15. ಸಂಪರ್ಕ",
      paragraphs: [`ಉತ್ತರ ಸಿರಿ, ${SITE.address}. ಇಮೇಲ್: ${SITE.email}. ಫೋನ್: ${SITE.phone}.`],
    },
  ],
};

const termsHi: LegalDocument = {
  kicker: "उत्तर सिरी",
  title: "नियम और शर्तें",
  updatedLabel: "अंतिम अद्यतन",
  updated: "25 दिसंबर 2026",
  intro:
    "ये नियम उत्तर सिरी वेबसाइट के उपयोग और हमारे उत्पादों की खरीद पर लागू होते हैं। साइट देखने, खाता बनाने या ऑर्डर देने पर आप इन नियमों और हमारी गोपनीयता नीति से सहमत होते हैं।",
  sections: [
    {
      heading: "1. हम कौन हैं",
      paragraphs: [
        `उत्तर सिरी पारंपरिक उत्तर कर्नाटक अनाज, मिलेट्स, दालें, आटा, मसाले और घरेलू विशेषताएँ बेचता है। हम ${SITE.address} से संचालित होते हैं। हमसे ${SITE.email} या ${SITE.phone} पर संपर्क किया जा सकता है।`,
        "इन नियमों में “हम” का अर्थ उत्तर सिरी है। “आप” का अर्थ वेबसाइट उपयोग करने या ऑर्डर देने वाला व्यक्ति है।",
      ],
    },
    {
      heading: "2. पात्रता और खाते",
      paragraphs: [
        "ऑर्डर देने के लिए आपको भारतीय कानून के अनुसार बाध्यकारी अनुबंध करने में सक्षम होना चाहिए। यदि आपकी आयु 18 वर्ष से कम है, तो माता-पिता या अभिभावक को ऑर्डर देना और इन नियमों को स्वीकार करना होगा।",
        "अपने लॉगिन विवरण गोपनीय रखना और अपने खाते की गतिविधि आपकी जिम्मेदारी है। यदि आपको लगे कि आपके खाते का उपयोग बिना अनुमति हुआ है, तो हमें तुरंत बताएँ।",
      ],
      bullets: [
        "सही नाम, फ़ोन, ईमेल और डिलीवरी विवरण दें।",
        "जब तक हम लिखित में सहमत न हों, अपने ऑर्डर के लिए एक खाता उपयोग करें।",
        "वेबसाइट का दुरुपयोग न करें, उसकी सुरक्षा में बाधा न डालें, या ऐसा ऑर्डर न दें जिसे पूरा करने का आपका इरादा न हो।",
      ],
    },
    {
      heading: "3. उत्पाद, वजन और उपलब्धता",
      paragraphs: [
        "हम पैक आकार, जहाँ दिखाया गया हो सामग्री, और कीमत स्पष्ट रूप से बताते हैं। तस्वीरें केवल उदाहरण के लिए हैं। प्राकृतिक कृषि उत्पादों का रंग, बनावट और सुगंध बैच के अनुसार थोड़ा बदल सकता है।",
        "स्टॉक, पैक आकार और कीमतें बदल सकती हैं। ऑर्डर के बाद कोई वस्तु उपलब्ध न हो, तो हम आपसे संपर्क कर सुधार करेंगे, आपकी सहमति से विकल्प देंगे, या उस वस्तु को रद्द कर राशि लौटाएँगे।",
        "उपयोग से पहले पैक का लेबल पढ़ें, जिसमें एलर्जी या भंडारण की जानकारी हो तो उसे भी देखें। यदि कोई चिकित्सीय स्थिति या आहार प्रतिबंध है, तो सेवन से पहले योग्य विशेषज्ञ से सलाह लें।",
      ],
    },
    {
      heading: "4. कीमत, कर और ऑफ़र",
      paragraphs: [
        "कीमतें भारतीय रुपये में दिखाई जाती हैं। चेकआउट पर देय राशि में उत्पाद कीमत और ऑर्डर सारांश में दिखाया गया डिलीवरी शुल्क या कर शामिल होता है।",
        "कूपन और ऑफ़र केवल बताई गई शर्तों, अवधि और स्टॉक सीमा तक लागू होते हैं। गलती से सूचीबद्ध ऑफ़र हम वापस ले सकते हैं।",
      ],
    },
    {
      heading: "5. ऑर्डर और स्वीकृति",
      paragraphs: [
        "ऑर्डर देना खरीद का प्रस्ताव है। जब हम उसकी पुष्टि कर पूर्ति शुरू करते हैं, तब ऑर्डर स्वीकार माना जाता है। उत्पाद उपलब्ध न हो, पता सेवा योग्य न हो, भुगतान विफल हो, विवरण गलत लगें, या धोखाधड़ी या दुरुपयोग का उचित संदेह हो, तो हम ऑर्डर अस्वीकार या रद्द कर सकते हैं।",
        "ऑर्डर देने से पहले डिलीवरी पता, पिन कोड, मात्रा और भुगतान विधि जाँच लें।",
      ],
    },
    {
      heading: "6. भुगतान",
      paragraphs: [
        "यदि आपके ऑर्डर के लिए उपलब्ध हो तो कैश ऑन डिलीवरी से, या Razorpay के माध्यम से UPI, कार्ड या नेट बैंकिंग से ऑनलाइन भुगतान कर सकते हैं।",
        "ऑनलाइन भुगतान Razorpay द्वारा संसाधित होता है। हम आपका पूरा कार्ड नंबर, CVV या UPI पिन संग्रहीत नहीं करते। ऑनलाइन ऑर्डर भुगतान सफलतापूर्वक सत्यापित होने के बाद ही पुष्टि होता है।",
        "कैश ऑन डिलीवरी के लिए देय राशि तैयार रखें। पुष्टि किए गए कैश ऑन डिलीवरी ऑर्डर बार-बार अस्वीकार करने पर हम आगे के ऑर्डर के लिए यह विकल्प सीमित कर सकते हैं।",
      ],
    },
    {
      heading: "7. डिलीवरी",
      paragraphs: [
        "हम सेवा योग्य पिन कोड पर डिलीवरी करते हैं। सामान्य और एक्सप्रेस डिलीवरी केवल जहाँ उपलब्ध हो वहाँ दी जाती है। डिलीवरी अनुमान संकेतक हैं और मौसम, छुट्टी, पते की समस्या या कूरियर विलंब से बदल सकते हैं।",
        "पूरा पता और संपर्क योग्य फ़ोन नंबर दें। पता अधूरा हो, कोई उपलब्ध न हो, या बिना उचित कारण कैश ऑन डिलीवरी अस्वीकार हो, तो हम ऑर्डर रद्द कर सकते हैं या आगे की डिलीवरी का प्रयास करने को कह सकते हैं।",
        "आपके दिए पते पर, या उस पते पर पार्सल स्वीकार करने वाले व्यक्ति को डिलीवरी होने पर माल का जोखिम आप पर आ जाता है।",
      ],
    },
    {
      heading: "8. रद्दीकरण",
      paragraphs: [
        "जब तक ऑर्डर भेजा नहीं गया, डिलीवरी के लिए नहीं निकला, डिलीवर, पूर्ण या रिफंड नहीं हुआ, आप अपने खाते से उसे रद्द कर सकते हैं। डिलीवरी के लिए निकलने के बाद रद्दीकरण संभव नहीं हो सकता।",
        "धारा 5 के कारणों से हम ऑर्डर रद्द कर सकते हैं। यदि हम प्रीपेड ऑर्डर रद्द करते हैं, तो रद्द वस्तुओं की राशि मूल भुगतान विधि से, या भुगतान प्रदाता द्वारा आवश्यक तरीके से लौटाई जाएगी।",
      ],
    },
    {
      heading: "9. गुणवत्ता, वापसी और रिफंड",
      paragraphs: [
        "खाद्य उत्पाद जल्दी खराब हो सकते हैं या संभालने में संवेदनशील होते हैं। पैक खुलने के बाद, या डिलीवरी के बाद गलत भंडारण होने पर, मन बदलने के कारण वापसी स्वीकार नहीं की जाती।",
        "यदि क्षतिग्रस्त, लीक, एक्सपायर, गलत या गायब वस्तु मिले, तो डिलीवरी के 48 घंटे के भीतर हमसे संपर्क करें। ऑर्डर संख्या, संक्षिप्त विवरण और जहाँ संभव हो उत्पाद, पैक और लेबल की स्पष्ट तस्वीरें भेजें।",
        "समस्या सत्यापित होने पर हम वस्तु बदलेंगे या प्रभावित राशि लौटाएँगे। ऑनलाइन भुगतान का रिफंड मूल भुगतान विधि में जाता है। कैश ऑन डिलीवरी का रिफंड UPI या बैंक ट्रांसफर जैसी हमारे द्वारा पुष्टि की गई विधि से किया जाता है।",
        "यह नीति लागू भारतीय उपभोक्ता कानून के आपके अधिकारों को सीमित नहीं करती।",
      ],
    },
    {
      heading: "10. स्वीकार्य उपयोग",
      paragraphs: [
        "वेबसाइट का उपयोग केवल वैध व्यक्तिगत या घरेलू खरीद के लिए, या ऐसी थोक पूछताछ के लिए करें जिसे हम पूरा करने पर सहमत हों। साइट की नकल, उत्पाद डेटा निकालना, मैलवेयर डालना, अनधिकृत पहुँच का प्रयास, या दूसरों को गुमराह करने के लिए हमारी सामग्री का उपयोग निषिद्ध है।",
      ],
    },
    {
      heading: "11. बौद्धिक संपदा",
      paragraphs: [
        "उत्तर सिरी नाम, लोगो, वेबसाइट डिज़ाइन, पाठ, तस्वीरें और अन्य सामग्री हमारी या हमारे लाइसेंसदाताओं की है। हमारी लिखित अनुमति के बिना इनका व्यावसायिक उपयोग नहीं किया जा सकता।",
      ],
    },
    {
      heading: "12. तृतीय-पक्ष सेवाएँ",
      paragraphs: [
        "भुगतान, मानचित्र, सोशल लॉगिन, संदेश और डिलीवरी Razorpay, Google, Facebook या कूरियर साझेदार जैसी तीसरी पार्टियों द्वारा दी जा सकती हैं। उनकी सेवा पर उनके अपने नियम लागू होते हैं। हमारे उचित नियंत्रण से बाहर की तृतीय-पक्ष सेवा के लिए हम जिम्मेदार नहीं हैं।",
      ],
    },
    {
      heading: "13. दायित्व",
      paragraphs: [
        "हम उत्पादों को बताए अनुसार देने और सुरक्षित पहुँचाने का ध्यान रखते हैं। कानून द्वारा अनुमत सीमा तक, हम अप्रत्यक्ष हानि या हमारे उचित नियंत्रण से बाहर के विलंब के लिए उत्तरदायी नहीं हैं।",
        "ये नियम धोखाधड़ी, या ऐसे दोषपूर्ण माल के दायित्व को बाहर नहीं करते जिसे कानून बाहर करने की अनुमति नहीं देता।",
      ],
    },
    {
      heading: "14. गोपनीयता",
      paragraphs: [
        "जब आप वेबसाइट उपयोग करते हैं या ऑर्डर देते हैं, तो हम व्यक्तिगत डेटा कैसे एकत्र और उपयोग करते हैं, यह हमारी गोपनीयता नीति बताती है। वह इन नियमों का हिस्सा है।",
      ],
    },
    {
      heading: "15. परिवर्तन",
      paragraphs: [
        "सेवा, कानून या वेबसाइट के कामकाज में बदलाव पर हम इन नियमों को अद्यतन कर सकते हैं। अद्यतन संस्करण नई तारीख के साथ इस पृष्ठ पर प्रकाशित होगा। अद्यतन के बाद वेबसाइट का उपयोग संशोधित नियमों की स्वीकृति माना जाएगा।",
        "यदि इन नियमों के अनुवाद और अंग्रेज़ी संस्करण में अंतर हो, तो अंग्रेज़ी संस्करण मान्य होगा।",
      ],
    },
    {
      heading: "16. लागू कानून और संपर्क",
      paragraphs: [
        "ये नियम भारत के कानूनों द्वारा शासित हैं। लागू कानून के तहत उपभोक्ता फोरम या अन्य प्राधिकारी से संपर्क करने के आपके अधिकार के अधीन, कर्नाटक की अदालतों को विशेष क्षेत्राधिकार होगा।",
        `इन नियमों या किसी ऑर्डर के बारे में प्रश्न ${SITE.email} पर भेजें या ${SITE.phone} पर कॉल करें। हमारा सामान्य समय ${SITE.hours.weekdays} है। ${SITE.hours.saturday}।`,
      ],
    },
  ],
};

const privacyHi: LegalDocument = {
  kicker: "उत्तर सिरी",
  title: "गोपनीयता नीति",
  updatedLabel: "अंतिम अद्यतन",
  updated: "25 दिसंबर 2026",
  intro:
    "यह गोपनीयता नीति बताती है कि जब आप हमारी वेबसाइट देखते हैं, खाता बनाते हैं, ऑर्डर देते हैं या हमसे संपर्क करते हैं, तो उत्तर सिरी व्यक्तिगत डेटा कैसे एकत्र, उपयोग, साझा और सुरक्षित करता है। जहाँ हम पर लागू हो, डिजिटल व्यक्तिगत डेटा संरक्षण अधिनियम, 2023 सहित लागू भारतीय कानून की आवश्यकताओं को पूरा करना इसका उद्देश्य है।",
  sections: [
    {
      heading: "1. जिम्मेदार कौन है",
      paragraphs: [
        `इस नीति में वर्णित व्यक्तिगत डेटा के लिए उत्तर सिरी जिम्मेदार है। हम ${SITE.address} से संचालित होते हैं। गोपनीयता संबंधी प्रश्न या अनुरोध के लिए ${SITE.email} या ${SITE.phone} पर संपर्क करें।`,
      ],
    },
    {
      heading: "2. हम कौन-सा डेटा एकत्र करते हैं",
      paragraphs: ["हम केवल वही डेटा एकत्र करते हैं जो स्टोर चलाने, ऑर्डर पूरा करने और आपकी सहायता के लिए आवश्यक है।"],
      bullets: [
        "खाता विवरण: नाम, ईमेल, मोबाइल नंबर, पासवर्ड और पसंदीदा भाषा।",
        "सोशल लॉगिन: यदि आप Google या Facebook चुनते हैं, तो प्रमाणीकरण के लिए वह प्रदाता जो नाम और ईमेल साझा करता है।",
        "ऑर्डर विवरण: उत्पाद, मात्रा, कीमत, कूपन, भुगतान विधि, भुगतान स्थिति, डिलीवरी विकल्प और ऑर्डर इतिहास।",
        "डिलीवरी विवरण: प्राप्तकर्ता का नाम, फ़ोन, पता और पिन कोड।",
        "संदेश: संपर्क फ़ॉर्म, ईमेल, फ़ोन या WhatsApp से आपके द्वारा भेजी गई जानकारी।",
        "न्यूज़लेटर: यदि आप अपडेट के लिए साइन अप करते हैं, तो आपका ईमेल।",
        "डिवाइस और उपयोग डेटा: भाषा, कार्ट, विशलिस्ट, डिलीवरी पिन, हाल की खोजें और घोषणा बंद की गई या नहीं। ये कुकी या आपके ब्राउज़र में रह सकते हैं।",
        "तकनीकी डेटा: IP पता, ब्राउज़र प्रकार और माँगे गए पृष्ठ जैसे मूल सर्वर लॉग। वेबसाइट को सुरक्षित और चालू रखने के लिए इनका उपयोग होता है।",
      ],
    },
    {
      heading: "3. भुगतान डेटा",
      paragraphs: [
        "ऑनलाइन भुगतान Razorpay द्वारा संसाधित होता है। ऑर्डर की पुष्टि के लिए हमें भुगतान स्थिति और भुगतान संदर्भ मिलता है। हम पूरा कार्ड नंबर, CVV, समाप्ति तिथि या UPI पिन संग्रहीत नहीं करते।",
        "यदि आप कैश ऑन डिलीवरी चुनते हैं, तो हम वह भुगतान विधि और ऑर्डर का भुगतान हुआ या नहीं, यह दर्ज करते हैं।",
      ],
    },
    {
      heading: "4. हम आपके डेटा का उपयोग कैसे करते हैं",
      paragraphs: ["हम व्यक्तिगत डेटा का उपयोग इन कार्यों के लिए करते हैं:"],
      bullets: [
        "आपका खाता बनाना और प्रबंधित करना।",
        "ऑर्डर, भुगतान, रद्दीकरण, प्रतिस्थापन और रिफंड संसाधित करना।",
        "ऑर्डर पहुँचाना और डिलीवरी के बारे में आपसे संपर्क करना।",
        "उत्पाद, ऑर्डर और गोपनीयता संबंधी पूछताछ का उत्तर देना।",
        "ऑर्डर अपडेट भेजना और, यदि आपने कहा हो, न्यूज़लेटर संदेश भेजना।",
        "आपकी भाषा, कार्ट, विशलिस्ट और डिलीवरी पिन याद रखना।",
        "धोखाधड़ी रोकना, वेबसाइट सुरक्षित रखना और कानूनी दायित्व पूरे करना।",
      ],
    },
    {
      heading: "5. सहमति और अन्य आधार",
      paragraphs: [
        "हम व्यक्तिगत डेटा तब संसाधित करते हैं जब आप सहमति देते हैं, जब आपके ऑर्डर या माँगी गई सेवा के लिए यह आवश्यक होता है, या जब भारतीय कानून इसकी अनुमति देता है या आवश्यकता होती है।",
        "न्यूज़लेटर जैसे वैकल्पिक उपयोग की सहमति हमसे संपर्क कर वापस ली जा सकती है। वापसी पहले हो चुके प्रसंस्करण, या खुले ऑर्डर, रिफंड या कानूनी दायित्व के लिए अभी भी आवश्यक प्रसंस्करण को प्रभावित नहीं करती।",
      ],
    },
    {
      heading: "6. कुकी और ब्राउज़र संग्रहण",
      paragraphs: [
        "अंग्रेज़ी, कन्नड़ या हिंदी याद रखने के लिए हम भाषा कुकी उपयोग करते हैं। आपका ब्राउज़र कार्ट, विशलिस्ट, डिलीवरी पिन, लॉगिन टोकन, हाल की खोजें और घोषणा पसंद भी रख सकता है।",
        "आप ब्राउज़र में कुकी और साइट डेटा साफ़ कर सकते हैं। ऐसा करने पर फिर साइन इन करना पड़ सकता है, और अतिथि कार्ट या सेव किया गया पिन हट सकता है।",
      ],
    },
    {
      heading: "7. हम डेटा किसके साथ साझा करते हैं",
      paragraphs: ["हम आपका व्यक्तिगत डेटा नहीं बेचते। स्टोर चलाने के लिए आवश्यक होने पर ही साझा करते हैं:"],
      bullets: [
        "ऑनलाइन भुगतान पर Razorpay के साथ भुगतान प्रसंस्करण।",
        "आपके दिए पते तक ऑर्डर पहुँचाने के लिए डिलीवरी साझेदार।",
        "केवल तभी Google या Facebook, जब आप उन खातों से साइन इन या लिंक करना चुनते हैं।",
        "वेबसाइट होस्ट करने या चलाने में सहायता करने वाले सेवा प्रदाता, डेटा सुरक्षित रखने के दायित्व के साथ।",
        "प्राधिकारी, यदि कानून प्रकटीकरण माँगता है, या हमारे अधिकार, ग्राहकों या जनता की रक्षा के लिए यह आवश्यक हो।",
      ],
    },
    {
      heading: "8. डेटा कितने समय तक रखा जाता है",
      paragraphs: [
        "हम खाता और ऑर्डर रिकॉर्ड तब तक रखते हैं जब तक आपका खाता सक्रिय है, और उसके बाद डिलीवरी सहायता, रिफंड, लेखांकन, विवाद समाधान और कानूनी आवश्यकताओं के लिए आवश्यक अवधि तक।",
        "अतिथि कार्ट, विशलिस्ट और पिन डेटा आपके ब्राउज़र में तब तक रहता है जब तक आप उसे साफ़ न करें या उसकी आवश्यकता न रहे। न्यूज़लेटर विवरण तब तक रखे जाते हैं जब तक आप उन्हें हटाने को न कहें।",
      ],
    },
    {
      heading: "9. सुरक्षा",
      paragraphs: [
        "हम व्यक्तिगत डेटा की रक्षा के लिए उचित तकनीकी और संगठनात्मक उपाय करते हैं, जिनमें पहुँच नियंत्रण और Razorpay के माध्यम से सुरक्षित भुगतान शामिल हैं। कोई वेबसाइट या प्रसारण पूरी तरह सुरक्षित नहीं होता। पासवर्ड गोपनीय रखें और दुरुपयोग का संदेह हो तो हमसे संपर्क करें।",
      ],
    },
    {
      heading: "10. बच्चे",
      paragraphs: [
        "यह वेबसाइट घरेलू किराना खरीदने वाले वयस्कों के लिए है। हम जानबूझकर 18 वर्ष से कम आयु के बच्चों के खाते नहीं बनाते। यदि आपको लगे कि किसी बच्चे ने हमें व्यक्तिगत डेटा दिया है, तो संपर्क करें; कानून जहाँ आवश्यक करे, हम उसे हटा देंगे।",
      ],
    },
    {
      heading: "11. आपके अधिकार",
      paragraphs: ["लागू कानून के अधीन, आप हमसे यह माँग सकते हैं:"],
      bullets: [
        "पुष्टि करें कि हमारे पास आपका व्यक्तिगत डेटा है या नहीं, और उसका सार दें।",
        "आपके खाते के गलत या अधूरे विवरण सुधारें।",
        "वह व्यक्तिगत डेटा हटाएँ जिसकी हमें अब आवश्यकता नहीं है, जब तक कानून या ऑर्डर के कारण उसे रखना जरूरी न हो।",
        "वैकल्पिक प्रसंस्करण की सहमति वापस लें।",
        "यदि कानून इसकी अनुमति देता है और आप असमर्थ हैं, तो अपने अधिकारों का प्रयोग करने के लिए किसी अन्य व्यक्ति को नामित करें।",
        "आपके व्यक्तिगत डेटा के हमारे संचालन पर शिकायत करें।",
      ],
    },
    {
      heading: "12. शिकायत संपर्क",
      paragraphs: [
        `गोपनीयता अनुरोध या शिकायत के लिए ${SITE.email} पर ईमेल करें या ${SITE.phone} पर कॉल करें। अपना नाम, खाते का ईमेल या फ़ोन, और अनुरोध पहचानने के लिए पर्याप्त विवरण दें। हम उचित समय में और लागू कानून के अनुसार उत्तर देंगे।`,
      ],
    },
    {
      heading: "13. लिंक और तृतीय पक्ष",
      paragraphs: [
        "वेबसाइट Instagram, WhatsApp या अन्य सेवाओं से लिंक कर सकती है। उनकी गोपनीयता प्रथाएँ उनकी अपनी नीतियों से शासित होती हैं। उनके साथ डेटा साझा करने से पहले वे नीतियाँ पढ़ें।",
      ],
    },
    {
      heading: "14. इस नीति में परिवर्तन",
      paragraphs: [
        "हमारी प्रथाओं या कानून में बदलाव होने पर हम इस नीति को अद्यतन कर सकते हैं। संशोधित नीति नई तारीख के साथ इस पृष्ठ पर प्रकाशित होगी।",
        "यदि इस नीति के अनुवाद और अंग्रेज़ी संस्करण में अंतर हो, तो अंग्रेज़ी संस्करण मान्य होगा।",
      ],
    },
    {
      heading: "15. संपर्क",
      paragraphs: [`उत्तर सिरी, ${SITE.address}। ईमेल: ${SITE.email}। फ़ोन: ${SITE.phone}।`],
    },
  ],
};

const termsByLocale: Record<Locale, LegalDocument> = {
  en: termsEn,
  kn: termsKn,
  hi: termsHi,
};

const privacyByLocale: Record<Locale, LegalDocument> = {
  en: privacyEn,
  kn: privacyKn,
  hi: privacyHi,
};

export function getTermsDocument(locale: Locale): LegalDocument {
  return termsByLocale[locale];
}

export function getPrivacyDocument(locale: Locale): LegalDocument {
  return privacyByLocale[locale];
}
