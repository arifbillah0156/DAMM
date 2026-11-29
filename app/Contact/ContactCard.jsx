// 'use client';
// import { Phone, Mail, MessageSquareText, BadgeInfo } from 'lucide-react';

// export default function ContactCard({ title, phone, whatsapp, name, email }) {
//     return (
//         <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition duration-300 border border-gray-200 overflow-hidden merriweather">
//             {/* Header with Name */}
//             <div className="bg-gradient-to-r from-blue-500 to-cyan-500 p-5 text-white text-center">
//                 <h2 className="text-xl md:text-2xl font-bold ">{name}</h2>
//                 {title && (
//                     <div className="flex justify-center items-center gap-2 text-md md:text-lg mt-1 text-cyan-50">
//                         <BadgeInfo className="w-4 h-4" />
//                         <span className='mb-[-4px]'>{title}</span>
//                     </div>
//                 )}
//             </div>

//             {/* Contact Details */}
//             <div className="p-6 space-y-4 text-gray-700 text-center">
//                 {/* Phone */}
//                 {phone && (
//                     <div className="flex items-center justify-start gap-2 text-lg">
//                         <Phone className="w-4 h-4 text-green-600" />
//                         <a href={`tel:${phone}`} className="underline hover:text-green-600">{phone}</a>
//                     </div>
//                 )}

//                 {/* WhatsApp */}
//                 {whatsapp && (
//                     <div className="flex items-center justify-start gap-2 text-lg">
//                         <MessageSquareText className="w-4 h-4 text-green-500" />
//                         <a
//                             href={`https://wa.me/${whatsapp}`}
//                             target="_blank"
//                             rel="noopener noreferrer"
//                             className="underline hover:text-green-600"
//                         >
//                             WhatsApp
//                         </a>
//                     </div>
//                 )}

//                 {/* Email */}
//                 {email && (
//                     <div className="flex items-center justify-start gap-2 text-lg overflow-auto">
//                         <Mail className="min-w-4 min-h-4 max-w-4 max-h-4 text-blue-600" />
//                         <a href={`mailto:${email}`} className="underline hover:text-blue-800">{email}</a>
//                     </div>
//                 )}
//             </div>
//         </div>
//     );
// }

'use client';
import { useState } from 'react';
import { Phone, Mail, MessageCircle, BadgeCheck, Copy, Check } from 'lucide-react';
import Image from 'next/image';

const TONES = {
    green: {
        tile: 'bg-emerald-100 text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white',
        ring: 'focus-visible:ring-emerald-500',
    },
    whatsapp: {
        tile: 'bg-green-100 text-green-600 group-hover:bg-green-500 group-hover:text-white',
        ring: 'focus-visible:ring-green-500',
    },
    blue: {
        tile: 'bg-sky-100 text-sky-600 group-hover:bg-sky-600 group-hover:text-white',
        ring: 'focus-visible:ring-sky-500',
    },
};

const initialOf = (name = '') => Array.from(name.trim())[0] ?? '?';

function CopyButton({ value, label }) {
    const [copied, setCopied] = useState(false);

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(value);
            setCopied(true);
            setTimeout(() => setCopied(false), 1600);
        } catch {
            /* clipboard unavailable – fail silently */
        }
    };

    return (
        <button
            type="button"
            onClick={handleCopy}
            aria-label={copied ? `${label} copied` : `Copy ${label}`}
            className="grid h-9 w-9 shrink-0 place-items-center rounded-lg text-slate-400 transition hover:bg-white hover:text-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
        >
            {copied ? (
                <Check className="h-4 w-4 text-emerald-600" />
            ) : (
                <Copy className="h-4 w-4" />
            )}
        </button>
    );
}

