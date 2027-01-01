import { describe, expect, it } from "vitest";
import {
  ANNOUNCEMENT_ARCHIVE_DAYS,
  HOMEPAGE_ANNOUNCEMENT_LIMIT,
  announcementArchiveOn,
  archivedAnnouncementIds,
  archivedAnnouncements,
  currentAnnouncements,
  isCurrentAnnouncement,
  overflowCurrentAnnouncements,
  siteAnnouncements,
  type SiteAnnouncement,
} from "./announcements";

function atDenver(isoLocal: string): Date {
  return new Date(`${isoLocal}-07:00`);
}

function idsOn(isoLocal: string): string[] {
  return currentAnnouncements(
    announcementsBeforeBraeburnPush,
    atDenver(isoLocal),
  ).map(
    (item) => item.id,
  );
}

const sample: SiteAnnouncement[] = [
  {
    id: "meeting",
    title: "Meeting",
    postedDate: "2026-11-10",
    eventDate: "2026-11-24",
    text: "A meeting.",
    sources: [{ label: "Source", href: "https://example.com/meeting" }],
  },
  {
    id: "general",
    title: "General",
    postedDate: "2026-11-03",
    text: "A general update.",
    sources: [{ label: "Source", href: "https://example.com/general" }],
  },
  {
    id: "expired-override",
    title: "Expires early",
    postedDate: "2026-11-20",
    expires: "2026-11-21",
    text: "Forced expiry.",
    sources: [{ label: "Source", href: "https://example.com/expires" }],
  },
  {
    id: "pinned",
    title: "Pinned",
    postedDate: "2026-01-01",
    pinned: true,
    text: "Stays current.",
    sources: [{ label: "Source", href: "https://example.com/pinned" }],
  },
];

describe("announcement archive rules", () => {
  it("uses a 30-day fallback for undated general items and a homepage cap of 5", () => {
    expect(ANNOUNCEMENT_ARCHIVE_DAYS).toBe(30);
    expect(HOMEPAGE_ANNOUNCEMENT_LIMIT).toBe(5);
  });

  it("keeps a meeting item through its event date and archives it the next day", () => {
    const item = sample[0];
    expect(announcementArchiveOn(item)).toBe("2026-11-25");
    expect(isCurrentAnnouncement(item, atDenver("2026-11-24T23:59:00"))).toBe(
      true,
    );
    expect(isCurrentAnnouncement(item, atDenver("2026-11-25T00:00:00"))).toBe(
      false,
    );
  });

  it("archives an undated general announcement 30 days after it was posted", () => {
    const item = sample[1];
    expect(announcementArchiveOn(item)).toBe("2026-12-03");
    expect(isCurrentAnnouncement(item, atDenver("2026-12-02T23:59:00"))).toBe(
      true,
    );
    expect(isCurrentAnnouncement(item, atDenver("2026-12-03T00:00:00"))).toBe(
      false,
    );
  });

  it("uses the event date, not the 30-day fallback, for announcements about an event", () => {
    const item: SiteAnnouncement = {
      id: "event-note",
      title: "Hearing note",
      postedDate: "2026-09-01",
      eventDate: "2026-11-24",
      text: "Posted early, about a later hearing.",
      sources: [{ label: "Source", href: "https://example.com/event-note" }],
    };
    expect(announcementArchiveOn(item)).toBe("2026-11-25");
    expect(isCurrentAnnouncement(item, atDenver("2026-11-21T08:00:00"))).toBe(
      true,
    );
    expect(isCurrentAnnouncement(item, atDenver("2026-11-25T00:00:00"))).toBe(
      false,
    );
  });

  it("honors expires as the last homepage day and pinned as always current", () => {
    const expires = sample[2];
    const pinned = sample[3];
    expect(announcementArchiveOn(expires)).toBe("2026-11-22");
    expect(
      isCurrentAnnouncement(expires, atDenver("2026-11-21T12:00:00")),
    ).toBe(true);
    expect(
      isCurrentAnnouncement(expires, atDenver("2026-11-22T00:00:00")),
    ).toBe(false);
    expect(isCurrentAnnouncement(pinned, atDenver("2027-06-01T12:00:00"))).toBe(
      true,
    );
  });

  it("sorts current items pinned first, then newest first, and caps the homepage list", () => {
    const extras: SiteAnnouncement[] = [
      ...sample,
      {
        id: "newer-general",
        title: "Newer",
        postedDate: "2026-11-20",
        text: "Newer general.",
        sources: [{ label: "Source", href: "https://example.com/newer" }],
      },
      {
        id: "older-general",
        title: "Older",
        postedDate: "2026-11-01",
        text: "Older general.",
        sources: [{ label: "Source", href: "https://example.com/older" }],
      },
    ];
    const now = atDenver("2026-11-21T08:00:00");
    expect(currentAnnouncements(extras, now, 5).map((item) => item.id)).toEqual(
      ["pinned", "meeting", "expired-override", "newer-general", "general"],
    );
    expect(
      overflowCurrentAnnouncements(extras, now, 5).map((item) => item.id),
    ).toEqual(["older-general"]);
    expect(archivedAnnouncements(extras, now).map((item) => item.id)).toEqual(
      [],
    );
  });
});

