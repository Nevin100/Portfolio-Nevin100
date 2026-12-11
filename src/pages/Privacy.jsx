/* eslint-disable react/prop-types */
import { useEffect } from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { ArrowLeft, CaretRight } from "@phosphor-icons/react";

import { EMAIL } from "../lib/site";
import { GA_ID } from "../lib/analytics";

const URL = "https://www.nevinbali.me/privacy";
const UPDATED = "9 December 2026";

const breadcrumbs = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://www.nevinbali.me/" },
    { "@type": "ListItem", position: 2, name: "Privacy policy", item: URL },
  ],
};

function Block({ title, children }) {
  return (
    <section className="border-t py-8 hairline">
      <h2 className="heading-6 text-base-content">{title}</h2>
      <div className="body-3 mt-3 flex flex-col gap-3 text-base-content/70">{children}</div>
    </section>
  );
}

export default function Privacy() {
  // When you arrive here from the home page, the static canonical tag from
  // index.html is still in the head. Point it here while this page is open.
  useEffect(() => {
    const tags = [...document.querySelectorAll('link[rel="canonical"]:not([data-rh])')];
    const old = tags.map((t) => t.getAttribute("href"));
    tags.forEach((t) => t.setAttribute("href", URL));
    return () => tags.forEach((t, i) => t.setAttribute("href", old[i]));
  }, []);

  return (
    <>
      <Helmet>
        <title>Privacy policy · Nevin Bali</title>
        <meta name="description" content="What nevinbali.me collects, why, and how to have it removed. Short version: only what you send through the contact form." />
        <link rel="canonical" href={URL} />
        <meta property="og:url" content={URL} />
        <meta property="og:title" content="Privacy policy · Nevin Bali" />
        <script type="application/ld+json">{JSON.stringify(breadcrumbs)}</script>
      </Helmet>

      <main id="main" className="px-4 pb-24 pt-32 sm:px-6">
        <article className="mx-auto max-w-2xl">
          <nav aria-label="Breadcrumb">
            <ol className="caption-2 flex items-center gap-2 text-base-content/50">
              <li>
                <Link to="/" className="transition-colors duration-300 hover:text-base-content">Home</Link>
              </li>
              <li aria-hidden="true">
                <CaretRight size={12} />
              </li>
              <li aria-current="page" className="text-base-content">Privacy policy</li>
            </ol>
          </nav>

          <h1 className="heading-2 mt-8 text-base-content">Privacy policy</h1>
          <p className="body-3 mt-4 text-base-content/60">Last updated {UPDATED}. This covers nevinbali.me, the personal site of Nevin Bali.</p>

          <div className="mt-10">
            <Block title="What I collect">
              <p>
                Only what you type into the contact form: your name, email address and message. It is sent to my inbox through EmailJS so I can
                reply. I do not sell it, share it or add you to any list.
              </p>
            </Block>

            <Block title="What stays on your device">
              <p>
                Your light or dark theme choice is saved in your browser&apos;s local storage under <code className="font-mono">nevin-portfolio-theme</code>.
                {GA_ID ? " Your analytics choice is saved there too." : ""} Nothing else is stored.
              </p>
            </Block>

            <Block title="Analytics">
              {GA_ID ? (
                <p>
                  If you allow it, Google Analytics records page views and general device information, such as browser and country, so I can see
                  which work people read. It never loads until you choose Allow, and you can change your mind by clearing this site&apos;s storage.
                </p>
              ) : (
                <p>This site runs no analytics and sets no tracking cookies.</p>
              )}
            </Block>

            <Block title="Services involved">
              <p>
                EmailJS delivers contact form messages.{GA_ID ? " Google Analytics measures visits, only with your consent." : ""} The site&apos;s
                host keeps standard server logs. Fonts are served from this site, not from a third party.
              </p>
            </Block>

            <Block title="Your choices">
              <p>
                To see or delete anything you sent me, email{" "}
                <a href={`mailto:${EMAIL}`} className="text-primary underline underline-offset-4">
                  {EMAIL}
                </a>{" "}
                and I will remove it.
              </p>
            </Block>
          </div>

          <Link to="/" className="btn-ghost-ember mt-12">
            <ArrowLeft size={16} weight="bold" />
            Back to the home page
          </Link>
        </article>
      </main>
    </>
  );
}
