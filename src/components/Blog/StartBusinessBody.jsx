import { Link } from 'react-router-dom'
import Button from '../Button/Button'

const WHATSAPP = 'https://wa.me/94704057137'
const NOIR = 'https://www.facebook.com/noiragencylk/'

const days = [
    {
        day: '01',
        title: 'Pick one product and one customer',
        text: 'Do not start with ten products. Choose the one thing you can sell this week and picture exactly who buys it: a mother in Gampaha, an office worker in Colombo, a tuk driver in Kandy. Write down your price, your cost and the profit on each sale. If the numbers do not work on paper, they will not work in real life.',
    },
    {
        day: '02',
        title: 'Open your Facebook page and get your first 2,000 followers',
        text: 'In Sri Lanka, Facebook is where customers find you. Create a business page with a clear name, logo, cover photo, WhatsApp button and location. Then get to 2,000 real followers fast: invite every contact, ask friends and family to share, post every day and run a small page-likes or messages ad. Real local followers turn into buyers. Bought followers do not, and buying pages is against Meta’s rules.',
    },
    {
        day: '03',
        title: 'Make content: if you have a product or a video, post it',
        text: 'You do not need a studio. A phone, daylight and a clean background are enough to start. Show the product in use, show your hands making it, show happy customers, answer one common question per video. Post short videos every day. If you have a shop, we can come to you (see Noir Agency below).',
    },
    {
        day: '04',
        title: 'Look professional from the first handshake',
        text: 'Get a smart business card. An AmigoTap NFC card shares your phone number, WhatsApp, Facebook page, location and website with one tap on any phone, and it never runs out like paper cards do.',
    },
    {
        day: '05',
        title: 'Put your business on Google',
        text: 'Claim your free Google Business Profile so people who search “near me” find you on Google Maps. Add photos, opening hours and your phone number. Then start collecting reviews from day one with an AmigoStand review stand on your counter: customers tap or scan and land straight on your review page.',
    },
    {
        day: '06',
        title: 'Set up a simple website or online store',
        text: 'If you are able, set up a website. It builds trust, shows up on Google and takes orders while you sleep. Keep it simple: your products, prices, a WhatsApp button and a way to order. We built this for Anura Optical: an online eyewear store customers can order from on their phones.',
    },
    {
        day: '07',
        title: 'Run Facebook ads and get orders',
        text: 'Now point traffic at your offer. Start with Rs. 1,000 to 2,000 a day on your best product, use a Messages or Sales objective, target your area and age group, and use your best video as the ad. Run it for 5 to 7 days, keep what brings orders, switch off what does not. Really simple.',
    },
    {
        day: '08',
        title: 'Record every rupee and send proper invoices',
        text: 'The day the first orders come in, start tracking money. With the free Petty Cash app you record income and expenses, see your real profit, and send branded invoices and quotations to customers from your phone. It works for your personal expenses too.',
    },
    {
        day: '09',
        title: 'Bill fast at the counter',
        text: 'If you run a grocery store, salon, café or any small shop, you do not need an expensive till. Mobile POS turns your Android phone into a billing machine with Sinhala receipts, stock tracking and customer credit (naya) records.',
    },
    {
        day: '10',
        title: 'Look at your numbers and double down',
        text: 'Which posts got the most messages? Which ad brought orders at the lowest cost? Which product made the most profit in Petty Cash? Put more money and time into what works and drop what does not. That is how you go from 0 to 100.',
    },
]

