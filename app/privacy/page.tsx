import type { Metadata } from "next";
import Link from "next/link";

import { LegalList, LegalPage, type LegalSection } from "@/components/legal/legal-page";
import { LEGAL } from "@/lib/legal";

export const metadata: Metadata = {
  title: `Privacy Policy | ${LEGAL.appName}`,
  description: `How ${LEGAL.appName} collects, uses and shares information.`,
};

const EMAIL = (
  <a href={`mailto:${LEGAL.supportEmail}`} className="text-espresso underline">
    {LEGAL.supportEmail}
  </a>
);

const sections: LegalSection[] = [
  {
    id: "scope",
    title: "Who we are and what this covers",
    body: (
      <>
        <p>
          This Privacy Policy explains how {LEGAL.operatorName} (&quot;{LEGAL.appName},&quot; &quot;we,&quot;
          &quot;us&quot;) collects, uses, shares and protects information when you use the {LEGAL.appName} mobile
          app and website (the &quot;Service&quot;). It is part of our{" "}
          <Link href="/terms" className="text-espresso underline">Terms of Service</Link>.
        </p>
        <p>
          <strong>The short version:</strong> {LEGAL.appName} is a social app, so most of what you post is meant to
          be seen by others. We collect what we need to run the Service, we do not sell your personal information,
          we do not show ads, and you can delete your account at any time.
        </p>
      </>
    ),
  },
  {
    id: "collect",
    title: "Information we collect",
    body: (
      <>
        <p><strong>Information you give us</strong></p>
        <LegalList
          items={[
            <><strong>Account information:</strong> your email address and password (passwords are stored only in hashed form by our authentication provider; we never see them).</>,
            <><strong>Profile information:</strong> first and last name, username, profile photo, bio, home city and state, and favorite drinks.</>,
            <><strong>Posts and activity:</strong> drinks you log, ratings, the café, date, photos, captions, size, price, temperature, whether a post is public or private, plus your likes, comments, saves, &quot;want to try&quot; and &quot;been&quot; lists, stamps and leaderboard activity.</>,
            <><strong>Social connections:</strong> friend requests, friends and people you block.</>,
            <><strong>Reports and messages:</strong> content you report, the reason you give, and messages you send us through the app or by email, including a copy of the reported content kept for review.</>,
            <><strong>Agreement records:</strong> the date and version of the Terms you agreed to.</>,
          ]}
        />
        <p><strong>Information collected when you use the Service</strong></p>
        <LegalList
          items={[
            <><strong>Location (only with your permission):</strong> if you allow it, the app uses your device&apos;s location while you are using it to find cafés near you and suggest the café you are at when logging a drink. We use it to run the search at that moment; we do not save your precise location to your profile or track your location in the background. You can turn this off at any time in your device settings.</>,
            <><strong>Photos and camera (only with your permission):</strong> used only to let you choose or take the photos you decide to post. The app and website re-save photos before uploading them, which removes embedded metadata such as the GPS location where a photo was taken.</>,
            <><strong>Technical and log information:</strong> like most online services, our providers automatically receive information such as IP address, device and browser type, operating system, app version, and dates and times of requests, which are used for security, preventing abuse and troubleshooting.</>,
            <><strong>Data stored on your device:</strong> the app keeps your sign-in session and cached photos on your device so it works faster and uses less data. The website uses cookies that are needed to keep you signed in. We do not use advertising cookies or cross-site tracking. Google Maps features on the website may set their own cookies under Google&apos;s policies.</>,
          ]}
        />
        <p><strong>Information from others</strong></p>
        <LegalList
          items={[
            "Other users may mention you, comment on your posts, send you friend requests or report content involving you.",
            "Café and place information (names, addresses, locations) comes from Google Maps Platform and from users.",
          ]}
        />
      </>
    ),
  },
  {
    id: "use",
    title: "How we use information",
    body: (
      <LegalList
        items={[
          "to create and secure your account and let you sign in;",
          "to provide the Service: show your Passport, posts, friends, stamps, leaderboards, café pages and recommendations;",
          "to search for cafés and cities and show maps;",
          "to keep the community safe: review reports, enforce our Terms, filter prohibited words, hide blocked users and prevent spam, fraud and abuse;",
          "to respond to your messages and send you service-related communications (such as password reset codes and important changes to our Terms);",
          "to understand and fix problems and improve the Service; and",
          "to comply with law, respond to legal requests and protect the rights, property and safety of our users, the public and us.",
        ]}
      />
    ),
  },
  {
    id: "visible",
    title: "What other people can see",
    body: (
      <>
        <p>
          {LEGAL.appName} is a social service. Unless a feature says otherwise, the following can be seen by anyone
          using the Service: your first name, username, profile photo, bio, home city and state, public posts
          (including their photos, ratings, café and caption), comments, the cafés and cities on your map, stamps,
          friend count and friends list, and leaderboard rankings.
        </p>
        <p>
          Posts you mark private are hidden from other users in the Service. Your email address is never shown to
          other users. People you block cannot see your profile or posts in the app, and you will not see theirs.
        </p>
        <p>
          Anything you make public may be viewed, saved, screenshotted or shared by others, and we cannot control
          what they do with it.
        </p>
      </>
    ),
  },
  {
    id: "share",
    title: "How we share information",
    body: (
      <>
        <p>
          <strong>We do not sell your personal information, and we do not share it for targeted advertising.</strong>{" "}
          We share information only as follows:
        </p>
        <LegalList
          items={[
            <><strong>Service providers</strong> who process information on our behalf and under our instructions, including Supabase (database, file storage, authentication and server functions), Netlify (website hosting), Google (Google Maps Platform for café and city search and maps; Gmail for support email), and Apple (app distribution). We may add providers for email delivery or crash reporting; we will update this list when we do.</>,
            <><strong>Google Maps Platform:</strong> when you search for cafés or cities, your search text and, if you allowed it, your approximate location are sent to Google to return results. Google&apos;s use is governed by the{" "}<a href="https://policies.google.com/privacy" className="text-espresso underline" rel="noopener noreferrer" target="_blank">Google Privacy Policy</a>.</>,
            <><strong>Other users,</strong> as described in &quot;What other people can see.&quot;</>,
            <><strong>Legal and safety reasons:</strong> if we believe in good faith that disclosure is needed to comply with law, a court order or legal process; to enforce our Terms; or to protect the rights, property or safety of anyone, including in response to reports of harm.</>,
            <><strong>Business changes:</strong> if we form a company to run the Service, or are involved in a merger, acquisition, financing or sale of assets, information may be transferred as part of that transaction, subject to this Policy.</>,
            <><strong>With your consent</strong> or at your direction.</>,
          ]}
        />
        <p>We may share information that has been aggregated or de-identified so that it cannot reasonably identify you.</p>
      </>
    ),
  },
  {
    id: "retention",
    title: "How long we keep information",
    body: (
      <>
        <p>
          We keep your information while your account is active. When you delete your account, we delete your
          profile, posts, photos, comments, likes, friends and other account data from our active systems. Some
          information may remain for a limited time in backups until they are overwritten, and we may keep limited
          information longer where needed for safety, to prevent abuse (for example, records of reports and of
          accounts removed for breaking our Terms), to resolve disputes, or to comply with law.
        </p>
        <p>Content you shared with others (such as comments on someone else&apos;s post that they quoted or screenshots they took) may remain outside our control.</p>
      </>
    ),
  },
  {
    id: "choices",
    title: "Your choices and rights",
    body: (
      <>
        <LegalList
          items={[
            <><strong>Access and correct:</strong> you can view and edit most of your information in the app (Menu → Edit Profile) or on the website.</>,
            <><strong>Delete:</strong> you can delete your account and its data in the app (Menu → Edit Profile → Delete account), or email us from the address on your account.</>,
            <><strong>Control what you share:</strong> mark posts private, choose which optional profile fields to fill in, block people, and turn off location, camera or photo access in your device settings.</>,
            <><strong>Request a copy or ask a question:</strong> email {EMAIL} from the address on your account.</>,
          ]}
        />
        <p>
          Depending on where you live, you may have rights under privacy laws to know, access, correct, delete or
          receive a copy of your personal information, to object to or limit certain processing, and to appeal our
          decision. We offer these rights to all users regardless of where they live. We will verify your request
          (usually by confirming it comes from your account email), respond within the time the law requires
          (generally within 45 days), and will not discriminate against you for exercising your rights. If we deny
          your request, you may appeal by replying to our response; if you are still not satisfied, you may contact
          your state attorney general. You may use an authorized agent where the law allows, and we may ask for
          proof of their authority.
        </p>
        <p>
          Because we do not sell or share personal information for targeted advertising, there is nothing to opt
          out of; we treat browser Global Privacy Control signals as an opt-out request anyway.
        </p>
      </>
    ),
  },
  {
    id: "children",
    title: "Children",
    body: (
      <p>
        The Service is only for people {LEGAL.minimumAge} and older. We do not knowingly collect personal
        information from anyone under {LEGAL.minimumAge}. When you sign up in the app we ask for your birthday
        only to check your age; we save that you confirmed you are {LEGAL.minimumAge} or older, not your birthday.
        If you believe someone under {LEGAL.minimumAge} has an account, email {EMAIL} and we will delete the
        account and its information.
      </p>
    ),
  },
  {
    id: "security",
    title: "Security",
    body: (
      <p>
        We use reasonable safeguards designed to protect your information, including encrypted connections (HTTPS),
        access controls that limit who can read each record, private storage for photos with short-lived links,
        and hashed passwords. No method of transmission or storage is completely secure, so we cannot guarantee
        absolute security. Please use a strong, unique password and tell us right away if you think your account has
        been compromised.
      </p>
    ),
  },
  {
    id: "international",
    title: "Where information is processed",
    body: (
      <p>
        We are based in the United States, and our service providers may process information in the United States
        and other countries whose data-protection laws may differ from those where you live. By using the Service, you
        understand that your information will be transferred to and processed in these places.
      </p>
    ),
  },
  {
    id: "changes",
    title: "Changes to this Policy",
    body: (
      <p>
        We may update this Privacy Policy from time to time. If we make material changes, we will notify you, for
        example by updating the date above, showing a notice in the app or on the website, or by email. Your continued
        use of the Service after the changes take effect means you accept the updated Policy.
      </p>
    ),
  },
  {
    id: "contact",
    title: "Contact us",
    body: (
      <p>
        Questions or requests about privacy: {EMAIL}. {LEGAL.operatorName}, {LEGAL.governingState}, United States.
      </p>
    ),
  },
];

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      intro={<p>Your trust matters to us. Here&apos;s exactly what we collect, why, and the choices you have.</p>}
      sections={sections}
    />
  );
}
