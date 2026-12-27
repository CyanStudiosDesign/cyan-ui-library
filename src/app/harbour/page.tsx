import Link from "next/link";
import Quickstart from "./Quickstart";
import styles from "./home.module.css";

const repository = "https://github.com/CyanStudiosDesign/Harbour";

const operations = [
  [
    "Back up",
    "Save the database, local uploads, config, and installed runtime.",
    "cyan backend backup",
  ],
  [
    "Restore",
    "Verify a saved snapshot and keep a recovery copy of the current project before replacing it.",
    "cyan backend restore --from <backup>",
  ],
  [
    "Upgrade",
    "Back up the project, check compatibility, and apply migrations before switching runtimes.",
    "cyan backend upgrade",
  ],
];

const resources = [
  {
    label: "Documentation",
    href: "/harbour/docs",
    description: "Setup, backend projects, and API examples",
    external: false,
  },
  {
    label: "GitHub",
    href: repository,
    description: "Source code and issues",
    external: true,
  },
  {
    label: "Backend releases",
    href: repository + "/releases",
    description: "Binaries and release notes",
    external: true,
  },
  {
    label: "Cyan CLI",
    href: "https://www.npmjs.com/package/cyanstudios",
    description: "Install and manage backends",
    external: true,
  },
  {
    label: "TypeScript SDK",
    href: "https://www.npmjs.com/package/@cyanstudios/sdk",
    description: "Connect applications to Harbour",
    external: true,
  },
];