const stack = [
    { icon: 'ri-megaphone-line', name: 'Noir Agency', what: 'Content creation and Facebook ad campaigns. We visit your store and shoot professional content.', href: NOIR, cta: 'Visit Noir Agency' },
    { icon: 'ri-bank-card-line', name: 'AmigoTap', what: 'Smart NFC business cards that share all your details with one tap.', href: 'https://amigotap.com/', cta: 'Get your card' },
    { icon: 'ri-star-smile-line', name: 'AmigoStand', what: 'Review stands that grow your Google Business Profile, plus QR menus for restaurants.', href: 'https://amigotap.com/', cta: 'See AmigoStand' },
    { icon: 'ri-wallet-3-line', name: 'Petty Cash', what: 'Free expense and income tracker with invoices and quotations, for business or personal use.', href: 'https://seettuweb.vercel.app/', cta: 'Try Petty Cash' },
    { icon: 'ri-store-2-line', name: 'Mobile POS', what: 'Billing for grocery stores, salons and cafés, from an Android phone.', href: 'https://mobile-apo-web.vercel.app/', cta: 'See Mobile POS' },
    { icon: 'ri-code-s-slash-line', name: 'Custom systems', what: 'Websites, online stores and any system you need as you grow: we develop it and help you manage your finances.', href: WHATSAPP, cta: 'Talk to us' },
]

function Figure({ src, alt, caption, width = 1280, height = 854 }) {
    return (
        <figure className="post-figure">
            <img src={src} alt={alt} loading="lazy" decoding="async" width={width} height={height} />
            {caption && <figcaption>{caption}</figcaption>}
        </figure>
    )
}

