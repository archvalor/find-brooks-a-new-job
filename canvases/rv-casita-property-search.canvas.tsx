import {
  BarChart,
  Callout,
  Card,
  CardBody,
  CardHeader,
  CollapsibleSection,
  Divider,
  Grid,
  H1,
  H2,
  H3,
  Link,
  Pill,
  Stack,
  Stat,
  Table,
  Text,
} from "cursor/canvas";

export default function RvCasitaPropertySearch() {
  return (
    <Stack gap={24}>
      <Stack gap={8}>
        <H1>RV + casita land search</H1>
        <Text tone="secondary">
          Live check 21 Sep 2026, evening ET. Climate locked: temperate four
          seasons, ~4–6 inches of snow a year. Cash cap ~$200k. Sold /
          pending / expired are out. Status is re-fetched from primary MLS
          before anything is recommended.
        </Text>
      </Stack>

      <Callout tone="info" title="How 4–6 inches is being read">
        Treated as annual snowfall of about 4–6 inches (Nashville 4.7,
        Knoxville 4.6, Charlotte 3.5, Raleigh 5.2, Little Rock 3.6). That is
        one or two events that melt in a day or two. If you instead want 4–6
        inches sitting on the ground for weeks, say so — that is a colder
        belt with 20 inches or more a year.
      </Callout>

      <Grid columns={4} gap={12}>
        <Stat value="4–6 in" label="Preferred annual snow" />
        <Stat value="TN / NC / AR / N. GA" label="Hunt belt" />
        <Stat value="0" label="Full-spec Active under $200k" tone="warning" />
        <Stat value="9" label="Active on the board this check" />
      </Grid>

      <Stack gap={8}>
        <H2>Climate belt vs old shortlist</H2>
        <Text>
          True mild summers plus 4–6 inches of snow is mostly the Pacific
          Northwest. The South that actually snows 4–6 inches still hits the
          upper 80s and 90s in July. Hunt is the second of those unless you
          want rain-winters in Oregon/Washington.
        </Text>
      </Stack>

      <Table
        headers={["Place", "Annual snow", "July high (approx)", "This hunt"]}
        columnAlign={["left", "right", "right", "left"]}
        rowTone={[
          "success",
          "success",
          "success",
          "info",
          "warning",
          "danger",
          "danger",
        ]}
        rows={[
          ["Nashville / Knoxville / Cookeville TN", "4.7 / 4.6 / 6.1 in", "89°F", "In"],
          ["Charlotte / Raleigh NC", "3.5 / 5.2 in", "89°F", "In — zoning harder"],
          ["Murphy NC (west valleys)", "4.4 in", "mid-80s", "In — HOA communities"],
          ["Harrison AR (Ozarks)", "9.5 in", "90°F", "Slightly more snow"],
          ["Portland OR / Seattle", "3.4 / 6.3 in", "81 / 76°F", "Mildest summers; RV STR hard"],
          ["Bandera / Bastrop / Breckenridge TX", "0–2 in", "95–100°F", "Out"],
          ["Andover NY", "54 in", "79°F", "Out — too much snow, too cold"],
        ]}
      />
      <Text size="small" tone="tertiary">
        Snow: NOAA 1991–2020 normals via Current Results and station PDFs.
        July highs are city normals, not the exact parcel.
      </Text>

      <Callout tone="warning" title="Removed for climate (still Active, wrong weather)">
        Andover NY tiny $40k (~54 in snow). Bastrop shop, Bandera river cabin,
        Breckenridge TX lake tiny, Prineville OR (high-desert swings). Eufaula
        OK lake lot (hot summers).
      </Callout>

      <Stack gap={8}>
        <H2>Active under $200k — new this check</H2>
        <Text>
          Confirmed Active tonight. Still no listing with a finished casita
          plus a verified 50-amp sewer/water pad plus 1 acre. Harriman is the
          closest cash-cap infrastructure match.
        </Text>
      </Stack>

      <Table
        headers={["Listing", "Price", "Snow / status", "What is there", "Gap"]}
        rowTone={["success", "info", "neutral"]}
        rows={[
          [
            <Link href="https://www.thelandandlegacygroup.com/property-search/detail/145/1353824/592-morgan-co-hwy-harriman-tn-37748/">
              592 Morgan Co Hwy, Harriman TN
            </Link>,
            "$175k",
            "Knoxville 4.6 in · Active MLS 1353824",
            "5.07 ac, 2025 20x28 shop with full bath + laundry, 400-amp, two 50-amp RV services, 2-bed septic, buried winter water to the RV, gated. Knoxville ~40 min.",
            "Shop is not a finished casita. Two 50-amp pads plus a later tiny house is park-shaped if both pads are rented. One guest stay only. RV negotiable.",
          ],
          [
            <Link href="https://www.compass.com/homedetails/22-Old-Bullen-Gap-Rd-Blue-Ridge-GA-30513/QVYQT_pid/">
              22 Old Bullen Gap, Blue Ridge GA
            </Link>,
            "$189.9k",
            "N. GA mountains · Active Compass / MLS 422394",
            "4.27 ac in two tracts (3 ac pasture + 1.27 ac with two RV hookups: water, power, septic). Minutes from downtown Blue Ridge. No HOA.",
            "No dwelling. Tracts split by a gravel road. Two pads for rent looks like a park. Confirm 50-amp vs 30-amp on the pedestals.",
          ],
          [
            <Link href="https://www.swaffordrealtyandauction.com/listings/109-music-road/">
              109 Music Rd, Mountain View AR
            </Link>,
            "$149.9k",
            "Ozarks, more snow than 4–6 in · Zillow Active MLS 26023316",
            "3 ac, 2010 2bed/1bath log cabin, storage building with electric, 30-amp RV hookup, ~2 miles from town.",
            "30-amp, not 50. Confirm still Active with Swafford before a trip — agent page does not print status.",
          ],
        ]}
      />

      <Stack gap={8}>
        <H2>Active under $200k — still on the board</H2>
      </Stack>

      <Table
        headers={["Listing", "Price", "Snow / status", "What is there", "Gap"]}
        rowTone={["info", "neutral", "neutral"]}
        rows={[
          [
            <Link href="https://www.truenorthrg.com/property/ARKMLS-1354929/">
              3673 Grassy Gap, Harrison AR
            </Link>,
            "$164.5k",
            "~9.5 in · Active MLS 1354929",
            "5.36 ac, 2024 cabin + heated guest building, solar, seasonal creek. No restrictions claimed.",
            "More snow than 4–6 in. Off-grid (catchment, not a well). No RV pedestal in the listing.",
          ],
          [
            <Link href="https://www.compass.com/homedetails/294-Pioneer-Ests-Rd-Murphy-NC-28906/Q2FJN_pid/">
              294 Pioneer Ests, Murphy NC
            </Link>,
            "$79k",
            "~4.4 in · Active Compass NCRMLS 98500077",
            "1.12 ac, community water, septic, underground electric, shed with water/electric, extra hookup stub. Year-round RV/tiny living allowed in the community.",
            "HOA $200/yr inside Wagon Master Ranch. Shed is not a casita. Confirm 50-amp and STR covenants.",
          ],
          [
            <Link href="https://www.compass.com/homedetails/16-Merlin-Trl-Murphy-NC-28906/NK82K_pid/">
              16 Merlin Trl, Murphy NC
            </Link>,
            "$84.9k",
            "~4.4 in · Active Compass, cut from $89.9k",
            "1.39 ac, 2-bed septic, 100-amp, water hookups, circular drive, shed. 15 min to Murphy.",
            "HOA (Cardinal Ridge). No casita. 100-amp service, not a stated 50-amp pedestal. No manufactured homes.",
          ],
        ]}
      />

      <Stack gap={8}>
        <H2>Active in the climate belt, over $200k</H2>
        <Text>
          These still look like the use (living unit + RV + water nearby).
          Over the cash cap. Confirmed Active tonight. Syndication still
          shows Spencer at $315k; Compass / REALTRACS last update is $299.9k
          on 11 Sep 2026.
        </Text>
      </Stack>

      <Table
        headers={["Listing", "Price", "Snow / status", "What is there", "Over cap"]}
        rowTone={["info", "info", "neutral"]}
        rows={[
          [
            <Link href="https://www.mattwardhomes.com/property-search/detail/38/3593985/450-pleasant-hill-cemetery-lane-gainesboro-tn-38562/">
              450 Pleasant Hill, Gainesboro TN
            </Link>,
            "$299.9k",
            "Cookeville 6.1 in nearby · Active MLS 3593985",
            "22.78 ac unrestricted, 2020 log cabin, pond, RV garage with bath, outdoor RV hookups. Cookeville ~35 min.",
            "+$100k. Closest live climate + finished-cabin combo.",
          ],
          [
            <Link href="https://www.ansleyre.com/10831958/10042-doublehead-gap-road-blue-ridge-georgia-30513-gamls">
              10042 Doublehead Gap, Blue Ridge GA
            </Link>,
            "$249.9k",
            "N. GA mountains · Active GAMLS 10831958, updated 7 Sep 2026",
            "2.7 ac creek, well, septic, 200-amp, 50-amp RV, 2021 fifth wheel on the pad. No HOA. Between Blue Ridge and Ellijay.",
            "+$50k. Fifth wheel is not a casita. Unrestricted — build the tiny house later.",
          ],
          [
            <Link href="https://www.compass.com/homedetails/1034-Gadsden-Way-Spencer-TN-38585/SC3CV_pid/">
              1034 Gadsden Way, Spencer TN
            </Link>,
            "$299.9k",
            "Plateau, similar to Cookeville · Active Compass, price cut 11 Sep 2026",
            "31.58 ac, 12x20 cabin, RV pad with 20x40 awning, well, creek, Fall Creek Falls nearby.",
            "+$100k. Off-grid-leaning. Confirm full hookups vs electric-only pad.",
          ],
        ]}
      />

      <Stack gap={8}>
        <H2>Fit after the climate cut</H2>
        <Text tone="secondary" size="small">
          Score 0–10 vs tiny-house home + one A/B rental stay, in the 4–6
          inch snow belt. Active or Contingent. 21 Sep 2026 evening.
        </Text>
        <BarChart
          categories={[
            "Harriman 50-amp",
            "Gainesboro cabin",
            "Blue Ridge 50-amp",
            "Spencer cabin",
            "Bullen Gap pads",
            "Murphy HOA lots",
          ]}
          series={[
            {
              name: "Fit to use + climate + cash",
              data: [7, 7, 6, 6, 5, 4],
              tone: "info",
            },
          ]}
          height={220}
          yMax={10}
        />
      </Stack>

      <Card>
        <CardHeader trailing={<Pill size="sm">cash vs climate</Pill>}>
          What $200k buys in this weather
        </CardHeader>
        <CardBody>
          <Stack gap={8}>
            <Text>
              Under the cap, the new closest match is a Harriman shop with
              two 50-amp pads, not a finished casita. Blue Ridge’s split
              tracts have the pads and the town clock, not a house. Cabins
              with full hookups are still listing around $250k–$300k.
            </Text>
            <Divider />
            <Text>
              Stay at $200k and the first agent call is Harriman (finish the
              shop as the casita, one guest stay). Flex to ~$250k and
              Doublehead Gap creek + 50-amp is still the first over-cap
              call. Say refresh and these statuses get re-hit from MLS.
            </Text>
          </Stack>
        </CardBody>
      </Card>

      <Grid columns={2} gap={16}>
        <Stack gap={8}>
          <H3>A and B rental</H3>
          <Text>
            Still one guest stay at a time. Harriman’s two 50-amp services
            and Bullen Gap’s two pads are the extra legal risk: two
            simultaneous RV guests plus a later tiny house reads as a park
            in many counties. Murphy HOAs often ban Airbnb even when the
            county would allow it.
          </Text>
        </Stack>
        <Stack gap={8}>
          <H3>Income unchanged</H3>
          <Text>
            One casita-plus-RV stay still nets about $10k–$25k. Housing
            path, not the $152k business. Red Hat through Oct 2028.
          </Text>
        </Stack>
      </Grid>

      <CollapsibleSection title="Live refresh protocol" defaultOpen>
        <Stack gap={6}>
          <Text>
            Filters are locked in rv-casita-watch.md. Re-fetch Compass /
            GAMLS / NCRMLS / REALTRACS / ARKMLS the same day. Ignore
            syndication if the MLS says Sold or Pending.
          </Text>
          <Text>
            Geography: unincorporated TN (Nashville–Knoxville–Chattanooga
            triangle), NC west of Charlotte but below the high Balds,
            northern AR, northern GA. Skip all Texas, Gulf, FL, AZ,
            and the Northeast snowbelt.
          </Text>
          <Text>
            1–5 acres, existing 200–800 sf dwelling, listed full hookup or
            50 amp, no HOA if you can help it, Active, ≤ $200k first pass.
          </Text>
        </Stack>
      </CollapsibleSection>

      <Text size="small" tone="tertiary">
        Not legal advice. Snow figures are city/station normals, not the
        parcel. County rules are by precinct. Listing status as of 21 Sep
        2026 evening ET.
      </Text>
    </Stack>
  );
}
