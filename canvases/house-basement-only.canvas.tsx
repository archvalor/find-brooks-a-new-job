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

export default function HouseBasementOnly() {
  return (
    <Stack gap={24}>
      <Stack gap={8}>
        <H1>House + basement, same lot locks</H1>
        <Text tone="secondary">
          Live pull 23 Nov 2026, evening ET. Site-built house already on the
          lot, more than 1 acre, utility power, septic or city sewer, no HOA,
          Active or Contingent, cash under about $300k, inside 30 minutes of a
          metro of about 100,000. Alaska and Texas out. Vacant land is off
          this board. A basement is required here.
        </Text>
      </Stack>

      <Grid columns={3} gap={12}>
        <Stat value="3" label="Pages that still clear every lock" />
        <Stat value="3" label="Those three sit in St. Joseph, MO" />
        <Stat value="$159k–$245k" label="Asking range on this board" />
      </Grid>

      <Callout
        tone="info"
        title="The acreage-plus-metro cut is still the bottleneck"
      >
        Walkertown’s walkout basement ranch is 0.65 acre. Independence’s
        3.03-acre ranch on Truman Road is a crawl space. Kerhonkson’s
        walk-out farmhouse went Pending. Kenton’s unfinished-basement
        farmhouse sold. What opened tonight that still has acres, a basement,
        and a 100,000-person clock is all in St. Joseph.
      </Callout>

      <Stack gap={8}>
        <H2>On the board</H2>
        <Text>
          St. Joseph’s metro is about 120,000. Kansas City is farther than 30
          minutes, so these houses qualify on St. Joseph, not on Kansas City.
          RV zoning is not on any of the three pages.
        </Text>
        <Table
          headers={[
            "Listing",
            "Price",
            "Acres",
            "Basement",
            "Wastewater",
          ]}
          columnAlign={["left", "right", "right", "left", "left"]}
          rowTone={["info", "neutral", "neutral"]}
          rows={[
            [
              <Link href="https://www.remax-midstates.com/realestate/details/24987130/3901-s-22nd-street-st-joseph-mo-64503">
                3901 S 22nd St, St. Joseph MO
              </Link>,
              "$159,000",
              "1.25",
              "Unfinished. Laundry in the basement. 1935 frame, 962 sq ft.",
              "Septic, recently pumped. Public water. No HOA. Active.",
            ],
            [
              <Link href="https://showcase.realestatedigital.com/property-details/10801-sw-bluff-rd-saint-joseph-mo-64504-290000542375?l=439802598">
                10801 SW Bluff Rd, St. Joseph MO
              </Link>,
              "$189,900",
              "2.45",
              "Unfinished storage room. 1912 farmhouse, 817 sq ft.",
              "Septic. Heat pump. No HOA. Active. Updated tonight.",
            ],
            [
              <Link href="https://showcase.realestatedigital.com/property-details/6501-s-16th-st-saint-joseph-mo-64504-290000546202?l=437169737">
                6501 S 16th St, St. Joseph MO
              </Link>,
              "$245,000",
              "4.85",
              "Unfinished. 1927 two-story, 2,000 sq ft. Barn, horses OK.",
              "Septic. Public water. Electric cooling. No HOA. Active.",
            ],
          ]}
        />
        <Text tone="tertiary">
          Source: Heartland MLS pages opened 23 Nov 2026. 22nd Street is MLS
          2652585 at $159,000. Bluff Road is MLS 2643782, Showcase 7:15 PM.
          16th Street is MLS 2635599, Showcase 7:44 PM.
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
              <Link href="https://showcase.realestatedigital.com/property-details/18505-e-truman-rd-independence-mo-64056-290002862648?l=442159275">
                18505 E Truman Rd, Independence MO
              </Link>,
              "3.03 acres and Kansas City clock, but crawl space, not a basement.",
            ],
            [
              <Link href="https://www.costellorei.com/buy/3515-williston-road-walkertown-nc-27051-1241738">
                3515 Williston Rd, Walkertown NC
              </Link>,
              "Full walkout basement and Winston-Salem clock. 0.65 acre fails >1 acre.",
            ],
            [
              <Link href="https://www.coldwellbankerhomes.com/new-york-city/877-samsonville-rd/pid_73103496/">
                877 Samsonville Rd, Kerhonkson NY
              </Link>,
              "Full unfinished walk-out, 2 acres, septic. Pending. Kingston is also on the 30-minute line.",
            ],
            [
              <Link href="https://www.danberry.com/residential/nor/10013187/10743-ohio-309-kenton-oh-43326">
                10743 Ohio 309, Kenton OH
              </Link>,
              "Unfinished block basement, 2 acres, septic. Sold 19 Oct 2026.",
            ],
            [
              <Link href="https://usdaproperties.com/property/mo/64504/7342428923/">
                8400 SE King Hill Rd, St. Joseph MO
              </Link>,
              "Unfinished basement and 1.66 acres. Wastewater is not confirmed as septic or city sewer.",
            ],
          ]}
        />
      </Stack>
    </Stack>
  );
}