export default function StartBusinessBody() {
    return (
        <>
            <p className="post-lead">
                Sri Lanka has talent, ideas and hard-working people. What most new businesses are missing is not effort.
                It is a simple plan and the right tools. This guide gives you both: a 10-day plan to go from zero to your
                first real customers, and the infrastructure we give you at Clever Project to do it.
            </p>

            <nav className="post-toc" aria-label="In this guide">
                <span className="post-toc-title mono">In this guide</span>
                <ol>
                    <li><a href="#plan">The 10-day plan</a></li>
                    <li><a href="#content">Content and ads with Noir Agency</a></li>
                    <li><a href="#stack">The tools we give you</a></li>
                    <li><a href="#mission">Our mission: make Sri Lanka great again</a></li>
                    <li><a href="#faq">Frequently asked questions</a></li>
                </ol>
            </nav>

            <Figure
                src="/img/blog/pettah-market-street.webp"
                alt="Busy market street lined with small shops near Fort station in Colombo"
                caption="Every shop on this street can sell online. Most just have not started yet."
                height={960}
            />

            <h2 id="plan">The 10-day plan: from 0 to 100</h2>
            <p>
                You do not need a big office, a big budget or a business degree. You need to follow these steps in
                order, one day at a time. Many of them can overlap, so if you move faster, great.
            </p>

            <ol className="post-days">
                {days.map(d => (
                    <li key={d.day} className="post-day">
                        <span className="post-day-num mono">Day {d.day}</span>
                        <h3>{d.title}</h3>
                        <p>{d.text}</p>
                    </li>
                ))}
            </ol>

            <Figure
                src="/img/blog/facebook-app-phone.webp"
                alt="Facebook app open on a smartphone screen"
                caption="Your Facebook page is your first shop window."
            />

            <h2 id="content">Content and ads: let Noir Agency do it for you</h2>
            <p>
                Most owners know they should post every day. Few have the time. That is why we run{' '}
                <a href={NOIR} target="_blank" rel="noopener noreferrer">Noir Agency</a>, our content and ads team.
                We help people make content and run ad campaigns that bring real orders, not just likes.
            </p>
            <ul className="post-list">
                <li><strong>We visit your store</strong> and shoot professional photos and videos of your products, team and space.</li>
                <li><strong>We plan and post your content</strong> so your page stays active every day.</li>
                <li><strong>We run your Facebook and Instagram ads</strong>, test what works and report the results in plain language.</li>
                <li><strong>We grow your page</strong> with real local followers who actually buy.</li>
            </ul>

            <Figure
                src="/img/blog/phone-camera-content.webp"
                alt="Smartphone with a triple camera lying on top of a professional camera"
                caption="Start with your phone. Call us when you are ready for the professional camera."
            />

            <h2 id="stack">The tools we give you</h2>
            <p>
                When you grow, you need systems. We give you the full stack, from your first business card to the
                software that runs your shop. Anything else you need, we can develop. We help you manage your finances
                and we set everything up for you.
            </p>

            <div className="post-stack">
                {stack.map(s => (
                    <a key={s.name} href={s.href} target="_blank" rel="noopener noreferrer" className="post-stack-item">
                        <span className="post-stack-icon"><i className={s.icon} aria-hidden="true"></i></span>
                        <h3>{s.name}</h3>
                        <p>{s.what}</p>
                        <span className="post-stack-cta mono">{s.cta} <i className="ri-arrow-right-up-line" aria-hidden="true"></i></span>
                    </a>
                ))}
            </div>

            <div className="post-grid-2">
                <Figure
                    src="/img/blog/online-shopping-laptop.webp"
                    alt="Customer shopping online on a laptop with a payment card in hand"
                    caption="A website takes orders while you sleep."
                />
                <Figure
                    src="/img/blog/shop-cash-register.webp"
                    alt="Shop owner taking payment at the counter of a small shop"
                    caption="Mobile POS makes billing at the counter fast."
                />
            </div>

            <h3>Example: Anura Optical</h3>
            <p>
                Anura Optical wanted customers to choose glasses without visiting the shop first. We built{' '}
                <a href="https://www.anuraopticals.com/" target="_blank" rel="noopener noreferrer">anuraopticals.com</a>,
                an online eyewear store with 3D virtual try-on, PD measurement using the phone camera, Try @ Home
                for up to five frames, free eye test booking and cash on delivery across Sri Lanka.{' '}
                <Link to="/projects">See Anura Optical and our other projects</Link>.
            </p>

            <Figure
                src="/img/blog/kandy-market-spice-shop.webp"
                alt="Colourful spices and goods hanging at a spice shop in Kandy Market, Sri Lanka"
                caption="Sri Lankan products are world class. They deserve world-class marketing."
                height={960}
            />

            <h2 id="mission">Our mission: make Sri Lanka great again</h2>
            <p>
                Our mission is simple: make people grow, from zero to hero. When individuals grow, businesses grow.
                When businesses grow, the country grows.
            </p>
            <p>
                For too long we have called ourselves a “developing country”. It does not have to stay that way. In the
                1960s, Singapore’s founding leader Lee Kuan Yew looked at Ceylon as a model of what his young country
                could become. Today Singapore is one of the richest nations on earth. What changed was not luck. It
                was millions of people building, selling and growing, with the right systems behind them.
            </p>

            <Figure
                src="/img/blog/singapore-skyline.webp"
                alt="Singapore central business district skyline across Marina Bay"
                caption="Singapore once looked to Ceylon. Let us give the world a reason to look at Sri Lanka again."
                height={514}
            />

            <blockquote className="post-quote">
                <p>
                    Every shop that goes online, every new brand that runs its first ad, every owner who finally knows
                    their real profit is one step toward ending “we are still developing”. Let us build it together.
                </p>
                <cite className="mono">Clever Project</cite>
            </blockquote>

            <div className="post-cta">
                <h2>Ready to start your 10 days?</h2>
                <p>Tell us about your business on WhatsApp. We will tell you exactly where to start, for free.</p>
                <div className="post-cta-actions">
                    <Button href={WHATSAPP} target="_blank" rel="noopener noreferrer" variant="primary">
                        Chat on WhatsApp <i className="ri-whatsapp-line" aria-hidden="true"></i>
                    </Button>
                    <Button href={NOIR} target="_blank" rel="noopener noreferrer">
                        Noir Agency on Facebook <i className="ri-facebook-circle-line" aria-hidden="true"></i>
                    </Button>
                </div>
            </div>
        </>
    )
}
