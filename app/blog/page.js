'use client';

import Link from 'next/link';
import { useState } from 'react';
import styles from './blog.module.css';
import { articles } from '@/data/articles';

export default function BlogPage() {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { value: 'all', label: 'All Articles' },
    { value: 'industry-insights', label: 'Industry Insights' },
    { value: 'business-tips', label: 'Business Tips' },
    { value: 'guides', label: 'Guides' },
    { value: 'sustainability', label: 'Sustainability' },
  ];

  const filteredArticles =
    selectedCategory === 'all'
      ? articles
      : articles.filter((article) => article.category === selectedCategory);

  const featuredArticles = articles.filter((article) => article.featured);

  return (
    <>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className="container">
          <div className={styles.heroContent}>
            <h1 className={styles.heroTitle}>Our Blog & Insights</h1>
            <p className={styles.heroSubtitle}>
              Insights, Tips, and Industry Knowledge for Your Logistics Success
            </p>
          </div>
        </div>
      </section>

      {/* Featured Articles Section */}
      {featuredArticles.length > 0 && (
        <section className={styles.featuredSection}>
          <div className="container">
            <h2 className={styles.sectionTitle}>Featured Articles</h2>
            <div className={styles.featuredGrid}>
              {featuredArticles.map((article) => (
                <Link
                  key={article.id}
                  href={`/blog/${article.slug}`}
                  className={styles.featuredCard}
                >
                  <div className={styles.featuredImage}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={article.image}
                      alt={article.title}
                      loading="lazy"
                      decoding="async"
                    />
                    <span className={styles.categoryBadge}>
                      {article.category.replace('-', ' ')}
                    </span>
                  </div>
                  <div className={styles.featuredContent}>
                    <h3>{article.title}</h3>
                    <p>{article.excerpt}</p>
                    <div className={styles.articleMeta}>
                      <span>{article.author}</span>
                      <span>•</span>
                      <span>{article.readTime} min read</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Category Filter Section */}
      <section className={styles.filterSection}>
        <div className="container">
          <h2 className={styles.sectionTitle}>All Articles</h2>
          <div className={styles.categoryFilter}>
            {categories.map((category) => (
              <button
                key={category.value}
                className={`${styles.filterBtn} ${
                  selectedCategory === category.value ? styles.active : ''
                }`}
                onClick={() => setSelectedCategory(category.value)}
              >
                {category.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Articles Grid Section */}
      <section className={styles.articlesSection}>
        <div className="container">
          {filteredArticles.length > 0 ? (
            <div className={styles.articlesGrid}>
              {filteredArticles.map((article) => (
                <article key={article.id} className={styles.articleCard}>
                  <Link
                    href={`/blog/${article.slug}`}
                    className={styles.articleImage}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={article.image}
                      alt={article.title}
                      loading="lazy"
                      decoding="async"
                    />
                    <div className={styles.overlay}></div>
                  </Link>
                  <div className={styles.articleContent}>
                    <div className={styles.categoryTag}>
                      {article.category.replace('-', ' ')}
                    </div>
                    <h3>
                      <Link href={`/blog/${article.slug}`}>
                        {article.title}
                      </Link>
                    </h3>
                    <p className={styles.articleExcerpt}>{article.excerpt}</p>
                    <div className={styles.articleFooter}>
                      <div className={styles.authorInfo}>
                        <span className={styles.author}>{article.author}</span>
                        <span className={styles.date}>
                          {new Date(article.date).toLocaleDateString('en-US', {
                            year: 'numeric',
                            month: 'short',
                            day: 'numeric',
                          })}
                        </span>
                      </div>
                      <span className={styles.readTime}>
                        {article.readTime} min
                      </span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className={styles.noArticles}>
              <p>
                No articles found in this category. Try selecting a different
                category.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className={styles.ctaSection}>
        <div className="container">
          <div className={styles.ctaContent}>
            <h2>Stay Updated with Our Latest Insights</h2>
            <p>
              Subscribe to our newsletter for industry news, tips, and expert
              insights delivered to your inbox.
            </p>
            <form className={styles.subscribeForm}>
              <input
                type="email"
                placeholder="Enter your email address"
                required
              />
              <button type="submit" className={styles.subscribeBtn}>
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
