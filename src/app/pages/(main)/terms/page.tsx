"use client";
export default function TermsOfServicePage() {
    const sections = [
        {
            title: "About these terms",
            content:
                "1.1 These terms apply when Crashify Pty Ltd (ABN 82 676 363 116) (\"Crashify\", \"we\", \"us\") provides assessment services to a client.\n1.2 If Crashify and the client have agreed other terms in writing, including written terms of engagement or a fee schedule issued to that client, those terms prevail over these terms where they differ.\n1.3 When Crashify works as a subcontractor for another assessing firm, that firm's terms, report format and instructions apply to the work, and these terms apply between Crashify and that firm.\n1.4 By instructing us, the client accepts these terms.",
        },
        {
            title: "Definitions",
            content:
                "Client means the organisation that instructs Crashify, including an insurer, underwriting agency, claims manager, third-party administrator, fleet operator, self-insured organisation or assessing firm.\nComplete information means everything we need to start an assessment, including the claim details, the repair quote where one is required, and photos that meet the standard in clause 4.3.\nBusiness day means Monday to Friday, excluding public holidays in the state or territory where the assessment is carried out.\nAssessment report (or report) means any assessment report, repair authority, valuation, review or opinion we provide.\nAI photo-based repair estimate means a repair cost estimate prepared by AI software from the photos supplied, then reviewed and approved by a qualified assessor before release, before a repairer's quote is assessed.",
        },
        {
            title: "Services",
            content:
                "3.1 We provide: desktop assessments from photos and documents; onsite inspections; total loss and market value assessments, including written-off vehicle register (WOVR) lodgement in the relevant state or territory when the client instructs; third party fair and reasonable assessments; supplementary assessments; post-repair and rectification inspections; AI photo-based repair estimates, by agreement; review and sign-off of AI-generated damage reports and estimates; and expert reports, on separate terms.\n3.2 We assess passenger vehicles, prestige and exotic vehicles, heavy vehicles, heavy plant and agricultural machinery, caravans and motorcycles.\n3.3 Desktop assessments and onsite inspections are available Australia-wide. Crashify's own assessors carry out onsite inspections in Victoria. In other states and territories, we inspect through subcontract assessors, by agreement and quoted per location.\n3.4 The scope and fees of each service are as set out in our fee schedule or written quote.",
        },
        {
            title: "Instructions and information",
            content:
                "4.1 The client must give us accurate instructions, including the type of assessment required and any limits on our authority.\n4.2 The client warrants that it has the right to give us the information it provides, and that it has given any notices and obtained any consents needed for us to use that information for the assessment, including from the vehicle owner and driver.\n4.3 For desktop assessments, photos must clearly show the whole vehicle (all four corners), the build plate or VIN, the odometer, and each damaged area in overview and close-up. There is no maximum number of photos.\n4.4 We may ask for more information or recommend an onsite inspection if the information supplied does not support a reliable desktop assessment.",
        },
        {
            title: "Turnaround",
            content:
                "5.1 Our target times are: desktop assessments, including total loss desktop and supplementary assessments, 2 business days from receiving complete information; third party fair and reasonable assessments, 3 business days from receiving complete information; and onsite assessments, 2 business days from the inspection.\n5.2 Time spent waiting on information or access from the client, the repairer, the vehicle owner or another party is not counted.\n5.3 48-hour guarantee. We deliver desktop reports within 2 business days of receiving complete information, and onsite reports within 2 business days of the inspection. The guarantee does not cover third party fair and reasonable assessments, expert reports, time excluded under clause 5.2, or delays caused by the client, the repairer, the vehicle not being available, or events outside our reasonable control.\n5.4 All other times are targets only, unless agreed otherwise in writing.",
        },
        {
            title: "Use of AI software",
            content:
                "6.1 We use AI software to draft damage descriptions and to prepare AI photo-based repair estimates.\n6.2 A qualified Crashify assessor reviews and corrects every damage description, makes every assessment decision, and reviews and approves every report and every AI photo-based repair estimate before release.\n6.3 An AI photo-based repair estimate is prepared by AI software from the photos supplied. It is an estimate, not an assessment. It reflects only the damage visible in the photos.\n6.4 Each AI photo-based repair estimate states that AI software assisted in preparing it and records the assessor's review. The client must not remove or alter that statement.\n6.5 Before the client relies on an AI photo-based repair estimate in any decision on a claim, the client must tell the person affected by that decision that AI software assisted in preparing the estimate and that a qualified assessor reviewed it.\n6.6 The client is responsible for telling its own customers and claimants that their claim information may be given to an assessor that uses AI software, including processing outside Australia, as described in our Privacy Policy.\n6.7 The client is responsible for disclosing its own AI tools, and those of its other suppliers, to its customers and claimants.\n6.8 We do not use AI software to draft any part of an expert report prepared for a court or tribunal.\n6.9 Our Privacy Policy explains how AI software uses personal information.",
        },
        {
            title: "Reports",
            content:
                "7.1 Our reports are prepared for the client's assessment of the claim named in the report.\n7.2 The client may share a report with the vehicle owner, the repairer, its legal and professional advisers, and any party involved in resolving the claim.\n7.3 Reports must not be altered. A report may not be used for any purpose other than the claim it relates to without our written consent.\n7.4 Repair cost estimates are based on the information available at the time of assessment. Further damage found during repair is dealt with as a supplementary assessment.\n7.5 Our reports state our professional assessment. Decisions on cover, liability and settlement remain with the client.",
        },
        {
            title: "Fees and payment",
            content:
                "8.1 Fees are as set out in our fee schedule or written quote, in Australian dollars, and exclude GST unless stated.\n8.2 Invoices are payable within 14 days of the invoice date, unless agreed otherwise in writing.\n8.3 Travel, heavy vehicle and other charges apply as set out in our fee schedule. Onsite inspections outside Victoria are quoted per location.\n8.4 If an assessment is cancelled after we have started work, the full fee applies. If an onsite inspection is cancelled with less than 24 hours' notice, the full fee applies.\n8.5 We may charge interest on overdue amounts at 10% per year, calculated daily.",
        },
        {
            title: "Privacy and data",
            content:
                "9.1 We handle personal information in accordance with our Privacy Policy, which forms part of these terms.\n9.2 Our Privacy Policy lists our main service providers and where they process information.\n9.3 Each party will notify the other promptly if it becomes aware of a data breach affecting information shared under these terms.",
        },
        {
            title: "Confidentiality",
            content:
                "10.1 Each party will keep the other's confidential information confidential and use it only for the services.\n10.2 This does not apply to information that is public, or where disclosure is required by law or made to professional advisers or service providers who are bound by confidentiality.",
        },
        {
            title: "Intellectual property and AI training",
            content:
                "11.1 Crashify owns its methods, rules, rates, instructions, templates, software, report formats and branding. They are confidential.\n11.2 The client must not copy, reproduce or reverse-engineer them, or allow anyone else to.\n11.3 The client must not use our reports, estimates, assessment outcomes or data, or pass them to any other party, to train or improve any AI system.\n11.4 The client receives a licence to use each report for the purposes in clause 7.\n11.5 The client grants Crashify a non-exclusive licence to use the information it supplies to provide the services, and to use de-identified data to measure and improve the quality of our assessments.",
        },
        {
            title: "Liability",
            content:
                "12.1 Nothing in these terms excludes rights under the Australian Consumer Law that cannot be excluded.\n12.2 To the extent permitted by law, Crashify's total liability for any claim relating to an assessment is limited to the fees paid or payable for that assessment.\n12.3 To the extent permitted by law, Crashify is not liable for indirect or consequential loss, loss of profit, or loss arising from the client's decisions on cover, liability or settlement.\n12.4 Crashify is not liable for damage that could not reasonably be seen from the photos or at the inspection.",
        },
        {
            title: "Client indemnity",
            content:
                "13.1 The client indemnifies Crashify against claims by third parties arising from: (a) the client not holding a notice or consent it warrants under clause 4.2; (b) the client not meeting clause 6.4, 6.5 or 6.6; (c) inaccurate or incomplete information supplied by the client; or (d) use of a report contrary to clause 7 or clause 11.",
        },
        {
            title: "Insurance",
            content:
                "Crashify holds professional indemnity insurance. Details are available to clients on request.",
        },
        {
            title: "Independence",
            content:
                "We assess each claim independently and on its evidence. We will tell the client if we have a conflict of interest in a claim.",
        },
        {
            title: "Disputes",
            content:
                "16.1 A party with a dispute must give written notice to the other.\n16.2 The parties will try to resolve it in good faith within 20 business days of the notice.\n16.3 If it is not resolved, either party may refer it to mediation administered by the Resolution Institute in Sydney before starting court proceedings, except for urgent relief.\n16.4 Each party will continue to perform its obligations during a dispute.",
        },
        {
            title: "Ending the relationship",
            content:
                "17.1 Either party may end an ongoing arrangement with 30 days' written notice.\n17.2 Either party may end it immediately by written notice if the other breaches these terms and does not fix the breach within 14 days of being asked to.\n17.3 We may stop work on new instructions if undisputed invoices remain unpaid 30 days after their due date.\n17.4 Fees for work completed before termination remain payable. Clauses 6.4 to 6.6, 7.3, 10, 11, 12 and 13 continue after the relationship ends.",
        },
        {
            title: "Changes to these terms",
            content:
                "We may update these terms. We will give existing clients 30 days' written notice of changes that affect them. The current version is always on our website.",
        },
        {
            title: "General",
            content:
                "19.1 These terms are governed by the law of New South Wales, and the parties submit to the courts of New South Wales.\n19.2 If any clause is invalid, the rest of these terms continue to apply.\n19.3 A failure to enforce a clause is not a waiver.",
        },
    ];

    return (
        <div className="min-h-screen bg-black py-12 sm:py-16 px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
                {/* Header Section */}
                <div className="text-center mb-12 sm:mb-16 animate-fade-in">
                    <div className="inline-block mb-6">
                        <svg
                            className="w-16 h-16 sm:w-20 sm:h-20 mx-auto text-red-600"
                            fill="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path d="M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z" />
                        </svg>
                    </div>
                    <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">
                        Terms & Conditions
                    </h1>
                    <p className="text-lg sm:text-xl text-gray-400 mb-2">
                        Crashify Pty Ltd
                    </p>
                    <p className="text-sm sm:text-base text-gray-500 mb-1">
                        ABN: 82676363116
                    </p>
                    <div className="mt-6 h-1 w-32 bg-gradient-to-r from-red-600 to-red-800 mx-auto rounded-full"></div>
                </div>

                {/* Introduction */}
                <div className="relative mb-12">
                    <div className="absolute -top-10 -left-10 w-40 h-40 bg-red-600 rounded-full opacity-10 blur-3xl"></div>
                    <div className="relative bg-zinc-900 rounded-2xl shadow-2xl p-6 sm:p-8 border border-zinc-800">
                        <div className="mb-4">
                            <span className="inline-block px-3 py-1 bg-red-600 text-white text-xs font-semibold rounded-full mb-4">
                                EFFECTIVE DATE: 12/12/2026
                            </span>
                        </div>
                        <h2 className="text-xl sm:text-2xl font-bold text-white mb-4">
                            Please Read Carefully Before Using Our Services
                        </h2>
                        <p className="text-gray-300 leading-relaxed text-base sm:text-lg mb-4">
                            These terms apply when{' '}
                            <span className="text-red-500">Crashify</span> Pty
                            Ltd provides assessment services to a client.
                        </p>
                        <p className="text-gray-300 leading-relaxed text-base sm:text-lg">
                            By instructing us, the client accepts these terms.
                            If you do not agree to these terms,{' '}
                            <span className="text-red-500 font-semibold">
                                do not use our services
                            </span>
                            .
                        </p>
                    </div>
                </div>

                {/* Key Definitions */}
                <div className="mb-12">
                    <div className="bg-gradient-to-br from-zinc-900 to-black rounded-xl shadow-lg p-6 sm:p-8 border border-zinc-800">
                        <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                            <svg
                                className="w-6 h-6 text-red-600"
                                fill="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z" />
                            </svg>
                            Key Definitions
                        </h2>
                        <div className="grid sm:grid-cols-2 gap-4 text-sm">
                            <div className="bg-black p-4 rounded-lg border border-zinc-800">
                                <span className="text-red-500 font-semibold">
                                    Assessment Report:
                                </span>{' '}
                                <span className="text-gray-400">
                                    Any assessment report, repair authority,
                                    valuation, review or opinion we provide
                                </span>
                            </div>
                            <div className="bg-black p-4 rounded-lg border border-zinc-800">
                                <span className="text-red-500 font-semibold">
                                    Client:
                                </span>{' '}
                                <span className="text-gray-400">
                                    The organisation that instructs Crashify,
                                    such as an insurer, claims manager, fleet
                                    operator or assessing firm
                                </span>
                            </div>
                            <div className="bg-black p-4 rounded-lg border border-zinc-800">
                                <span className="text-red-500 font-semibold">
                                    Business day:
                                </span>{' '}
                                <span className="text-gray-400">
                                    Monday to Friday, excluding public holidays
                                    in the state or territory where the
                                    assessment is carried out
                                </span>
                            </div>
                            <div className="bg-black p-4 rounded-lg border border-zinc-800">
                                <span className="text-red-500 font-semibold">
                                    AI photo-based repair estimate:
                                </span>{' '}
                                <span className="text-gray-400">
                                    A repair cost estimate prepared by AI
                                    software from the photos supplied, then
                                    reviewed and approved by a qualified
                                    assessor before release. An estimate is not
                                    an assessment
                                </span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Terms Sections */}
                <div className="space-y-6 sm:space-y-8">
                    {sections.map((section, index) => (
                        <div
                            key={index}
                            className="relative group animate-fade-in-up"
                            style={{ animationDelay: `${index * 0.05}s` }}
                        >
                            <div className="bg-zinc-900 rounded-xl shadow-lg p-6 sm:p-8 border border-zinc-800 hover:border-red-900 transition-all duration-300">
                                <div className="flex items-start gap-3 sm:gap-4">
                                    <div className="flex-shrink-0 w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-red-600 to-red-800 rounded-lg flex items-center justify-center text-white font-bold shadow-lg text-sm sm:text-base">
                                        {index + 1}
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <h2 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4 group-hover:text-red-500 transition-colors duration-300 break-words">
                                            {section.title}
                                        </h2>
                                        <p className="text-gray-400 leading-relaxed text-sm sm:text-base">
                                            {section.content}
                                        </p>
                                    </div>
                                </div>
                                <div className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-red-600 to-red-800 transition-all duration-300 w-0 group-hover:w-full rounded-b-xl"></div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Important Notice */}
                <div className="mt-12 bg-gradient-to-br from-red-950 to-black rounded-2xl shadow-2xl p-6 sm:p-8 border-2 border-red-900">
                    <div className="flex items-start gap-4 mb-4">
                        <svg
                            className="w-8 h-8 text-red-500 flex-shrink-0"
                            fill="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path d="M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2v-4h2v4z" />
                        </svg>
                        <div>
                            <h3 className="text-xl sm:text-2xl font-bold text-white mb-3">
                                Important Notice
                            </h3>
                            <p className="text-gray-300 leading-relaxed text-sm sm:text-base mb-3">
                                By using our services, you acknowledge that:
                            </p>
                            <ul className="space-y-2 text-gray-300 text-sm sm:text-base">
                                <li className="flex items-start gap-2">
                                    <span className="text-red-500 mt-1">✓</span>
                                    <span>
                                        You have read and understood these Terms
                                    </span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="text-red-500 mt-1">✓</span>
                                    <span>
                                        You agree to be bound by these Terms
                                    </span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="text-red-500 mt-1">✓</span>
                                    <span>
                                        You have authority to agree on behalf of
                                        your organisation (if applicable)
                                    </span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="text-red-500 mt-1">✓</span>
                                    <span>
                                        You consent to data processing as
                                        described in the Privacy Policy
                                    </span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="text-red-500 mt-1">✓</span>
                                    <span>
                                        You understand limitations of liability
                                    </span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>

                {/* Contact Card */}
                <div className="mt-12 relative">
                    <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-red-800 rounded-full opacity-10 blur-3xl"></div>
                    <div className="relative bg-gradient-to-br from-zinc-900 to-black rounded-2xl shadow-2xl p-6 sm:p-8 border-2 border-red-900">
                        <div className="flex items-center gap-4 mb-6">
                            <svg
                                className="w-8 h-8 text-red-600"
                                fill="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
                            </svg>
                            <h3 className="text-xl sm:text-2xl font-bold text-white">
                                Questions About These Terms?
                            </h3>
                        </div>
                        <p className="text-gray-300 mb-6 text-sm sm:text-base">
                            If you have any questions about these Terms &
                            Conditions, please don&apos;t hesitate to contact us.
                        </p>
                        <div className="grid sm:grid-cols-2 gap-4 mb-4">
                            <a
                                href="mailto:info@crashify.com.au"
                                className="flex items-center gap-3 bg-black p-4 rounded-lg border border-zinc-800 hover:border-red-600 transition-all duration-300 group"
                            >
                                <svg
                                    className="w-6 h-6 text-red-600 group-hover:scale-110 transition-transform flex-shrink-0"
                                    fill="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
                                </svg>
                                <div className="min-w-0">
                                    <div className="text-xs text-gray-500">
                                        Email
                                    </div>
                                    <div className="text-white font-medium text-sm sm:text-base break-all">
                                        info@crashify.com.au
                                    </div>
                                </div>
                            </a>
                            <a
                                href="tel:1300655106"
                                className="flex items-center gap-3 bg-black p-4 rounded-lg border border-zinc-800 hover:border-red-600 transition-all duration-300 group"
                            >
                                <svg
                                    className="w-6 h-6 text-red-600 group-hover:scale-110 transition-transform flex-shrink-0"
                                    fill="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
                                </svg>
                                <div className="min-w-0">
                                    <div className="text-xs text-gray-500">
                                        Phone
                                    </div>
                                    <div className="text-white font-medium text-sm sm:text-base">
                                        1300 655 106
                                    </div>
                                </div>
                            </a>
                        </div>
                        <div className="bg-black p-4 rounded-lg border border-zinc-800">
                            <div className="text-xs text-gray-500 mb-1">
                                Address
                            </div>
                            <div className="text-white text-sm sm:text-base">
                                Level 1, 63-73 Ann Street, Surry Hills NSW
                                2010
                            </div>
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div className="mt-12 text-center space-y-2">
                    <p className="text-gray-600 text-xs sm:text-sm">
                        Effective Date:{' '}
                        <span className="text-red-600 font-medium">
                            12 December 2026
                        </span>
                    </p>
                    <p className="text-gray-600 text-xs sm:text-sm">
                        Last Updated:{' '}
                        <span className="text-red-600 font-medium">
                            12 December 2026
                        </span>
                    </p>
                    <p className="text-gray-600 text-xs sm:text-sm mt-2">
                        Any changes to these terms will be posted on our
                        website.
                    </p>
                </div>
            </div>

            <style jsx>{`
                @keyframes fade-in {
                    from {
                        opacity: 0;
                        transform: translateY(20px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }
                @keyframes fade-in-up {
                    from {
                        opacity: 0;
                        transform: translateY(30px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }
                .animate-fade-in {
                    animation: fade-in 0.6s ease-out;
                }
                .animate-fade-in-up {
                    animation: fade-in-up 0.8s ease-out;
                    opacity: 0;
                    animation-fill-mode: forwards;
                }
            `}</style>
        </div>
    );
}
