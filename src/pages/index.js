import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';

import Heading from '@theme/Heading';
import styles from './index.module.css';

function HomepageHeader() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <header className={clsx('hero hero--primary', styles.heroBanner)}>
      <div className="container">
        <Heading as="h1" className="hero__title">
          {siteConfig.title}
        </Heading>
        <p className="hero__subtitle">{siteConfig.tagline}</p>
        <div className={styles.buttons}>
          <Link
            className="button button--secondary button--lg"
            to="/docs/intro">
            Get Started with Documentation
          </Link>
        </div>
      </div>
    </header>
  );
}

export default function Home() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <Layout
      title={`Welcome to ${siteConfig.title}`}
      description="AI-powered discovery platform - Documentation, guides, and how-tos">
      <HomepageHeader />
      <main>
        <section className={styles.features}>
          <div className="container">
            <div className="row">
              <div className="col col--12" style={{ textAlign: 'center', padding: '4rem 0' }}>
                <Heading as="h2" style={{ marginBottom: '1rem' }}>
                  Welcome to Waal.ai Documentation
                </Heading>
                <p style={{ fontSize: '1.1rem', maxWidth: '800px', margin: '0 auto', color: 'var(--ifm-color-emphasis-700)' }}>
                  Explore our comprehensive guides and documentation to get the most out of Waal.ai's 
                  AI-powered discovery platform. Learn how to listen deeply, detect patterns, and act on signals.
                </p>
                <div style={{ marginTop: '2rem' }}>
                  <Link
                    className="button button--primary button--lg"
                    to="/docs/intro"
                    style={{ marginRight: '1rem' }}>
                    Browse Documentation
                  </Link>
                  <Link
                    className="button button--outline button--lg"
                    to="https://waal.ai">
                    Visit Waal.ai
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </Layout>
  );
}
