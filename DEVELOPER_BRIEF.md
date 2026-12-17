# Developer brief: crashify.com.au update

11 December 2026 · Fady Tadros, Crashify

The site gets new wording and seven small code changes, with the Terms and Conditions live by 18 December 2026. Wording arrives as pull requests from the CrashifyAI fork, ready to review and merge. The code tasks below are yours to build.

## Order of work

1. **Today, if possible:** hide the chat widget (task 1). Its current instructions are out of date.
2. Merge the chatbot instructions pull request and switch the widget back on.
3. Merge the Terms and Conditions, Privacy Policy and page wording pull requests. The Terms come first.
4. Build the code tasks below.
5. Merge the Cookie Policy pull request at any time. No cookie banner is needed.

## What arrives as pull requests

Each pull request comes from the CrashifyAI fork, on its own branch, and changes wording only. Each has a short plain-English summary.

| Branch | Contents |
| --- | --- |
| website/chatbot | New chat system instruction (full replacement) |
| website/terms | Terms and Conditions text |
| website/privacy | Privacy Policy text |
| website/pages | Home, services, about and contact wording; footer wording; complaints text |
| website/cookies | Cookie Policy text (can be merged on its own) |

## Code tasks

### 1. Hide the chat widget (today)

Hide the widget without deleting it, so it can be switched back on after the new instructions are merged.

### 2. Move the chat to the Claude API

- Replace the Google Gemini call with the Anthropic Claude API.
- Call the API from a server-side function only. The key must never reach the browser.
- Fady supplies the key. Store it as a Vercel environment variable; never commit it.
- Load the system instruction from the file in the website/chatbot pull request.
- Add a basic rate limit per visitor and a cap on reply length.
- Do not store chat messages. If anything is logged, tell Fady what and for how long.
- Once Claude is live, remove the Gemini code, delete the Gemini key from Vercel, and revoke the key in your own Google account (you created it). Then tell Fady it is done.

### 3. Cookie banner: not needed

No banner for now (Fady, 11 December 2026). The public pages set no cookies and the site runs no analytics. The only cookies are the two security cookies on the admin sign-in page. If analytics, advertising pixels or embedded videos are added later, a consent banner goes in first and the Cookie Policy is updated.

### 4. Booking form

Reuse the existing page at `/pages/request-assessment` (same address and layout), opened by the existing "Take a Spin" and "Book Assessment" buttons. Page heading: "Request an assessment". Replace its fields with the table below, and replace what happens on submit: no database, no photo upload, no pricing promise. Take the current version offline until the new one is ready.

| Field | Required |
| --- | --- |
| Name, company, email, phone | Yes |
| Assessment type: desktop, onsite, total loss, third party fair and reasonable, post-repair inspection, other | Yes |
| Claim reference | No |
| Vehicle make and model | No |
| Vehicle location (suburb and state) | For onsite |
| Notes | No |

- No file uploads.
- On send: one email to info@crashify.com.au. Subject: `Website booking: [assessment type], [company]`. Reply-To: the sender's email.
- No automatic email to the sender or anyone else.
- Hidden honeypot field against spam. No third-party CAPTCHA without Fady's OK.
- Line above the Send button: "Please do not enter owner or driver details here. We use your details to reply to your request. See our Privacy Policy."
- Message after sending: "Request received. We will reply within one business day. To save time, email the repair quote and photos to info@crashify.com.au and quote your claim reference. Your request is not accepted until we confirm it."
- Send the email through Crashify's Microsoft 365 (from info@crashify.com.au), not Brevo (Fady, 11 December 2026). Use a send-only permission scoped to that one mailbox, with no read access. Fady approves the permission as Microsoft 365 admin.

### 5. Enquiry form on the contact page

- Keep the current fields and topics.
- Confirm where submissions go today. They should arrive as one email to info@crashify.com.au with Reply-To set to the sender.
- Add the same honeypot field.
- The line above the Send button is already in the website/pages pull request.

### 5a. Replace Brevo

- Move the contact form, and the new booking form, from Brevo to the Microsoft 365 sender in task 4.
- Then cancel the Brevo account, remove its key from Vercel, and remove the Brevo package from the code.
- Merge the website/privacy pull request only once no form sends through Brevo. The new Privacy Policy does not list an email delivery service.

### 6. Complaints: no new page needed

The complaints text is now a section at the bottom of the contact page, in the website/pages pull request. A separate page at `/pages/complaints` can come later.

### 7. Admin page and repository security

- The website/pages pull request already removes "Login" from the top menu. It stays in the footer.
- Keep the admin page. It is not used now, but the Crashify Hub may move onto the website later (Fady, 11 December 2026).
- Security items: Fady will send these to you directly.
- Tell Fady what the admin page still connects to.

### 8. Blog cards

- Link each of the four post cards to its LinkedIn post, opening in a new tab. The links are in the table below.
- Change the "Followers" label to "LinkedIn followers".

| Post card | LinkedIn link |
| --- | --- |
| Beyond FNOL: How Crashify Transforms Claims into Settlements | https://www.linkedin.com/pulse/beyond-fnol-how-crashify-transforms-claims-settlements-crashify-ijcfc |
| A Dynamic Duo in Motor Insurance Damage Assessment | https://www.linkedin.com/pulse/dynamic-duo-motor-insurance-damage-assessment-crashify-suhzc |
| The Near-Future Integration of Image Recognition and Automated Quote Generation | https://www.linkedin.com/pulse/near-future-integration-image-recognition-automated-quote-generation-mrpvc |
| The Rush for AI in Auto Damage Assessment | https://www.linkedin.com/pulse/rush-ai-auto-damage-assessment-fady-s-tadros-pxdmc |

