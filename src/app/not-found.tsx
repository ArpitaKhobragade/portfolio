import Link from "next/link";

export default function NotFound() {
  return (
    <section className="page-hero compact">
      <div className="wrap">
        <p className="eyebrow green">404</p>
        <h1 className="display">
          Page not <em>found</em>
        </h1>
        <p className="sub">That page does not exist. Try the home page or the project list.</p>
        <p>
          <Link className="btn solid" href="/">
            Back home
          </Link>
        </p>
      </div>
    </section>
  );
}
