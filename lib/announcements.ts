import {
  announcementSignupCallout,
  asapWorkshopNews,
  kmanUpdates,
  pzCrosscreekNews,
  siteConfig,
  type CitationLink,
} from "./site-config";
import { addCalendarDays, denverDateString } from "./dates";

/** Undated general announcements move to the archive this many days after postedDate. */
export const ANNOUNCEMENT_ARCHIVE_DAYS = 30;

/** Maximum current announcements shown on the homepage. */
export const HOMEPAGE_ANNOUNCEMENT_LIMIT = 5;

export type SignupCallout = {
  text: string;
  linkLabel: string;
  href: string;
};

export type SiteAnnouncement = {
  id: string;
  title: string;
  /** Date the item was posted, YYYY-MM-DD. */
  postedDate: string;
  /**
   * Date new information was last added, YYYY-MM-DD. An updated item moves to
   * the top of the homepage list and its 30-day archive clock restarts.
   */
  updatedDate?: string;
  /** For meeting items: the event date; stays on the homepage through this day. */
  eventDate?: string;
  /** Inclusive end date for a multi-day meeting, YYYY-MM-DD. */
  eventEndDate?: string;
  paragraphs?: readonly string[];
  /** Optional position statement, shown after the main paragraphs. */
  stand?: {
    label: string;
    text: string;
  };
  /** Closing copy after a stand statement, such as how to comment. */
  closingParagraphs?: readonly string[];
  text?: string;
  sources: readonly CitationLink[];
  signupCallout?: SignupCallout;
  /**
   * Inclusive last America/Denver date the item should stay on the homepage.
   * Overrides the default event-date or 30-day rules.
   */
  expires?: string;
  /** If true, the item stays in the current list (and still counts toward the cap). */
  pinned?: boolean;
  /** Inclusive last date to show this item at the top; normal archiving still applies. */
  featuredThrough?: string;
};

/**
 * Dated announcements and short KMAN updates. Add new items here (or to
 * site-config for long-form articles) with a postedDate. Use eventDate for
 * meetings, expires or pinned to override the default archive rules.
 */
