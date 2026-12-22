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

export default function TnMajorCityLand() {
  return (
    <Stack gap={24}>
      <Stack gap={8}>
        <H1>Tennessee lots nearer major cities</H1>
        <Text tone="secondary">
          Same-day pass 17 Nov 2026. Same locks as the nationwide hunt: Active
          or Contingent, more than 1 acre, city/utility electric on the lot,
          septic tank in, no HOA, ceiling ~$300k. Compared to 819 Jama Way
          (Maryville / Knoxville airport edge) and other TN rows already on
          the board.
        </Text>
      </Stack>

      <Grid columns={4} gap={12}>
        <Stat value="1" label="Closer than Jama to a major city and still under cap" />
        <Stat value="3" label="New TN Actives that plausibly hit meter + tank" />
        <Stat value="0" label="Nashville or Murfreesboro lots with tank + meter under $300k" />
        <Stat value="Jama" label="Still the Knoxville-edge vacant" />
      </Grid>

      <Callout tone="warning" title="Nashville and Murfreesboro stay empty at these locks">
        Ashland City, White Bluff, Woodbury, Chapel Hill, and Halls / Brown Gap
        advertise septic approval or power at the road. That is not a tank on
        the lot and not a meter on the lot. Culleoka claims septic in place in
        the blurb and “two septic sites” in the headline — treat as unverified.
      </Callout>

      <Stack gap={8}>
        <H2>Closer to a major city than Jama Way</H2>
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
          rowTone={["info", "warning", "warning"]}
          rows={[
            [
              <Link href="https://www.redfin.com/TN/Clarksville/1200-River-Rd-37040/home/143401610">
                1200 River Rd, Clarksville
              </Link>,
              "$200,000",
              "15.7",
              "~3 miles downtown Clarksville; Nashville ~50–60 min",
              "Electric + well + septic in. Unwarranted existing house.",
              "Closest major-city clock on this pass. River frontage — flood on part of the tract even if the pad is claimed dry. R-1 AG: live-in RV + STR still need a county check. Last MLS price change 8 Jun.",
            ],
            [
              <Link href="https://www.deselmsrealestate.com/homes/658-Corvin-Road-NE/Cleveland/TN/37323/178209443/">
                658 Corvin Rd NE, Cleveland
              </Link>,
              "$88,500",
              "2.9",
              "Cleveland city ~10–15 min; Chattanooga downtown ~30–40 min",
              "Electric + water meter + 3-bed septic in. Storage building with power.",
              "Under the vacant preference. MLS Association No. Singlewide on site at no value (teardown, not a house). Stream on the lot. Price cut 13 Nov. FAR zoning / RV+STR still a county check.",
            ],
            [
              <Link href="https://www.groomeco.com/property/10219551/">
                1120 Donelson Dr, Eads
              </Link>,
              "$130,000",
              "2",
              "Memphis east / Collierville–Germantown ~25–35 min",
              "MLS utilities: electricity + two septic tanks.",
              "No recorded subdivision. 1974 mobile on site at no value. Fayette County RV+STR still a county check. Price $130k on Groome vs $150k on some portals.",
            ],
          ]}
        />
      </Stack>

      <Stack gap={8}>
        <H2>Already on the board (clock comparison)</H2>
        <Table
          headers={["Listing", "Price", "Clock vs a major city", "Keep?"]}
          columnAlign={["left", "right", "left", "left"]}
          rowTone={["info", "neutral", "neutral"]}
          rows={[
            [
              <Link href="https://www.remax.com/tn/maryville/home-details/819-jama-way-maryville-tn-37803/15510944931356376420/M00000582/1333587">
                819 Jama Way, Maryville
              </Link>,
              "$154,900",
              "Downtown Maryville ~10 min; TYS ~15 min; Knoxville downtown ~25–35 min",
              "Still the Knoxville-edge vacant. Active. Weather head damaged; water leak; septic needs a pump/inspect for a build. Camper hookup claimed.",
            ],
            [
              <Link href="https://www.thfre.com/property/3309049/">
                737 Lee Hollow Rd, Indian Mound
              </Link>,
              "$73,000",
              "Clarksville ~33 min (Hwy 79) — outside a tight 30-min downtown clock",
              "Keep as under-cap + utilities. ROFR. Not closer than Jama to a major city.",
            ],
            [
              <Link href="https://www.coldwellbanker.com/tn/millington/0-gragg-rd/lid-P00800000H6U7qzHUBFEzz5LptExdjv1e6ZDYkyq">
                0 Gragg Rd, Millington
              </Link>,
              "$180,000",
              "North Memphis / Millington. Austin Peay highway corner",
              "Tank + meters claimed. Flag: highway frontage; Gragg Estates Sec B (CC&Rs until docs). Electric meter vs “available” still verify on site.",
            ],
          ]}
        />
      </Stack>

      <Stack gap={8}>
        <H2>Dropped this pass (TN, nearer-city hunt)</H2>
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
              <Link href="https://www.tnsmokymtnrealty.com/property/312103/">
                2405 Deep Spring Ln, Sevierville
              </Link>,
              "$172.5k, 5.18 ac, electric + well + septic",
              "Annual HOA. Homestead in Wears Valley.",
            ],
            [
              <Link href="https://www.compass.com/homedetails/4732-Brown-Gap-Rd-Knoxville-TN-37918/TOOFD_pid/">
                4732 Brown Gap Rd, Knoxville
              </Link>,
              "$127.5k, 1.37 ac, Halls",
              "Septic permit, not a tank. Electric/water available.",
            ],
            [
              <Link href="https://pagaly.com/under-190k-near-nashville-8-acre-creekside-meadow-with-100-ft-rock-cliff-approved-septic/">
                100 Henley Rd, Ashland City
              </Link>,
              "$188k, 8 ac, ~25–30 min downtown Nashville",
              "Septic permit. Electric and water at the road.",
            ],
            [
              <Link href="https://www.nashvillesmls.com/listing/3314275-1-old-county-house-rd-white-bluff-tn-37187/">
                1 Old County House Rd, White Bluff
              </Link>,
              "$169.9k, 5 ac",
              "3-bed septic approval. Electric at the road.",
            ],
            [
              <Link href="https://www.coldwellbanker.com/tn/woodbury/2917-old-mcminnville-hwy/lid-P00800000HCtXLrM0ijaeX4VDIsGNOT8JLM67qtw">
                2917 Old McMinnville Hwy, Woodbury
              </Link>,
              "$132.5k, 5.02 ac",
              "3-bed septic permit. Electric at the road.",
            ],
            [
              <Link href="https://usdaproperties.com/property/tn/37323/9017454917/">
                367 Humbard Rd SE, Cleveland
              </Link>,
              "$89.9k, 2.31 ac, 1,000-gal tank (2025)",
              "Electricity at the road. Seller used solar for the camper.",
            ],
            [
              <Link href="https://www.thfre.com/property/3304285/">
                2523 Baptist Church Rd, Culleoka
              </Link>,
              "$274k, 7.56 ac, ~20 min Columbia",
              "Headline is two septic sites. MLS utilities show water available. Not a clean tank + meter hit. Columbia is not Nashville.",
            ],
            [
              <Link href="https://www.remax.com/tn/franklin/home-details/5904-davis-hollow-rd-franklin-tn-37064/9414447943619628399/M00000574/2807344">
                5904 Davis Hollow Rd, Franklin
              </Link>,
              "$108.5k, existing septic + new electric",
              "0.65 acre. Fails >1 acre.",
            ],
          ]}
        />
      </Stack>
    </Stack>
  );
}
