import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';

import styles from './index.module.css';

export default function Home(): ReactNode {
  return (
    <Layout title="Flying Nimbus" description="Project Documentation for Flying Nimbus">
      <main>
        <header className={styles.hero}>
          <div className="container">
            <p className={styles.kicker}>CSUMB COMPUTER SCIENCE CAPSTONE</p>
            <h1>Flying Nimbus Project Documentation</h1>
            <img
              className={styles.logo}
              src="/flying-nimbus/img/flying-nimbus-logo.webp"
              alt="Flying Nimbus"
            />
            <p className={styles.lede}>
              Welcome to the documentation site for project Flying Nimbus!
              <br />
              <br />
              This site contains the project overview, design process, and
              implementation details for the Flying Nimbus project — a
              demonstration private cloud platform provisioned through
              infrastructure as code in fulfillment of the Cal State Monterey
              Bay Computer Science Capstone requirement for the author, David
              Rosenfeld.
              <br />
              <br />
              The full documentation is available in the guide, and the source
              code is available on GitHub.
            </p>
            <div className={styles.buttonGroup}>
              <Link className="button button--primary button--lg" to="/guide/overview">
                Read the documentation
              </Link>
              <a
                className="button button--secondary button--lg"
                href="https://github.com/discotechnology/flying-nimbus"
                target="_blank"
                rel="noreferrer"
              >
                View the GitHub repository
              </a>
            </div>
          </div>
        </header>
      </main>
    </Layout>
  );
}
