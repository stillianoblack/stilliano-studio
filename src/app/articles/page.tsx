import type { Metadata } from "next";
import { articles } from "@/data/articles";
import { buildPageMetadata } from "@/data/site-seo";
import styles from "../page.module.css";
import homeStyles from "../home-editorial.module.css";
import articleStyles from "./articles.module.css";

export const metadata: Metadata = buildPageMetadata({
  title: "Articles",
  description:
    "Lessons, frameworks, and insights from leading design teams, building products from zero to one, and transforming complex enterprise experiences.",
  path: "/articles",
});

export default function ArticlesPage() {
  return (
    <div className={`${styles.page} ${homeStyles.home}`}>
      <main>
        <section
          className={homeStyles.tlSection}
          aria-labelledby="articles-heading"
          style={{ paddingTop: "clamp(7.5rem, 14vw, 10rem)" }}
        >
          <div className={styles.inner}>
            <p className={homeStyles.sectionEyebrow}>Articles • Leadership • Practice</p>
            <h1 id="articles-heading" className={homeStyles.tlHeadingWide}>
              Perspectives on Product, Design &amp; Leadership
            </h1>
            <p className={homeStyles.tlLead}>
              Lessons, frameworks, and insights from leading design teams, building
              products from zero to one, and transforming complex enterprise
              experiences.
            </p>
          </div>
        </section>

        <section className={homeStyles.tlSection} aria-label="Published articles">
          <div className={styles.inner}>
            <div className={articleStyles.articleGrid}>
              {articles.map((article) => {
                const card = (
                  <>
                    <div className={articleStyles.articleMedia}>
                      <img
                        src={article.image}
                        alt={article.imageAlt}
                        width={5760}
                        height={3240}
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                    <div className={articleStyles.articleCopy}>
                      <p className={articleStyles.articleEyebrow}>
                        {article.published ? "Article" : article.statusLabel}
                      </p>
                      <h2 className={articleStyles.articleTitle}>{article.title}</h2>
                      <p className={articleStyles.articleBody}>{article.description}</p>
                      {article.published && article.href && article.cta ? (
                        <span className={articleStyles.articleCta}>{article.cta} →</span>
                      ) : (
                        <span className={articleStyles.articlePending}>
                          Held for publication review
                        </span>
                      )}
                    </div>
                  </>
                );

                if (article.published && article.href) {
                  return (
                    <a
                      key={article.id}
                      href={article.href}
                      className={articleStyles.articleCard}
                      {...(article.external
                        ? { target: "_blank", rel: "noopener noreferrer" }
                        : {})}
                    >
                      {card}
                    </a>
                  );
                }

                return (
                  <article key={article.id} className={articleStyles.articleCard}>
                    {card}
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