export default function HarbourHomePage() {
  return (
    <div className={styles.harbourRoot}>
      <div className={styles.home}>
        <section className={styles.hero} aria-labelledby="headline">
          <h1 id="headline">Give your app a backend.</h1>
          <p className={styles.lede}>
            Harbour is an open-source, self-hosted backend with PostgreSQL, a
            dashboard, auth, and generated APIs.
          </p>
          <section aria-label="Install Harbour">
            <Quickstart />
            <Link href="/harbour/docs" className={styles.heroLink}>
              Read the setup guide <span aria-hidden="true">↗</span>
            </Link>
          </section>
        </section>

        <section
          id="workflow"
          className={styles.section}
          aria-labelledby="workflow-title"
        >
          <header className={styles.sectionHeading}>
            <h2 id="workflow-title">From terminal to API</h2>
            <p>
              Create a project, add a collection in the dashboard, and read your
              first record from your app.
            </p>
          </header>
          <div className={styles.workflowPreview}>
            <div className={styles.previewBar}>
              Example project <span>shop</span>
            </div>
            <div className={styles.previewColumns}>
              <div className={styles.previewPane}>
                <h3>Terminal</h3>
                <pre>
                  <code>
                    <span>$</span>
                    {" cyan create backend shop\n"}
                    <span>$</span>
                    {" cyan backend start shop"}
                  </code>
                </pre>
                <dl className={styles.endpoints}>
                  <div>
                    <dt>Dashboard</dt>
                    <dd>http://web.shop.localhost</dd>
                  </div>
                  <div>
                    <dt>API</dt>
                    <dd>http://api.shop.localhost/api</dd>
                  </div>
                </dl>
              </div>
              <div className={styles.previewPane}>
                <h3>shop.ts</h3>
                <pre>
                  <code>
                    <span>import</span>
                    {" { createClient } from\n  '@cyanstudios/sdk';\n\n"}
                    <span>const</span>
                    {" shop = createClient(\n  'http://api.shop.localhost'\n);\n"}
                    <span>const</span>
                    {" products = await shop.list('products');"}
                  </code>
                </pre>
                <p>
                  Create a <code>products</code> collection and grant read
                  access before calling it.
                </p>
              </div>
            </div>
          </div>
          <Link className={styles.sectionLink} href="/harbour/docs">
            Follow the setup guide <span aria-hidden="true">↗</span>
          </Link>
        </section>

        <section className={styles.section} aria-labelledby="features-title">
          <header className={styles.sectionHeading}>
            <h2 id="features-title">What comes with Harbour</h2>
            <p>
              Manage your data and access rules in the dashboard, then extend
              the backend in code.
            </p>
          </header>
          <div className={styles.featureGrid}>
            <article className={styles.feature}>
              <div className={styles.featureVisual}>
                <div className={styles.samplePanel}>
                  <div className={styles.sampleHeading}>
                    <code>products</code>
                    <span>Collection</span>
                  </div>
                  <table aria-label="Example products collection">
                    <thead>
                      <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Price</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>01</td>
                        <td>Notebook</td>
                        <td>12.00</td>
                      </tr>
                      <tr>
                        <td>02</td>
                        <td>Desk lamp</td>
                        <td>48.00</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <div className={styles.featureCopy}>
                <h3>Data and generated APIs</h3>
                <p>
                  Define collections, fields, and relationships. Harbour exposes
                  routes for writing and querying records.
                </p>
              </div>
            </article>
            <article className={styles.feature}>
              <div className={styles.featureVisual}>
                <div className={styles.samplePanel}>
                  <div className={styles.sampleHeading}>
                    <code>orders</code>
                    <span>Permission rules</span>
                  </div>
                  <ul className={styles.sampleRows}>
                    <li>
                      <span>Read</span>
                      <span>Record owner</span>
                    </li>
                    <li>
                      <span>Update</span>
                      <span>Admin</span>
                    </li>
                  </ul>
                </div>
              </div>
              <div className={styles.featureCopy}>
                <h3>Authentication and access</h3>
                <p>
                  Manage users and sessions. Set collection and field
                  permissions based on roles or ownership.
                </p>
              </div>
            </article>
            <article className={styles.feature}>
              <div className={styles.featureVisual}>
                <div className={styles.samplePanel}>
                  <div className={styles.sampleHeading}>
                    <code>product-media</code>
                    <span>Storage</span>
                  </div>
                  <ul className={styles.sampleRows}>
                    <li>
                      <span>notebook.webp</span>
                      <span>Public</span>
                    </li>
                    <li>
                      <span>supplier.pdf</span>
                      <span>Private</span>
                    </li>
                  </ul>
                </div>
              </div>
              <div className={styles.featureCopy}>
                <h3>File storage</h3>
                <p>
                  Attach files to records, control downloads, and use local or
                  S3-compatible storage.
                </p>
              </div>
            </article>
            <article className={styles.feature}>
              <div className={styles.featureVisual}>
                <div className={styles.samplePanel}>
                  <div className={styles.sampleHeading}>
                    <code>shop/</code>
                    <span>Project extensions</span>
                  </div>
                  <ul className={styles.sampleRows}>
                    <li>
                      <span>functions/</span>
                      <span>Routes</span>
                    </li>
                    <li>
                      <span>hooks/</span>
                      <span>Hooks</span>
                    </li>
                    <li>
                      <span>jobs/</span>
                      <span>Jobs</span>
                    </li>
                  </ul>
                </div>
              </div>
              <div className={styles.featureCopy}>
                <h3>Your own backend logic</h3>
                <p>
                  Write routes, validation hooks, and background jobs in
                  TypeScript. Generate types from your schema.
                </p>
              </div>
            </article>
          </div>
        </section>

        <section className={styles.section} aria-labelledby="deploy-title">
          <header className={styles.sectionHeading}>
            <h2 id="deploy-title">Run it where you build</h2>
            <p>
              The same project can run on your laptop or your own server. You
              choose where PostgreSQL and files live.
            </p>
          </header>
          <div className={styles.deployment}>
            <article>
              <p className={styles.hostLabel}>Local development</p>
              <h3>Start on your machine</h3>
              <p>
                Use embedded PostgreSQL, local files, and a separate project
                folder for each app.
              </p>
              <Link className={styles.sectionLink} href="/harbour/docs">
                Explore local projects <span aria-hidden="true">↗</span>
              </Link>
            </article>
            <article>
              <p className={styles.hostLabel}>Self-hosted deployment</p>
              <h3>Deploy on your own server</h3>
              <p>
                Run the Harbour binary on a VPS. Connect external PostgreSQL or
                use S3-compatible storage when it fits your deployment.
              </p>
              <a
                className={styles.sectionLink}
                href={repository + "/blob/main/RELEASING.md"}
              >
                Read the deployment notes <span aria-hidden="true">↗</span>
              </a>
            </article>
          </div>
        </section>

        <section className={styles.section} aria-labelledby="operations-title">
          <header className={styles.sectionHeading}>
            <h2 id="operations-title">Operate with a recovery path</h2>
            <p>
              Back up project data, recover a previous state, and upgrade
              Harbour independently of the CLI.
            </p>
          </header>
          <div className={styles.operations}>
            {operations.map(([title, text, command]) => (
              <article key={title}>
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
                <code>{command}</code>
              </article>
            ))}
          </div>
          <a
            className={styles.sectionLink}
            href="https://github.com/CyanStudiosDesign/Cyan-CLI/blob/main/README.md"
          >
            Read the CLI guide <span aria-hidden="true">↗</span>
          </a>
        </section>

        <footer className={styles.section} aria-labelledby="resources-title">
          <header className={styles.sectionHeading}>
            <h2 id="resources-title">Harbour resources</h2>
          </header>
          <ul className={styles.resources}>
            {resources.map(({ label, href, description, external }) => (
              <li key={href}>
                {external ? (
                  <a href={href} target="_blank" rel="noreferrer">
                    <span>
                      <strong>{label}</strong>
                      <small>{description}</small>
                    </span>
                    <span aria-hidden="true">↗</span>
                  </a>
                ) : (
                  <Link href={href}>
                    <span>
                      <strong>{label}</strong>
                      <small>{description}</small>
                    </span>
                    <span aria-hidden="true">→</span>
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </footer>
      </div>
    </div>
  );
}