const announcementsBeforeBraeburnPush = siteAnnouncements.filter(
  (item) =>
    item.id !== "braeburn-creek-council-2027-01-04" &&
    item.id !== "first-meeting-recap-2026-12-31",
);

describe("site announcements on November 21, 2026", () => {
  const now = atDenver("2026-11-21T08:00:00");

  it("keeps the Crosscreek result on the homepage for 30 days after its Dec. 14 update", () => {
    const pz = announcementsBeforeBraeburnPush.find((item) => item.id === "pz-crosscreek");
    expect(pz?.eventDate).toBeUndefined();
    expect(pz?.postedDate).toBe("2026-11-25");
    expect(pz?.updatedDate).toBe("2026-12-14");
    expect(announcementArchiveOn(pz!)).toBe("2027-01-13");
    expect(idsOn("2026-11-25T00:00:00")).toContain("pz-crosscreek");
    expect(idsOn("2027-01-12T23:59:00")).toContain("pz-crosscreek");
    expect(idsOn("2027-01-13T00:00:00")).not.toContain("pz-crosscreek");
    expect(
      archivedAnnouncementIds(
        announcementsBeforeBraeburnPush,
        atDenver("2027-01-13T00:00:00"),
      ),
    ).toContain("pz-crosscreek");
  });

  it("has already archived the Nov. 19 ASAP workshop and keeps #asap-workshop in the archive list", () => {
    const asap = announcementsBeforeBraeburnPush.find((item) => item.id === "asap-workshop");
    expect(asap?.eventDate).toBe("2026-11-19");
    expect(idsOn("2026-11-19T23:59:00")).toContain("asap-workshop");
    expect(idsOn("2026-11-21T08:00:00")).not.toContain("asap-workshop");
    expect(archivedAnnouncementIds(announcementsBeforeBraeburnPush, now)).toContain(
      "asap-workshop",
    );
  });

  it("shows at most five current items, newest first", () => {
    expect(
      currentAnnouncements(announcementsBeforeBraeburnPush, now).map((item) => item.id),
    ).toEqual([
      "first-meeting-2026-12-30",
      "amazon-drone-deliveries",
      "pz-crosscreek",
      "aaron-bear-thanks",
      "epa-settlement-comment",
    ]);
    expect(overflowCurrentAnnouncements(announcementsBeforeBraeburnPush, now)).toEqual([]);
    expect(
      archivedAnnouncements(announcementsBeforeBraeburnPush, now).map((item) => item.id),
    ).toEqual([
      "asap-workshop",
      "new-airport-superintendent",
      "airport-annexation-rezone",
      "faa-grants",
    ]);
  });

  it("thanks Aaron Bear as an undated general item posted Nov. 21, without vacancy details", () => {
    const thanks = announcementsBeforeBraeburnPush.find(
      (item) => item.id === "aaron-bear-thanks",
    );
    expect(thanks).toBeDefined();
    expect(thanks?.postedDate).toBe("2026-11-21");
    expect(thanks?.eventDate).toBeUndefined();
    expect(announcementArchiveOn(thanks!)).toBe("2026-12-21");
    expect(thanks?.text).toBe(
      "Friends of Nampa Airport thanks Aaron Bear for his service on the Nampa Airport Commission. The commission advises the City Council on the operation and maintenance of Nampa Municipal Airport, and we are grateful for his work on behalf of the airport and the community.",
    );
    const text = `${thanks?.title} ${thanks?.text}`.toLowerCase();
    expect(text).toMatch(/nampa airport commission/);
    expect(text).not.toMatch(/10 years/);
    expect(text).not.toMatch(/vacancy/);
    expect(text).not.toMatch(/residen/);
    expect(text).not.toMatch(/apply/);
    expect(text).not.toMatch(/deadline/);
  });

  it("does not name private individuals in announcement copy", () => {
    const text = JSON.stringify(announcementsBeforeBraeburnPush).toLowerCase();
    expect(text).not.toMatch(/shane/);
    expect(text).not.toMatch(/mueller/);
    expect(text).not.toMatch(/watkins/);
  });
});

describe("updated announcements", () => {
  it("sorts an updated item by its update date", () => {
    const items: SiteAnnouncement[] = [
      { id: "newer", title: "Newer", postedDate: "2026-11-25", sources: [] },
      {
        id: "updated",
        title: "Updated",
        postedDate: "2026-11-01",
        updatedDate: "2026-12-07",
        sources: [],
      },
    ];
    const ids = currentAnnouncements(
      items,
      new Date("2026-12-07T20:00:00Z"),
    ).map((i) => i.id);
    expect(ids).toEqual(["updated", "newer"]);
  });

  it("restarts the 30-day archive clock from the update date", () => {
    const item: SiteAnnouncement = {
      id: "u",
      title: "U",
      postedDate: "2026-10-01",
      updatedDate: "2026-12-07",
      sources: [],
    };
    expect(announcementArchiveOn(item)).toBe("2027-01-06");
  });

  it("shows the first meeting, then the drone update, at the top on December 21", () => {
    const ids = currentAnnouncements(
      announcementsBeforeBraeburnPush,
      new Date("2026-12-21T21:00:00Z"),
    ).map((i) => i.id);
    expect(ids.slice(0, 3)).toEqual([
      "first-meeting-2026-12-30",
      "amazon-drone-deliveries",
      "pz-crosscreek",
    ]);
    expect(ids).not.toContain("city-hangar-waitlist");
  });
});

