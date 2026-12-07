import type { Metadata } from "next";
import Link from "next/link";
import { FeedbackForm } from "./feedback-form";

export const metadata: Metadata = {
  title: "Feedback",
  description: "Send feedback or a query about the CFSL Hyderabad website.",
};

export default function FeedbackPage() {
  return (
    <section className="section page-content">
      <div className="site-container">
        <nav aria-label="Breadcrumb" className="breadcrumb">
          <Link href="/">Home</Link> / <span aria-current="page">Feedback</span>
        </nav>
        <article className="page-article">
          <h1>Feedback</h1>
          <p>Tell us what is missing, wrong or hard to use on this website.</p>
          <FeedbackForm />
        </article>
      </div>
    </section>
  );
}
