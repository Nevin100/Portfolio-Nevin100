import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { ArrowLeft } from "@phosphor-icons/react";
import { Reveal } from "../lib/motion";

export default function NotFound() {
  return (
    <>
      <Helmet>
        <title>Page not found · Nevin Bali</title>
        <meta name="robots" content="noindex" />
      </Helmet>
      <main id="main" className="grid min-h-screen place-items-center px-4">
        <Reveal className="flex max-w-hero flex-col items-center text-center">
          <p className="eyebrow">404</p>
          <h1 className="heading-2 hero-gradient mt-4 pb-1">This page is not in the graph</h1>
          <p className="body-3 mt-4 text-base-content/60">
            The link may be old or mistyped. Everything I have built lives on the home page.
          </p>
          <Link to="/" className="btn-primary-ember mt-10">
            <ArrowLeft size={18} weight="bold" />
            Back to the home page
          </Link>
        </Reveal>
      </main>
    </>
  );
}
