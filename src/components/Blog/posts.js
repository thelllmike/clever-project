import StartBusinessBody from './StartBusinessBody'

/*
 * Blog posts. Each post carries its own SEO data, FAQ (also published as
 * FAQPage structured data) and photo credits. Photos are freely licensed and
 * credited at the end of each post, as their licences require.
 */

export const posts = [
    {
        slug: 'start-business-sri-lanka-10-days',
        title: 'How to Start a Business in Sri Lanka: From 0 to 100 in 10 Days',
        seoTitle: 'Start a Business in Sri Lanka in 10 Days (2026 Guide) | Clever Project',
        description:
            'A simple 10-day plan to start and grow a small business in Sri Lanka: a Facebook page, content, Facebook ads, a website, Google reviews, invoices and a POS. Plus the tools we give you to do it.',
        excerpt:
            'Facebook page, content, ads, a website, Google reviews, invoices and billing: the whole setup, day by day, and the tools we give you for each step.',
        category: 'Business Growth',
        date: '2026-12-06',
        readMinutes: 9,
        image: '/img/blog/colombo-skyline-night.webp',
        imageAlt: 'Colombo city skyline lit up at night, Sri Lanka',
        keywords: [
            'start a business in Sri Lanka',
            'small business Sri Lanka',
            'Facebook ads Sri Lanka',
            'online store Sri Lanka',
            'POS system Sri Lanka',
            'Google Business Profile Sri Lanka',
        ],
        faqs: [
            {
                q: 'Can I really start a business in Sri Lanka in 10 days?',
                a: 'Yes, you can be selling within 10 days. Registering a sole proprietorship with your Divisional Secretariat usually takes a few days, and everything else in this guide (Facebook page, content, ads, Google profile, invoices and billing) can be set up in parallel. Growing to a stable business takes longer, but the first orders can come in the first week.',
            },
            {
                q: 'How much money do I need to start?',
                a: 'Less than most people think. A Facebook page, a Google Business Profile and the Petty Cash app are free. A starting Facebook ad budget of Rs. 1,000 to 2,000 a day for a week is enough to test whether people want your product. A website and professional content are optional at the start and can be added once orders come in.',
            },
            {
                q: 'Should I buy a Facebook page that already has followers?',
                a: 'No. Meta’s rules do not allow buying or selling pages, likes or followers, and pages caught doing it can be restricted, which also hurts your ads. Bought followers rarely buy anything. It is faster and safer to get your first 2,000 real followers by inviting your contacts, posting every day and running a small page-likes or messages ad. Noir Agency can do this for you.',
            },
            {
                q: 'How much should I spend on Facebook ads in Sri Lanka?',
                a: 'Start with Rs. 1,000 to 2,000 per day on one product, with a Messages or Sales objective, for 5 to 7 days. Keep the ads that bring messages and orders at a good cost, stop the rest, and only then increase the budget.',
            },
            {
                q: 'Do I need a website, or is a Facebook page enough?',
                a: 'You can start with a Facebook page and WhatsApp. A website builds trust, ranks on Google, and lets people order at any hour, so add one as soon as you have steady orders. Clever Project builds fast, mobile-first websites and online stores, like anuraopticals.com, which we built for Anura Optical.',
            },
            {
                q: 'Is the Petty Cash app really free?',
                a: 'Yes. With Petty Cash you can track income and expenses, see your profit, and send branded invoices and quotations to customers for free, from your phone. It works for personal expenses too.',
            },
            {
                q: 'What is the best POS for a small grocery shop or salon in Sri Lanka?',
                a: 'For a small shop you do not need an expensive till. Mobile POS by Clever Project runs on an Android phone: it prints bills and Sinhala receipts, tracks stock and keeps a record of customer credit (naya).',
            },
            {
                q: 'How do I get more Google reviews for my shop?',
                a: 'Claim your free Google Business Profile, then make leaving a review take five seconds. An AmigoStand review stand on your counter lets customers tap or scan with their phone and land straight on your review page. Ask every happy customer, and reply to every review.',
            },
            {
                q: 'Will you come to my shop to make content?',
                a: 'Yes. If you have a physical store, Noir Agency, our content and ads team, can visit and shoot professional photos and videos of your products, your team and your space, then turn them into posts and ad campaigns.',
            },
        ],
        credits: [
            { what: 'Colombo skyline at night', who: 'Thilina Alagiyawanna', license: 'CC0', href: 'https://commons.wikimedia.org/wiki/File:Stunning_Night_View_of_Colombo_City_Skyline.jpg' },
            { what: 'Market street near Fort station, Colombo', who: 'McKay Savage', license: 'CC BY 2.0', href: 'https://www.flickr.com/photos/56796376@N00/1630266755' },
            { what: 'Facebook app on a phone', who: 'Tony Webster', license: 'CC BY 2.0', href: 'https://commons.wikimedia.org/wiki/File:Facebook_App_on_Mobile_Phone_(46848249812).jpg' },
            { what: 'Smartphone and camera', who: 'Retro 56 / StockSnap', license: 'CC0', href: 'https://stocksnap.io/photo/TBGNSSQV6B' },
            { what: 'Online shopping on a laptop', who: 'Shixart1985', license: 'CC BY 2.0', href: 'https://commons.wikimedia.org/wiki/File:Business_professional_engages_in_online_shopping_from_home_workspace_while_using_credit_card.jpg' },
            { what: 'Paying at the cash register', who: 'MIKI Yoshihito', license: 'CC BY 2.0', href: 'https://www.flickr.com/photos/7940758@N07/5690233956' },
            { what: 'Spice shop in Kandy Market', who: 'McKay Savage', license: 'CC BY 2.0', href: 'https://commons.wikimedia.org/wiki/File:Spice_shop_in_Kandy_Market,_Sri_Lanka.jpg' },
            { what: 'Singapore skyline', who: 'DvTor8303', license: 'CC0', href: 'https://commons.wikimedia.org/wiki/File:Skyline_of_Singapore_Central_Business_District_20250903.jpg' },
        ],
        Body: StartBusinessBody,
    },
]

export function getPost(slug) {
    return posts.find(p => p.slug === slug)
}

