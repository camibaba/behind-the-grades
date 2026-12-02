import Link from "next/link";
import { ArrowDoodle, StarDoodle, UnderlineDoodle } from "@/components/Doodle";
import FolderStack from "@/components/FolderStack";
import SampleBadge from "@/components/SampleBadge";
import Stars from "@/components/Stars";
import { OFFERINGS } from "@/lib/catalog";
import { getViewer } from "@/lib/reviews";

export default async function HomePage() {
  const { user } = await getViewer();
  const example = OFFERINGS[0];

  return (
    <>
      <section className="hero">
        <div className="container hero-inner">
          <h1 className="hero-title">
            Pick the right{" "}
            <span className="underlined">
              professor
              <UnderlineDoodle />
            </span>{" "}
            before you enroll.
          </h1>
          <p className="hero-sub">
            Anonymous 1–5 ratings and one-line reviews from IE University students on teaching,
            workload and exams, so you choose your classes and sections with confidence.
          </p>
          <div className="hero-cta">
            {/* The one primary button. Logged out it is the sign-up button. */}
            <Link href={user ? "#schools" : "/signup"} className="btn btn-primary btn-lg">
              {user ? "Browse professors" : "Sign up free to read reviews"}
            </Link>
            <p className="hero-note">
              {user ? (
                "Pick a school below to start."
              ) : (
                <>Free sign-up with your email. Already a member? <Link href="/login">Log in</Link></>
              )}
            </p>
          </div>
          {/* What you get, visible in the first 5 seconds. */}
          <figure className="hero-example" aria-label="Example of a review on RANKED">
            <figcaption className="hero-example-label">Example review</figcaption>
            <div className="review-head">
              <div>
                <p className="review-prof">{example.professor}</p>
                <p className="review-course">{example.course}</p>
              </div>
              <Stars value={4} />
            </div>
            <p className="review-body">&ldquo;Clear lectures and fair exams, but the weekly reading is heavy. Start early.&rdquo;</p>
          </figure>
          <ArrowDoodle className="hero-arrow" />
        </div>
      </section>

      <section id="schools" className="container schools" aria-labelledby="schools-title">
        <div className="schools-head">
          <h2 id="schools-title" className="section-title">
            Pick a school <StarDoodle size={20} />
          </h2>
          <SampleBadge />
        </div>
        <p className="muted schools-intro">
          Each folder holds a school&apos;s courses by year and the professors who teach them.
        </p>
        <FolderStack />
      </section>
    </>
  );
}
