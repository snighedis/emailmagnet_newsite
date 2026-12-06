import { LocaleLink } from "@/i18n/locale-link";

/**
 * English Privacy Policy, moved verbatim from the page JSX. The English version is the
 * one in force; the Italian module is a translation pending legal review.
 */
export const privacy = {
  meta: {
    title: "Privacy Policy – Dentoku Dev",
    description:
      "How Dentoku Dev processes personal data under Regulation (EU) 2016/679 (GDPR) and the Italian Privacy Code (D.Lgs. 196/2003 as amended by D.Lgs. 101/2018).",
  },
  title: "Privacy Policy",
};

export function PrivacyBody() {
  return (
    <>
      <p className="mt-6 leading-8 text-stone-600">
        Last updated: December 6, 2026. This Privacy Policy describes how Dentoku Dev (&quot;we&quot;,
        &quot;us&quot;, or &quot;our&quot;) processes personal data when you visit dentokudev.com, purchase or
        use EmailMagnet, or engage us for digital consulting services. It is issued pursuant to
        Art. 13 of Regulation (EU) 2016/679 (&quot;GDPR&quot;) and the Italian Personal Data Protection
        Code (D.Lgs. 196/2003, as amended by D.Lgs. 101/2018).
      </p>

      {/* 1. Data Controller */}
      <h2 className="mt-12 text-2xl font-semibold text-stone-950">1. Data Controller</h2>
      <p className="mt-3 leading-8 text-stone-600">
        The data controller is Dentoku Dev (Nicola Orlandi, sole trader / ditta individuale),
        Via Bullona 8, 20154 Milano, Italy, P.IVA IT13625480960.
      </p>
      <p className="mt-3 leading-8 text-stone-600">
        Contact for data protection matters:{" "}
        <a href="mailto:support@dentokudev.com" className="underline underline-offset-2">
          support@dentokudev.com
        </a>
        . A designated Data Protection Officer is not mandatory for our current processing
        activities; we handle all privacy requests directly.
      </p>

      {/* 2. Categories of Personal Data */}
      <h2 className="mt-12 text-2xl font-semibold text-stone-950">2. Personal Data We Process</h2>
      <p className="mt-3 leading-8 text-stone-600">
        Depending on how you interact with us, we may process the following categories of
        personal data:
      </p>
      <ul className="mt-4 list-disc pl-6 space-y-2 leading-8 text-stone-600">
        <li>
          <strong>Identity and contact data</strong>: name, email address, telephone number
          (if you write to us on WhatsApp), and (for consulting clients) company name, VAT
          number, billing address.
        </li>
        <li>
          <strong>Transactional data</strong>: purchase records, licence keys, and invoices
          related to EmailMagnet PRO or consulting engagements.
        </li>
        <li>
          <strong>Payment data</strong>: processed by Stripe, Inc. (EmailMagnet PRO) and
          Gumroad, Inc. (ClickPilotAI) on our behalf; we do not store full card numbers or
          bank account details.
        </li>
        <li>
          <strong>Support and communications data</strong>: emails, messages, and attachments
          exchanged with our support address.
        </li>
        <li>
          <strong>Technical and usage data</strong>: IP address, browser type, referral URL,
          and server access logs collected automatically when you visit our website.
        </li>
        <li>
          <strong>Cookies and tracking data</strong>: as described in Section 7 below.
        </li>
      </ul>
      <p className="mt-4 leading-8 text-stone-600">
        We do not intentionally collect special-category data (Art. 9 GDPR) or data concerning
        criminal convictions. We do not knowingly process personal data of persons under 16
        years of age; if you believe a minor has submitted data to us, contact us for prompt
        deletion.
      </p>

      {/* 3. Purposes and Legal Bases */}
      <h2 className="mt-12 text-2xl font-semibold text-stone-950">
        3. Purposes and Legal Bases
      </h2>
      <p className="mt-3 leading-8 text-stone-600">
        We process personal data only where a legal basis under Art. 6 GDPR applies:
      </p>

      <div className="mt-6 space-y-6">
        <div>
          <p className="font-semibold text-stone-900">
            a) Performance of a contract (Art. 6(1)(b) GDPR)
          </p>
          <p className="mt-1 leading-8 text-stone-600">
            Processing your name, email, and billing information to deliver EmailMagnet PRO
            access, issue invoices, and fulfil digital consulting engagements you have
            requested. Without this data the service cannot be provided.
          </p>
        </div>
        <div>
          <p className="font-semibold text-stone-900">
            b) Compliance with a legal obligation (Art. 6(1)(c) GDPR)
          </p>
          <p className="mt-1 leading-8 text-stone-600">
            Retaining billing records and invoices as required by Italian tax and accounting
            law (D.P.R. 633/1972 on VAT; D.P.R. 600/1973 on income tax), for a period of ten
            years from the date of each document.
          </p>
        </div>
        <div>
          <p className="font-semibold text-stone-900">
            c) Legitimate interests (Art. 6(1)(f) GDPR)
          </p>
          <p className="mt-1 leading-8 text-stone-600">
            Operating, securing, and improving our website and services; detecting and
            preventing fraud and abuse; maintaining server access logs for security and
            forensic purposes (retained for up to 90 days); and sending transactional
            communications about your existing purchases. Our legitimate interests are balanced
            against your rights; you may object as described in Section 8.
          </p>
        </div>
        <div>
          <p className="font-semibold text-stone-900">d) Consent (Art. 6(1)(a) GDPR)</p>
          <p className="mt-1 leading-8 text-stone-600">
            Where we send optional marketing communications or deploy non-essential cookies, we
            do so only on the basis of your freely given, specific, and informed consent, which
            you may withdraw at any time without affecting prior processing.
          </p>
        </div>
      </div>

      {/* 4. Third-Party Processors */}
      <h2 className="mt-12 text-2xl font-semibold text-stone-950">
        4. Sub-Processors and Data Sharing
      </h2>
      <p className="mt-3 leading-8 text-stone-600">
        We do not sell, rent, or trade personal data. We engage the following categories of
        processors under written data-processing agreements:
      </p>
      <ul className="mt-4 list-disc pl-6 space-y-2 leading-8 text-stone-600">
        <li>
          <strong>Payment processing</strong>: Stripe, Inc. (USA) for EmailMagnet PRO;
          Gumroad, Inc. (USA) for ClickPilotAI. Both process billing and payment data under
          their own privacy policies and the SCCs they have adopted as processors.
        </li>
        <li>
          <strong>Cloud hosting and CDN</strong>: Vercel Inc. (USA); hosts the website and
          API under SCCs.
        </li>
        <li>
          <strong>Analytics</strong>: Google LLC (Google Analytics 4, USA); website usage
          statistics, transferred under the EU-U.S. Data Privacy Framework. Google Analytics 4
          does not log or store IP addresses.
        </li>
        <li>
          <strong>Email delivery</strong>: transactional email sent via a provider under a
          DPA; used only for licence delivery, support replies, and mandatory service notices.
        </li>
        <li>
          <strong>Newsletter &amp; email marketing</strong>: Loops, Inc. (USA); stores the email
          address you submit through our newsletter and lead-magnet forms to send guides and
          product updates, on the basis of your consent. Processed under SCCs; you can
          unsubscribe at any time via the link in every email.
        </li>
      </ul>
      <p className="mt-4 leading-8 text-stone-600">
        If you choose to write to us on WhatsApp, your messages and telephone number travel
        through the WhatsApp service of WhatsApp Ireland Limited, which processes them under its
        own terms and privacy policy, including any transfers outside the EU. We use them only to
        reply to you and, if we work together, to run the project.
      </p>
      <p className="mt-4 leading-8 text-stone-600">
        We may also disclose data to public authorities when required by law, court order, or
        to protect our legal rights.
      </p>

      {/* 5. International Transfers */}
      <h2 className="mt-12 text-2xl font-semibold text-stone-950">5. International Transfers</h2>
      <p className="mt-3 leading-8 text-stone-600">
        Some sub-processors listed above are established in the United States, which does not
        benefit from an adequacy decision for all transfer scenarios. Transfers are covered by
        the Standard Contractual Clauses adopted by the European Commission (Decision 2021/914)
        and, where applicable, by the EU–U.S. Data Privacy Framework. You may request copies
        of the applicable transfer safeguards by writing to{" "}
        <a href="mailto:support@dentokudev.com" className="underline underline-offset-2">
          support@dentokudev.com
        </a>
        .
      </p>

      {/* 6. Retention */}
      <h2 className="mt-12 text-2xl font-semibold text-stone-950">6. Retention Periods</h2>
      <div className="mt-4 space-y-3 leading-8 text-stone-600">
        <p>
          <strong>Purchase and billing records</strong>: 10 years from the date of the
          transaction, as required by Italian fiscal law.
        </p>
        <p>
          <strong>Support correspondence</strong> (email and WhatsApp messages): retained until the support case is closed
          and for a further 2 years for quality assurance; deleted thereafter unless a legal
          claim is pending.
        </p>
        <p>
          <strong>Marketing consent records</strong>: until you withdraw consent, plus 1 year
          to demonstrate the consent was valid.
        </p>
        <p>
          <strong>Website server logs</strong>: up to 90 days, then automatically purged.
        </p>
        <p>
          <strong>Consulting engagement records</strong>: 5 years from project completion,
          unless a longer retention is necessary for legal disputes or contractual guarantees.
        </p>
      </div>

      {/* 7. Cookies */}
      <h2 className="mt-12 text-2xl font-semibold text-stone-950">7. Cookies and Tracking</h2>
      <p className="mt-3 leading-8 text-stone-600">
        We use strictly necessary cookies to operate the website (session management,
        security). With your consent, we also deploy analytics cookies (Google Analytics 4)
        to understand aggregate traffic patterns and, only if you enable Marketing cookies, Google
        Ads tags that measure conversions from our advertising campaigns. We do not use profiling
        cookies for any purpose other than this conversion measurement. You can manage or withdraw cookie consent at any time through the cookie
        banner or your browser settings. For detailed information see our{" "}
        <LocaleLink href="/cookies" className="underline underline-offset-2">
          Cookie Policy
        </LocaleLink>
        .
      </p>

      {/* 8. Your Rights */}
      <h2 className="mt-12 text-2xl font-semibold text-stone-950">8. Your Rights</h2>
      <p className="mt-3 leading-8 text-stone-600">
        Under the GDPR (Arts. 15–22) and, for Italian residents, the Italian Privacy Code, you
        have the following rights with respect to your personal data:
      </p>
      <ul className="mt-4 list-disc pl-6 space-y-2 leading-8 text-stone-600">
        <li>
          <strong>Right of access (Art. 15)</strong>: obtain confirmation of whether we
          process your data and receive a copy.
        </li>
        <li>
          <strong>Right to rectification (Art. 16)</strong>: request correction of inaccurate
          or incomplete data.
        </li>
        <li>
          <strong>Right to erasure / "right to be forgotten" (Art. 17)</strong>: request
          deletion of your data where no legitimate retention basis remains.
        </li>
        <li>
          <strong>Right to restriction (Art. 18)</strong>: request that processing be
          restricted in certain circumstances.
        </li>
        <li>
          <strong>Right to data portability (Art. 20)</strong>: receive your data in a
          structured, machine-readable format where processing is based on consent or
          contract.
        </li>
        <li>
          <strong>Right to object (Art. 21)</strong>: object to processing based on
          legitimate interests or to direct marketing at any time.
        </li>
        <li>
          <strong>Right to withdraw consent (Art. 7(3))</strong>: where processing is based
          on consent, withdraw it at any time without affecting the lawfulness of prior
          processing.
        </li>
        <li>
          <strong>Rights related to automated decision-making (Art. 22)</strong>: we do not
          make decisions with significant legal or similarly significant effects based solely
          on automated processing.
        </li>
      </ul>
      <p className="mt-4 leading-8 text-stone-600">
        To exercise any of the above rights, email{" "}
        <a href="mailto:support@dentokudev.com" className="underline underline-offset-2">
          support@dentokudev.com
        </a>{" "}
        with sufficient detail to identify your request. We will respond within 30 days
        (extendable by a further 60 days for complex requests, with notice). We do not charge
        a fee for reasonable requests.
      </p>
      <p className="mt-4 leading-8 text-stone-600">
        If you believe your rights have not been upheld, you have the right to lodge a
        complaint with the Italian supervisory authority, the{" "}
        <strong>Garante per la protezione dei dati personali</strong>, Piazza di Monte Citorio
        121, 00186 Roma, tel. +39 06 696771,{" "}
        <a
          href="https://www.garanteprivacy.it"
          target="_blank"
          rel="noopener noreferrer"
          className="underline underline-offset-2"
        >
          garanteprivacy.it
        </a>
        . You may also file a complaint with the supervisory authority of your country of
        residence within the EU.
      </p>

      {/* 9. Security */}
      <h2 className="mt-12 text-2xl font-semibold text-stone-950">9. Security Measures</h2>
      <p className="mt-3 leading-8 text-stone-600">
        We implement appropriate technical and organisational measures pursuant to Art. 32
        GDPR, including HTTPS/TLS in transit, access controls, and regular review of
        processing activities. In the event of a personal data breach that is likely to result
        in a high risk to your rights and freedoms, we will notify you without undue delay as
        required by Art. 34 GDPR.
      </p>

      {/* 10. Changes */}
      <h2 className="mt-12 text-2xl font-semibold text-stone-950">
        10. Changes to This Policy
      </h2>
      <p className="mt-3 leading-8 text-stone-600">
        We may revise this policy to reflect changes in our processing activities, applicable
        law, or supervisory guidance. Material changes will be notified by email to active
        users or by a notice on this page at least 30 days before taking effect. The{" "}
        <strong>Last updated</strong> date at the top of this page indicates the version
        currently in force.
      </p>

      {/* 11. EmailMagnet Browser Extension */}
      <h2 className="mt-12 text-2xl font-semibold text-stone-950">
        11. EmailMagnet Browser Extension
      </h2>
      <p className="mt-3 leading-8 text-stone-600">
        This section describes how the EmailMagnet browser extension (&quot;the
        extension&quot;) handles data, in addition to the general practices above.
      </p>
      <div className="mt-4 space-y-3 leading-8 text-stone-600">
        <p>
          <strong>Single purpose.</strong> The extension has one purpose: to detect and extract
          publicly visible email addresses from web pages you choose to scan.
        </p>
        <p>
          <strong>What the extension accesses.</strong>{" "}
          When you click to scan a page, or run the automation feature over a list of URLs you
          provide, the extension reads that page&apos;s content solely to identify email
          addresses. Apart from the Contact page lookup described below, it does not read pages
          you do not actively scan, and it does not monitor your general browsing.
        </p>
        <p>
          <strong>Contact page lookup.</strong>{" "}
          When a page you scan shows 0 to 2 email addresses, the extension reads the Contact page
          of the same site by itself to look for more. It reads only pages on that same site, at
          most 2 of them, requests them without cookies, and does so at most once every 24 hours
          for the same page. Those pages are processed locally in your browser solely to identify
          email addresses, and nothing from them is sent to us or to anyone else.
        </p>
        <p>
          <strong>Whole-site search.</strong>{" "}
          Only when you start it (with PRO, or the one free search), the extension reads up to 20
          pages of the same site in the same way: only that site, without cookies, processed
          locally in your browser, with nothing sent to us or to anyone else.
        </p>
        <p>
          <strong>Data collected and where it goes.</strong>
        </p>
      </div>
      <ul className="mt-4 list-disc pl-6 space-y-2 leading-8 text-stone-600">
        <li>
          Extracted email addresses and the URL of the page they were found on are stored only
          in your browser (
          <code className="rounded-md bg-stone-100 px-1.5 py-0.5 text-[0.95em] text-stone-800">
            chrome.storage
          </code>
          ). They are never sent to us or to anyone else. The Autosave setting decides whether
          results from the pages you visit are kept in your browser&apos;s history or only the
          current page is kept.
        </li>
        <li>
          On the free plan, the extension also stores in your browser the sites you copied or
          exported from today, so that it can apply the daily limit, and the addresses found on a
          Contact page that it shows masked, as a preview. It also remembers the pages it has
          already run the Contact page lookup for, so that the lookup runs at most once every 24
          hours. None of this is ever sent to us or to anyone else.
        </li>
        <li>
          Your PRO activation token is sent to our backend to validate your licence and to
          process payment via Stripe, Inc.
        </li>
      </ul>
      <div className="mt-4 space-y-3 leading-8 text-stone-600">
        <p>
          <strong>Anonymous usage statistics.</strong>{" "}
          To understand how the extension is used and where people get stuck, EmailMagnet sends
          anonymous usage events to our own backend (hosted by Vercel Inc., USA). An event
          records only which action occurred (for example that the extension was installed, that
          the popup was opened, that a scan found results, or that the upgrade page was viewed),
          together with the extension version, your browser&apos;s interface language, and a
          random identifier generated at installation. That identifier is not derived from you
          or your device and is used solely to count distinct installations. When a scan finds no
          addresses, the event can also say what kind of page it was, worked out inside your
          browser and chosen from a short fixed list: a social network, a search results page, a
          map, a webmail inbox, a page with only a contact form, a nearly empty page, or a website
          page with or without a link to its contact page. These events never
          include page URLs, extracted email addresses, page content, or any personal data. We
          use no third-party analytics services, and we neither sell nor share this data.
        </p>
        <p>
          You can turn usage statistics off at any time in the extension&apos;s Settings, under{" "}
          <strong>Privacy</strong>. When you do, nothing further is sent and any events still
          waiting to be sent are discarded.
        </p>
        <p>
          <strong>Uninstall survey.</strong>{" "}
          When you remove EmailMagnet, Chrome opens a short
          optional survey hosted on Google Forms. It asks why you removed the extension, and the
          extension&apos;s version number is filled in automatically so we know which release your
          answer refers to. Nothing else about you or your browser is included. If you choose to
          leave your email address, we use it only to contact you about a short feedback call and
          to send the free licence offered in the survey. We do not use it for marketing and we do
          not share it. You can ask us to delete it at any time by writing to{" "}
          <a href="mailto:support@dentokudev.com" className="underline underline-offset-2">
            support@dentokudev.com
          </a>
          .
        </p>
        <p>
          <strong>What the extension does NOT do.</strong> It does not collect your browsing
          history beyond the pages you actively scan; it does not capture keystrokes,
          passwords, form inputs, or page content unrelated to email detection; it contains no
          third-party advertising or analytics trackers and loads no remote code; the only usage
          data collected is the anonymous, first-party statistics described above.
        </p>
        <p>
          <strong>Limited use.</strong> Data handled by the extension is used only to provide
          the email-extraction feature to you. We do not sell it, do not use it for
          advertising, and do not transfer it to third parties other than the service providers
          strictly necessary to operate the feature (hosting and transactional email delivery),
          which act as our processors.
        </p>
        <p>
          <strong>Data you extract about third parties.</strong> Email addresses you extract
          belong to third parties. You are the controller of how you subsequently use them and
          are responsible for complying with applicable law (including the GDPR and anti-spam
          legislation such as the CAN-SPAM Act) when contacting them.
        </p>
        <p>
          <strong>Retention and deletion.</strong>{" "}
          Stored results can be cleared at any time from within the extension.
          Uninstalling the extension removes all of them, together with the other data it keeps
          in your browser.
        </p>
        <p>
          <strong>Permissions.</strong> The extension requests access to the active tab and
          scripting to scan the current page on demand; access to our backend domain to
          validate your licence, complete a purchase and receive the anonymous usage
          statistics described above (extracted addresses are never sent to it); and, only if
          you start the automation feature, optional access to the sites in your list.
        </p>
      </div>

      {/* 12. ClickPilot AI Browser Extension */}
      <h2 className="mt-12 text-2xl font-semibold text-stone-950">
        12. ClickPilot AI Browser Extension
      </h2>
      <p className="mt-3 leading-8 text-stone-600">
        This section describes how the ClickPilot AI browser extension handles data. Its data
        flow is different from EmailMagnet&apos;s, because the text you process never reaches us.
      </p>
      <div className="mt-4 space-y-3 leading-8 text-stone-600">
        <p>
          <strong>What it does.</strong> ClickPilot AI is an artificial intelligence system that
          works inside text fields in your browser: it can fix, rewrite, summarize, translate,
          and run custom shortcuts on text you select.
        </p>
        <p>
          <strong>Where your text goes.</strong>{" "}
          The extension uses your own OpenAI API key (BYOK). When you run an action, the selected
          text is sent from your browser directly to OpenAI, under your own OpenAI account and
          your own agreement with OpenAI, L.L.C. It does not pass through our servers and we
          never receive, store, or process it. For that data flow you are the one who decides
          what is sent, and OpenAI acts under its own terms and privacy policy, not as our
          processor.
        </p>
        <p>
          <strong>What we do receive.</strong> Your PRO licence purchase is processed by Gumroad,
          Inc. and we hold the resulting purchase and licence records, as described in Sections 2
          and 4 above. Your OpenAI API key is stored locally in your browser and is never
          transmitted to us.
        </p>
        <p>
          <strong>AI transparency.</strong> Outputs are generated by an artificial intelligence
          system and may be inaccurate, incomplete, or biased. Review and edit them before you
          send or publish anything. They do not constitute professional, legal, or binding
          advice, and the extension does not make automated decisions producing legal or
          similarly significant effects about you (Art. 22 GDPR).
        </p>
        <p>
          <strong>Your responsibility for what you process.</strong>{" "}
          If you use the extension on text that contains other people&apos;s personal data, you
          decide to send that data to OpenAI under your own account, and you are responsible for
          having a lawful basis to do so.
        </p>
      </div>

      {/* 13. Contact */}
      <h2 className="mt-12 text-2xl font-semibold text-stone-950">13. Contact</h2>
      <p className="mt-3 leading-8 text-stone-600">
        All privacy-related requests, complaints, and questions:{" "}
        <a href="mailto:support@dentokudev.com" className="underline underline-offset-2">
          support@dentokudev.com
        </a>
        . We aim to acknowledge requests within 5 business days.
      </p>
    </>
  );
}
