import type { Metadata } from "next";
import Link from "next/link";

import { Conspicuous, LegalList, LegalPage, type LegalSection } from "@/components/legal/legal-page";
import { LEGAL } from "@/lib/legal";

export const metadata: Metadata = {
  title: `Terms of Service | ${LEGAL.appName}`,
  description: `The terms that apply when you use ${LEGAL.appName}.`,
};

const EMAIL = (
  <a href={`mailto:${LEGAL.supportEmail}`} className="text-espresso underline">
    {LEGAL.supportEmail}
  </a>
);

const sections: LegalSection[] = [
  {
    id: "agreement",
    title: "Agreement to these Terms",
    body: (
      <>
        <p>
          These Terms of Service (the &quot;Terms&quot;) are a binding legal agreement between you and{" "}
          {LEGAL.operatorName} (&quot;{LEGAL.appName},&quot; &quot;we,&quot; &quot;us&quot; or &quot;our&quot;).
          They govern your access to and use of the {LEGAL.appName} mobile app, website at {LEGAL.siteUrl},
          and any related features, content and services (together, the &quot;Service&quot;).
        </p>
        <p>
          By creating an account, checking a box or tapping a button that says you agree, or by accessing
          or using the Service in any way, you confirm that you have read, understood and agree to be bound
          by these Terms and by our <Link href="/privacy" className="text-espresso underline">Privacy Policy</Link>,
          which is part of these Terms. If you do not agree, do not use the Service.
        </p>
        <Conspicuous>
          Please read section 21 (Dispute resolution) carefully. Except for limited exceptions, it requires
          you and us to resolve disputes by binding individual arbitration instead of in court, and it waives
          your right to a jury trial and to take part in a class action. You can opt out of arbitration as
          explained in that section.
        </Conspicuous>
      </>
    ),
  },
  {
    id: "eligibility",
    title: "Who can use the Service",
    body: (
      <>
        <p>
          You must be at least {LEGAL.minimumAge} years old (and the age of majority where you live, if
          that is higher) to create an account or use the Service. By using the Service you confirm that you
          meet this requirement. We may ask you to confirm your age, and we will close any account we believe
          belongs to someone under {LEGAL.minimumAge}.
        </p>
        <p>
          You may not use the Service if you have previously been removed or banned from it, if you are
          prohibited from receiving it under the laws of the United States or any other applicable
          jurisdiction, or if you are located in a country subject to U.S. government embargo or on a U.S.
          government list of prohibited or restricted parties.
        </p>
        <p>
          The Service is intended for personal, non-commercial use. You may not use it on behalf of a
          business (including to promote a café or brand you own, work for or are paid by) except as we
          expressly allow in writing.
        </p>
      </>
    ),
  },
  {
    id: "accounts",
    title: "Your account",
    body: (
      <>
        <p>
          You must give accurate, current and complete information when you create your account and keep it
          up to date. You may have only one account, and you may not create an account for anyone else,
          impersonate anyone, or use a username that is misleading, offensive or that infringes someone
          else&apos;s rights. We may reclaim or change any username at any time for any reason.
        </p>
        <p>
          You are responsible for keeping your password confidential and for everything that happens under
          your account. Tell us immediately at {EMAIL} if you believe your account has been accessed without
          your permission. We are not liable for any loss or damage arising from unauthorized use of your
          account.
        </p>
      </>
    ),
  },
  {
    id: "service",
    title: "The Service and changes to it",
    body: (
      <>
        <p>
          {LEGAL.appName} lets you discover cafés, log and rate drinks, share photos and posts, follow friends,
          comment, earn stamps and appear on leaderboards. The Service is provided for entertainment and
          informational purposes.
        </p>
        <p>
          The Service is under active development and may include features that are experimental, in beta or
          not yet finished. We may add, change, suspend or remove any part of the Service (including features,
          content, stamps, rankings or data), set or change usage limits, or stop offering the Service
          entirely, at any time, with or without notice, and without liability to you.
        </p>
        <p>
          We do not guarantee that the Service will always be available, uninterrupted, secure or error-free,
          or that any content (including content you post) will be stored or kept. You are responsible for
          keeping your own copies of anything you want to keep.
        </p>
      </>
    ),
  },
  {
    id: "your-content",
    title: "Your content",
    body: (
      <>
        <p>
          &quot;Your Content&quot; means anything you post, upload or submit to the Service, including photos,
          ratings, captions, comments, reviews, prices, profile information and messages. You keep ownership of
          Your Content.
        </p>
        <p>
          By posting Your Content, you grant {LEGAL.appName} a worldwide, non-exclusive, royalty-free, fully
          paid, transferable and sublicensable license to host, store, use, reproduce, adapt (for example, to
          resize, crop or format), publish, display, perform and distribute Your Content, in any media now
          known or later developed, for the purposes of operating, providing, improving, protecting and
          promoting the Service. This license continues for content that others have shared or interacted
          with, for content kept in backups for a reasonable period, and as needed to comply with law or
          resolve disputes, even after you delete it or close your account.
        </p>
        <p>
          Posts are public by default. Public content (including your profile, username, photo, public posts,
          stamps and leaderboard rankings) can be seen by anyone using the Service and may be shared or
          copied by them. Where the Service lets you mark a post private, it will be hidden from other users
          in the Service, but we cannot guarantee that content you made public earlier was not already
          viewed, saved or copied.
        </p>
        <p>You represent and warrant that:</p>
        <LegalList
          items={[
            "you own Your Content or have all rights, licenses and permissions needed to post it and grant the license above;",
            "Your Content, and our use of it as allowed by these Terms, does not infringe or violate anyone's copyright, trademark, privacy, publicity or other rights, and does not break any law;",
            "you have the permission of every identifiable person in any photo you post; and",
            "your ratings and reviews reflect your own honest, first-hand experience (see section 8).",
          ]}
        />
        <p>
          We do not pre-screen content and have no obligation to monitor the Service, but we may review,
          refuse, hide, edit (for formatting), or remove any content at any time, for any reason or no reason,
          without notice. We are not responsible for any content posted by users, and we do not endorse any
          opinion, rating or recommendation expressed by users.
        </p>
      </>
    ),
  },
  {
    id: "guidelines",
    title: "Community guidelines and prohibited conduct",
    body: (
      <>
        <p>
          {LEGAL.appName} has <strong>zero tolerance for objectionable content or abusive users</strong>. You
          agree not to post content or behave in a way that:
        </p>
        <LegalList
          items={[
            "harasses, bullies, threatens, intimidates, stalks, doxxes or abuses anyone;",
            "is hateful, discriminatory or promotes violence against people based on race, ethnicity, national origin, religion, disability, sex, gender identity, sexual orientation, age or any other protected characteristic;",
            "is sexually explicit, pornographic, contains nudity, or sexualizes minors in any way;",
            "is violent, graphic, promotes self-harm, terrorism or illegal activity;",
            "is false, misleading, defamatory, or is a fake, paid, incentivized or conflicted review;",
            "infringes intellectual property, privacy or publicity rights, or shares someone else's personal information without permission;",
            "is spam, advertising, chain messages, scams or attempts to collect other users' information;",
            "impersonates any person or organization or misrepresents your affiliation with them;",
            "contains viruses or harmful code, or interferes with or disrupts the Service, its servers or networks;",
            "is unrelated to the purpose of the Service in a way that degrades it for others.",
          ]}
        />
        <p>You also agree not to:</p>
        <LegalList
          items={[
            "scrape, crawl, copy or harvest data from the Service by automated means, or use it to build a competing product or dataset (including for training artificial-intelligence models);",
            "access the Service through any means other than our app and website, bypass any security, rate limit or access control, or probe or test the Service for vulnerabilities without our written permission;",
            "reverse engineer, decompile or disassemble the Service, except to the extent applicable law expressly permits;",
            "create multiple or fake accounts, manipulate likes, ratings, stamps or leaderboards, or sell, transfer or buy accounts or usernames;",
            "use the Service in any way that violates applicable law, including consumer-protection, privacy and anti-spam laws; or",
            "help or encourage anyone else to do any of the above.",
          ]}
        />
      </>
    ),
  },
  {
    id: "enforcement",
    title: "Reporting, blocking and enforcement",
    body: (
      <>
        <p>
          You can report posts, comments and profiles, and block other users, from within the app. You can also
          email us at {EMAIL}. We review reports and act on content that breaks these Terms, but we cannot
          promise any particular outcome or response time. Reports of content may automatically hide that
          content while we review it.
        </p>
        <p>
          If we believe, in our sole discretion, that you have broken these Terms or the law, created risk or
          possible legal exposure for us or others, or harmed the community, we may without notice remove
          content, limit features, suspend or permanently terminate your account, and ban you from creating new
          accounts. We may also report conduct to law enforcement and cooperate with legal requests.
        </p>
      </>
    ),
  },
  {
    id: "reviews",
    title: "Ratings, reviews and businesses",
    body: (
      <>
        <p>
          Ratings, reviews, photos and comments on the Service are the opinions of the users who post them, not
          of {LEGAL.appName}. They may be inaccurate, outdated or incomplete, and you rely on them at your own
          risk.
        </p>
        <p>
          You must only rate or review places and drinks you have actually experienced. You may not post a
          rating or review of a business that you own, manage, work for, are related to, compete with, or have
          received anything of value from (including free products or payment) to post about, and you may not
          offer anyone anything in exchange for posting, changing or removing a review. You are solely
          responsible for the statements you make about any business, including any claim that a statement is
          false or defamatory.
        </p>
        <p>
          {LEGAL.appName} is not affiliated with, endorsed by or sponsored by any café, coffee shop, brand or
          business shown in the Service, unless we clearly say so. Business owners who believe content about
          their business is unlawful may contact us at {EMAIL}.
        </p>
      </>
    ),
  },
  {
    id: "places",
    title: "Café, drink and location information",
    body: (
      <>
        <p>
          Café names, addresses, locations, hours, photos, menus, prices and other place details come from users
          and from third parties such as Google. We do not verify this information and do not guarantee that it
          is accurate, complete or current. Always confirm details (including whether a place is open) directly
          with the business.
        </p>
        <p>
          <strong>Health and dietary information.</strong> Nothing on the Service is medical, nutritional or
          dietary advice. Drink names, ingredients, sizes and descriptions are posted by users and may be
          wrong. We provide no information about allergens, caffeine content, ingredients or preparation, and you
          should ask the business directly about anything that matters to your health, including allergies,
          intolerances, pregnancy or caffeine sensitivity. Consume caffeine responsibly.
        </p>
        <p>
          Distances, maps and directions are estimates and may be wrong. Use your own judgment.
        </p>
      </>
    ),
  },
  {
    id: "safety",
    title: "Your safety",
    body: (
      <>
        <p>
          You are solely responsible for your interactions with other users and with businesses, both online and
          in person. We do not screen users, run background checks or verify identities. Use caution and common
          sense before sharing personal information or meeting anyone you know only through the Service, and meet
          only in public places.
        </p>
        <p>
          Do not use the Service while driving or in any situation that requires your full attention. Obey all
          traffic and safety laws and respect the rules and property of the places you visit.
        </p>
        <p>
          Be thoughtful about what your posts reveal. Logging the cafés you visit, especially in real time or
          often at the same place, can let others infer where you are or your routine.
        </p>
      </>
    ),
  },
  {
    id: "third-parties",
    title: "Third-party services",
    body: (
      <>
        <p>
          The Service relies on and links to third-party services, including Google Maps Platform, Apple&apos;s
          App Store, and our hosting and database providers. Your use of features powered by Google Maps is also
          subject to the{" "}
          <a href="https://maps.google.com/help/terms_maps/" className="text-espresso underline" rel="noopener noreferrer" target="_blank">
            Google Maps/Google Earth Additional Terms of Service
          </a>{" "}
          and the{" "}
          <a href="https://policies.google.com/privacy" className="text-espresso underline" rel="noopener noreferrer" target="_blank">
            Google Privacy Policy
          </a>
          .
        </p>
        <p>
          We do not control and are not responsible for any third-party service, website, content or business,
          or for any loss or damage caused by your use of them. Your dealings with third parties are solely
          between you and them.
        </p>
      </>
    ),
  },
  {
    id: "our-ip",
    title: "Our intellectual property",
    body: (
      <>
        <p>
          The Service, including its software, design, text, graphics, logos, stamps, badges and the{" "}
          {LEGAL.appName} name, and everything other than Your Content and other users&apos; content, is owned by{" "}
          {LEGAL.appName} or its licensors and is protected by copyright, trademark and other laws. Subject to
          these Terms, we grant you a limited, personal, revocable, non-exclusive, non-transferable,
          non-sublicensable license to download and use the app on devices you own or control, and to use the
          Service, for your own personal, non-commercial use. All rights not expressly granted are reserved.
        </p>
        <p>
          If you send us feedback, ideas or suggestions, you grant us the right to use them for any purpose
          without restriction or payment to you.
        </p>
      </>
    ),
  },
  {
    id: "copyright",
    title: "Copyright complaints",
    body: (
      <>
        <p>
          We respect intellectual property rights and respond to notices of alleged infringement that comply with
          the U.S. Digital Millennium Copyright Act (DMCA). To report content you believe infringes your
          copyright, email {EMAIL} with the subject &quot;Copyright notice&quot; and include: (1) your physical
          or electronic signature; (2) identification of the copyrighted work; (3) identification of the
          material you claim is infringing and where it appears in the Service (a link or description precise
          enough for us to find it); (4) your name, address, telephone number and email address; (5) a statement
          that you have a good-faith belief that the use is not authorized by the copyright owner, its agent or
          the law; and (6) a statement, under penalty of perjury, that the information in your notice is
          accurate and that you are the copyright owner or authorized to act on the owner&apos;s behalf.
        </p>
        <p>
          If your content was removed and you believe it was a mistake or misidentification, you may send a
          counter-notice to the same address with the information required by the DMCA. We may terminate the
          accounts of users who repeatedly infringe. Knowingly false notices may expose you to liability.
        </p>
      </>
    ),
  },
  {
    id: "privacy",
    title: "Privacy",
    body: (
      <p>
        Our <Link href="/privacy" className="text-espresso underline">Privacy Policy</Link> explains how we collect,
        use and share information about you. By using the Service, you acknowledge that your information will be
        handled as described there, including being stored and processed in the United States.
      </p>
    ),
  },
  {
    id: "fees",
    title: "Fees",
    body: (
      <p>
        The Service is currently free. If we introduce paid features in the future, we will tell you the price and
        any additional terms before you are charged, and you will not be charged without your agreement. You are
        responsible for any data or carrier charges from your mobile provider.
      </p>
    ),
  },
  {
    id: "termination",
    title: "Ending your use of the Service",
    body: (
      <>
        <p>
          You may stop using the Service at any time and may delete your account in the app (Menu → Edit
          Profile → Delete account) or by emailing us from the address on your account. We may suspend or
          terminate your access to all or part of the Service at any time, for any reason or no reason, with or
          without notice, and without liability to you.
        </p>
        <p>
          When your account ends, your right to use the Service stops immediately. Sections that by their nature
          should survive (including sections 5, 12 and 17 through 25) survive termination.
        </p>
      </>
    ),
  },
  {
    id: "disclaimers",
    title: "Disclaimers",
    body: (
      <>
        <Conspicuous>
          The Service and all content are provided &quot;as is&quot; and &quot;as available,&quot; with all
          faults and without warranties of any kind. To the fullest extent permitted by law, {LEGAL.appName} and
          its owners, members, managers, officers, employees, contractors, agents, licensors and service
          providers (the &quot;{LEGAL.appName} Parties&quot;) disclaim all warranties, express, implied or
          statutory, including warranties of merchantability, fitness for a particular purpose, title,
          non-infringement, accuracy, quiet enjoyment, and any warranties arising from course of dealing or
          usage of trade.
        </Conspicuous>
        <Conspicuous>
          The {LEGAL.appName} Parties do not warrant that the Service will meet your requirements, be available,
          uninterrupted, timely, secure or error-free, that defects will be corrected, that the Service or the
          servers that make it available are free of viruses or other harmful components, that any content or
          information (including café, location, menu, price, health or user-generated information) is accurate,
          complete or reliable, or that any data will be preserved. You use the Service, and visit any place or
          meet any person you learn about through it, at your own risk.
        </Conspicuous>
        <p>
          Some jurisdictions do not allow the exclusion of certain warranties, so some of the above may not apply
          to you. In that case, the exclusions apply to the fullest extent permitted by law.
        </p>
      </>
    ),
  },
  {
    id: "liability",
    title: "Limitation of liability",
    body: (
      <>
        <Conspicuous>
          To the fullest extent permitted by law, in no event will the {LEGAL.appName} Parties be liable for any
          indirect, incidental, special, consequential, exemplary or punitive damages, or for any loss of
          profits, revenue, data, goodwill or use, or for personal injury, property damage or emotional distress,
          arising out of or relating to these Terms or the Service, including any conduct or content of any user
          or third party, any visit to a place or meeting with a person, any food or drink you consume, or any
          unauthorized access to or alteration of your account or content, whether based on warranty, contract,
          tort (including negligence), strict liability or any other legal theory, and whether or not we were
          advised of the possibility of such damages.
        </Conspicuous>
        <Conspicuous>
          To the fullest extent permitted by law, the total liability of the {LEGAL.appName} Parties for all
          claims arising out of or relating to these Terms or the Service will not exceed the greater of fifty
          U.S. dollars (US $50) or the amount you paid us, if any, in the twelve (12) months before the event
          giving rise to the claim.
        </Conspicuous>
        <p>
          These limitations are an essential part of the bargain between you and us and apply even if a remedy
          fails of its essential purpose. Some jurisdictions do not allow certain limitations of liability, so
          some of the above may not apply to you; in that case our liability is limited to the fullest extent
          permitted by law. Nothing in these Terms limits liability that cannot be limited by law.
        </p>
      </>
    ),
  },
  {
    id: "indemnity",
    title: "Indemnification",
    body: (
      <p>
        To the fullest extent permitted by law, you agree to defend, indemnify and hold harmless the{" "}
        {LEGAL.appName} Parties from and against any claims, demands, actions, losses, liabilities, damages,
        judgments, settlements, costs and expenses (including reasonable attorneys&apos; fees) arising out of or
        relating to: (a) Your Content; (b) your use or misuse of the Service; (c) your breach of these Terms or of
        any law; (d) your violation of any third party&apos;s rights; or (e) your interactions with any other user
        or business. We may assume the exclusive defense of any matter subject to indemnification, in which case
        you agree to cooperate with us. You may not settle any such matter without our prior written consent.
      </p>
    ),
  },
  {
    id: "release",
    title: "Release",
    body: (
      <p>
        To the fullest extent permitted by law, you release the {LEGAL.appName} Parties from all claims, demands
        and damages of every kind, known and unknown, arising out of or connected with disputes between you and
        other users or third parties (including businesses). If you are a California resident, you waive
        California Civil Code §1542, which says: &quot;A general release does not extend to claims that the
        creditor or releasing party does not know or suspect to exist in his or her favor at the time of executing
        the release and that, if known by him or her, would have materially affected his or her settlement with the
        debtor or released party.&quot; You waive any similar law in any other jurisdiction.
      </p>
    ),
  },
  {
    id: "disputes",
    title: "Dispute resolution, arbitration and class action waiver",
    body: (
      <>
        <p>
          <strong>Informal resolution first.</strong> Before starting any arbitration or court proceeding, you
          and we each agree to first try to resolve the dispute informally. Send a written notice describing the
          dispute and the relief requested to {EMAIL} (or, if we are contacting you, we will use the email on
          your account). If the dispute is not resolved within sixty (60) days after the notice is received,
          either party may start arbitration as described below.
        </p>
        <p>
          <strong>Binding individual arbitration.</strong> Except as described below, any dispute, claim or
          controversy arising out of or relating to these Terms or the Service (including their formation,
          scope, validity or enforceability) will be resolved by final and binding arbitration administered by
          the American Arbitration Association (&quot;AAA&quot;) under its Consumer Arbitration Rules then in
          effect, before a single arbitrator. The Federal Arbitration Act governs the interpretation and
          enforcement of this section. Unless you and we agree otherwise, the arbitration will take place in the
          county where you live or by video conference. The arbitrator may award any individual relief that a
          court could award, but only to the individual party seeking relief and only to the extent needed to
          resolve that party&apos;s individual claim. Payment of arbitration fees will be governed by the AAA
          rules.
        </p>
        <p>
          <strong>Exceptions.</strong> Either party may (a) bring an individual claim in small-claims court if
          it qualifies and stays there, and (b) seek an injunction or other equitable relief in court to stop
          the actual or threatened infringement or misuse of intellectual property or unauthorized access to the
          Service.
        </p>
        <Conspicuous>
          Class action and jury trial waiver: you and {LEGAL.appName} each agree that any proceeding will be
          conducted only on an individual basis and not as a plaintiff or class member in any purported class,
          collective, consolidated or representative action. The arbitrator may not consolidate more than one
          person&apos;s claims. You and {LEGAL.appName} each waive the right to a trial by jury.
        </Conspicuous>
        <p>
          If the class action waiver is found unenforceable for a particular claim, that claim (and only that
          claim) will be severed and decided in court as described below, and the rest of this section will
          still apply.
        </p>
        <p>
          <strong>30-day right to opt out.</strong> You may opt out of this arbitration agreement by emailing{" "}
          {EMAIL} from the email address on your account within thirty (30) days after you first agree to these
          Terms, with the subject &quot;Arbitration opt-out&quot; and your name and username. Opting out does not
          affect any other part of these Terms.
        </p>
        <p>
          <strong>Time limit.</strong> To the fullest extent permitted by law, any claim arising out of or relating
          to these Terms or the Service must be filed within one (1) year after the claim arose; otherwise it is
          permanently barred.
        </p>
      </>
    ),
  },
  {
    id: "law",
    title: "Governing law and venue",
    body: (
      <p>
        These Terms and any dispute between you and us are governed by the laws of the Commonwealth of{" "}
        {LEGAL.governingState} and applicable U.S. federal law, without regard to conflict-of-law rules. For any
        claim not subject to arbitration (or if arbitration is found not to apply), you and we agree to the
        exclusive jurisdiction and venue of the state and federal courts located in the Commonwealth of{" "}
        {LEGAL.governingState}, and waive any objection to those courts based on inconvenient forum.
      </p>
    ),
  },
  {
    id: "apple",
    title: "Additional terms for the iOS app",
    body: (
      <>
        <p>If you downloaded the app from Apple&apos;s App Store, you and we also agree that:</p>
        <LegalList
          items={[
            "these Terms are between you and us only, not Apple, and we (not Apple) are solely responsible for the app and its content;",
            "your license to use the app is limited to use on Apple-branded products you own or control, as permitted by the App Store Terms of Service (Usage Rules), except that the app may also be accessed by other accounts associated with you through Family Sharing or volume purchasing;",
            "Apple has no obligation to provide maintenance or support for the app;",
            "if the app fails to conform to any applicable warranty, you may notify Apple and Apple will refund any purchase price you paid for the app (if any); to the maximum extent permitted by law, Apple has no other warranty obligation for the app;",
            "we, not Apple, are responsible for addressing any claims by you or any third party relating to the app, including product liability claims, claims that the app fails to conform to any legal or regulatory requirement, and claims under consumer-protection, privacy or similar laws;",
            "we, not Apple, are responsible for the investigation, defense, settlement and discharge of any third-party claim that the app or your use of it infringes that third party's intellectual property rights;",
            "you represent that you are not located in a country subject to a U.S. government embargo or designated as a “terrorist supporting” country, and that you are not on any U.S. government list of prohibited or restricted parties;",
            "you must comply with any applicable third-party terms (such as your wireless data service agreement) when using the app; and",
            "Apple and its subsidiaries are third-party beneficiaries of these Terms and, once you accept them, Apple will have the right (and will be deemed to have accepted the right) to enforce these Terms against you as a third-party beneficiary.",
          ]}
        />
      </>
    ),
  },
  {
    id: "changes",
    title: "Changes to these Terms",
    body: (
      <p>
        We may change these Terms from time to time. If we make material changes, we will let you know, for example
        by updating the date above, showing a notice in the app or on the website, or asking you to agree again.
        Changes take effect when posted unless we say otherwise. Changes will not apply to a dispute that arose
        before they were posted. By continuing to use the Service after changes take effect, you accept the revised
        Terms. If you do not agree, stop using the Service and delete your account.
      </p>
    ),
  },
  {
    id: "general",
    title: "General",
    body: (
      <>
        <p>
          These Terms (with the Privacy Policy and any additional terms we show you for a specific feature) are the
          entire agreement between you and us about the Service and replace any earlier agreements. If any part of
          these Terms is found unenforceable, that part will be limited or removed to the minimum extent necessary
          and the rest will remain in full effect. Our failure to enforce any provision is not a waiver of our
          right to do so later.
        </p>
        <p>
          You may not assign or transfer these Terms or your account without our prior written consent. We may assign
          or transfer these Terms, in whole or in part, without restriction, including to a company we form to
          operate the Service or in connection with a merger, acquisition or sale of assets. No agency, partnership,
          joint venture or employment relationship is created by these Terms.
        </p>
        <p>
          We are not liable for any delay or failure to perform caused by events beyond our reasonable control,
          including outages of internet, hosting or third-party services, natural disasters, war, labor disputes or
          government action.
        </p>
        <p>
          You agree that we may send you notices and other communications electronically (in the app, by email or on
          the website), and that these satisfy any legal requirement that communications be in writing. Section
          headings are for convenience only. &quot;Including&quot; means &quot;including without limitation.&quot;
        </p>
      </>
    ),
  },
  {
    id: "contact",
    title: "Contact us",
    body: (
      <p>
        {LEGAL.operatorName}, {LEGAL.governingState}, United States. Email: {EMAIL}.
      </p>
    ),
  },
];

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of Service"
      intro={
        <p>
          Welcome to {LEGAL.appName}. These Terms explain the rules for using our app and website, what you can
          expect from us, and what we expect from you. Please read them carefully.
        </p>
      }
      sections={sections}
    />
  );
}
