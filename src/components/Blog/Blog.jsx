import { useEffect, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import Header from '../Header/Header'
import Footer from '../Footer/Footer'
import CustomCursor from '../CustomCursor/CustomCursor'
import CookieBanner from '../CookieBanner/CookieBanner'
import useSeo from '../../hooks/useSeo'
import { posts, getPost } from './posts'
import './Blog.css'

const SITE = 'https://www.cleverproject.lk'

function formatDate(iso) {
    return new Date(iso + 'T00:00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })
}

function useReveal(deps = []) {
    const ref = useRef(null)
    useEffect(() => {
        const observer = new IntersectionObserver(
            entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') }),
            { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
        )
        ref.current?.querySelectorAll('.reveal').forEach(el => observer.observe(el))
        return () => observer.disconnect()
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, deps)
    return ref
}

function Shell({ children, pageRef }) {
    return (
        <div className="blog-page" ref={pageRef}>
            <CustomCursor />
            <Header />
            <main>{children}</main>
            <Footer />
            <CookieBanner />
        </div>
    )
}

/* ---------- /blog ---------- */
export function BlogIndex() {
    useSeo({
        title: 'Blog | Business Growth Tips for Sri Lanka | Clever Project',
        description: 'Practical guides for Sri Lankan business owners: starting a business, Facebook ads, content, websites, POS systems and managing your money.',
        path: '/blog',
        jsonLd: {
            '@context': 'https://schema.org',
            '@type': 'Blog',
            name: 'Clever Project Blog',
            url: `${SITE}/blog`,
            blogPost: posts.map(p => ({
                '@type': 'BlogPosting',
                headline: p.title,
                url: `${SITE}/blog/${p.slug}`,
                datePublished: p.date,
                image: SITE + p.image,
            })),
        },
    })
    const pageRef = useReveal()

    return (
        <Shell pageRef={pageRef}>
            <section className="blog-hero">
                <div className="blog-hero-glow" aria-hidden="true"></div>
                <div className="container blog-container">
                    <span className="blog-eyebrow mono reveal"><span className="blog-eyebrow-line"></span>Blog</span>
                    <h1 className="blog-hero-title reveal reveal-delay-1">
                        Grow your business,<br /><span className="blog-accent">grow Sri Lanka.</span>
                    </h1>
                    <p className="blog-hero-sub reveal reveal-delay-2">
                        Simple, practical guides for Sri Lankan business owners, from your first Facebook post to the systems that run your shop.
                    </p>
                </div>
            </section>

            <section className="blog-list-section">
                <div className="container blog-container">
                    <div className="blog-list">
                        {posts.map((p, i) => (
                            <Link key={p.slug} to={`/blog/${p.slug}`} className={`blog-card reveal reveal-delay-${(i % 3) + 1}`}>
                                <div className="blog-card-image">
                                    <img src={p.image} alt={p.imageAlt} loading="lazy" decoding="async" width="1280" height="853" />
                                </div>
                                <div className="blog-card-body">
                                    <span className="blog-meta mono">{p.category} · {p.readMinutes} min read</span>
                                    <h2 className="blog-card-title">{p.title}</h2>
                                    <p className="blog-card-excerpt">{p.excerpt}</p>
                                    <span className="blog-card-cta mono">Read the guide <i className="ri-arrow-right-line" aria-hidden="true"></i></span>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>
        </Shell>
    )
}

/* ---------- /blog/:slug ---------- */
function Faq({ faqs }) {
    const [open, setOpen] = useState(0)
    return (
        <div className="post-faqs">
            {faqs.map((f, i) => (
                <div key={f.q} className={`post-faq ${open === i ? 'is-open' : ''}`}>
                    <h3 className="post-faq-h">
                        <button type="button" className="post-faq-q" aria-expanded={open === i} onClick={() => setOpen(open === i ? null : i)}>
                            {f.q}
                            <i className="ri-add-line" aria-hidden="true"></i>
                        </button>
                    </h3>
                    {/* Kept in the page (only visually hidden) so search engines can read every answer */}
                    <p className="post-faq-a" aria-hidden={open !== i}>{f.a}</p>
                </div>
            ))}
        </div>
    )
}

function PostSchema(post) {
    const url = `${SITE}/blog/${post.slug}`
    return {
        '@context': 'https://schema.org',
        '@graph': [
            {
                '@type': 'BlogPosting',
                headline: post.title,
                description: post.description,
                image: SITE + post.image,
                datePublished: post.date,
                dateModified: post.date,
                inLanguage: 'en-LK',
                keywords: post.keywords.join(', '),
                mainEntityOfPage: url,
                author: { '@type': 'Organization', name: 'Clever Project', url: SITE },
                publisher: {
                    '@type': 'Organization',
                    name: 'Clever Project',
                    logo: { '@type': 'ImageObject', url: `${SITE}/logo-512.png` },
                },
            },
            {
                '@type': 'FAQPage',
                mainEntity: post.faqs.map(f => ({
                    '@type': 'Question',
                    name: f.q,
                    acceptedAnswer: { '@type': 'Answer', text: f.a },
                })),
            },
            {
                '@type': 'BreadcrumbList',
                itemListElement: [
                    { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
                    { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE}/blog` },
                    { '@type': 'ListItem', position: 3, name: post.title, item: url },
                ],
            },
        ],
    }
}

function NotFound() {
    useSeo({ title: 'Post not found | Clever Project Blog', description: 'This blog post could not be found.', path: '/blog' })
    return (
        <Shell>
            <section className="blog-hero">
                <div className="container blog-container">
                    <h1 className="blog-hero-title">Post not found.</h1>
                    <p className="blog-hero-sub"><Link to="/blog" className="post-inline-link">Back to the blog</Link></p>
                </div>
            </section>
        </Shell>
    )
}

export function BlogPost() {
    const { slug } = useParams()
    const post = getPost(slug)
    if (!post) return <NotFound />
    return <Post post={post} />
}

function Post({ post }) {
    useSeo({
        title: post.seoTitle,
        description: post.description,
        path: `/blog/${post.slug}`,
        image: post.image,
        type: 'article',
        jsonLd: PostSchema(post),
    })
    const pageRef = useReveal([post.slug])
    const { Body } = post

    return (
        <Shell pageRef={pageRef}>
            <article className="post">
                <header className="post-hero">
                    <div className="container blog-container">
                        <nav className="post-breadcrumb mono" aria-label="Breadcrumb">
                            <Link to="/">Home</Link><span aria-hidden="true">/</span>
                            <Link to="/blog">Blog</Link><span aria-hidden="true">/</span>
                            <span aria-current="page">{post.category}</span>
                        </nav>
                        <h1 className="post-title">{post.title}</h1>
                        <p className="post-meta mono">
                            <span>By Clever Project</span>
                            <span><time dateTime={post.date}>{formatDate(post.date)}</time></span>
                            <span>{post.readMinutes} min read</span>
                        </p>
                    </div>
                    <div className="container blog-container">
                        <figure className="post-cover">
                            <img src={post.image} alt={post.imageAlt} width="1280" height="853" fetchPriority="high" decoding="async" />
                        </figure>
                    </div>
                </header>

                <div className="container blog-container">
                    <div className="post-body">
                        <Body />

                        <section className="post-faq-section" id="faq">
                            <h2>Frequently asked questions</h2>
                            <Faq faqs={post.faqs} />
                        </section>

                        <aside className="post-credits">
                            <span className="mono">Photo credits</span>
                            <ul>
                                {post.credits.map(c => (
                                    <li key={c.href}>
                                        {c.what}: <a href={c.href} target="_blank" rel="noopener noreferrer nofollow">{c.who}</a>, {c.license}
                                    </li>
                                ))}
                            </ul>
                        </aside>

                        <Link to="/blog" className="post-back mono"><i className="ri-arrow-left-line" aria-hidden="true"></i> All posts</Link>
                    </div>
                </div>
            </article>
        </Shell>
    )
}
