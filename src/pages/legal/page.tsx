import type { ReactNode } from "react";
import { EMAIL, EMAIL_HREF, PHONE_DISPLAY, PHONE_HREF } from "@/lib/contact";

/* Footer legal pages: /privacy-policy, /terms-of-use, /accessibility.
   A dark band up top because the header is white-on-transparent until the
   page scrolls (see NotFound for the same reason). */

function Shell({ title, children }: { title: string; children: ReactNode }) {
  return (
    <>
      <section className="w-full bg-foreground-950 pt-40 pb-16 md:pt-48 md:pb-20">
        <div className="max-w-3xl mx-auto px-6">
          <h1 className="font-heading text-4xl md:text-6xl text-white font-medium leading-tight">{title}</h1>
          <p className="mt-4 text-white/60 text-sm">Last updated December 2026</p>
        </div>
      </section>
      <section className="w-full bg-background-50 py-16 md:py-20">
        <div className="max-w-3xl mx-auto px-6 space-y-5 text-foreground-700 leading-relaxed [&_h2]:font-heading [&_h2]:text-2xl [&_h2]:text-foreground-950 [&_h2]:pt-4 [&_a]:underline">
          {children}
          <p>
            Stefanie Pollack, Compass · <a href={EMAIL_HREF}>{EMAIL}</a> · <a href={PHONE_HREF}>{PHONE_DISPLAY}</a>
          </p>
        </div>
      </section>
    </>
  );
}

export function PrivacyPolicy() {
  return (
    <Shell title="Privacy Policy">
      <p>This policy explains what information Stefanie Pollack collects through this website and how it is used.</p>
      <h2>Information you give us</h2>
      <p>
        When you fill in a contact, home value, consultation or event form, we collect the details you enter, such as your name,
        email, phone number, address and message. We use them only to reply to you, provide the real estate services you ask
        about, and send updates you have requested.
      </p>
      <h2>Information collected automatically</h2>
      <p>
        This site and its service providers may record basic technical information such as browser type, pages visited and
        approximate location, using cookies and similar tools, to understand how the site is used. You can block or delete
        cookies in your browser settings.
      </p>
      <h2>Sharing</h2>
      <p>
        We do not sell your personal information. We may share it with Compass and with service providers who help run the site
        or serve you, or when required by law.
      </p>
      <h2>Your choices</h2>
      <p>
        You can ask us to update or delete your information, or unsubscribe from emails at any time. California residents may
        have additional rights under the California Consumer Privacy Act.
      </p>
    </Shell>
  );
}

export function TermsOfUse() {
  return (
    <Shell title="Terms of Use">
      <p>By using this website you agree to these terms.</p>
      <h2>Information on this site</h2>
      <p>
        Listing, market and neighborhood information is for general information only. It is deemed reliable but not guaranteed
        and may change without notice. Please verify any detail that matters to your decision.
      </p>
      <h2>No professional advice</h2>
      <p>Nothing on this site is legal, tax or financial advice. Please consult a qualified professional.</p>
      <h2>Content and links</h2>
      <p>
        The text, photos and design on this site may not be reused commercially without permission. Links to other websites are
        provided for convenience; we are not responsible for their content.
      </p>
      <h2>Fair housing</h2>
      <p>We are committed to the letter and spirit of the federal Fair Housing Act and equal opportunity in housing.</p>
    </Shell>
  );
}

export function Accessibility() {
  return (
    <Shell title="Accessibility">
      <p>
        We want everyone to be able to use this website, including people who use assistive technology. We aim to follow the Web
        Content Accessibility Guidelines (WCAG) 2.1, Level AA, and keep improving the site as we update it.
      </p>
      <h2>Need help or found a problem?</h2>
      <p>
        If any part of this site is hard to use, please let us know. We will help you get the information another way and work
        to fix the issue.
      </p>
    </Shell>
  );
}
