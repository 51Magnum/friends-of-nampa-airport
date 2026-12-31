import { describe, expect, it } from "vitest";
import {
  archivedAnchorIds,
  archivedAnnouncementEntries,
  archivedEventEntries,
  overflowAnnouncementEntries,
} from "./archive";

function atDenver(isoLocal: string): Date {
  return new Date(`${isoLocal}-07:00`);
}

describe("archive entries", () => {
  it("lists past announcements newest first, including the ASAP workshop on Nov. 21", () => {
    const now = atDenver("2026-11-21T08:00:00");
    expect(archivedAnnouncementEntries(now).map((entry) => entry.id)).toEqual([
      "asap-workshop",
      "new-airport-superintendent",
      "airport-annexation-rezone",
      "faa-grants",
    ]);
    // The Dec. 27 Braeburn Creek item sorts by its Jan. 4 hearing date, so in this
    // historical snapshot it takes a homepage slot and pushes the EPA item to overflow.
    // The Dec. 31 recap also takes a homepage slot in this snapshot, so the
    // Nov. 21 thank-you item moves to overflow along with the EPA item.
    expect(overflowAnnouncementEntries(now).map((entry) => entry.id)).toEqual([
      "aaron-bear-thanks",
      "epa-settlement-comment",
    ]);
    expect(archivedAnchorIds(now)).toEqual(
      expect.arrayContaining([
        "asap-workshop",
        "warhawk-veterans-free-week-2026",
      ]),
    );
  });

  it("archives the Nov. 24 Crosscreek hearing event on Nov. 25, but keeps the result announcement current", () => {
    const nov21 = atDenver("2026-11-21T08:00:00");
    expect(archivedEventEntries(nov21).map((entry) => entry.id)).toEqual([
      "asap-workshop-2026-11-19",
      "warhawk-veterans-free-week-2026",
    ]);
    expect(archivedAnchorIds(nov21)).not.toContain("pz-crosscreek");
    expect(archivedAnchorIds(nov21)).not.toContain("pz-2026-11-24");

    const nov25 = atDenver("2026-11-25T00:00:00");
    expect(archivedAnnouncementEntries(nov25).map((entry) => entry.id)).not.toContain(
      "pz-crosscreek",
    );
    expect(archivedEventEntries(nov25).map((entry) => entry.id)[0]).toBe(
      "pz-2026-11-24",
    );
    expect(archivedAnchorIds(nov25)).toEqual(
      expect.arrayContaining(["pz-2026-11-24", "asap-workshop"]),
    );
    expect(archivedAnchorIds(nov25)).not.toContain("pz-crosscreek");
  });
});