describe("Braeburn Creek City Council hearing announcement", () => {
  it("puts the Jan. 4 Braeburn Creek hearing at the top on December 27 and keeps it through the hearing", () => {
    const ids = currentAnnouncements(
      siteAnnouncements.filter(
        (item) => item.id !== "first-meeting-recap-2026-12-31",
      ),
      new Date("2026-12-27T14:30:00Z"),
    ).map((i) => i.id);
    expect(ids[0]).toBe("braeburn-creek-council-2027-01-04");
    expect(ids.slice(1, 3)).toEqual([
      "first-meeting-2026-12-30",
      "amazon-drone-deliveries",
    ]);
    const item = siteAnnouncements.find(
      (entry) => entry.id === "braeburn-creek-council-2027-01-04",
    );
    expect(item?.eventDate).toBe("2027-01-04");
    expect(announcementArchiveOn(item!)).toBe("2027-01-05");
    const copy = JSON.stringify(item);
    expect(copy).toMatch(/487 single-family homes/);
    expect(copy).toMatch(/138 acres/);
    expect(copy).toMatch(/ANN-00371-2026/);
    expect(copy).toMatch(/SPP-00184-2026/);
    expect(copy).toMatch(/6:00 p\.m\. MST/);
    expect(copy).toMatch(/currently turned off for the January 4 meeting/);
    expect(copy).toMatch(/\(208\) 468-5415/);
    expect(copy).toMatch(/Speaker sign-up is open now/);
    expect(copy).not.toMatch(/comment bubble|agenda is not out|once the agenda/i);
    expect(item?.inlineLinks).toContainEqual({
      text: "January 4 City Council agenda",
      href: "https://nampa.primegov.com/Public/CompiledDocument?meetingTemplateId=10454&compileOutputType=1",
    });
    expect(copy).toMatch(/continuance/);
    expect(copy).not.toMatch(/this Wednesday, December 30/);
    expect(copy).toMatch(/Airport Specific Area Plan \(ASAP\)/);
    expect(
      item?.sources.some((source) => source.href === "/documents"),
    ).toBe(true);
  });

  it("lists the Jan. 4 Council hearing in What’s next, capped at four items", async () => {
    const { visibleUpcomingEvents } = await import("./events");
    const ids = visibleUpcomingEvents(
      undefined,
      new Date("2026-12-27T14:30:00Z"),
    ).map((event) => event.id);
    expect(ids).toEqual([
      "fona-first-meeting-2026-12-30",
      "council-braeburn-2027-01-04",
      "airport-commission-2027-01-11",
      "airport-commission-2027-02-08",
    ]);
  });
});

describe("first meeting recap", () => {
  it("shows the Dec. 31 recap first and automatically archives the Dec. 30 meeting notice", () => {
    const now = atDenver("2026-12-31T11:00:00");
    const current = currentAnnouncements(siteAnnouncements, now);
    expect(current[0]?.id).toBe("first-meeting-recap-2026-12-31");
    expect(current[0]?.postedDate).toBe("2026-12-31");
    expect(current[1]?.id).toBe("braeburn-creek-council-2027-01-04");
    expect(current.map((item) => item.id)).not.toContain(
      "first-meeting-2026-12-30",
    );
    expect(archivedAnnouncementIds(siteAnnouncements, now)).toContain(
      "first-meeting-2026-12-30",
    );
    const recap = current[0];
    expect(recap.sources.map((source) => source.href)).toEqual([
      "/documents#documents-braeburn-creek",
      "/docs/braeburn-adsb-flight-tracks-2025-10-18.pdf",
      "/#braeburn-creek-council-2027-01-04",
    ]);
    expect(announcementArchiveOn(recap)).toBe("2027-01-30");
  });
});

describe("Braeburn Creek January 1 update", () => {
  it("puts the updated hearing announcement first through January 4 and archives it afterward", () => {
    for (const day of ["2027-01-01", "2027-01-02", "2027-01-03", "2027-01-04"]) {
      const current = currentAnnouncements(
        siteAnnouncements,
        atDenver(`${day}T12:00:00`),
      );
      expect(current[0]?.id).toBe("braeburn-creek-council-2027-01-04");
      expect(current[0]?.updatedDate).toBe("2027-01-01");
      expect(current[1]?.id).toBe("first-meeting-recap-2026-12-31");
    }
    expect(
      archivedAnnouncementIds(
        siteAnnouncements,
        atDenver("2027-01-05T00:00:00"),
      ),
    ).toContain("braeburn-creek-council-2027-01-04");
  });
});