function ActionRow({ icon: Icon, label, value, href, tone, external, copyValue }) {
    const t = TONES[tone];

    return (
        <li className="group flex items-center gap-1 rounded-xl border border-slate-200 bg-slate-50/70 pr-1.5 transition-colors hover:border-slate-300 hover:bg-white">
            <a
                href={href}
                {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className={`flex min-w-0 flex-1 items-center gap-3 rounded-xl p-2.5 focus-visible:outline-none focus-visible:ring-2 ${t.ring}`}
            >
                <span
                    className={`grid h-10 w-10 shrink-0 place-items-center rounded-lg transition-colors duration-200 ${t.tile}`}
                >
                    <Icon className="h-5 w-5" />
                </span>
                <span className="min-w-0">
                    <span className="block text-xs text-slate-500">{label}</span>
                    <span className="block break-all text-sm font-semibold leading-snug text-slate-800 sm:text-base">
                        {value}
                    </span>
                </span>
            </a>
            {copyValue && <CopyButton value={copyValue} label={label} />}
        </li>
    );
}

export default function ContactCard({img, title, phone, whatsapp, name, email }) {
    const waNumber = whatsapp ? String(whatsapp).replace(/\D/g, '') : '';
    const telNumber = phone ? String(phone).replace(/[^\d+]/g, '') : '';

    return (
        <article className="merriweather flex h-full w-full flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl motion-reduce:transition-none motion-reduce:hover:translate-y-0">
            {/* Banner */}
            <div className="relative h-20 overflow-hidden bg-gradient-to-br from-sky-600 via-blue-600 to-cyan-500 sm:h-24">
                <span className="absolute -right-6 -top-10 h-32 w-32 rounded-full bg-white/10" />
                <span className="absolute -left-8 top-6 h-24 w-24 rounded-full bg-white/10" />
                <span className="absolute right-16 top-12 h-10 w-10 rounded-full bg-white/10" />
            </div>

            {/* Identity */}
            <div className="flex flex-col items-center px-5 text-center sm:px-6">
                <div className="relative z-10 -mt-10 h-20 w-20 overflow-hidden rounded-full bg-white shadow-lg ring-4 ring-white sm:-mt-12 sm:h-24 sm:w-24">
                    <Image
                        src={img}
                        alt="Arif Billah"
                        fill
                        sizes="96px"
                        className="rounded-full object-cover"
                    />
                </div>

                <h2 className="mt-3 text-balance text-lg font-bold leading-snug text-slate-900 sm:text-xl md:text-2xl">
                    {name}
                </h2>

                {title && (
                    <p className="mt-2 inline-flex max-w-full items-center gap-1.5 rounded-full bg-sky-50 px-3 py-1 text-sm font-medium text-sky-700 ring-1 ring-inset ring-sky-200">
                        <BadgeCheck className="h-4 w-4 shrink-0" />
                        <span className="truncate">{title}</span>
                    </p>
                )}
            </div>

            {/* Actions */}
            <ul className="mt-5 flex flex-1 flex-col gap-2.5 px-4 pb-5 sm:px-5 sm:pb-6">
                {phone && (
                    <ActionRow
                        icon={Phone}
                        label="Call"
                        value={phone}
                        href={`tel:${telNumber}`}
                        tone="green"
                        copyValue={phone}
                    />
                )}

                {whatsapp && (
                    <ActionRow
                        icon={MessageCircle}
                        label="WhatsApp"
                        value={whatsapp}
                        href={`https://wa.me/${waNumber}`}
                        tone="whatsapp"
                        external
                    />
                )}

                {email && (
                    <ActionRow
                        icon={Mail}
                        label="Email"
                        value={email}
                        href={`mailto:${email}`}
                        tone="blue"
                        copyValue={email}
                    />
                )}
            </ul>
        </article>
    );
}

/* Responsive wrapper: 1 card on mobile, 3 cards per row on desktop */
export function ContactGrid({ children }) {
    return (
        <div
            className="grid w-full grid-cols-1 items-stretch gap-5 sm:gap-6 md:grid-cols-3"
            style={{ display: 'grid' }}
        >
            {children}
        </div>
    );
}
