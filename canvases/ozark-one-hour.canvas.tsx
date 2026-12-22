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

export default function OzarkOneHour() {
  return (
    <Stack gap={24}>
      <Stack gap={8}>
        <H1>One hour of Ozark</H1>
        <Text tone="secondary">
          Live pull 23 Nov 2026, night ET. Origin is 111 West Jay Street,
          Ozark MO. The 1100 block of West Jay is Finley Crossing; this
          board uses downtown Ozark as the clock. House already on the lot,
          more than 1 acre, utility power, septic or city sewer, no HOA,
          Active or Contingent, cash under about $300k, basement required.
          No manufactured homes. Drive time is one hour, not the usual
          30-minute metro lock.
        </Text>
      </Stack>

      <Grid columns={3} gap={12}>
        <Stat value="2" label="Houses that still clear the locks" />
        <Stat value="~28 min" label="Fordland, the closer keep" />
        <Stat value="$230k–$270k" label="Asking range on this board" />
      </Grid>

      <Callout tone="info" title="Ozark itself is priced above the cash ceiling">
        Walkout basement houses on more than an acre inside Ozark and Nixa
        that opened tonight start around $415,000. Under $300k, the acres
        and the basement show up east of Springfield, not on Jay Street.
      </Callout>

      <Stack gap={8}>
        <H2>On the board</H2>
        <Table
          headers={["Listing", "Price", "Acres", "Drive", "Why it stays"]}
          columnAlign={["left", "right", "right", "left", "left"]}
          rowTone={["info", "neutral"]}
          rows={[
            [
              <Link href="https://www.reecenichols.com/realestate/details/78421593/357-fordland-hills-drive-fordland-mo-65652">
                357 Fordland Hills Dr, Fordland MO
              </Link>,
              "$269,900",
              "4.30",
              "~28 min",
              "Active. 2003 site-built, finished walkout, septic, well, electric heat, no HOA. 2,922 sq ft.",
            ],
            [
              <Link href="https://www.coldwellbanker.com/mo/mansfield/26247-st-highway-u/lid-P00800000HE5TwSLJ3kbH4PGadmsSlNWXn6nM53u">
                26247 State Highway U, Mansfield MO
              </Link>,
              "$230,000",
              "5.00",
              "~50–64 min",
              "Active, updated tonight. 1995 ranch, unfinished basement with a garage door, new well, 1,144 sq ft up. About 4 miles south of Mansfield on U. On the hour if you go through Ava.",
            ],
          ]}
        />
        <Text tone="tertiary">
          Source: Southern Missouri MLS 60337470, added 30 Oct 2026; GSBOR
          60328754, Coldwell Banker page 23 Nov 2026, 4:00 PM.
        </Text>
      </Stack>

      <Divider />

      <Stack gap={8}>
        <H2>Opened this pull, then dropped</H2>
        <Table
          headers={["Listing", "Why it is off"]}
          columnAlign={["left", "left"]}
          rows={[
            [
              <Link href="https://www.murney.com/realestate/details/15006073/2600-tennessee-road-ozark-mo-65721">
                2600 Tennessee Rd, Ozark MO
              </Link>,
              "Walkout basement, 6.3 acres, septic, no HOA, in Ozark. Asking $415,000.",
            ],
            [
              <Link href="https://springfieldmohomesforsale.com/homes/3822-e-state-highway-aa-springfield-mo-65803-60338505/">
                3822 E State Highway AA, Springfield MO
              </Link>,
              "Brick ranch, 2 acres, septic, no HOA, $250,000, Active. No basement.",
            ],
            [
              <Link href="https://springfieldmohomesforsale.com/homes/2418-s-farm-road-237-rogersville-mo-65742-60328087/">
                2418 S Farm Road 237, Rogersville MO
              </Link>,
              "Brick, 4.32 acres, full basement, septic, RV barn. Relisted at $489,900.",
            ],
            [
              <Link href="https://www.remax-midstates.com/realestate/details/142892741/3500-state-route-w-ozark-mo-65721">
                3500 State Route W, Ozark MO
              </Link>,
              "2.5 acres, $169,900. Pending, manufactured, no basement.",
            ],
            [
              <Link href="https://www.realty.com/homedetails/650-hidden-pond-drive-fordland-mo-65652">
                650 Hidden Pond Dr, Fordland MO
              </Link>,
              "3 acres, $179,900, well and septic. Slab, not a basement.",
            ],
          ]}
        />
      </Stack>
    </Stack>
  );
}
