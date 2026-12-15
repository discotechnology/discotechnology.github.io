import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';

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
              Welcome to the documentation site for project Flying Nimbus! <br /><br />
              This site contains the project overview, design process, and implementation details for 
              the Flying Nimbus project - a demonstration private cloud platform provisioned via infrastructure-as-code
              in fulfillment of the Cal State Monterey Bay Computer Science Capstone requirement for the author, David Rosenfeld. <br /><br />
              A general overview of the project can be found below, and the full documentation can be accessed by clicking the button below or navigating to the guide section of this site.
            </p>
            <Link className="button button--primary button--lg" to="/guide/overview">
              Read the documentation
            </Link>
          </div>
        </header>

        <section className={styles.overview}>
          <div className="container">
            <div className={styles.copyBlock}>
              <Heading as="h2">Project Overview</Heading>
              <p>
                Add the project overview copy here. This section can explain
                the purpose, scope, and outcome of Flying Nimbus.
              </p>
            </div>

            <div className={styles.guideCard}>
              <p className={styles.kicker}>START HERE</p>
              <Heading as="h2">Project Documentation</Heading>
              <p>
                Follow the guide in order to understand the design and build
                process from beginning to end.
              </p>
              <Link to="/guide/overview">Open the guide →</Link>
            </div>
          </div>
        </section>
      </main>
    </Layout>
  );
}
