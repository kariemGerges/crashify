export const metadata = {
    title: 'Privacy Policy | Crashify',
    description:
        'How Crashify Pty Ltd collects, uses, stores and protects personal information in motor vehicle assessing, including our use of AI software and your rights.',
    alternates: { canonical: '/pages/privacy' },
    openGraph: {
        title: 'Privacy Policy | Crashify',
        description:
            'How Crashify Pty Ltd collects, uses, stores and protects personal information in motor vehicle assessing, including our use of AI software and your rights.',
        url: '/pages/privacy',
        images: [
            {
                url: '/opengraph-image.png',
                width: 1200,
                height: 630,
                alt: 'Crashify logo',
            },
        ],
    },
};

export default function PrivacyPolicy() {
    return (
        <div className="min-h-screen bg-black text-gray-100">
            {/* Header */}
            <header className="bg-gradient-to-r from-red-600 to-red-700 shadow-lg">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
                    <h1 className="text-3xl sm:text-4xl font-bold text-white">
                        Privacy Policy
                    </h1>
                    <div className="text-red-100 mt-2 text-sm sm:text-base">
                        <p>Effective Date: 12/12/2026</p>
                        <p>Last Updated: 12/12/2026</p>
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
                <div className="space-y-6 sm:space-y-8">
                    <section className="bg-zinc-900 rounded-lg p-4 sm:p-6 border border-red-900">
                        <h2 className="text-xl sm:text-2xl font-semibold text-red-500 mb-3 sm:mb-4">
                            {"1. About this policy"}
                        </h2>
                        <div className="text-gray-300 leading-relaxed space-y-3 text-sm sm:text-base">
                            <p>{"Crashify Pty Ltd (ABN 82 676 363 116) (\"Crashify\", \"we\", \"us\") provides independent motor vehicle assessment services to insurers, claims managers, fleet operators, self-insured organisations and other assessing firms."}</p>
                            <p>{"This policy explains how we collect, use, store and disclose personal information. It applies to:"}</p>
                            <ul className="ml-4 space-y-2">
                                <li>{"• our clients and their staff;"}</li>
                                <li>{"• vehicle owners, drivers, claimants and third parties involved in a claim we assess;"}</li>
                                <li>{"• repairers, suppliers and their staff;"}</li>
                                <li>{"• visitors to www.crashify.com.au; and"}</li>
                                <li>{"• people who apply to work with us."}</li>
                            </ul>
                            <p>{"We handle personal information in line with the Australian Privacy Principles (APPs) in the Privacy Act 1988 (Cth)."}</p>
                        </div>
                    </section>

                    <section className="bg-zinc-900 rounded-lg p-4 sm:p-6 border border-red-900">
                        <h2 className="text-xl sm:text-2xl font-semibold text-red-500 mb-3 sm:mb-4">
                            {"2. Personal information we collect"}
                        </h2>
                        <div className="text-gray-300 leading-relaxed space-y-3 text-sm sm:text-base">
                            <p className="ml-4">
                                <span className="font-semibold text-red-400">{"Clients and their staff:"}</span>{' '}
                                {"Name, role, organisation, email, phone, billing details"}
                            </p>
                            <p className="ml-4">
                                <span className="font-semibold text-red-400">{"Vehicle owners, drivers, claimants and third parties:"}</span>{' '}
                                {"Name; contact details; vehicle details (registration, VIN, make, model, year, odometer); claim number; incident date, location and description; photos and videos of the vehicle; policy excess; whether the owner is an individual or a business and its GST status; repair quotes and invoices"}
                            </p>
                            <p className="ml-4">
                                <span className="font-semibold text-red-400">{"Repairers and suppliers:"}</span>{' '}
                                {"Business name, contact names, email, phone, address, quotes, invoices"}
                            </p>
                            <p className="ml-4">
                                <span className="font-semibold text-red-400">{"Website visitors:"}</span>{' '}
                                {"Information you enter in our forms or our chat assistant; technical information collected through cookies (see our Cookie Policy)"}
                            </p>
                            <p className="ml-4">
                                <span className="font-semibold text-red-400">{"Job applicants:"}</span>{' '}
                                {"Information in your application, such as qualifications, work history and referees"}
                            </p>
                            <p className="mt-4 text-gray-400 italic">{"We do not intentionally collect sensitive information. If a claim file contains health information (for example, an injury mentioned in an incident description), we use it only as needed for the assessment and do not record it in our reports unless our client requires it."}</p>
                        </div>
                    </section>

                    <section className="bg-zinc-900 rounded-lg p-4 sm:p-6 border border-red-900">
                        <h2 className="text-xl sm:text-2xl font-semibold text-red-500 mb-3 sm:mb-4">
                            {"3. How we collect personal information"}
                        </h2>
                        <div className="text-gray-300 leading-relaxed space-y-3 text-sm sm:text-base">
                            <p>{"We collect personal information:"}</p>
                            <ul className="ml-4 space-y-2">
                                <li>{"• from our clients, who instruct us to assess a claim and supply the claim details, photos and documents;"}</li>
                                <li>{"• from repairers, who supply quotes, photos, supplementary requests and invoices;"}</li>
                                <li>{"• directly from you, when you contact us, use our website or attend an inspection;"}</li>
                                <li>{"• from public and commercial sources, such as vehicle valuation guides, market listings and salvage valuers; and"}</li>
                                <li>{"• through our website, using cookies and similar tools."}</li>
                            </ul>
                            <p>{"When we receive your information from our client rather than from you, our client is generally responsible for telling you that your information will be shared with an assessor. Where it is practical, we also make this policy available to you."}</p>
                        </div>
                    </section>

                    <section className="bg-zinc-900 rounded-lg p-4 sm:p-6 border border-red-900">
                        <h2 className="text-xl sm:text-2xl font-semibold text-red-500 mb-3 sm:mb-4">
                            {"4. Why we collect, use and disclose personal information"}
                        </h2>
                        <div className="text-gray-300 leading-relaxed space-y-3 text-sm sm:text-base">
                            <p>{"We use personal information to:"}</p>
                            <ul className="ml-4 space-y-2">
                                <li>{"• assess vehicle damage, repair costs, market value and total loss;"}</li>
                                <li>{"• review repair quotes, supplementary requests and invoices;"}</li>
                                <li>{"• prepare reports and repair authorities for our clients;"}</li>
                                <li>{"• communicate with clients, repairers, vehicle owners and salvage buyers about a claim;"}</li>
                                <li>{"• book inspections, including by phone call or text message from our business mobile;"}</li>
                                <li>{"• invoice and receive payment;"}</li>
                                <li>{"• meet legal, regulatory and professional obligations, including written-off vehicle register requirements;"}</li>
                                <li>{"• respond to complaints and disputes; and"}</li>
                                <li>{"• measure and improve the quality of our assessments."}</li>
                            </ul>
                            <p className="mt-4 font-semibold text-red-400">{"We do not sell personal information. We do not use claim information for marketing."}</p>
                        </div>
                    </section>

                    <section className="bg-zinc-900 rounded-lg p-4 sm:p-6 border border-red-900">
                        <h2 className="text-xl sm:text-2xl font-semibold text-red-500 mb-3 sm:mb-4">
                            {"5. How we use AI software"}
                        </h2>
                        <div className="text-gray-300 leading-relaxed space-y-3 text-sm sm:text-base">
                            <p>{"We use AI software to help our assessors. A qualified motor vehicle assessor is responsible for every report and every estimate we release."}</p>
                            <h3 className="font-semibold text-red-400 mb-2">{"What the software does"}</h3>
                            <ul className="ml-4 space-y-2">
                                <li>{"• drafts descriptions of the damage visible in photos;"}</li>
                                <li>{"• prepares AI photo-based repair estimates for selected clients, by agreement;"}</li>
                                <li>{"• reads request emails and repair quotes to enter claim details into our assessment platform;"}</li>
                                <li>{"• helps draft wording for documents and correspondence; and"}</li>
                                <li>{"• answers general questions in the chat assistant on our website."}</li>
                            </ul>
                            <h3 className="font-semibold text-red-400 mb-2">{"What the assessor does"}</h3>
                            <p>{"A qualified Crashify assessor reviews and corrects every damage description, sets every labour time and makes every assessment decision. The assessor reviews every report before release. No decision about a claim is made by software alone."}</p>
                            <h3 className="font-semibold text-red-400 mb-2">{"AI photo-based repair estimates"}</h3>
                            <p>{"An AI photo-based repair estimate is prepared by AI software from the photos supplied. A qualified assessor reviews and approves each estimate before release, and the review is recorded on the estimate. Each estimate states that AI software assisted in preparing it. An AI photo-based repair estimate is an estimate, not an assessment."}</p>
                            <h3 className="font-semibold text-red-400 mb-2">{"Information the software uses"}</h3>
                            <p>{"The software may use vehicle details, photos, claim descriptions and repair quotes. Before photos are used for an AI photo-based repair estimate, we remove names, contact details and policy details. For other uses, we limit what the software receives to what the task needs, and we remove names, addresses and contact details where we reasonably can."}</p>
                            <p>{"Our AI provider processes this information outside Australia (see sections 7 and 8)."}</p>
                            <h3 className="font-semibold text-red-400 mb-2">{"Website chat assistant"}</h3>
                            <p>{"The chat assistant on our website is automated. It answers general questions only. Please do not enter claim or personal details in the chat. For a specific claim, contact us using the details in section 15."}</p>
                            <p>{"If you would like to know whether AI software was used on an assessment involving your information, contact us using the details in section 15."}</p>
                        </div>
                    </section>

                    <section className="bg-zinc-900 rounded-lg p-4 sm:p-6 border border-red-900">
                        <h2 className="text-xl sm:text-2xl font-semibold text-red-500 mb-3 sm:mb-4">
                            {"6. Who we disclose personal information to"}
                        </h2>
                        <div className="text-gray-300 leading-relaxed space-y-3 text-sm sm:text-base">
                            <p>{"We may disclose personal information to:"}</p>
                            <ul className="ml-4 space-y-2">
                                <li>{"• the client that instructed us, and other parties to the claim it authorises (for example, the vehicle owner, the repairer or the client's legal advisers);"}</li>
                                <li>{"• repairers, for quoting and repair authority;"}</li>
                                <li>{"• salvage buyers and valuers, for total loss and salvage pricing;"}</li>
                                <li>{"• other assessing firms, where we assess work for them as a subcontractor, or where they carry out an onsite inspection for us;"}</li>
                                <li>{"• service providers who help us operate (listed in section 7);"}</li>
                                <li>{"• our professional advisers and insurers; and"}</li>
                                <li>{"• government bodies, regulators, courts and police, where the law requires or permits it, including road transport authorities for written-off vehicle notifications."}</li>
                            </ul>
                        </div>
                    </section>

                    <section className="bg-zinc-900 rounded-lg p-4 sm:p-6 border border-red-900">
                        <h2 className="text-xl sm:text-2xl font-semibold text-red-500 mb-3 sm:mb-4">
                            {"7. Service providers and where information is processed"}
                        </h2>
                        <div className="text-gray-300 leading-relaxed space-y-3 text-sm sm:text-base">
                            <p className="ml-4">
                                <span className="font-semibold text-red-400">{"Assessment platform:"}</span>{' '}
                                {"Claims, photos, quotes, reports. Processed in Australia. Its AI functions use our AI software provider (below)."}
                            </p>
                            <p className="ml-4">
                                <span className="font-semibold text-red-400">{"Email and document storage:"}</span>{' '}
                                {"Email, documents and claim records. Processed in Australia."}
                            </p>
                            <p className="ml-4">
                                <span className="font-semibold text-red-400">{"Accounting software:"}</span>{' '}
                                {"Accounts. Processed in Australia."}
                            </p>
                            <p className="ml-4">
                                <span className="font-semibold text-red-400">{"AI software provider:"}</span>{' '}
                                {"AI photo-based repair estimates, drafting of damage descriptions, claim entry, drafting, and the website chat assistant. Processed in the United States and other countries."}
                            </p>
                            <p className="ml-4">
                                <span className="font-semibold text-red-400">{"Website hosting:"}</span>{' '}
                                {"Hosting www.crashify.com.au. Processed in the United States and other countries."}
                            </p>
                            <p className="mt-4">{"These providers handle information under their own terms and privacy policies. A current list of our service providers is available on request, using the contact details in section 15."}</p>
                        </div>
                    </section>

                    <section className="bg-zinc-900 rounded-lg p-4 sm:p-6 border border-red-900">
                        <h2 className="text-xl sm:text-2xl font-semibold text-red-500 mb-3 sm:mb-4">
                            {"8. Disclosure outside Australia"}
                        </h2>
                        <div className="text-gray-300 leading-relaxed space-y-3 text-sm sm:text-base">
                            <p>{"Some of the providers in section 7 store or process information outside Australia, mainly in the United States. We limit what we send overseas to what the service needs, and we remove identifying details before AI processing as described in section 5."}</p>
                        </div>
                    </section>

                    <section className="bg-zinc-900 rounded-lg p-4 sm:p-6 border border-red-900">
                        <h2 className="text-xl sm:text-2xl font-semibold text-red-500 mb-3 sm:mb-4">
                            {"9. How we protect personal information"}
                        </h2>
                        <div className="text-gray-300 leading-relaxed space-y-3 text-sm sm:text-base">
                            <p>{"We protect personal information with:"}</p>
                            <ul className="ml-4 space-y-2">
                                <li>{"• multi-factor authentication on our Microsoft 365 business accounts;"}</li>
                                <li>{"• encryption in transit, provided by the services we use;"}</li>
                                <li>{"• access limited to the people who need it for their role;"}</li>
                                <li>{"• weekly backups of our claim records; and"}</li>
                                <li>{"• a review of the services we use at least once a year."}</li>
                            </ul>
                            <p>{"No system is completely secure. If a data breach is likely to result in serious harm, we will tell the affected individuals and the Office of the Australian Information Commissioner."}</p>
                        </div>
                    </section>

                    <section className="bg-zinc-900 rounded-lg p-4 sm:p-6 border border-red-900">
                        <h2 className="text-xl sm:text-2xl font-semibold text-red-500 mb-3 sm:mb-4">
                            {"10. How long we keep information"}
                        </h2>
                        <div className="text-gray-300 leading-relaxed space-y-3 text-sm sm:text-base">
                            <p className="ml-4">
                                <span className="font-semibold text-red-400">{"Assessment reports, claim photos and claim documents:"}</span>{' '}
                                {"7 years after the claim closes, or longer where a client agreement requires it"}
                            </p>
                            <p className="ml-4">
                                <span className="font-semibold text-red-400">{"Emails about a claim:"}</span>{' '}
                                {"7 years after the claim closes"}
                            </p>
                            <p className="ml-4">
                                <span className="font-semibold text-red-400">{"Financial records:"}</span>{' '}
                                {"7 years, as required by tax law"}
                            </p>
                            <p className="ml-4">
                                <span className="font-semibold text-red-400">{"Website enquiries that do not become work:"}</span>{' '}
                                {"2 years"}
                            </p>
                            <p className="ml-4">
                                <span className="font-semibold text-red-400">{"Website chat messages:"}</span>{' '}
                                {"We do not keep them"}
                            </p>
                            <p className="ml-4">
                                <span className="font-semibold text-red-400">{"Job applications:"}</span>{' '}
                                {"12 months after the role is filled"}
                            </p>
                            <p className="mt-4">{"After that, we delete or de-identify the information and keep a log of the deletion."}</p>
                        </div>
                    </section>

                    <section className="bg-zinc-900 rounded-lg p-4 sm:p-6 border border-red-900">
                        <h2 className="text-xl sm:text-2xl font-semibold text-red-500 mb-3 sm:mb-4">
                            {"11. Access and correction"}
                        </h2>
                        <div className="text-gray-300 leading-relaxed space-y-3 text-sm sm:text-base">
                            <p>{"You can ask for access to the personal information we hold about you, or ask us to correct it. Contact us using the details in section 15. We will respond within 30 days. If we refuse a request, we will tell you why and how to complain."}</p>
                            <p>{"Where the information relates to a claim, we may need to involve our client, because the claim file belongs to them."}</p>
                        </div>
                    </section>

                    <section className="bg-zinc-900 rounded-lg p-4 sm:p-6 border border-red-900">
                        <h2 className="text-xl sm:text-2xl font-semibold text-red-500 mb-3 sm:mb-4">
                            {"12. Marketing and text messages"}
                        </h2>
                        <div className="text-gray-300 leading-relaxed space-y-3 text-sm sm:text-base">
                            <p>{"We may contact businesses about our services using their published business contact details. Every marketing email includes a way to opt out. We do not use claim information for marketing."}</p>
                            <p>{"We may call or text a vehicle owner from our business mobile to book or confirm an inspection. We do not send marketing text messages."}</p>
                        </div>
                    </section>

                    <section className="bg-zinc-900 rounded-lg p-4 sm:p-6 border border-red-900">
                        <h2 className="text-xl sm:text-2xl font-semibold text-red-500 mb-3 sm:mb-4">
                            {"13. Our website and cookies"}
                        </h2>
                        <div className="text-gray-300 leading-relaxed space-y-3 text-sm sm:text-base">
                            <p>{"Our website uses cookies. You can block or delete cookies in your browser settings. Our Cookie Policy explains the cookies we use."}</p>
                        </div>
                    </section>

                    <section className="bg-zinc-900 rounded-lg p-4 sm:p-6 border border-red-900">
                        <h2 className="text-xl sm:text-2xl font-semibold text-red-500 mb-3 sm:mb-4">
                            {"14. Complaints"}
                        </h2>
                        <div className="text-gray-300 leading-relaxed space-y-3 text-sm sm:text-base">
                            <p>{"If you have a concern about how we handle your personal information:"}</p>
                            <ul className="ml-4 space-y-2">
                                <li>{"• email complaints@crashify.com.au with the subject \"Privacy complaint\";"}</li>
                                <li>{"• we will acknowledge your complaint within 7 days; and"}</li>
                                <li>{"• we will investigate and respond in writing within 30 days."}</li>
                            </ul>
                            <p>{"If you are not satisfied with our response, you can contact the Office of the Australian Information Commissioner (OAIC) at www.oaic.gov.au or on 1300 363 992."}</p>
                            <p>{"If your complaint is about an insurance claim decision, you may also be able to complain to the insurer and to the Australian Financial Complaints Authority (AFCA)."}</p>
                        </div>
                    </section>

                    <section className="bg-zinc-900 rounded-lg p-4 sm:p-6 border border-red-900">
                        <h2 className="text-xl sm:text-2xl font-semibold text-red-500 mb-3 sm:mb-4">
                            {"15. Contact us"}
                        </h2>
                        <div className="text-gray-300 leading-relaxed space-y-3 text-sm sm:text-base">
                            <div className="bg-black/30 rounded p-3 sm:p-4 mt-4">
                                <p>{"Privacy Officer: Fady Tadros"}</p>
                                <p>{"Crashify Pty Ltd, ABN 82 676 363 116"}</p>
                                <p>{"Level 1, 63-73 Ann Street, Surry Hills NSW 2010"}</p>
                                <p>{"Email: info@crashify.com.au"}</p>
                                <p>{"Phone: 1300 655 106"}</p>
                            </div>
                        </div>
                    </section>

                    <section className="bg-zinc-900 rounded-lg p-4 sm:p-6 border border-red-900">
                        <h2 className="text-xl sm:text-2xl font-semibold text-red-500 mb-3 sm:mb-4">
                            {"16. Changes to this policy"}
                        </h2>
                        <div className="text-gray-300 leading-relaxed space-y-3 text-sm sm:text-base">
                            <p>{"We review this policy at least once a year and whenever our services or providers change. The current version is always on our website, with its effective date at the top."}</p>
                        </div>
                    </section>
                </div>
            </main>

            {/* Footer */}
            <footer className="bg-zinc-950 border-t border-red-900 mt-12 sm:mt-16">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-8 text-center text-gray-500 text-sm">
                    <p>&copy; 2026 Crashify. All rights reserved.</p>
                </div>
            </footer>
        </div>
    );
}