export const siteAnnouncements: SiteAnnouncement[] = [
  {
    id: "first-meeting-recap-2026-12-31",
    title: "Thank you for a great first meeting",
    postedDate: "2026-12-31",
    featuredThrough: "2027-01-04",
    text: "Thank you to everyone who joined the first Friends of Nampa Airport meeting on Wednesday, Dec. 30, at the AvCenter, where we discussed our goals: being a helpful partner to the City of Nampa and the Airport Commission, not a thorn in their side, and educating the community. We also discussed the proposed Braeburn Creek development and our plan to have a booth at the Warhawk Air Museum’s Warbird Roundup on Aug. 28–29, 2027. The ADS-B flight track map that attendees asked for is now available on our Documents page. Next is the City Council hearing on Monday, Jan. 4, where public hearings begin at 6:00 p.m. MST, and we hope everyone will come even if they won’t be speaking.",
    sources: [
      {
        label: "Documents page",
        href: "/documents#documents-braeburn-creek",
      },
      {
        label: "ADS-B flight track map",
        href: "/docs/braeburn-adsb-flight-tracks-2025-10-18.pdf",
      },
      {
        label: "Details for the Jan. 4 City Council hearing",
        href: "/#braeburn-creek-council-2027-01-04",
      },
    ],
  },
  {
    id: "braeburn-creek-council-2027-01-04",
    title:
      "Braeburn Creek goes to City Council on Monday, January 4: please show up and comment",
    postedDate: "2026-12-27",
    eventDate: "2027-01-04",
    paragraphs: [
      "The Nampa City Council is scheduled to hold a public hearing on Monday, January 4, 2027, on Braeburn Creek (ANN-00371-2026 and SPP-00184-2026), a proposal to annex and develop 487 single-family homes on about 138 acres at 0 Amity Avenue and 324 S. Happy Valley Road, near Nampa Municipal Airport. The Council hearing was continued from November 2, 2026, at the applicant’s request. The city’s list of upcoming public hearings shows the January 4 hearing. The Council meeting starts at 5:00 p.m. MST, and public hearings begin at 6:00 p.m. MST, in the Council Chambers at Nampa City Hall, 411 3rd Street South.",
      "Why it matters: the site is near the airport, and the Idaho Transportation Department Division of Aeronautics wrote that it lies underneath the flight path for aircraft landing on Runway 29. FAA Grant Assurance 21 asks the city, as the airport’s sponsor, to restrict land near the airport to uses compatible with normal airport operations. The FAA, ITD Aeronautics, AOPA, and the Idaho Aviation Association have all submitted letters about airport compatibility for this project, and they are posted on our documents page.",
      "We have heard that the applicant might ask for another continuance. The city has not posted any continuance, and the January 4 agenda is not out yet; regular Council agendas are typically posted by 5:00 p.m. on the Thursday before the meeting. Even if the hearing is continued, showing up and submitting written comments puts community concerns about airport compatibility on the official record.",
    ],
    stand: {
      label: "Where FoNA stands",
      text: "Friends of Nampa Airport supports growth that works with the airport, and we oppose land development that is not compatible with the Airport Specific Area Plan (ASAP).",
    },
    closingParagraphs: [
      "How to attend: come to the Council Chambers at Nampa City Hall, 411 3rd Street South, for the public hearings, which begin at 6:00 p.m. MST. Once the agenda is posted, you can sign up to speak in person with the microphone button on the city’s Public Meetings portal. Speakers are typically limited to three minutes. The meeting is also livestreamed on the city’s YouTube channel.",
      "How to comment in writing: the city’s Public Comment page says written comments for City Council can be submitted from the Public Meetings portal by clicking the comment bubble next to the meeting agenda, once the agenda has been posted, and that comments are accepted until 12:00 noon on the day of the meeting. Please name Braeburn Creek and the file numbers ANN-00371-2026 and SPP-00184-2026, and say in your own words why airport compatibility matters to you. Questions about public comment can go to the City Clerk’s Office at (208) 468-5415.",
      `Our first Friends of Nampa Airport meeting is this Wednesday, December 30, at 7:00 p.m. MST at the AvCenter, 103 Municipal Dr., Nampa, ID 83687. Braeburn Creek is one of the topics, and we will talk about how to prepare for January 4. Space is limited, so please RSVP to ${siteConfig.contactEmail} and let us know how many people will be coming with you.`,
    ],
    sources: [
      {
        label: "City upcoming public hearings",
        href: "https://www.cityofnampa.us/1433/Upcoming-Public-Hearings",
      },
      {
        label: "City Public Meetings portal (sign up to speak or comment)",
        href: "https://nampa.primegov.com/public/portal",
      },
      {
        label: "City public comment instructions",
        href: "https://www.cityofnampa.us/1616/Public-Comment",
      },
      {
        label: "Braeburn Creek letters and documents",
        href: "/documents",
      },
      {
        label: "FAA letter (Oct. 16, 2026)",
        href: "/docs/faa-helena-braeburn-2026-10-16.pdf",
      },
      {
        label: "ITD Aeronautics letter (Oct. 15, 2026)",
        href: "/docs/itd-aeronautics-braeburn-2026-10-15.pdf",
      },
      {
        label: "AOPA letter (Oct. 1, 2026)",
        href: "/docs/aopa-braeburn-2026-10-01.pdf",
      },
      {
        label: "Idaho Aviation Association letter (Nov. 2, 2026)",
        href: "/docs/iaa-braeburn-2026-11-02.pdf",
      },
      {
        label: "Meeting livestream",
        href: "https://www.youtube.com/@cityofnampapublicmeetings",
      },
    ],
    signupCallout: announcementSignupCallout,
  },
  {
    id: "first-meeting-2026-12-30",
    title: "First Friends of Nampa Airport meeting: Wednesday, December 30",
    postedDate: "2026-12-07",
    eventDate: "2026-12-30",
    paragraphs: [
      "Friends of Nampa Airport will hold its first public meeting on Wednesday, December 30, 2026, at 7:00 p.m. MST at the AvCenter, 103 Municipal Dr., Nampa, ID 83687.",
      "Topics will include the Braeburn Creek development, which goes to the Nampa City Council on January 4, and the Crosscreek project. Pilots, hangar tenants, airport users, and anyone who cares about the airport are welcome.",
      `Space is limited, so please RSVP to ${siteConfig.contactEmail} if you plan to attend, and let us know how many people will be coming with you.`,
    ],
    sources: [],
    signupCallout: announcementSignupCallout,
  },
  {
    id: pzCrosscreekNews.id,
    title: pzCrosscreekNews.title,
    postedDate: pzCrosscreekNews.postedDate,
    updatedDate: pzCrosscreekNews.updatedDate,
    paragraphs: pzCrosscreekNews.paragraphs,
    stand: pzCrosscreekNews.stand,
    closingParagraphs: pzCrosscreekNews.closingParagraphs,
    sources: pzCrosscreekNews.sources,
    signupCallout: pzCrosscreekNews.signupCallout,
  },
  {
    id: "aaron-bear-thanks",
    title: "Thank you, Aaron Bear",
    postedDate: "2026-11-21",
    text: "Friends of Nampa Airport thanks Aaron Bear for his service on the Nampa Airport Commission. The commission advises the City Council on the operation and maintenance of Nampa Municipal Airport, and we are grateful for his work on behalf of the airport and the community.",
    sources: [
      {
        label: "Nampa Airport Commission",
        href: "https://www.cityofnampa.us/97/Airport-Commission",
      },
    ],
  },
  {
    id: asapWorkshopNews.id,
    title: asapWorkshopNews.title,
    postedDate: "2026-11-17",
    eventDate: "2026-11-19",
    paragraphs: asapWorkshopNews.paragraphs,
    sources: asapWorkshopNews.sources,
    signupCallout: asapWorkshopNews.signupCallout,
  },
  {
    id: "new-airport-superintendent",
    title: "New airport superintendent",
    postedDate: "2026-10-08",
    text: kmanUpdates[0].text,
    sources: kmanUpdates[0].sources,
  },
  {
    id: "airport-annexation-rezone",
    title: "Annexation and rezone for future hangars",
    postedDate: "2026-09-08",
    text: kmanUpdates[1].text,
    sources: kmanUpdates[1].sources,
  },
  {
    id: "faa-grants",
    title: "Recent FAA grants",
    postedDate: "2026-03-17",
    text: kmanUpdates[2].text,
    sources: kmanUpdates[2].sources,
  },
  {
    id: "epa-settlement-comment",
    title: "EPA settlement public comment",
    postedDate: "2026-11-03",
    text: kmanUpdates[3].text,
    sources: kmanUpdates[3].sources,
  },
  {
    id: "amazon-drone-deliveries",
    title:
      "Amazon drone deliveries: City Council passes 182-day moratorium on new facilities",
    postedDate: "2026-11-23",
    updatedDate: "2026-12-22",
    text: kmanUpdates[5].text,
    sources: kmanUpdates[5].sources,
  },
];

