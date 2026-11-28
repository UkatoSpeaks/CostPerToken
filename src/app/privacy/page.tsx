import type { Metadata } from "next";
import Prose from "@/components/Prose";
import { CONTACT } from "@/components/site";

export const metadata: Metadata = {
  title: "Privacy | CostPerToken",
  description: "What CostPerToken collects (an email address if you sign up for price alerts, and anonymous page views) and how to have it deleted.",
  alternates: { canonical: "/privacy" },
};

export default function Privacy() {
  return (
    <Prose title="Privacy" updated="27 November 2026">
      <p>CostPerToken compares the prices AI providers charge for their models. You can use the site without an account, and we collect as little as we can.</p>

      <h2>What we collect</h2>
      <h3>If you sign up for price alerts</h3>
      <p>Your email address and the model you want to watch. The form is handled by <a href="https://formspree.io/legal/privacy-policy">Formspree</a>, which stores the sign-up and forwards it to us by email. We use it only to email you about price changes for that model.</p>
      <h3>If you get an API key</h3>
      <p>Your email address and, if you write it, what you are building. They are sent to us through Formspree so we can tell you about API changes. Each call made with your key is logged with the key&rsquo;s id (not your email) so we can see how the API is used.</p>
      <h3>When you visit any page</h3>
      <p>We count page views with <a href="https://vercel.com/docs/analytics/privacy-policy">Vercel Web Analytics</a>. It sets no cookies and does not track you across sites; it records the page, the referring site, and your country and device type in aggregate.</p>
      <h3>What stays in your browser</h3>
      <p>The calculator runs entirely in your browser. The traffic numbers you type are kept in the page address so you can share a link, and are never sent to us.</p>

      <h2>What we do not do</h2>
      <ul>
        <li>We do not sell or share your email address.</li>
        <li>We do not use advertising or tracking cookies.</li>
        <li>We do not ask for an account, a password or payment details.</li>
      </ul>

      <h2>Deleting your data</h2>
      <p>Every alert email will carry an unsubscribe link. To have your sign-up deleted now, email <a href={`mailto:${CONTACT}?subject=Delete%20my%20CostPerToken%20sign-up`}>{CONTACT}</a> from the address you signed up with, and we will remove it within 30 days.</p>

      <h2>Changes</h2>
      <p>If this page changes, the date at the top changes with it. If we ever start collecting something new, we will say so here before we do.</p>
    </Prose>
  );
}
