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
        <H1>House already on the lot — Missouri Ozark</H1>
        <Text tone="secondary">
          Live refresh 30 Dec 2026, afternoon ET. Same locks as the 28 Dec
          Missouri pull: basement required, inside 30 minutes of Ozark MO,
          Active or Contingent, electric meter on the lot, septic or sewer
          in, more than 1 acre, no HOA, cash under about $300k. Modular on
          a basement ranks first.
        </Text>
      </Stack>

      <Grid columns={4} gap={12}>
        <Stat value="0" label="Active keeps" tone="warning" />
        <Stat value="1" label="Prior keep now Pending" />
        <Stat value="2" label="Active past the 30-min clock" />
        <Stat value="0" label="Modular on a basement" />
      </Grid>

      <Callout tone="warning" title="No Active keep on this board">
        292 Canopy is still Pending. 357 Fordland Hills is still Active with
        a walk-out basement, but Valhalla is about 33.6 minutes from 111 W
        Jay. 7159 W Farm Rd 140 has a walk-out and 4.33 acres inside the
        clock, listed at $335,000. 708 W Wren is now Pending and still 0.53
        acre. This refresh was not posted to Slack.
      </Callout>

      <Stack gap={8}>
        <H2>Near misses still worth watching</H2>
        <Table
          headers={["Listing", "Price", "Acres", "Status", "Why it is not a keep"]}
          columnAlign={["left", "right", "right", "left", "left"]}
          striped
          rows={[
            [
              <Link href="https://springfieldmohomesforsale.com/homes/292-canopy-drive-spokane-mo-65754-60335165/">
                292 Canopy Dr, Spokane MO
              </Link>,
              "$299,900",
              "4.59",
              "Pending",
              "Walk-out basement, septic, well, no HOA. About 28 min Ozark. Pending drops.",
            ],
            [
              <Link href="https://springfieldmohomesforsale.com/homes/357-fordland-hills-drive-fordland-mo-65652-60337470/">
                357 Fordland Hills Dr, Fordland MO
              </Link>,
              "$259,000",
              "4.30",
              "Active",
              "Walk-out basement, septic, well, no HOA. About 33.6 min Ozark, past the clock.",
            ],
            [
              <Link href="https://www.zillow.com/homedetails/7159-W-Farm-Road-140-Springfield-MO-65802/50272901_zpid/">
                7159 W Farm Rd 140, Springfield MO
              </Link>,
              "$335,000",
              "4.33",
              "Active",
              "Walk-out basement, septic, well, no HOA. About 28.7 min Ozark. Over the cash ceiling.",
            ],
            [
              <Link href="https://www.zillow.com/homes/563-Highlandville-Rd-Highlandville-MO-65669_rb/">
                563 Highlandville Rd, Highlandville MO
              </Link>,
              "$130,000",
              "1.41",
              "FSBO",
              "Unfinished basement. Live page does not confirm meter on the lot or septic/sewer. About 16.5 min.",
            ],
            [
              <Link href="https://springfieldmohomesforsale.com/homes/708-w-wren-street-ozark-mo-65721-60340466/">
                708 W Wren St, Ozark MO
              </Link>,
              "$274,800",
              "0.53",
              "Pending",
              "Finished basement and city sewer. 0.53 acre fails, and Pending drops.",
            ],
          ]}
        />
      </Stack>

      <Divider />

      <Stack gap={8}>
        <H2>Dropped this pull</H2>
        <Text tone="secondary">
          Same-day pages. Each address is a listing link that shows that one
          house.
        </Text>
        <Table
          headers={["Listing", "Why it dropped"]}
          striped
          rows={[
            [
              <Link href="https://springfieldmohomesforsale.com/homes/292-canopy-drive-spokane-mo-65754-60335165/">
                292 Canopy Dr, Spokane MO
              </Link>,
              "Pending $299,900. Walk-out, 4.59 ac, septic. About 28 min Ozark.",
            ],
            [
              <Link href="https://springfieldmohomesforsale.com/homes/357-fordland-hills-drive-fordland-mo-65652-60337470/">
                357 Fordland Hills Dr, Fordland MO
              </Link>,
              "Active $259,000, walk-out, 4.3 ac. About 33.6 min Ozark.",
            ],
            [
              <Link href="https://www.zillow.com/homes/563-Highlandville-Rd-Highlandville-MO-65669_rb/">
                563 Highlandville Rd, Highlandville MO
              </Link>,
              "FSBO $130,000, 1.41 ac, basement. Meter and septic not confirmed.",
            ],
            [
              <Link href="https://springfieldmohomesforsale.com/homes/708-w-wren-street-ozark-mo-65721-60340466/">
                708 W Wren St, Ozark MO
              </Link>,
              "Pending $274,800. Finished basement. 0.53 ac.",
            ],
            [
              <Link href="https://www.zillow.com/homedetails/7159-W-Farm-Road-140-Springfield-MO-65802/50272901_zpid/">
                7159 W Farm Rd 140, Springfield MO
              </Link>,
              "Active $335,000. Walk-out, 4.33 ac. About 28.7 min. Over the cash ceiling.",
            ],
            [
              <Link href="https://www.weichert.com/139953025/">
                250 Bertie Day Rd, Forsyth MO
              </Link>,
              "Active $300,000, walk-out, 3 ac. About 46.5 min Ozark.",
            ],
            [
              <Link href="https://springfieldmohomesforsale.com/homes/2600-tennessee-road-ozark-mo-65721-60337148/">
                2600 Tennessee Rd, Ozark MO
              </Link>,
              "Pending $415,000. Walk-out, 6.3 ac. Over the cash ceiling.",
            ],
            [
              <Link href="https://springfieldmohomesforsale.com/homes/700-hiawatha-road-fordland-mo-65652-60332777/">
                700 Hiawatha Rd, Fordland MO
              </Link>,
              "Pending $339,900. Walk-out, 5 ac. Over the cash ceiling.",
            ],
            [
              <Link href="https://springfieldmohomesforsale.com/homes/218-reno-hollow-road-spokane-mo-65754-60330247/">
                218 Reno Hollow Rd, Spokane MO
              </Link>,
              "Active $334,900. Walk-out, 2.3 ac. Over the cash ceiling.",
            ],
            [
              <Link href="https://springfieldmohomesforsale.com/homes/3303-n-31st-street-ozark-mo-65721-60340126/">
                3303 N 31st St, Ozark MO
              </Link>,
              "Active $355,000, walk-out basement. 0.24 ac.",
            ],
            [
              <Link href="https://springfieldmohomesforsale.com/homes/1103-e-lark-street-ozark-mo-65721-60336840/">
                1103 E Lark St, Ozark MO
              </Link>,
              "Active $269,900, walk-out basement. 0.48 ac.",
            ],
            [
              <Link href="https://springfieldmohomesforsale.com/homes/2702-s-14th-street-ozark-mo-65721-60335645/">
                2702 S 14th St, Ozark MO
              </Link>,
              "Active $285,000, walk-out basement. 0.39 ac.",
            ],
            [
              <Link href="https://springfieldmohomesforsale.com/homes/711-s-rice-street-nixa-mo-65714-60337475/">
                711 S Rice St, Nixa MO
              </Link>,
              "Active $279,900, walk-out basement. 0.22 ac.",
            ],
            [
              <Link href="https://springfieldmohomesforsale.com/homes/306-s-center-street-fordland-mo-65652-60339625/">
                306 S Center St, Fordland MO
              </Link>,
              "Active $185,900, unfinished basement. 0.37 ac.",
            ],
            [
              <Link href="https://springfieldmohomesforsale.com/homes/311-e-jackson-street-ozark-mo-65721-60333753/">
                311 E Jackson St, Ozark MO
              </Link>,
              "Active $219,900, walk-out basement. 1.00 acre fails.",
            ],
            [
              <Link href="https://springfieldmohomesforsale.com/homes/484-lodge-pole-drive-ozark-mo-65721-60333242/">
                484 Lodge Pole Dr, Ozark MO
              </Link>,
              "Active $259,900. 1.00 acre fails. No basement.",
            ],
            [
              <Link href="https://springfieldmohomesforsale.com/homes/650-hidden-pond-drive-fordland-mo-65652-60325060/">
                650 Hidden Pond Dr, Fordland MO
              </Link>,
              "Active $160,000, 3 ac, septic. Slab / no basement.",
            ],
            [
              <Link href="https://springfieldmohomesforsale.com/homes/145-red-rock-drive-rogersville-mo-65742-60340060/">
                145 Red Rock Dr, Rogersville MO
              </Link>,
              "Active $299,900, 3.92 ac, septic. No basement.",
            ],
            [
              <Link href="https://springfieldmohomesforsale.com/homes/96-chapel-hill-drive-rogersville-mo-65742-60339791/">
                96 Chapel Hill Dr, Rogersville MO
              </Link>,
              "Active $265,000, 3.01 ac, septic. No basement.",
            ],
            [
              <Link href="https://foxandriley.com/mo-real-estate/fordland/4099-state-highway-ff-mls-60339645">
                4099 State Hwy FF, Fordland MO
              </Link>,
              "Active $295,000, 11.28 ac. Slab / no basement. Lagoon.",
            ],
            [
              <Link href="https://www.weichert.com/139948282/">
                8295 E Farm Rd 192, Rogersville MO
              </Link>,
              "Pending $290,000, 5.12 ac. No basement.",
            ],
            [
              <Link href="https://www.zillow.com/homedetails/527-State-Highway-Kk-Fordland-MO-65652/112497627_zpid/">
                527 State Hwy KK, Fordland MO
              </Link>,
              "For sale $249,900, 3 ac. Earth berm. No basement listed.",
            ],
            [
              <Link href="https://springfieldmohomesforsale.com/homes/1885-n-14th-street-ozark-mo-65721-60339755/">
                1885 N 14th St, Ozark MO
              </Link>,
              "Active $80,000, 1.07 ac. Mobile / HUD.",
            ],
            [
              <Link href="https://www.zillow.com/homes/149-Short-Leaf-Dr,-Ozark,-MO-65721_rb/">
                149 Short Leaf Dr, Ozark MO
              </Link>,
              "FSBO $128,000, 1.5 ac. Foundation tie-downs.",
            ],
            [
              <Link href="https://springfieldmohomesforsale.com/homes/3679-two-rivers-road-highlandville-mo-65669-60323896/">
                3679 Two Rivers Rd, Highlandville MO
              </Link>,
              "Active $139,500, 3.16 ac. Mobile home. No basement.",
            ],
            [
              <Link href="https://springfieldmohomesforsale.com/homes/2065-normandy-road-fordland-mo-65652-60335948/">
                2065 Normandy Rd, Fordland MO
              </Link>,
              "Active $160,000, 7.19 ac. Mobile home. Lagoon.",
            ],
            [
              <Link href="https://springfieldmohomesforsale.com/homes/551-hidden-pond-drive-fordland-mo-65652-60329604/">
                551 Hidden Pond Dr, Fordland MO
              </Link>,
              "Active $224,900, 3 ac. No basement. HOA $70/yr.",
            ],
            [
              <Link href="https://springfieldmohomesforsale.com/homes/274-state-highway-kk-rogersville-mo-65742-60333001/">
                274 State Hwy KK, Rogersville MO
              </Link>,
              "Active $249,900. 0.96 ac. No basement.",
            ],
            [
              <Link href="https://springfieldmohomesforsale.com/homes/466-state-highway-vv-rogersville-mo-65742-60336340/">
                466 State Hwy VV, Rogersville MO
              </Link>,
              "Active $249,900, 5 ac. No basement.",
            ],
            [
              <Link href="https://springfieldmohomesforsale.com/homes/1672-green-valley-road-clever-mo-65631-60338483/">
                1672 Green Valley Rd, Clever MO
              </Link>,
              "Active $199,900, 3.2 ac. No basement.",
            ],
            [
              <Link href="https://springfieldmohomesforsale.com/homes/212-primrose-lane-clever-mo-65631-60334302/">
                212 Primrose Ln, Clever MO
              </Link>,
              "Active $220,000, 1.1 ac. No basement.",
            ],
            [
              <Link href="https://springfieldmohomesforsale.com/homes/9083-state-highway-a-billings-mo-65610-60325065/">
                9083 State Hwy A, Billings MO
              </Link>,
              "Active $225,000, 3.53 ac. Berm. No basement. About 32.6 min.",
            ],
            [
              <Link href="https://foxandriley.com/mo-real-estate/billings/173-evergreen-circle-mls-60339826">
                173 Evergreen Cir, Billings MO
              </Link>,
              "Active $196,000, 1.67 ac. Manufactured / HUD.",
            ],
            [
              <Link href="https://www.zillow.com/homedetails/3760-E-Shelby-Rd-Springfield-MO-65803/50224790_zpid/">
                3760 E Shelby Rd, Springfield MO
              </Link>,
              "Active $299,000, 4.8 ac. About 34.4 min Ozark. No basement on the page.",
            ],
            [
              <Link href="https://www.zillow.com/homedetails/194-State-Highway-Mm-Niangua-MO-65713/2100832049_zpid/">
                194 State Hwy MM, Niangua MO
              </Link>,
              "Active $289,900, 3.06 ac. Past the Ozark clock. No basement on the page.",
            ],
          ]}
        />
      </Stack>

      <Text tone="tertiary" size="small">
        Source: same-day Redfin, Zillow, Craigslist, Facebook Marketplace,
        and primary MLS/broker pages. Drive times from Valhalla, origin 111
        W Jay St, Ozark. Tennessee 28 Dec board stays parked. Canvas
        https://cursor.com/canvas/store-8a05927e-1c38-4567-aeda-d9360de1667b/4c72b134-faab-4083-bf14-9d7120652b30
      </Text>
    </Stack>
  );
}
