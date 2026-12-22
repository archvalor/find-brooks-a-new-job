import {
  Callout,
  Grid,
  H1,
  H2,
  Link,
  Stack,
  Stat,
  Table,
  Text,
} from "cursor/canvas";

export default function MoMajorCityLand() {
  return (
    <Stack gap={24}>
      <Stack gap={8}>
        <H1>Missouri lots nearer major cities</H1>
        <Text tone="secondary">
          Same-day pass 17 Nov 2026. Same locks as the nationwide hunt: Active
          or Contingent, more than 1 acre, city/utility electric on the lot,
          septic tank in, no HOA, ceiling ~$300k. Major-city clocks: St. Louis,
          Kansas City, Springfield, Columbia, Jefferson City, Joplin. Compared
          to Gainesville and Silva, which stay on the nationwide board but are
          not major-city clocks.
        </Text>
      </Stack>

      <Grid columns={4} gap={12}>
        <Stat value="2" label="Cleaner tank + meter hits on a major-city clock" />
        <Stat value="0" label="Kansas City or Columbia tank + meter under $300k" />
        <Stat value="Pending" label="Reeds Spring Reno Springs (today)" tone="warning" />
        <Stat value="Pending" label="Alton 1640 CR 203 (16 Nov)" tone="warning" />
      </Grid>

      <Callout tone="warning" title="Kansas City, Columbia, and Jefferson City stay empty">
        Cass County / Peculiar / Belton lots are perc tests and power at the
        road. Columbia and Jeff City hits this pass are electric only, or
        listings last touched in 2024–2025. Do not treat those as tank-in.
      </Callout>

      <Stack gap={8}>
        <H2>On a major-city clock</H2>
        <Table
          headers={[
            "Listing",
            "Price",
            "Acres",
            "Clock",
            "Power + septic",
            "Gap",
          ]}
          columnAlign={["left", "right", "right", "left", "left", "left"]}
          rowTone={["info", "warning", "neutral"]}
          rows={[
            [
              <Link href="https://www.remax-midstates.com/realestate/details/78516189/8097-w-farm-road-124-springfield-mo-65802">
                8097 W Farm Rd 124, Springfield
              </Link>,
              "$239,000",
              "13.21",
              "~10 min Springfield; ~6 min airport",
              "Underground electric, city water connected, septic tank in. Shop/garage.",
              "Closest major-city vacant this pass. No HOA. 1992 mobile on piers at no value — not a house. Greene County RV + STR still a county check. Listed 16 Oct; still Active 17 Nov.",
            ],
            [
              <Link href="https://www.coldwellbanker.com/mo/joplin/21-central-ave/lid-P00800000HJVik1hA6n4BiCFDq8L1xDpwj4qNUoD">
                21 Central Ave, Joplin
              </Link>,
              "$195,000",
              "21",
              "Joplin / Webb City / Carl Junction (MLS area Joplin NE)",
              "Electric on property. Remarks say septic on site.",
              "Seller credits $15k toward connection fees, closing, or a new septic — treat the existing tank as unverified. CB updated 17 Nov. Acreage 21 vs 15.4 in some copy.",
            ],
            [
              <Link href="https://www.remax.com/mo/de-soto/home-details/4109-black-berry-mnr-de-soto-mo-63020/1080301043962266472/M00000360/26032213">
                4109 Black Berry Mnr, De Soto
              </Link>,
              "$64,900",
              "2.49",
              "De Soto town. Downtown St. Louis ~45–55 min",
              "Ameren electric, well, septic tank. Garage + 2017 MH on site.",
              "Under vacant preference. MLS Association No. Clock fails a tight St. Louis 30-min. Blackberry Holler — CC&Rs until docs. MH is not the house.",
            ],
          ]}
        />
      </Stack>

      <Stack gap={8}>
        <H2>Already on the board (not a major-city clock)</H2>
        <Table
          headers={["Listing", "Price", "Clock", "Keep?"]}
          columnAlign={["left", "right", "left", "left"]}
          rowTone={["neutral", "neutral"]}
          rows={[
            [
              <Link href="https://www.coldwellbanker.com/mo/gainesville/291-county-road-804/lid-P00800000HAZ8V6q7QHF8KqL0t3iEU4nT3BZdC5p">
                291 CR 804, Gainesville
              </Link>,
              "$55,000",
              "Gainesville ~5 min; Mountain Home AR ~39 min. Springfield ~2 hr",
              "Keep as under-cap utilities. Not nearer a major city.",
            ],
            [
              <Link href="https://rivers.realty/mo-real-estate/silva/0-wayne-213-mls-26061620">
                0 Wayne 213, Silva
              </Link>,
              "$54,900",
              "~45 min Poplar Bluff",
              "Keep. Clock was already the gap.",
            ],
          ]}
        />
      </Stack>

      <Stack gap={8}>
        <H2>Dropped this pass (MO nearer-city hunt)</H2>
        <Table
          headers={["Place", "Looked like", "Why it is out"]}
          rowTone={[
            "danger",
            "danger",
            "danger",
            "danger",
            "danger",
            "danger",
            "danger",
            "danger",
          ]}
          rows={[
            [
              <Link href="https://www.coldwellbanker.com/mo/reeds-spring/3472-reno-springs-rd/lid-P00800000HKM57qe4nAtqKGfPqoPfqnQbDKFhgYb">
                3472 Reno Springs Rd, Reeds Spring
              </Link>,
              "$90k, 5 ac, well + septic + electric from prior home",
              "Coldwell Pending 17 Nov 2026 (updated 11:56 AM).",
            ],
            [
              <Link href="https://www.coldwellbanker.com/mo/alton/1640-county-road-203/lid-P00800000HByR4QfFsuAY3EYPlw6f8hVr2bnrrmq">
                1640 CR 203, Alton
              </Link>,
              "Foreclosure ranch $89.5k, 5 ac",
              "Pending 16 Nov. Not a major-city clock anyway.",
            ],
            [
              <Link href="https://circastl.com/mo-real-estate/lonedell/1044-birch-drive-mls-26014451">
                1044 Birch Dr, Lonedell
              </Link>,
              "$35k, 2.47 ac, well + septic + Ameren",
              "HOA $65/year (West Woods). Out.",
            ],
            [
              <Link href="https://www.compass.com/homedetails/4838-Dulin-Creek-Rd-House-Springs-MO-63051/I2SMP_pid/">
                4838 Dulin Creek Rd, House Springs
              </Link>,
              "$75k, 6.49 ac, St. Louis south",
              "Electric/water available. Septic marked, sewer not connected. Not a tank + meter.",
            ],
            [
              <Link href="https://bhhsadv.com/mo-real-estate/de-soto/400-hill-side-road-mls-26048079">
                400 Hill Side Rd, De Soto
              </Link>,
              "$55k, 6 ac, older septic",
              "HOA $200/year. Electric at the road.",
            ],
            [
              <Link href="https://www.compass.com/homedetails/Lot-5-E-203rd-St-Belton-MO-64012/27FFN2_pid/">
                Lot 5 E 203rd St, Peculiar / Belton
              </Link>,
              "$215k, 5.2 ac, KC south",
              "Perc test required. Utilities at 203rd.",
            ],
            [
              <Link href="https://realtyexecutives.rewsllc.com/mo-real-estate/union/000-willow-creek-road-lot-2-mls-26059342">
                Willow Creek Rd Lot 2, Union
              </Link>,
              "$121.75k, 4.87 ac",
              "Septic approved, not installed. Electric at the road. HOA $500/year.",
            ],
            [
              <Link href="https://www.coldwellbanker.com/mo/springfield/4146-n-farm-road-145/lid-P00800000GsVsPKa4tDagawYxLPVnHVlAcI8icKz">
                4146 N Farm Rd 145, Springfield
              </Link>,
              "$49.9k, 2.16 ac, well + septic claimed",
              "MLS last updated 8 Jun 2025. Treat as stale until a 2026 primary refresh.",
            ],
          ]}
        />
      </Stack>
    </Stack>
  );
}
