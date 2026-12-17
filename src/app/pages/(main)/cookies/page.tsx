'use client';


export default function CookiesPolicyPage() {
    const sections = [
        {
            title: 'What Are Cookies?',
            content:
                'Cookies are small text files a website stores in your browser. Similar technologies include local storage and tracking pixels. In this policy, "cookies" covers all of them.',
        },
        {
            title: 'Types of Cookies We Use',
            content:
                'We set no cookies of our own on our public pages. We use only strictly necessary cookies, and only on our staff sign-in page. We do not use analytics, functional, performance or advertising cookies.',
        },
        {
            title: 'Essential Cookies',
            content:
                'Our staff sign-in page sets two security cookies: one keeps a staff member signed in, and one protects the sign-in form from misuse. Public visitors do not normally use this page.',
        },
        {
            title: 'Performance and Analytics Cookies',
            content:
                'We do not use analytics or performance cookies. We do not track visits with cookies.',
        },
        {
            title: 'Functional Cookies',
            content:
                'We do not use functional cookies. Our chat assistant stores no cookies, and we do not keep chat messages.',
        },
        {
            title: 'Third-Party Cookies',
            content:
                'Our website host may set cookies needed for security. No one sets cookies through our website for advertising or tracking.',
        },
        {
            title: 'How Long Do Cookies Last?',
            content:
                'Our sign-in cookies last up to 2 hours, or until the staff member signs out.',
        },
        {
            title: 'Managing Your Cookie Preferences',
            content:
                'You can block or delete cookies in your browser settings. Blocking them does not affect our public pages, but it may stop the staff sign-in working.',
        },
        {
            title: 'Cookie Consent',
            content:
                'Because we use only strictly necessary cookies, we do not show a consent banner. If we add any other cookies, we will ask for your consent first and update this policy.',
        },
        {
            title: 'Updates to This Policy',
            content:
                'We review this policy with our Privacy Policy at least once a year, and whenever we add or remove a cookie or service. The date at the bottom of this page shows the current version.',
        },
    ];

    const cookieTypes = [
        {
            name: 'Essential',
            icon: '🔒',
            description: 'Security and staff sign-in',
            status: 'Always Active',
        },
        {
            name: 'Analytics',
            icon: '📊',
            description: 'Not used on this website',
            status: 'Not Used',
        },
        {
            name: 'Functional',
            icon: '⚙️',
            description: 'Not used on this website',
            status: 'Not Used',
        },
        {
            name: 'Performance',
            icon: '⚡',
            description: 'Not used on this website',
            status: 'Not Used',
        },
    ];

    return (
        <div className="min-h-screen bg-black py-16 px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
                {/* Header Section */}
                <div className="text-center mb-16 animate-fade-in">
                    <div className="inline-block mb-6">
                        <svg
                            className="w-20 h-20 mx-auto text-red-600"
                            fill="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z" />
                        </svg>
                    </div>
                    <h1 className="text-5xl font-bold text-white mb-4">
                        Cookie Policy
                    </h1>
                    <p className="text-xl text-gray-400 mb-2">
                        Crashify Pty Ltd
                    </p>
                    <div className="mt-6 h-1 w-32 bg-gradient-to-r from-red-600 to-red-800 mx-auto rounded-full"></div>
                </div>

                {/* Introduction */}
                <div className="relative mb-12">
                    <div className="absolute -top-10 -left-10 w-40 h-40 bg-red-600 rounded-full opacity-10 blur-3xl"></div>
                    <div className="relative bg-zinc-900 rounded-2xl shadow-2xl p-8 border border-zinc-800">
                        <p className="text-gray-300 leading-relaxed text-lg">
                            This Cookie Policy explains how{' '}
                            <span className="text-red-500">
                                Crashify Pty Ltd
                            </span>{' '}
                            (ABN 82 676 363 116) uses cookies on
                            www.crashify.com.au. It forms part of our Privacy
                            Policy.
                        </p>
                    </div>
                </div>

                {/* Cookie Types Overview */}
                <div className="mb-12">
                    <h2 className="text-3xl font-bold text-white mb-8 text-center">
                        Cookie Categories
                    </h2>
                    <div className="grid md:grid-cols-2 gap-6">
                        {cookieTypes.map((type, index) => (
                            <div
                                key={index}
                                className="bg-zinc-900 rounded-xl p-6 border border-zinc-800 hover:border-red-900 transition-all duration-300 group"
                            >
                                <div className="flex items-start gap-4">
                                    <div className="text-4xl">{type.icon}</div>
                                    <div className="flex-1">
                                        <div className="flex items-center justify-between mb-2">
                                            <h3 className="text-xl font-bold text-white group-hover:text-red-500 transition-colors">
                                                {type.name}
                                            </h3>
                                            <span
                                                className={`text-xs px-3 py-1 rounded-full ${
                                                    type.status ===
                                                    'Always Active'
                                                        ? 'bg-red-900/30 text-red-400 border border-red-700'
                                                        : 'bg-zinc-800 text-gray-400 border border-zinc-700'
                                                }`}
                                            >
                                                {type.status}
                                            </span>
                                        </div>
                                        <p className="text-gray-400 text-sm">
                                            {type.description}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Policy Sections */}
                <div className="space-y-8">
                    {sections.map((section, index) => (
                        <div
                            key={index}
                            className="relative group animate-fade-in-up"
                            style={{ animationDelay: `${index * 0.1}s` }}
                        >
                            <div className="bg-zinc-900 rounded-xl shadow-lg p-8 border border-zinc-800 hover:border-red-900 transition-all duration-300">
                                <div className="flex items-start gap-4">
                                    <div className="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-red-600 to-red-800 rounded-lg flex items-center justify-center text-white font-bold shadow-lg">
                                        {index + 1}
                                    </div>
                                    <div className="flex-1">
                                        <h2 className="text-2xl font-bold text-white mb-4 group-hover:text-red-500 transition-colors duration-300">
                                            {section.title}
                                        </h2>
                                        <p className="text-gray-400 leading-relaxed">
                                            {section.content}
                                        </p>
                                    </div>
                                </div>
                                <div className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-red-600 to-red-800 transition-all duration-300 w-0 group-hover:w-full rounded-b-xl"></div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Browser Settings Guide */}
                <div className="mt-16 relative">
                    <div className="absolute -top-10 -right-10 w-40 h-40 bg-red-800 rounded-full opacity-10 blur-3xl"></div>
                    <div className="relative bg-gradient-to-br from-zinc-900 to-black rounded-2xl shadow-2xl p-8 border-2 border-red-900">
                        <div className="flex items-center gap-4 mb-6">
                            <svg
                                className="w-8 h-8 text-red-600"
                                fill="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                            </svg>
                            <h3 className="text-2xl font-bold text-white">
                                Managing Cookies in Your Browser
                            </h3>
                        </div>
                        <p className="text-gray-300 mb-6">
                            Most web browsers allow you to control cookies
                            through their settings. Here are links to cookie
                            management guides for popular browsers:
                        </p>
                        <div className="grid md:grid-cols-2 gap-4">
                            <div className="bg-black p-4 rounded-lg border border-zinc-800">
                                <p className="text-white font-medium mb-1">
                                    Google Chrome
                                </p>
                                <p className="text-gray-500 text-sm">
                                    Settings → Privacy and Security → Cookies
                                </p>
                            </div>
                            <div className="bg-black p-4 rounded-lg border border-zinc-800">
                                <p className="text-white font-medium mb-1">
                                    Mozilla Firefox
                                </p>
                                <p className="text-gray-500 text-sm">
                                    Settings → Privacy & Security → Cookies
                                </p>
                            </div>
                            <div className="bg-black p-4 rounded-lg border border-zinc-800">
                                <p className="text-white font-medium mb-1">
                                    Safari
                                </p>
                                <p className="text-gray-500 text-sm">
                                    Preferences → Privacy → Cookies
                                </p>
                            </div>
                            <div className="bg-black p-4 rounded-lg border border-zinc-800">
                                <p className="text-white font-medium mb-1">
                                    Microsoft Edge
                                </p>
                                <p className="text-gray-500 text-sm">
                                    Settings → Privacy → Cookies
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Contact Card */}
                <div className="mt-16 relative">
                    <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-red-600 rounded-full opacity-10 blur-3xl"></div>
                    <div className="relative bg-gradient-to-br from-zinc-900 to-black rounded-2xl shadow-2xl p-8 border-2 border-red-900">
                        <div className="flex items-center gap-4 mb-6">
                            <svg
                                className="w-8 h-8 text-red-600"
                                fill="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
                            </svg>
                            <h3 className="text-2xl font-bold text-white">
                                Questions About Cookies?
                            </h3>
                        </div>
                        <p className="text-gray-300 mb-6">
                            If you have any questions about our use of cookies
                            or this Cookie Policy, please feel free to contact
                            us.
                        </p>
                        <div className="grid md:grid-cols-2 gap-4">
                            <a
                                href="mailto:info@crashify.com.au"
                                className="flex items-center gap-3 bg-black p-4 rounded-lg border border-zinc-800 hover:border-red-600 transition-all duration-300 group"
                            >
                                <svg
                                    className="w-6 h-6 text-red-600 group-hover:scale-110 transition-transform"
                                    fill="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
                                </svg>
                                <div>
                                    <div className="text-xs text-gray-500">
                                        Email
                                    </div>
                                    <div className="text-white font-medium">
                                        info@crashify.com.au
                                    </div>
                                </div>
                            </a>
                            <a
                                href="tel:1300655106"
                                className="flex items-center gap-3 bg-black p-4 rounded-lg border border-zinc-800 hover:border-red-600 transition-all duration-300 group"
                            >
                                <svg
                                    className="w-6 h-6 text-red-600 group-hover:scale-110 transition-transform"
                                    fill="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
                                </svg>
                                <div>
                                    <div className="text-xs text-gray-500">
                                        Phone
                                    </div>
                                    <div className="text-white font-medium">
                                        1300 655 106
                                    </div>
                                </div>
                            </a>
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div className="mt-12 text-center">
                    <p className="text-gray-600 text-sm">
                        Last updated:{' '}
                        <span className="text-red-600 font-medium">
                            12/12/2026
                        </span>
                    </p>
                    <p className="text-gray-600 text-sm mt-2">
                        This Cookie Policy is part of our Privacy Policy and
                        Terms of Service.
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