/** First calendar date the item belongs in the archive (America/Denver). */
export function announcementArchiveOn(item: SiteAnnouncement): string {
  if (item.expires) {
    return addCalendarDays(item.expires, 1);
  }
  if (item.eventDate) {
    const lastDay = item.eventEndDate ?? item.eventDate;
    return addCalendarDays(lastDay, 1);
  }
  return addCalendarDays(
    item.updatedDate ?? item.postedDate,
    ANNOUNCEMENT_ARCHIVE_DAYS,
  );
}

export function isCurrentAnnouncement(
  item: SiteAnnouncement,
  now: Date = new Date(),
): boolean {
  if (item.pinned) {
    return true;
  }
  return denverDateString(now) < announcementArchiveOn(item);
}

function announcementSortDate(item: SiteAnnouncement): string {
  return item.updatedDate ?? item.eventDate ?? item.postedDate;
}

export function compareAnnouncementsNewestFirst(
  a: SiteAnnouncement,
  b: SiteAnnouncement,
): number {
  return (
    announcementSortDate(b).localeCompare(announcementSortDate(a)) ||
    b.postedDate.localeCompare(a.postedDate) ||
    a.id.localeCompare(b.id)
  );
}

function sortCurrentAnnouncements(
  items: SiteAnnouncement[],
  now: Date,
): SiteAnnouncement[] {
  const today = denverDateString(now);
  const featured = (item: SiteAnnouncement) =>
    Boolean(item.featuredThrough && today >= item.postedDate && today <= item.featuredThrough);
  return items.slice().sort((a, b) => {
    if (Boolean(a.pinned) !== Boolean(b.pinned)) {
      return a.pinned ? -1 : 1;
    }
    if (featured(a) !== featured(b)) {
      return featured(a) ? -1 : 1;
    }
    return compareAnnouncementsNewestFirst(a, b);
  });
}

export function currentAnnouncements(
  items: readonly SiteAnnouncement[] = siteAnnouncements,
  now: Date = new Date(),
  limit: number = HOMEPAGE_ANNOUNCEMENT_LIMIT,
): SiteAnnouncement[] {
  return sortCurrentAnnouncements(
    items.filter((item) => isCurrentAnnouncement(item, now)),
    now,
  ).slice(0, limit);
}

/** Current items that do not fit in the homepage cap. They are not archived. */
export function overflowCurrentAnnouncements(
  items: readonly SiteAnnouncement[] = siteAnnouncements,
  now: Date = new Date(),
  limit: number = HOMEPAGE_ANNOUNCEMENT_LIMIT,
): SiteAnnouncement[] {
  return sortCurrentAnnouncements(
    items.filter((item) => isCurrentAnnouncement(item, now)),
    now,
  ).slice(limit);
}

export function archivedAnnouncements(
  items: readonly SiteAnnouncement[] = siteAnnouncements,
  now: Date = new Date(),
): SiteAnnouncement[] {
  return items
    .filter((item) => !isCurrentAnnouncement(item, now))
    .sort(compareAnnouncementsNewestFirst);
}

export function archivedAnnouncementIds(
  items: readonly SiteAnnouncement[] = siteAnnouncements,
  now: Date = new Date(),
): string[] {
  return archivedAnnouncements(items, now).map((item) => item.id);
}