## Fix list, 13 December 2026

Tick each item when it is done.

**First**

- [ ] Security items: sent to you directly by Fady. Please do these first.
- [ ] Upgrade Next.js and React to the latest patched releases. Close the old automated pull request #1 afterwards.
- [ ] Remove the two scheduled jobs in `vercel.json` (email process, overdue check). The old email processor is retired.
- [ ] Take the unused prototype pages offline: request-assessment (until rebuilt as the booking form, task 4), complaint, complaint/track, claims, payment, legal, cicop. Keep the code; the Hub may move here later.

**Next**

- [ ] Merge the open wording pull requests from CrashifyAI: chatbot fix, rename and dates, and site fixes (footer button, sitemap, title, tab icon).
- [ ] Move the contact form from Brevo to Microsoft 365 (task 5a). The Privacy Policy is already live and assumes this.
- [ ] Chatbot: check the Vercel logs for "Failed to get AI response" (13 December 2026, about 9:26 pm Sydney time).
- [ ] Chatbot: on phones the chat window runs off the right edge (send button and visitor messages are cut off), and lists show without bullet points.
- [ ] Chatbot: send the conversation history with each message (part of task 2).

**Search (SEO)**

- [x] Give each page its own title and description. Done in the site fixes pull request (#10): a small `layout.tsx` beside each client page. The Services title there is "Motor Assessing Services | Desktop and Onsite, Australia-wide | Crashify". Please check and merge.
- [ ] Canonical address: the root layout sets every page's canonical to the home page. Each page should point to itself. Pull request #10 sets this for the seven main pages; the root layout still needs the home page only.
- [ ] One site address: **please switch on a permanent (308/301) redirect from `crashify.com.au` to `www.crashify.com.au` in the Vercel domain settings, at the same time as you merge pull request #10.** Today both addresses serve the site and Google has split it between them. Pull request #10 already changes the code side (metadataBase, home canonical, Open Graph URL, sitemap and robots.txt) to `https://www.crashify.com.au`; the redirect is the other half.
- [ ] Blog cards: remove the "Followers" label and number (for example 1543). It comes from the article source and means nothing on our site.
- [ ] Please confirm no bot protection or firewall rule in Vercel is blocking search engine or AI crawlers (Googlebot, Bingbot, GPTBot, ClaudeBot, PerplexityBot). An outside audit tool was refused when it fetched the site, robots.txt and sitemap.
- [x] Open Graph (share) image: done in pull request #10. `src/app/opengraph-image.png` and `twitter-image.png` (Crashify logo on black, 1200x630); the old `/og-image.png` reference is removed. Page language is now `en-AU`.
- [x] Blog page main heading (h1). Done in pull request #10.
- [ ] Compress the heavy images: `404.png` (7 MB), `chatbot.png` (1 MB), `UAC.jpg` (0.8 MB).
- [ ] The site fixes pull request also corrects the business details (structured data) and adds `public/llms.txt`. No action beyond merging.
- [ ] Google Search Console: add the TXT verification record for crashify.com.au in the Vercel DNS settings (Type TXT, Name @). Fady sends you the value directly. Tell Fady when it is added so he can click Verify, then he submits the sitemap after the site fixes are merged. **Now optional:** pull request #10 carries Google's and Bing's ownership meta tags, so both consoles can be verified as soon as #10 is live. The TXT record is still welcome, since it also covers the address without "www".
- [ ] Pull request #10 adds two hidden meta tags to `src/app/layout.tsx` (`google-site-verification` and `msvalidate.01`). They prove site ownership to Google Search Console and Bing Webmaster Tools. Please keep them when merging.

| Page | Title | Description |
| --- | --- | --- |
| Services | Motor Vehicle Assessment Services \| Crashify | Desktop assessments, onsite inspections, total loss, third party fair and reasonable, rectification and post-repair inspections. Australia-wide. |
| About | About Crashify \| Independent Motor Vehicle Assessors | Crashify Pty Ltd is an independent motor vehicle assessing business working for insurers, claims managers, fleet operators and assessing firms. |
| Contact | Contact Crashify \| Book a Motor Vehicle Assessment | Call 1300 655 106 or email info@crashify.com.au. We reply to enquiries within one business day. |
| Blog | Blog \| Crashify Motor Vehicle Assessing | Articles from Crashify on motor vehicle damage assessment. |
| Terms | Terms and Conditions \| Crashify | Terms and conditions for Crashify's motor vehicle assessing services. |
| Privacy | Privacy Policy \| Crashify | How Crashify collects, uses and protects personal information. |
| Cookies | Cookie Policy \| Crashify | The cookies used on www.crashify.com.au. |

## What stays untouched

- Layout, styling and the emojis.
- The sitemap.
- The "Take a Spin" button label.
- The statistics block on the home page.
- DNS and hosting.

## Access needed

- [ ] Add the GitHub user CrashifyAI to the repository, so the fork and pull requests can be made.
- [ ] Tell Fady when a pull request is merged and live.

## Questions for the developer

- [ ] Where is the Gemini key stored today, and can it be seen in the browser?
- [ ] Does the chat store messages anywhere?
- [ ] Where do contact form and newsletter submissions go today?
- [ ] What does the admin login page connect to?
- [ ] Which email service do you propose for the booking and enquiry forms?
