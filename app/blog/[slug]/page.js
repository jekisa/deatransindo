'use client';

import Link from 'next/link';
import { use } from 'react';
import styles from './article.module.css';
import { getArticleBySlug } from '@/data/articles';

export default function ArticlePage({ params }) {
  const { slug } = use(params);
  const article = getArticleBySlug(slug);

  if (!article) {
    return (
      <div className={styles.notFound}>
        <h1>Article Not Found</h1>
        <p>The article you&apos;re looking for doesn&apos;t exist.</p>
        <Link href="/blog" className={styles.backLink}>
          Back to Blog
        </Link>
      </div>
    );
  }

  return (
    <>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className="container">
          <div className={styles.heroContent}>
            <div className={styles.categoryLabel}>
              {article.category.replace('-', ' ')}
            </div>
            <h1 className={styles.title}>{article.title}</h1>
            <div className={styles.articleMeta}>
              <span className={styles.author}>{article.author}</span>
              <span className={styles.separator}>•</span>
              <span className={styles.date}>
                {new Date(article.date).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </span>
              <span className={styles.separator}>•</span>
              <span className={styles.readTime}>
                {article.readTime} min read
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Image */}
      <section className={styles.imageSection}>
        <div className={styles.imageContainer}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={article.image} alt={article.title} />
        </div>
      </section>

      {/* Article Content */}
      <article className={styles.articleBody}>
        <div className="container">
          <div className={styles.contentWrapper}>
            <div className={styles.mainContent}>{article.content}</div>

            {/* Sidebar */}
            <aside className={styles.sidebar}>
              <div className={styles.sidebarBox}>
                <h3>About the Author</h3>
                <div className={styles.authorBox}>
                  <div className={styles.authorAvatar}>
                    {article.author.charAt(0)}
                  </div>
                  <div>
                    <p className={styles.authorName}>{article.author}</p>
                    <p className={styles.authorBio}>
                      Expert in logistics and supply chain management.
                    </p>
                  </div>
                </div>
              </div>

              <div className={styles.sidebarBox}>
                <h3>Share This Article</h3>
                <div className={styles.shareButtons}>
                  <a
                    href="#"
                    className={styles.shareBtn}
                    title="Share on LinkedIn"
                  >
                    LinkedIn
                  </a>
                  <a
                    href="#"
                    className={styles.shareBtn}
                    title="Share on Twitter"
                  >
                    Twitter
                  </a>
                  <a
                    href="#"
                    className={styles.shareBtn}
                    title="Share on Facebook"
                  >
                    Facebook
                  </a>
                </div>
              </div>

              <div className={styles.sidebarBox}>
                <h3>Related Reading</h3>
                <ul className={styles.relatedList}>
                  <li>
                    <Link href="/blog/logistics-trends-2025">
                      Logistics Trends to Watch
                    </Link>
                  </li>
                  <li>
                    <Link href="/blog/supply-chain-optimization">
                      Supply Chain Optimization
                    </Link>
                  </li>
                  <li>
                    <Link href="/blog/sustainable-shipping">
                      Sustainable Shipping
                    </Link>
                  </li>
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </article>

      {/* CTA Section */}
      <section className={styles.ctaSection}>
        <div className="container">
          <Link href="/blog" className={styles.backToBlogs}>
            ← Back to All Articles
          </Link>
        </div>
      </section>
    </>
  );
}
