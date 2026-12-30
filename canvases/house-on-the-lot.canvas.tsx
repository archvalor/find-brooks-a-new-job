import {
  Callout,
  Divider,
  Grid,
  H1,
  H2,
  Link,
  Stack,
  Stat,
  Table,
  Text,
} from "cursor/canvas";

export default function HouseOnTheLot() {
  return (
    <Stack gap={24}>
      <Stack gap={8}>
        <H1>House already on the lot — Missouri</H1>
        <Text tone="secondary">
          Live pull 3 Dec 2026, evening ET. Missouri only. House already on
          the lot, more than 1 acre, utility power, septic or city sewer, no
          HOA, Active or Contingent, cash under about $300k. Inside 30
          minutes of a metro of about 100,000. Modular on a basement ranks
          first, then stick/brick with a basement, then stick/brick with no
          basement.
        </Text>
      </Stack>

      <Grid columns={3} gap={12}>
        <Stat value="4" label="Houses still on the board" />
        <Stat value="0" label="Modular on a basement" />
        <Stat value="3" label="Of those, with a basement" />
      </Grid>

      <Callout tone="warning" title="S 16th is off market; Bluff Rd dropped $5k">
        6501 S 16th Street is off the market. 10801 SW Bluff Road is still
        Active at $184,900. No Missouri page said state-code modular on a
        basement. HUD stayed out.
      </Callout>

      <Stack gap={8}>
        <H2>On the board</H2>
        <Table
          headers={["Listing", "Price", "Acres", "Rank", "Clock"]}
          columnAlign={["left", "right", "right", "left", "left"]}
          rowTone={["neutral", "neutral", "neutral", "neutral"]}
          rows={[
            [
              <Link href="https://www.remax-midstates.com/realestate/details/24987130/3901-s-22nd-street-st-joseph-mo-64503">
                3901 S 22nd St, St. Joseph MO
              </Link>,
              "$159,000",
              "1.25",
              "Stick, basement laundry.",
              "Still Active. Septic pumped. St. Joseph metro.",
            ],
            [
              <Link href="https://showcase.realestatedigital.com/property-details/10801-sw-bluff-rd-saint-joseph-mo-64504-290000542375?l=439802598">
                10801 SW Bluff Rd, St. Joseph MO
              </Link>,
              "$184,900",
              "2.45",
              "Stick, unfinished basement.",
              "Price cut. Page updated 3 Dec 4:36 PM. Open house 5–6 Dec.",
            ],
            [
              <Link href="https://www.reecenichols.com/realestate/details/78421593/357-fordland-hills-drive-fordland-mo-65652">
                357 Fordland Hills Dr, Fordland MO
              </Link>,
              "$269,900",
              "4.30",
              "Stick, finished walk-out.",
              "Springfield about 25–30 min. Septic, well, no HOA.",
            ],
            [
              <Link href="https://trickeycotten.remax-midstates.com/realestate/details/78393073/19973-elm-road-joplin-mo-64801">
                19973 Elm Rd, Joplin MO
              </Link>,
              "$139,900",
              "1.06",
              "Stick, no basement.",
              "Joplin metro. Septic, city water. Confirm the meter.",
            ],
          ]}
        />
        <Text tone="tertiary">
          Source: Heartland, Southern Missouri, and Ozark Gateway broker pages
          opened 3 Dec 2026. Missouri only.
        </Text>
      </Stack>

      <Divider />

      <Stack gap={8}>
        <H2>Dropped this pull</H2>
        <Table
          headers={["Listing", "Why it is off"]}
          columnAlign={["left", "left"]}
          rows={[
            [
              <Link href="https://www.kansascityagent.com/homes/6501-S-16th-Street/St-Joseph/MO/64504/179864093/">
                6501 S 16th St, St. Joseph MO
              </Link>,
              "4.85 acres, unfinished basement, septic. Off market today.",
            ],
            [
              <Link href="https://www.reecenichols.com/realestate/details/40541839/2920-pear-street-st-joseph-mo-64503">
                2920 Pear St, St. Joseph MO
              </Link>,
              "2 acres, full basement, septic. Pending 30 Oct at $249,990.",
            ],
            [
              <Link href="https://www.coldwellbanker.com/mo/mansfield/26247-highway-u/lid-P00800000HK2ykMOm57iI6RdMhqSvukhzGzebpgu">
                26247 State Hwy U, Mansfield MO
              </Link>,
              "Unfinished basement, 5 acres, septic, Active $230,000. Springfield about 50–60 minutes.",
            ],
            [
              <Link href="https://www.reecenichols.com/realestate/details/78392537/4372-e-13th-street-joplin-mo-64801">
                4372 E 13th St, Joplin MO
              </Link>,
              "2.55 acres, septic, $75,000. Crawl. Page says electricity available, not meter in.",
            ],
            [
              <Link href="https://www.kansascityagent.com/homes/3614-Ajax-Road/St-Joseph/MO/64503/183673949/">
                3614 Ajax Rd, St. Joseph MO
              </Link>,
              "Unfinished basement, septic, $125,000. 0.96 acres fails the acre lock.",
            ],
            [
              <Link href="https://joyce.remax-midstates.com/realestate/details/78540087/2753-w-nichols-street-springfield-mo-65803">
                2753 W Nichols St, Springfield MO
              </Link>,
              "Partial basement, city sewer, $259,900. 0.99 acres fails the acre lock.",
            ],
            [
              <Link href="https://springfieldmohomesforsale.com/homes/639-summit-road-ozark-mo-65721-60338319/">
                639 Summit Rd, Ozark MO
              </Link>,
              "10 acres, septic, no basement. $379,900 over the cash ceiling.",
            ],
            [
              <Link href="https://springfieldmohomesforsale.com/homes/2600-tennessee-road-ozark-mo-65721-60337148/">
                2600 Tennessee Rd, Ozark MO
              </Link>,
              "6.3 acres, walk-out, septic. $415,000 over the cash ceiling.",
            ],
          ]}
        />
      </Stack>
    </Stack>
  );
}
