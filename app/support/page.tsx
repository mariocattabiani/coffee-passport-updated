import type { Metadata } from "next";
import Link from "next/link";

import { LegalList, LegalPage, type LegalSection } from "@/components/legal/legal-page";
import { LEGAL } from "@/lib/legal";

export const metadata: Metadata = {
  title: `Support | ${LEGAL.appName}`,
  description: `Get help with ${LEGAL.appName}.`,
};

const EMAIL = (
  <a href={`mailto:${LEGAL.supportEmail}`} className="text-espresso underline">
    {LEGAL.supportEmail}
  </a>
);

const sections: LegalSection[] = [
  {
    id: "contact",
    title: "Contact us",
    body: (
      <>
        <p>
          Email {EMAIL} and we&apos;ll get back to you as soon as we can, usually within a few business days. In
          the app, you can also go to <strong>Menu → Help &amp; safety → Contact us</strong>.
        </p>
        <p>If someone is in immediate danger, contact local emergency services first.</p>
      </>
    ),
  },
  {
    id: "account",
    title: "Account and login",
    body: (
      <LegalList
        items={[
          <><strong>Forgot your password?</strong> In the app&apos;s login screen, tap &quot;Forgot password?&quot; and follow the steps. If the email doesn&apos;t arrive, check spam, or email us from your account address.</>,
          <><strong>Change your name, username, photo or city:</strong> Menu → Edit Profile.</>,
          <><strong>Delete your account:</strong> in the app, Menu → Edit Profile → Delete account. This permanently deletes your profile, posts, photos and activity. You can also email us from your account address and we&apos;ll do it for you.</>,
        ]}
      />
    ),
  },
  {
    id: "safety",
    title: "Reporting and blocking",
    body: (
      <>
        <LegalList
          items={[
            <><strong>Report a post or profile:</strong> tap ••• on it and choose Report.</>,
            <><strong>Report a comment:</strong> tap Report under the comment.</>,
            <><strong>Block someone:</strong> tap ••• on their profile, post or comment and choose Block. They aren&apos;t told. Manage blocked accounts in Menu → Blocked accounts.</>,
          ]}
        />
        <p>Reports are anonymous. We review every report and remove content that breaks our community guidelines.</p>
      </>
    ),
  },
  {
    id: "guidelines",
    title: "Community guidelines",
    body: (
      <>
        <LegalList
          items={[
            "Keep it about coffee, cafés and good vibes.",
            "No harassment, bullying, threats or hate.",
            "No nudity or sexual content.",
            "No spam, scams, fake accounts or fake reviews.",
            "Only post photos you took or have the right to share, and be honest in your ratings.",
          ]}
        />
        <p>
          Content that breaks these rules is removed, and accounts that break them may be suspended. Full details are in
          our <Link href="/terms#guidelines" className="text-espresso underline">Terms of Service</Link>.
        </p>
      </>
    ),
  },
  {
    id: "other",
    title: "Privacy, copyright and businesses",
    body: (
      <LegalList
        items={[
          <><strong>Privacy requests:</strong> see our <Link href="/privacy" className="text-espresso underline">Privacy Policy</Link> or email {EMAIL}.</>,
          <><strong>Copyright:</strong> to report content that infringes your copyright, follow the steps in <Link href="/terms#copyright" className="text-espresso underline">section 13 of our Terms</Link>.</>,
          <><strong>Café owners:</strong> if a café&apos;s details are wrong or you have a concern about content about your business, email {EMAIL}.</>,
        ]}
      />
    ),
  },
];

export default function SupportPage() {
  return (
    <LegalPage
      title="Support"
      showUpdated={false}
      intro={<p>Need help with {LEGAL.appName}? Start here.</p>}
      sections={sections}
    />
  );
}
