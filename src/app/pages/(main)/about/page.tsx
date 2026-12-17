'use client';
import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import {
    Eye,
    Zap,
    Shield,
    CheckCircle,
    Scale,
    FileText,
    Camera,
    MapPin,
    MapPinHouse,
    Award,
    Lock,
    Gavel,
} from 'lucide-react';
import Logo from '@/app/components/logo';
import TakeSpin from '@/app/components/TakeSpin';

export default function CrashifyAbout() {
    const [scrollY, setScrollY] = useState(0);
    const [activeService, setActiveService] = useState<number | null>(null);

    useEffect(() => {
        const handleScroll = () => setScrollY(window.scrollY);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const services = [
        {
            icon: Camera,
            title: 'Comprehensive Damage Assessment',
            desc: 'Our qualified assessors evaluate vehicle damage onsite or from photos and documents. Each report includes photos, a line-by-line review of adjustments and a repair cost assessment.',
            features: [
                'Rapid preliminary assessments',
                'High-resolution digital documentation',
                '48-hour report delivery guarantee (T&Cs apply)',
            ],
            color: 'from-blue-500 to-cyan-500',
            delay: '0',
        },
        {
            icon: MapPin,
            title: 'Rapid FNOL Response',
            desc: 'By arrangement with claims administrators. We schedule the assessment quickly, collect the documents and deliver an initial report within 48 hours.',
            features: [
                'Qualified professional assessors',
                'Comprehensive on-location inspections',
                'Initial report within 48 hours',
            ],
            color: 'from-sky-500 to-pink-500',
            delay: '100',
        },
        {
            icon: Scale,
            title: 'On-Site Inspections',
            desc: 'Our qualified assessors inspect vehicles onsite Australia-wide when a claim needs a physical inspection.',
            features: [
                'Expert valuation services',
                'Onsite inspections Australia-wide',
                'Fair and defensible outcomes',
            ],
            color: 'from-orange-500 to-red-500',
            delay: '200',
        },
        {
            icon: CheckCircle,
            title: 'Total Loss Evaluation',
            desc: 'We assess repair cost against market value and report the pre-accident value and salvage value.',
            features: [
                'Quality assurance inspections',
                'Regulatory compliance',
                'Stakeholder protection',
            ],
            color: 'from-green-500 to-emerald-500',
            delay: '300',
        },
        {
            icon: FileText,
            title: 'Quality Assurance Inspections',
            desc: 'End-of-lease inspections, rectification inspections for insured vehicles and post-repair inspections (PRI) for third party vehicles.',
            features: [
                'Rectification scope where needed',
                'Repair checked against the repair authority',
                'Expert reports, by agreement',
            ],
            color: 'from-indigo-500 to-blue-500',
            delay: '400',
        },
        {
            icon: Shield,
            title: 'WOVR Management',
            desc: 'We lodge written-off vehicle notices in the relevant state or territory when you instruct, with the total loss report.',
            features: [
                'Comprehensive total loss reports',
                'WOVR lodgement when you instruct',
                'Regulatory compliance',
            ],
            color: 'from-yellow-500 to-orange-500',
            delay: '500',
        },
    ];

    const certifications = [
        {
            src: '/AU.png',
            alt: 'ANZIIF 2026 Australian Insurance Industry Awards finalist badge',
            width: 730,
            height: 730,
        },
        {
            src: '/UAC.jpg',
            alt: 'Underwriting Agencies Council Business Service Member logo',
            width: 874,
            height: 543,
        },
    ];

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white overflow-hidden">
            {/* Animated background particles */}
            <div className="fixed inset-0 overflow-hidden pointer-events-none">
                {[...Array(20)].map((_, i) => (
                    <div
                        key={i}
                        className="absolute w-2 h-2 bg-blue-500 rounded-full opacity-20 animate-pulse"
                        style={{
                            left: `${Math.random() * 100}%`,
                            top: `${Math.random() * 100}%`,
                            animationDelay: `${Math.random() * 5}s`,
                            animationDuration: `${3 + Math.random() * 4}s`,
                        }}
                    />
                ))}
            </div>

            {/* Hero Section */}
            <div className="relative z-10 container mx-auto px-6 pt-20 pb-32">
                <div
                    className="text-center transform transition-all duration-1000"
                    style={{
                        transform: `translateY(${scrollY * 0.3}px)`,
                        opacity: Math.max(0, 1 - scrollY / 500),
                    }}
                >
                    {/* · "Smart automation meets human expertise" */}
                    <div className="inline-block mb-6">
                        <div className="relative">
                            <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-sky-500 blur-3xl opacity-50 animate-pulse" />
                            {/* <h1 className="relative text-7xl md:text-8xl font-black bg-gradient-to-r from-blue-400 via-sky-400 to-pink-400 bg-clip-text text-transparent">
                                Crashify
                            </h1> */}
                            <Logo size={260} />
                        </div>
                    </div>

                    <p className="text-2xl md:text-3xl font-light text-slate-300 mb-8 max-w-3xl mx-auto">
                        Where{' '}
                        <span className="text-cyan-400 font-semibold">
                            smart automation
                        </span>{' '}
                        meets{' '}
                        <span className="text-amber-500 font-semibold">
                            human expertise
                        </span>
                    </p>

                    <div className="flex flex-wrap justify-center gap-4 mb-16">
                        {[
                            { icon: Eye, text: 'Professional' },
                            { icon: Zap, text: 'Efficiency' },
                            { icon: Shield, text: 'Guarantee' },
                            { icon: MapPinHouse, text: 'Nationwide' },
                        ].map((item, i) => (
                            <div
                                key={i}
                                className="flex items-center gap-2 px-6 py-3 bg-white/5 backdrop-blur-sm rounded-full border border-white/10 hover:border-white/30 transition-all duration-300 hover:scale-105"
                                style={{ animationDelay: `${i * 200}ms` }}
                            >
                                <item.icon className="w-5 h-5 text-cyan-400" />
                                <span className="font-medium">{item.text}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Mission Statement */}
                <div className="max-w-5xl mx-auto mb-20">
                    <div className="relative p-8 md:p-12 bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-xl rounded-3xl border border-white/10 shadow-2xl hover:shadow-blue-500/20 transition-all duration-500 group">
                        <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500 via-sky-500 to-pink-500 rounded-3xl opacity-0 group-hover:opacity-20 blur transition-all duration-500" />
                        <div className="relative">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="w-12 h-12 bg-gradient-to-br from-red-400 to-red-500 rounded-2xl flex items-center justify-center transform group-hover:rotate-12 transition-transform duration-500">
                                    <Zap className="w-6 h-6" />
                                </div>
                                <h1 className="text-3xl font-bold">
                                    About Crashify
                                </h1>
                            </div>

                            <p className="text-lg text-slate-300 leading-relaxed mb-6">
                                Crashify Pty Ltd is an independent motor vehicle
                                assessing business. We work for insurers,
                                underwriting agencies, claims managers, fleet
                                operators and other assessing firms. Our office
                                is in Sydney. We assess from the desk and
                                inspect onsite Australia-wide.
                            </p>

                            <p className="text-lg text-slate-300 leading-relaxed">
                                A qualified assessor makes every assessment
                                decision, and every adjustment to a repair quote
                                carries a recorded reason. We follow each
                                client&apos;s written instructions and report
                                format, and we tell the client if we have a
                                conflict of interest in a claim.
                            </p>

                            <div className="mt-8 p-6 bg-gradient-to-r from-gray-200/10 to-gray-700/10 rounded-2xl border border-red-700/20">
                                <p className="text-lg text-slate-200 font-medium">
                                    🇦🇺 Proudly serving clients across Australia
                                    with accurate and timely assessments. From
                                    total loss reports and market valuations to
                                    AI photo-based repair estimates reviewed by an
                                    assessor, we tailor our services to your
                                    needs.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Services Grid */}
                <div className="mb-20">
                    <h2 className="text-5xl font-black text-center mb-4 bg-gradient-to-r from-red-400 to-red-800 bg-clip-text text-transparent">
                        Our Services
                    </h2>
                    <p className="text-center text-slate-400 text-xl mb-16">
                        Comprehensive solutions for every assessment need
                    </p>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {services.map((service, index) => {
                            const Icon = service.icon;
                            return (
                                <div
                                    key={index}
                                    className="group relative p-8 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 hover:border-white/30 transition-all duration-500 hover:scale-105 cursor-pointer"
                                    onMouseEnter={() => setActiveService(index)}
                                    onMouseLeave={() => setActiveService(null)}
                                    style={{
                                        animation: `fadeIn 0.6s ease-out ${service.delay}ms both`,
                                    }}
                                >
                                    <div
                                        className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-10 rounded-2xl transition-opacity duration-500`}
                                    />

                                    <div className="relative">
                                        <div className="flex items-center gap-4 mb-4">
                                            {/* <div
                                                className={`w-16 h-16 bg-gradient-to-br ${service.color} rounded-2xl flex items-center justify-center text-3xl transform group-hover:rotate-12 transition-transform duration-500 shadow-lg`}
                                            >
                                                {service.emoji}
                                            </div> */}
                                            <Icon
                                                className={`w-8 h-8 text-red-400 group-hover:text-white/70 transition-colors duration-300`}
                                            />
                                        </div>

                                        <h3 className="text-2xl font-bold mb-3 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:bg-clip-text group-hover:from-white group-hover:to-slate-300 transition-all duration-300">
                                            {service.title}
                                        </h3>

                                        <p className="text-slate-400 mb-6 leading-relaxed">
                                            {service.desc}
                                        </p>

                                        <div
                                            className={`space-y-3 overflow-hidden transition-all duration-500 ${
                                                activeService === index
                                                    ? 'max-h-96 opacity-100'
                                                    : 'max-h-0 opacity-0'
                                            }`}
                                        >
                                            {service.features.map(
                                                (feature, i) => (
                                                    <div
                                                        key={i}
                                                        className="flex items-start gap-2"
                                                    >
                                                        <div
                                                            className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${service.color} mt-2 animate-pulse`}
                                                        />
                                                        <span className="text-sm text-slate-300">
                                                            {feature}
                                                        </span>
                                                    </div>
                                                )
                                            )}
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Compliance Framework Section */}
                <div className="mb-20">
                    <h2 className="text-5xl font-black text-center mb-4 bg-gradient-to-r from-blue-400 to-indigo-800 bg-clip-text text-transparent">
                        Crashify Compliance Framework
                    </h2>
                    <p className="text-center text-slate-400 text-xl mb-16">
                        How our process supports our clients&apos;
                        obligations
                    </p>

                    <div className="max-w-6xl mx-auto space-y-8">
                        {/* Compliance Overview */}
                        <div className="relative p-8 md:p-12 bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-xl rounded-3xl border border-white/10 shadow-2xl">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-indigo-500 rounded-2xl flex items-center justify-center">
                                    <Shield className="w-6 h-6" />
                                </div>
                                <h3 className="text-3xl font-bold">
                                    Compliance
                                </h3>
                            </div>
                            <p className="text-lg text-slate-300 leading-relaxed">
                                Our clients work under insurance codes and
                                regulations. Our process supports their
                                obligations, with set response times and clear
                                records.
                            </p>
                        </div>

                        {/* Regulatory Frameworks */}
                        <div className="relative p-8 md:p-12 bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-xl rounded-3xl border border-white/10">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="w-12 h-12 bg-gradient-to-br from-sky-400 to-pink-500 rounded-2xl flex items-center justify-center">
                                    <Scale className="w-6 h-6" />
                                </div>
                                <h3 className="text-2xl font-bold">
                                    Working with Insurers
                                </h3>
                            </div>
                            <div className="grid md:grid-cols-2 gap-4">
                                <div className="p-4 bg-white/5 rounded-xl border border-white/10">
                                    <div className="flex items-start gap-3">
                                        <CheckCircle className="w-5 h-5 text-green-400 mt-1 flex-shrink-0" />
                                        <div>
                                            <h4 className="font-semibold text-slate-200 mb-1">
                                                General Insurance Code of Practice and ASIC RG 271
                                            </h4>
                                            <p className="text-sm text-slate-400">
                                                Our process supports our clients&apos; obligations, including recorded reasons and set response times.
                                            </p>
                                        </div>
                                    </div>
                                </div>
                                <div className="p-4 bg-white/5 rounded-xl border border-white/10">
                                    <div className="flex items-start gap-3">
                                        <CheckCircle className="w-5 h-5 text-green-400 mt-1 flex-shrink-0" />
                                        <div>
                                            <h4 className="font-semibold text-slate-200 mb-1">
                                                Supplier Due Diligence
                                            </h4>
                                            <p className="text-sm text-slate-400">
                                                We answer clients&apos; supplier due-diligence questions on information security and business continuity.
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* AI-Assisted Report Generation */}
                        <div className="relative p-8 md:p-12 bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-xl rounded-3xl border border-white/10">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="w-12 h-12 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-2xl flex items-center justify-center">
                                    <Zap className="w-6 h-6" />
                                </div>
                                <h3 className="text-2xl font-bold">
                                    AI-Assisted Report Generation
                                </h3>
                            </div>

                            <div className="space-y-6">
                                <div>
                                    <h4 className="font-semibold text-slate-200 mb-3 flex items-center gap-2">
                                        <Eye className="w-5 h-5 text-cyan-400" />
                                        Transparency in Technology Use
                                    </h4>
                                    <p className="text-slate-300 mb-3">
                                        AI software helps our assessors with two
                                        tasks:
                                    </p>
                                    <ul className="space-y-2 text-slate-400 ml-6 list-disc">
                                        <li>Drafting damage descriptions</li>
                                        <li>Preparing AI photo-based repair estimates</li>
                                    </ul>
                                </div>

                                <div className="p-6 bg-white/5 rounded-xl border border-white/10">
                                    <h4 className="font-semibold text-slate-200 mb-3 flex items-center gap-2">
                                        <Shield className="w-5 h-5 text-green-400" />
                                        Human Oversight and Professional
                                        Responsibility
                                    </h4>
                                    <ul className="space-y-2 text-slate-300 text-sm">
                                        <li className="flex items-start gap-2">
                                            <CheckCircle className="w-4 h-4 text-green-400 mt-1 flex-shrink-0" />
                                            <span>
                                                A qualified assessor reviews and corrects every damage description
                                            </span>
                                        </li>
                                        <li className="flex items-start gap-2">
                                            <CheckCircle className="w-4 h-4 text-green-400 mt-1 flex-shrink-0" />
                                            <span>
                                                A qualified assessor reviews and approves every AI photo-based repair estimate
                                            </span>
                                        </li>
                                        <li className="flex items-start gap-2">
                                            <CheckCircle className="w-4 h-4 text-green-400 mt-1 flex-shrink-0" />
                                            <span>
                                                A qualified assessor reviews every report before release
                                            </span>
                                        </li>
                                        <li className="flex items-start gap-2">
                                            <CheckCircle className="w-4 h-4 text-green-400 mt-1 flex-shrink-0" />
                                            <span>
                                                No decision about a claim is made by software alone
                                            </span>
                                        </li>
                                    </ul>
                                </div>

                                <div className="grid md:grid-cols-2 gap-4">
                                    <div className="p-5 bg-white/5 rounded-xl border border-white/10">
                                        <h4 className="font-semibold text-slate-200 mb-2 flex items-center gap-2">
                                            <Award className="w-5 h-5 text-yellow-400" />
                                            Quality Assurance
                                        </h4>
                                        <ul className="space-y-1 text-sm text-slate-400">
                                            <li>
                                                • Photos, notes and reasons kept on every claim file
                                            </li>
                                            <li>
                                                • Claim records kept for 7 years after the claim closes
                                            </li>
                                            <li>
                                                • Processes reviewed regularly
                                            </li>
                                            <li>
                                                • Professional indemnity insurance held; details on request
                                            </li>
                                        </ul>
                                    </div>
                                    <div className="p-5 bg-white/5 rounded-xl border border-white/10">
                                        <h4 className="font-semibold text-slate-200 mb-2 flex items-center gap-2">
                                            <Lock className="w-5 h-5 text-blue-400" />
                                            Data Protection
                                        </h4>
                                        <ul className="space-y-1 text-sm text-slate-400">
                                            <li>
                                                • Data handled as set out in our Privacy Policy
                                            </li>
                                            <li>
                                                • The Privacy Policy explains where AI software processes data
                                            </li>
                                            <li>
                                                • We follow the Australian Privacy Principles
                                            </li>
                                            <li>
                                                • Privacy complaints to complaints@crashify.com.au
                                            </li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Professional Standards */}
                        <div className="relative p-8 md:p-12 bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-xl rounded-3xl border border-white/10">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="w-12 h-12 bg-gradient-to-br from-amber-400 to-orange-500 rounded-2xl flex items-center justify-center">
                                    <Gavel className="w-6 h-6" />
                                </div>
                                <h3 className="text-2xl font-bold">
                                    Professional Standards for Legal Proceedings
                                </h3>
                            </div>
                            <p className="text-lg text-slate-300 leading-relaxed">
                                Expert reports follow the expert witness code of
                                conduct of the relevant court. Our assessors
                                understand their duty to the court and the need
                                for impartiality. AI software drafts no part of
                                an expert report prepared for a court or
                                tribunal.
                            </p>
                        </div>

                        {/* Compliance Commitment */}
                        <div className="relative p-8 md:p-12 bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-xl rounded-3xl border border-white/10">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-emerald-500 rounded-2xl flex items-center justify-center">
                                    <CheckCircle className="w-6 h-6" />
                                </div>
                                <h3 className="text-2xl font-bold">
                                    Our Compliance Commitment
                                </h3>
                            </div>
                            <p className="text-lg text-slate-300 leading-relaxed">
                                We are committed to accuracy, integrity and
                                ethical conduct. We review our processes
                                regularly and update this page when they change.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Memberships and recognition */}
                <div className="mb-20">
                    <div className="max-w-6xl mx-auto">
                        <div className="relative p-8 md:p-12 bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-xl rounded-3xl border border-white/10 shadow-2xl">
                            <p className="text-slate-400 text-sm uppercase tracking-wider mb-8 sm:mb-10 text-center">
                                Memberships and recognition
                            </p>
                            <div className="flex flex-wrap items-center justify-center gap-10 sm:gap-16 md:gap-20">
                                {certifications.map(cert => (
                                    <Image
                                        key={cert.src}
                                        src={cert.src}
                                        alt={cert.alt}
                                        width={cert.width}
                                        height={cert.height}
                                        className="h-32 sm:h-40 md:h-48 w-auto object-contain"
                                    />
                                ))}
                            </div>
                            <p className="text-slate-400 text-sm text-center mt-8">
                                Business Service Member, Underwriting Agencies
                                Council · Finalist, Professional Services Firm
                                of the Year, 2026 ANZIIF Australian Insurance
                                Industry Awards · Assessor columnist, Paint
                                &amp; Panel magazine
                            </p>
                        </div>
                    </div>
                </div>

                {/* CTA Section */}
                <div className="text-center relative">
                    <div className="absolute inset-0 bg-gradient-to-r from-red-500/20 via-pink-900/20 to-gray-900/20 blur-3xl" />
                    <div className="relative p-12 bg-white/5 backdrop-blur-xl rounded-3xl border border-white/20 max-w-3xl mx-auto">
                        <h2 className="text-4xl font-black mb-6 bg-gradient-to-r from-red-200 to-red-600 bg-clip-text text-transparent">
                            Experience the Crashify Difference
                        </h2>
                        <p className="text-xl text-slate-300 mb-8">
                            Where accuracy and excellence meet in every aspect
                            of our work. Choose Crashify for reliable
                            assessments, top-notch services, and a commitment to
                            customer satisfaction.
                        </p>
                        <TakeSpin px="px-6 md:px-8" py="py-3 md:py-4" />
                    </div>
                </div>
            </div>

            <style jsx>{`
                @keyframes fadeIn {
                    from {
                        opacity: 0;
                        transform: translateY(30px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }
            `}</style>
        </div>
    );
}
