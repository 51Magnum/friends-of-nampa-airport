import { describe, expect, it } from "vitest";
import {
  SITE_DOMAIN,
  SITE_ORIGIN,
  announcementSignupCallout,
  asapWorkshopNews,
  isUnresolvedPlaceholder,
  officialLinks,
  pzCrosscreekNews,
  siteConfig,
} from "./site-config";

describe("siteConfig domain", () => {
  it("uses the registered group domain and www origin", () => {
    expect(siteConfig.domain).toBe("friendsofnampaairport.org");
    expect(siteConfig.domain).toBe(SITE_DOMAIN);
    expect(siteConfig.siteOrigin).toBe("https://www.friendsofnampaairport.org");
    expect(siteConfig.siteOrigin).toBe(SITE_ORIGIN);
    expect(isUnresolvedPlaceholder(siteConfig.domain)).toBe(false);
  });
});

describe("siteConfig placeholders", () => {
  it("uses the live group contact email", () => {
    expect(isUnresolvedPlaceholder(siteConfig.contactEmail)).toBe(false);
    expect(siteConfig.contactEmail).toBe(`info@${SITE_DOMAIN}`);
  });

  it("sets the first meeting date, time, and venue", () => {
    expect(siteConfig.firstMeeting.date).toBe("Wednesday, December 30, 2026");
    expect(siteConfig.firstMeeting.time).toBe("7:00 p.m. MST");
    expect(isUnresolvedPlaceholder(siteConfig.firstMeeting.venue)).toBe(false);
    expect(siteConfig.firstMeeting.venue).toBe(
      "AvCenter, 103 Municipal Dr., Nampa, ID 83687",
    );
  });

  it("uses the live MailerLite embedded signup form", () => {
    expect(siteConfig.mailerLiteSignup.accountId).toBe("2793534");
    expect(siteConfig.mailerLiteSignup.formId).toBe("204042873156404617");
    expect(siteConfig.mailerLiteSignup.formSlug).toBe("7X2Z1t");
    expect(siteConfig.mailerLiteSignup.scriptSrc).toBe(
      "https://assets.mailerlite.com/js/universal.js",
    );
    expect(isUnresolvedPlaceholder(siteConfig.mailerLiteSignup.formSlug)).toBe(
      false,
    );
  });

  it("uses a group contact address pattern, not a personal name", () => {
    expect(siteConfig.contactEmail.toLowerCase()).not.toMatch(/shane/);
  });
});

describe("officialLinks", () => {
  it("lists only https official sources with expected hosts", () => {
    const hrefs = officialLinks.map((link) => link.href);

    expect(hrefs).toEqual([
      "https://www.cityofnampa.us/116/Airport-Division",
      "https://www.cityofnampa.us/97/Airport-Commission",
      "https://www.cityofnampa.us/383/City-Wait-List",
      "https://www.faa.gov/airports",
      "https://www.aopa.org/advocacy/airports-and-airspace/airport-advocacy/asn/asnairportsearch",
    ]);

    for (const href of hrefs) {
      expect(href.startsWith("https://")).toBe(true);
    }
  });
});

describe("asapWorkshopNews", () => {
  it("points to the official City agenda and livestream", () => {
    expect(asapWorkshopNews.title).toMatch(/draft Airport Specific Area Plan/i);
    expect(asapWorkshopNews.paragraphs.join(" ")).toMatch(/8:00 a\.m\. MST/);
    expect(asapWorkshopNews.paragraphs.join(" ")).toMatch(
      /does not include a public-comment item/,
    );
    expect(asapWorkshopNews.paragraphs.join(" ").toLowerCase()).not.toMatch(
      /shane/,
    );
    expect(asapWorkshopNews.sources.map((source) => source.href)).toEqual([
      "https://nampa.primegov.com/Portal/Meeting?meetingTemplateId=10318",
      "https://www.youtube.com/@cityofnampapublicmeetings",
    ]);
    expect(asapWorkshopNews.signupCallout.text).toMatch(
      /help spread the word and encourage others to sign up/,
    );
    expect(asapWorkshopNews.signupCallout).toEqual(announcementSignupCallout);
    expect(asapWorkshopNews.signupCallout.href).toBe("#signup");
    expect(asapWorkshopNews.signupCallout.linkLabel).toBe(
      "Sign up for updates",
    );
    expect(asapWorkshopNews.postedDate).toBe("2026-11-17");
    expect(asapWorkshopNews.eventDate).toBe("2026-11-19");
  });
});

describe("pzCrosscreekNews", () => {
  it("states the Nov. 24 recommendation and next-step facts", () => {
    const body = [
      ...pzCrosscreekNews.paragraphs,
      ...pzCrosscreekNews.closingParagraphs,
    ].join(" ");

    expect(pzCrosscreekNews.id).toBe("pz-crosscreek");
    expect(pzCrosscreekNews.title).toMatch(/Crosscreek/);
    expect(pzCrosscreekNews.title).toMatch(/7–1/);
    expect(pzCrosscreekNews.title).toMatch(/denial/i);
    expect(body).toMatch(/November 24, 2026/);
    expect(body).toMatch(/ANN-00373-2026/);
    expect(body).toMatch(/7–1/);
    expect(body).toMatch(/recommended denial/);
    expect(body).toMatch(/City Council makes the final decision/);
    expect(body).toMatch(/February 16, 2027/);
    expect(body).toMatch(/not official until published/);
    expect(body).not.toMatch(/12:00 noon MST on Tuesday, November 24/);
    expect(body).not.toMatch(/pzall@cityofnampa\.us/);
    expect(body.toLowerCase()).not.toMatch(/shane/);
    expect(body.toLowerCase()).not.toMatch(/mueller/);
    expect(body.toLowerCase()).not.toMatch(/watkins/);
    expect(pzCrosscreekNews.sources.map((source) => source.href)).toEqual([
      "https://www.youtube.com/watch?v=ts1xKNIvMJU",
      "https://nampa.primegov.com/Portal/Meeting?meetingTemplateId=10512",
      "https://www.cityofnampa.us/1433/Upcoming-Public-Hearings",
      "https://boisebuilds.com/nampa/tbd-victory-rd-ann-00373-2026",
      "/docs/faa-helena-crosscreek-2026-11-13.pdf",
      "/docs/itd-aeronautics-crosscreek-2026-11-20.pdf",
    ]);
    expect(body).toMatch(/November 20, 2026/);
    expect(body).toMatch(/findings listed in the staff report/);
    expect(pzCrosscreekNews.stand.label).toBe("Where FoNA stands");
    expect(pzCrosscreekNews.stand.text).toBe(
      "Friends of Nampa Airport supports growth that works with the airport, and we oppose land development that is not compatible with the Airport Specific Area Plan (ASAP).",
    );
    expect(pzCrosscreekNews.signupCallout).toEqual(announcementSignupCallout);
    expect(pzCrosscreekNews.postedDate).toBe("2026-11-25");
    expect(pzCrosscreekNews.updatedDate).toBe("2026-12-14");
    expect("eventDate" in pzCrosscreekNews).toBe(false);
  });
});
