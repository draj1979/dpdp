import { pageMeta } from "@/lib/seo";
import { SITE } from "@/lib/site";
import { PageHero } from "@/components/ui";

export const metadata = pageMeta({
  title: "Privacy Policy",
  description: "How Kartavya Technology collects, uses and protects personal data submitted through its DPDP services website.",
  path: "/privacy",
});

export default function Privacy() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Privacy Policy" text={`How ${SITE.name} (${SITE.legalName}) handles personal data on this website. Last updated ${SITE.regReviewed}.`} />
      <div className="container-x max-w-3xl py-14">
        <div className="prose-dpdp">
          <p>This policy applies to this DPDP services website. It describes what we collect when you contact us, why, and what choices you have. It is written to be consistent with the Digital Personal Data Protection Act, 2023.</p>
          <h2>Who we are</h2>
          <p>{SITE.name} is the trade name of {SITE.legalName} (&ldquo;we&rdquo;), the Data Fiduciary for the information described below. Registered address: {SITE.registered}. Contact: <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.</p>
          <h2>What we collect</h2>
          <p>When you submit the assessment or contact form we collect the details you enter: name, business email, company, designation, industry, company size, current DPDP compliance status, areas where you need help, contact number and any message. We also process technical information such as your IP address, briefly and only to limit spam and abuse.</p>
          <h2>Why we use it</h2>
          <ul>
            <li>To respond to your request and schedule an assessment or consultation.</li>
            <li>To prepare for and follow up on that conversation.</li>
            <li>To protect the form from abuse.</li>
          </ul>
          <p>We process this data on the basis of your consent, given when you submit the form. We do not use it for unrelated marketing without separate consent, and we do not sell personal data.</p>
          <h2>Sharing</h2>
          <p>We share the information only with service providers who help us run our website and manage enquiries, under contract and for these purposes, or where the law requires. If we transfer data outside India, we will do so in line with applicable law.</p>
          <h2>Cookies and analytics</h2>
          <p>This website does not set advertising or analytics cookies. If that changes, we will update this policy and ask for consent where required.</p>
          <h2>How long we keep it</h2>
          <p>We keep enquiry details only for as long as needed for the purpose above, and erase them when the purpose is served or when you withdraw consent, unless the law requires us to keep them.</p>
          <h2>Security</h2>
          <p>We use reasonable security safeguards, including encrypted connections and restricted access to enquiry data.</p>
          <h2>Your rights</h2>
          <p>As a Data Principal you can request access to a summary of your personal data we process, ask us to correct, complete, update or erase it, withdraw your consent at any time, nominate another person to exercise your rights, and raise a grievance. Write to <a href={`mailto:${SITE.email}`}>{SITE.email}</a>. We will respond to grievances within the period the law prescribes. If you remain dissatisfied, you may approach the Data Protection Board of India once it is operational for complaints.</p>
          <h2>Children</h2>
          <p>This website is intended for business users. We do not knowingly collect personal data of children.</p>
          <h2>Regulatory disclaimer</h2>
          <p>Kartavya Technology provides technology and implementation services, not legal advice, legal opinions or statutory certification.</p>
          <h2>Changes</h2>
          <p>We will post updates to this policy on this page with a revised date.</p>
        </div>
      </div>
    </>
  );
}
