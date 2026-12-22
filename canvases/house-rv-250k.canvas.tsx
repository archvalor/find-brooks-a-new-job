import {
  Callout,
  Divider,
  Grid,
  H1,
  H2,
  H3,
  Link,
  Stack,
  Stat,
  Table,
  Text,
} from "cursor/canvas";

export default function HouseRv250k() {
  return (
    <Stack gap={24}>
      <Stack gap={8}>
        <H1>Land or house plus RV</H1>
        <Text tone="secondary">
          Two viable shapes, same other locks: Active or Contingent, more than 1 acre,
          city/utility electric on the lot, septic in, no HOA, ~30 min of a
          town, US except Alaska and Texas. An RV pedestal is a plus, not a
          must. Vacant land with no house is a full option (~$100k preferred).
          Site-built house or cabin is the other.
          Hunt ceiling ~$300k. Mobile and manufactured homes are out. Basement
          is a plus, not a must. Live pull 23 Nov 2026, evening ET.
          Map: all US states except Alaska and Texas, equal weight.
        </Text>
      </Stack>

      <Grid columns={4} gap={12}>
        <Stat value="2" label="Viable shapes: vacant or house" />
        <Stat value="7" label="Vacant under $100k (incl. Contingent)" />
        <Stat value="2" label="House in results (Sims + Casper)" />
        <Stat value="0" label="House Actives with a basement" />
      </Grid>

      <Callout tone="warning" title="$300k spends almost the cash-house pool">
        Taxable + managed is about $327k. A $240k–$300k buy leaves little
        for the 3-year cash house. Vacant under ~$100k does not have that
        problem. Stretch vacant under $300k sits in between.
      </Callout>

      <Stack gap={8}>
        <H2>Viable vacant (no house)</H2>
        <Text>
          Full option going forward. Electric and septic already on the lot.
          Rank is fit under the ~$100k vacant preference, then stretch vacant
          under the ~$300k ceiling. Status re-fetched 10 Nov 2026 late
          evening. Pedestal not required.
        </Text>
        <Table
          headers={[
            "Rank",
            "Listing",
            "Price",
            "Acres",
            "Power + septic",
            "Gap",
          ]}
          columnAlign={[
            "right",
            "left",
            "right",
            "right",
            "left",
            "left",
          ]}
          rowTone={[
            "info",
            "neutral",
            "warning",
            "warning",
            "warning",
            "warning",
            "warning",
            "warning",
            "neutral",
            "neutral",
            "neutral",
            "neutral",
            "neutral",
            "neutral",
            "neutral",
          ]}
          rows={[
            [
              "1",
              <Link href="https://www.coldwellbanker.com/mo/gainesville/291-county-road-804/lid-P00800000HAZ8V6q7QHF8KqL0t3iEU4nT3BZdC5p">
                291 CR 804, Gainesville MO
              </Link>,
              "$40,000",
              "3.33",
              "Electric + well + septic/lagoon; RV pad",
              "Still Active (CB 8 Nov). Mountain Home AR ~39 min.",
            ],
            [
              "2",
              <Link href="https://bluegrassteam.com/property/94-1720108-1330-River-Rd-Clarkson-KY-42726/">
                1330 River Rd, Clarkson KY
              </Link>,
              "$40,000",
              "1.33",
              "Public water + electric + septic in",
              "MLS 1720108 still Active (CB 30 Oct). Do not use the adjacent 2.24-ac MLS 1720104 (power at road, no septic).",
            ],
            [
              "3",
              <Link href="https://rivers.realty/mo-real-estate/silva/0-wayne-213-mls-26061620">
                0 Wayne 213, Silva MO
              </Link>,
              "$54,900",
              "2.04",
              "Electric + well + septic tank",
              "New this pull (listed 23 Sep). Clock is ~45 min to Poplar Bluff / Farmington.",
            ],
            [
              "4",
              <Link href="https://www.thfre.com/property/3309049/">
                737 Lee Hollow Rd, Indian Mound TN
              </Link>,
              "$73,000",
              "7.64",
              "Electric, well, septic",
              "Still Active. Accepted offer + 48-hr ROFR still in remarks. Mobile on site as-is.",
            ],
            [
              "5",
              <Link href="https://usdaproperties.com/property/ks/67005/8973832683/">
                8504 US Hwy 166, Arkansas City KS
              </Link>,
              "$50,000",
              "2.62",
              "Electric + two septics + RV hookups",
              "Nationwide pass. Contingent. Flood zone. Industrial zoning.",
            ],
            [
              "6",
              <Link href="https://canaanrealtyny.com/ny/springwater/8804-becker-road/">
                8804 Becker Rd, Springwater NY
              </Link>,
              "$56,900",
              "1.4",
              "100-amp + 30-amp RV + holding tank",
              "Nationwide pass. Holding tank, not a drainfield. Tiny cabin on site.",
            ],
            [
              "7",
              <Link href="https://www.nmhousesearch.com/listing/1113491-108-alamillo-road-san-acacia-nm-87831/">
                108 Alamillo Rd, San Acacia NM
              </Link>,
              "$80,000",
              "1.40",
              "Electricity connected + new 3-bed septic",
              "Nationwide pass. Socorro ~20 min. Confirm RV/STR on the land grant.",
            ],
            [
              "8",
              <Link href="https://www.soldbyfarley.com/property/243934/">
                706 Topside Dr, Spencer TN
              </Link>,
              "$119,000",
              "6.5",
              "Septic + dual 50/30/20-amp pads",
              "Still $119k. Under $300k ceiling. No Slack price-drop ping.",
            ],
            [
              "9",
              <Link href="https://www.remax-midstates.com/realestate/details/118083678/910-mc-7097-flippin-ar-72634">
                910 MC 7097, Flippin AR
              </Link>,
              "$119,900",
              "6",
              "50-amp RV pad + onsite septic + 200-amp",
              "New this pull. Cotter ~5 min. Rural water + sewer noted.",
            ],
            [
              "10",
              <Link href="https://theknoxfox.com/home/819-jama-way-maryville-tn-37803-7114aec3">
                819 Jama Way, Maryville TN
              </Link>,
              "$154,900",
              "5",
              "Utility electric + septic on lot",
              "New this pull (pedestal not required). Weather head damaged. Water leak. Camper can hook up. Maryville ~10 min.",
            ],
            [
              "11",
              <Link href="https://www.compass.com/homedetails/1020-Rhodes-Rd-Bybee-TN-37713/TKGWU_pid/">
                1020 Rhodes Rd, Bybee TN
              </Link>,
              "$145,000",
              "5.39",
              "Well + septic + 50-amp",
              "New this pull. Unrestricted. Newport / Morristown.",
            ],
            [
              "12",
              <Link href="https://www.soldbyfarley.com/property/245594/">
                186 Crockett Cemetery Rd, Jamestown TN
              </Link>,
              "$179,000",
              "9.27",
              "200-amp building + septic",
              "New this pull. Shop for RV, not a house. Unrestricted.",
            ],
            [
              "13",
              <Link href="https://www.compass.com/homedetails/22-Old-Bullen-Gap-Rd-Blue-Ridge-GA-30513/QVYQT_pid/">
                22 Old Bullen Gap, Blue Ridge GA
              </Link>,
              "$189,900",
              "4.27",
              "Two RV hookups + septic",
              "Still Active. Minutes from downtown Blue Ridge.",
            ],
            [
              "14",
              <Link href="https://bdgpartners.com/listing/mtrmls/3521011/Dover/234-Lower-Standing-Rock-Rd/">
                234 Lower Standing Rock Rd, Dover TN
              </Link>,
              "$235,000",
              "13.3",
              "Power + well + septic + two RV hookups",
              "Revived at $300k ceiling. Garage + 10x20 building, not a house. MLS updated 10 Nov.",
            ],
          ]}
        />
      </Stack>

      <Stack gap={8}>
        <H2>Viable house</H2>
        <Text>
          Rank is site-built house plus city electric and septic. An RV
          pedestal is a plus, not a must. Contingent stays in this table.
          Mobile / manufactured homes are excluded. A basement would bump
          rank. Call the agent the same day before treating status as live.
        </Text>
        <Table
          headers={[
            "Rank",
            "Listing",
            "Price",
            "Acres",
            "House",
            "Basement",
            "RV",
            "Gap",
          ]}
          columnAlign={[
            "right",
            "left",
            "right",
            "right",
            "left",
            "left",
            "left",
            "left",
          ]}
          rowTone={["info", "neutral"]}
          rows={[
            [
              "1",
              <Link href="https://searcy.remaxarkansas.com/realestate/details/133959721/660-barber-road-sims-ar-71969">
                660 Barber Rd, Sims AR
              </Link>,
              "$79,000",
              "1.15",
              "2022 tiny home, 312 sqft",
              "None (crawl). Storm shelter on site.",
              "RV hookup stated; amp not in MLS",
              "Not a mobile home. No HOA. New septic. Mount Ida ~15 min. Still Active.",
            ],
            [
              "2",
              <Link href="https://www.coldwellbanker.com/wy/casper/16471-us-hwy-2026-hwy/lid-P00800000HF9BTCsjuqpfRTIYYfKkCqcgzLrnLC7">
                16471 Hwy 20, Casper WY
              </Link>,
              "$240,000",
              "40",
              "1-bed wood-sided cottage",
              "None",
              "50-amp + three 30-amp + 3 septic dumps",
              "Still Active (CB 5 Nov). Single-family, not manufactured.",
            ],
          ]}
        />
      </Stack>

      <Callout tone="neutral" title="Contingent stays in results">
        Contingent is on the board every refresh. Pending, Sold, Expired,
        and Withdrawn stay in Dropped. No Contingent house on this board
        after Valley Head sold 20 Nov.
      </Callout>

      <Stack gap={8}>
        <H2>Dropped this pull</H2>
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
            "danger",
            "danger",
            "danger",
            "danger",
            "danger",
          ]}
          rows={[
            [
              <Link href="https://www.realtysouth.com/realestate/details/52466989/519-carmichael-road-valley-head-al-35989">
                519 Carmichael Rd, Valley Head AL
              </Link>,
              "1940 house + full RV, 2 ac, $195k Contingent",
              "Sold 20 Nov 2026 for $200k.",
            ],
            [
              <Link href="https://www.thfre.com/property/136895/">
                8907 Hwy 218 Byp, Paris TN
              </Link>,
              "Shop + 50-amp RV + septic, $209.9k",
              "Pending 23 Nov. Not a house.",
            ],
            [
              <Link href="https://www.coldwellbanker.com/mo/alton/1640-county-road-203/lid-P00800000HByR4QfFsuAY3EYPlw6f8hVr2bnrrmq">
                1640 CR 203, Alton MO
              </Link>,
              "Foreclosure ranch $89.5k, 5 ac, well + septic",
              "Coldwell Pending 16 Nov 2026. RE/MAX still stale-Active $99k.",
            ],
            [
              <Link href="https://www.teamalandsandy.com/real-estate/tbd-n-highway-80-st-david-az-85630/22610602/195172650">
                TBD N Hwy 80, St. David AZ
              </Link>,
              "$91k, 9.01 ac, septic + electric + well",
              "CC&Rs / deed restrictions marked yes. Out until docs clearly allow live-in RV + guest RV + STR.",
            ],
            [
              <Link href="https://www.coldwellbanker.com/az/golden-valley/3224-s-amythest-rd/lid-P00800000HFZascU0d2ZvhlYA5gYz5zrjdby6nfi">
                3224 S Amethyst Rd, Golden Valley AZ
              </Link>,
              "$75.9k, 2.21 ac, 200-amp + 50-amp + septic",
              "Coldwell: Sold 6 Nov 2026. Compass still stale-Active.",
            ],
            [
              <Link href="https://www.edinarealty.com/realestate/details/85475995/16876-southview-trail-stone-lake-wi-54876">
                16876 Southview Trl, Stone Lake WI
              </Link>,
              "$60k, 1.91 ac, septic + well + power",
              "Edina: Off Market. Coldwell still syndicates Active.",
            ],
            [
              <Link href="https://usdaproperties.com/property/tn/37339/7437136328/">
                767 Wichser Rd, Gruetli-Laager TN
              </Link>,
              "Bank-owned 8 ac, $68k",
              "Pending. Septic only “believed” in place. Electric available, not confirmed metered.",
            ],
            [
              <Link href="https://www.choosecapstone.com/land/rlt/3610874/3170-richland-harbor-rd-waverly-tn-37185">
                3170 Richland Harbor Rd, Waverly TN
              </Link>,
              "$125k vacant pad + 50-amp + septic",
              "Sold ~30 Oct 2026 for $107,900. THFRE still stale-Active.",
            ],
            [
              <Link href="https://www.innovatelistings.com/property/tnknox-20260824190342080801000000/">
                592 Morgan Co Hwy, Harriman TN
              </Link>,
              "$160k shop-bath + dual 50-amp",
              "Pending — continue to show (3 Nov). Was $165k.",
            ],
            [
              <Link href="https://www.compass.com/homedetails/1375-Sticky-Ridge-Rd-Reagan-TN-38368/T73KH_pid/">
                1375 Sticky Ridge Rd, Reagan TN
              </Link>,
              "$77,777 dwelling + 50-amp RV site",
              "Mobile home. Out.",
            ],
            [
              <Link href="https://www.swaffordrealtyandauction.com/listings/109-music-road/">
                109 Music Rd, Mountain View AR
              </Link>,
              "Cabin + 30-amp RV",
              "Off market as of 8 Oct. 30-amp was already a gap.",
            ],
            [
              <Link href="https://www.landwatch.com/fulton-county-arkansas-homes-for-sale/pid/425994606">
                743 The Day Rd, Ash Flat AR
              </Link>,
              "Cabin + 30/50-amp",
              "Sold 15 May 2026.",
            ],
            [
              <Link href="https://www.compass.com/homedetails/1034-Gadsden-Way-Spencer-TN-38585/SC3CV_pid/">
                1034 Gadsden Way, Spencer TN
              </Link>,
              "Cabin + RV pad, 31.58 ac, $299,900",
              "Sewer/septic none. Not a septic-in lot. Possible MH on remarks.",
            ],
          ]}
        />
      </Stack>

      <Divider />

      <Stack gap={8}>
        <H2>Next move</H2>
        <H3>Call first</H3>
        <Text>
          Vacant: Gainesville (Riley Collins, 417-712-1924) and Clarkson
          MLS 1720108 (Ashlie Pearce, 502-536-9036) — not the adjacent
          2.24-ac at-road lot. House: Sims (Edwenna Rowland, 870-867-2215)
          for 50-amp vs 30-amp; Casper (Taylor Thornton, 307-267-3576)
          still Active. Valley Head stays on the board while Contingent. Alton
          MO foreclosure: Darron Combs, Century 21, 417-264-7000.
        </Text>
        <H3>If you need two 50-amp pads and will take a shop-bath</H3>
        <Text>
          Harriman went Pending 3 Nov. Paris TN at $209.9k is the remaining
          Active 50-amp-plus-septic shop under this cap. That is not a house.
        </Text>
        <Text tone="secondary">
          Source: broker/MLS pages pulled 10 Nov 2026 late evening. Syndication that
          disagrees with MLS status is stale.
        </Text>
      </Stack>
    </Stack>
  );
}
