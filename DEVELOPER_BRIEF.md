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

A new page, opened by the existing "Take a Spin" button. Page heading: "Request an assessment".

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
