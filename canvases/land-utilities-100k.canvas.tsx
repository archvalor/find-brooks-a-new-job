import {
  Callout,
  Card,
  CardBody,
  CardHeader,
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

export default function LandUtilities100k() {
  return (
    <Stack gap={24}>
      <Stack gap={8}>
        <H1>Land with power and septic</H1>
        <Text tone="secondary">
          Live refresh 23 Nov 2026, evening ET. Vacant preferred ~$100k. Hunt
          ceiling ~$300k. City/utility electric on the lot is required; an RV
          pedestal is not. Vacant with no house is a full option, not a
          fallback.
          All US states except Alaska and Texas, equal weight — no priority
          belt. Snow is optional. State income tax is
          allowed. Active or Contingent. Housing + rental offset, not the $152k
          business.
        </Text>
      </Stack>

      <Grid columns={4} gap={12}>
        <Stat value="US − AK − TX" label="Hunt map" />
        <Stat value="7" label="Under $100k on board (incl. Contingent)" />
        <Stat value="$40k" label="Cheapest (Gainesville MO + Clarkson KY)" />
        <Stat value="Expired" label="Hilham TN" tone="warning" />
      </Grid>

      <Callout tone="warning" title="Hilham expired 25 Sep 2026">
        Compass MLS history for KAARMLS 1333829 shows Expired on 25 Sep.
        RE/MAX and Zillow still syndicate as Active — treat those as stale.
        The cleanest unzoned under-cap lot is off the board until it is
        relisted. Under-cap Actives: Gainesville MO $40k (cut 23 Nov), Clarkson KY $40k
        (septic-in lot), Silva MO $54.9k (clock gap), Lee Hollow TN $73k
        (offer + ROFR).
      </Callout>

      <Stack gap={8}>
        <H2>Map</H2>
        <Table
          headers={["Rule", "Lock"]}
          rows={[
            ["In", "All US states except Alaska and Texas, equal weight"],
            ["Priority belt", "Removed 10 Nov 2026. TN/AR/MO/KY is not first."],
            ["Alaska", "Hard no"],
            ["Texas", "Hard no (locked 10 Nov 2026)"],
            ["State income tax", "Allowed"],
            ["Snow", "Optional, not a must"],
            ["Still a plus", "0% wage tax if the lot also fits"],
          ]}
        />
      </Stack>

      <Stack gap={8}>
        <H2>Locked filters</H2>
        <Table
          headers={["Filter", "Lock"]}
          rows={[
            [
              "State tax",
              "Allowed. 0% wage tax is a plus, not a must. Alaska and Texas out.",
            ],
            ["Status", "Active or Contingent. Drop Sold, Pending, Expired."],
            ["Size", "More than 1 acre"],
            ["Electric", "City/utility meter on the lot. Pedestal not required."],
            ["Septic", "Tank installed, not perc"],
            ["Water", "Can add later"],
            ["HOA / POA", "Hard no. CC&Rs with no dues: out until docs allow RV+STR."],
            ["Clock", "~30 min of a city or large town"],
            ["Snow", "Optional"],
            ["Zoning", "Live in RV + guest pad + STR tiny house"],
            ["Cash", "~$100k preferred. Ceiling ~$300k. Do not spend emergency $35k or retirement."],
          ]}
        />
      </Stack>

      <Stack gap={8}>
        <H2>Ranked Active board</H2>
        <Text>
          Rank is fit, then time-to-close. Nationwide equal-weight pass 10 Nov
          evening. Hilham is still off the Active board. Pedestal not
          required. Call remaining agents before treating status as live.
        </Text>
        <Table
          headers={[
            "Rank",
            "Listing",
            "State",
            "Price",
            "Acres",
            "Power + septic",
            "Clock",
            "Gap",
          ]}
          columnAlign={[
            "right",
            "left",
            "left",
            "right",
            "right",
            "left",
            "left",
            "left",
          ]}
          rowTone={[
            "info",
            "warning",
            "warning",
            "warning",
            "warning",
            "warning",
            "warning",
            "warning",
            "neutral",
            "neutral",
            "neutral",
          ]}
          rows={[
            [
              "1",
              <Link href="https://www.coldwellbanker.com/mo/gainesville/291-county-road-804/lid-P00800000HAZ8V6q7QHF8KqL0t3iEU4nT3BZdC5p">
                291 CR 804, Gainesville
              </Link>,
              "MO tax",
              "$40,000",
              "3.33",
              "Electric + well + septic/lagoon; RV pad",
              "Gainesville ~5 min; Mountain Home AR ~39 min",
              "Price cut 23 Nov from $55k. Best remaining under-cap with an RV pad.",
            ],
            [
              "2",
              <Link href="https://bluegrassteam.com/property/94-1720108-1330-River-Rd-Clarkson-KY-42726/">
                1330 River Rd, Clarkson
              </Link>,
              "KY tax",
              "$40,000",
              "1.33",
              "Public water + electric + septic in",
              "Elizabethtown ~33 min",
              "MLS 1720108 still Active (CB 30 Oct). Skip adjacent MLS 1720104 (2.24 ac, power at road).",
            ],
            [
              "3",
              <Link href="https://rivers.realty/mo-real-estate/silva/0-wayne-213-mls-26061620">
                0 Wayne 213, Silva
              </Link>,
              "MO tax",
              "$54,900",
              "2.04",
              "Electric + well + septic tank",
              "~45 min Poplar Bluff / Farmington",
              "Clock is the gap. No HOA. Listed 23 Sep. Still Active 10 Nov.",
            ],
            [
              "4",
              <Link href="https://www.thfre.com/property/3309049/">
                737 Lee Hollow Rd, Indian Mound
              </Link>,
              "TN 0-tax",
              "$73,000",
              "7.64",
              "Electric, well, septic; mobile as-is",
              "Clarksville ~28–33 min",
              "Still Active. Accepted offer + 48-hr ROFR still in remarks.",
            ],
            [
              "5",
              <Link href="https://usdaproperties.com/property/ks/67005/8973832683/">
                8504 US Hwy 166, Arkansas City
              </Link>,
              "KS tax",
              "$50,000",
              "2.62",
              "Electric + two septics + RV hookups",
              "Arkansas City ~10 min",
              "Nationwide pass. Contingent. Flood zone. Industrial zoning. Keep while Contingent.",
            ],
            [
              "6",
              <Link href="https://canaanrealtyny.com/ny/springwater/8804-becker-road/">
                8804 Becker Rd, Springwater
              </Link>,
              "NY tax",
              "$56,900",
              "1.4",
              "100-amp + 30-amp RV + holding tank",
              "Finger Lakes towns ~20–30 min",
              "Nationwide pass. Septic is a holding tank, not a drainfield. Flag, still installed.",
            ],
            [
              "7",
              <Link href="https://www.nmhousesearch.com/listing/1113491-108-alamillo-road-san-acacia-nm-87831/">
                108 Alamillo Rd, San Acacia
              </Link>,
              "NM tax",
              "$80,000",
              "1.40",
              "Electricity connected + new 3-bed septic",
              "Socorro ~20 min; Albuquerque is not the clock",
              "Nationwide pass. Listed ~3 Nov. Community water. Confirm RV/STR on the land grant.",
            ],
            [
              "8",
              <Link href="https://www.soldbyfarley.com/property/243934/">
                706 Topside Dr, Spencer
              </Link>,
              "TN 0-tax",
              "$119,000",
              "6.5",
              "Septic + dual 50/30/20-amp pads",
              "Likely over 30 min of a real city",
              "Under $300k ceiling. Slack only if it drops below $119k.",
            ],
            [
              "9",
              <Link href="https://theknoxfox.com/home/819-jama-way-maryville-tn-37803-7114aec3">
                819 Jama Way, Maryville
              </Link>,
              "TN 0-tax",
              "$154,900",
              "5",
              "Utility electric + septic on lot",
              "Maryville ~10 min; Knoxville ~20–25 min",
              "New this pull. Pedestal not required. Weather head damaged. Water leak.",
            ],
            [
              "10",
              <Link href="https://www.compass.com/homedetails/16471-Highway-20-Casper-WY-82604/21K5OE_pid/">
                16471 Hwy 20, Casper
              </Link>,
              "WY 0-tax",
              "$240,000",
              "40",
              "200-amp, septic with 3 dumps, 50-amp + 3×30-amp",
              "Casper ~12 miles",
              "Still Active (CB 5 Nov). Stretch under the $300k ceiling.",
            ],
          ]}
        />
      </Stack>

      <Card>
        <CardHeader trailing={<Pill tone="warning" size="sm">Expired</Pill>}>
          Hilham TN is off the Active board
        </CardHeader>
        <CardBody>
          <Stack gap={12}>
            <Text>
              Compass MLS history: KAARMLS 1333829 Expired 25 Sep 2026. That
              was the cleanest unzoned under-cap lot (2.5 ac, septic + power +
              water tap, Livingston ~10 min). Syndication still showing Active
              is stale. Watch for a relist; do not write an offer on a dead MLS
              number.
            </Text>
          </Stack>
        </CardBody>
      </Card>

      <Card>
        <CardHeader trailing={<Pill tone="info" size="sm">Call these</Pill>}>
          Remaining under-cap Actives
        </CardHeader>
        <CardBody>
          <Stack gap={12}>
            <Text>
              Gainesville MO $55k: still Active. 3.33 acres, well, septic or
              lagoon, electric, RV pad, no HOA. Riley Collins 417-712-1924.
              Mountain Home AR is ~39 minutes.
            </Text>
            <Text>
              Clarkson KY $40k: MLS 1720108 still Active. 1.33 acres, public
              water, electric, septic. Ashlie Pearce 502-536-9036. Skip the
              adjacent 2.24-ac MLS 1720104 (power at the road). Elizabethtown
              ~33 min. Call Grayson County Planning at (270) 259-2104 before
              RV/STR.
            </Text>
            <Text>
              Silva MO $54.9k: new this pull. 2.04 acres, electric, well,
              septic tank, no HOA. Clock ~45 min to Poplar Bluff. Libby Clark,
              Poplar Bluff Realty.
            </Text>
            <Text>
              Lee Hollow TN $73k: THFRE still Active 10 Nov with the same
              accepted-offer / 48-hour ROFR language. Alison Seay 931-542-7882.
              Clarksville ~30 min. Unzoned Stewart County.
            </Text>
            <Text>
              Equal-weight new: San Acacia NM $80k (Jeffrey Rose, eXp,
              505-554-3873); Arkansas City KS $50k Contingent — listing page
              only (Lacey Pool); Springwater NY $56.9k holding tank (Canaan
              Realty). St. David AZ is off until CC&R docs allow RV+STR.
            </Text>
          </Stack>
        </CardBody>
      </Card>

      <Stack gap={8}>
        <H2>Dropped this pull (not tax or snow)</H2>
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
            "danger",
            "danger",
            "danger",
            "danger",
            "danger",
          ]}
          rows={[
            [
              <Link href="https://www.teamalandsandy.com/real-estate/tbd-n-highway-80-st-david-az-85630/22610602/195172650">
                TBD N Hwy 80, St. David AZ
              </Link>,
              "$91k, 9.01 ac, septic + electric + well, no HOA",
              "MLS CC&R / deed-restriction fields are yes. Out until those docs clearly allow live-in RV + guest RV + STR.",
            ],
            [
              <Link href="https://www.coldwellbanker.com/az/golden-valley/3224-s-amythest-rd/lid-P00800000HFZascU0d2ZvhlYA5gYz5zrjdby6nfi">
                3224 S Amethyst Rd, Golden Valley AZ
              </Link>,
              "$75.9k, 2.21 ac, 200-amp + 50-amp + 1250-gal septic",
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
              <Link href="https://usdaproperties.com/property/fl/32066/5442931869/">
                143 SE Yearling Rd, Mayo FL
              </Link>,
              "$50k, electric + septic + 30-amp RV",
              "0.72 acre. Size lock is more than 1 acre.",
            ],
            [
              <Link href="https://www.floridapriderealty.com/property/A4705771/">
                660 S Jasmine St, Clewiston FL
              </Link>,
              "$83k, 1.25 ac, well + septic, power pole",
              "Utilities also say electrical nearby. Montura Ranch. Confirm meter before reopen.",
            ],
            [
              <Link href="https://www.compass.com/homedetails/174-Turkey-Town-Rd-Hilham-TN-38568/S3V8G_pid/">
                174 Turkey Town Rd, Hilham TN
              </Link>,
              "$76k, 2.5 ac, septic + power + water, unzoned",
              "Expired 25 Sep 2026 (KAARMLS 1333829). Syndication still stale-Active.",
            ],
            [
              <Link href="https://www.choosecapstone.com/land/rlt/3610874/3170-richland-harbor-rd-waverly-tn-37185">
                3170 Richland Harbor Rd, Waverly TN
              </Link>,
              "$125k pad + 50-amp + septic",
              "Sold ~30 Oct 2026 for $107,900.",
            ],
            [
              <Link href="https://searcy.remaxarkansas.com/realestate/details/142165265/1431-persimmon-pond-road-pocahontas-ar-72455">
                1431 Persimmon Pond Rd, Pocahontas AR
              </Link>,
              "$69.9k, 10 ac, well + septic + electric",
              "CARMLS Sold 28 Oct 2026 for $65k. Coldwell still stale-Active.",
            ],
            [
              <Link href="https://www.compass.com/homedetails/5924-Adako-Rd-Lenoir-NC-28645/WY1B5_pid/">
                5924 Adako Rd, Lenoir NC
              </Link>,
              "$59.5k, 1.55 ac, well + septic + electric, no HOA",
              "Caldwell RA-20: RV as a home needs 10 acres + a special-use permit.",
            ],
            [
              <Link href="https://homefinder.com/realestateandhomes-detail/1126-Rector-Corner-Rd_Marshall_NC_28753_M68208-00228">
                1126 Rector Corner, Marshall NC
              </Link>,
              "$79k, 1.5 ac, septic + electric",
              "Sold 17 Apr 2026.",
            ],
            [
              <Link href="https://www.landwatch.com/sharp-county-arkansas-undeveloped-land-for-sale/pid/420439299">
                7 Asher Dr, Hardy AR
              </Link>,
              "$55k, 3.3 ac, septic + electric + well",
              "Closed 17 Jul 2026.",
            ],
            [
              <Link href="https://www.compass.com/homedetails/11150-NW-78th-Ave-Chiefland-FL-32626/CFYKU_pid/">
                11150 NW 78th, Chiefland FL
              </Link>,
              "4.19 ac, 200-amp, septic, two 30-amp RV spots",
              "Sold 18 Aug 2026 at $131k.",
            ],
            [
              <Link href="https://www.compass.com/homedetails/1-Conine-Rd-Lakeland-GA-31635/2EXYP0_pid/">
                1 Conine Rd, Lakeland GA
              </Link>,
              "3–7 ac under $70k, no HOA, near Valdosta",
              "Buyer installs well, septic, and power. Representative of the Lakeland tracts.",
            ],
            [
              <Link href="https://www.coldwellbanker.com/ak/ninilchik/63820-evergreen-ave/lid-P00800000HC8kDDGG4PQWY4NSiJxSurpjeMVbMR6">
                63820 Evergreen Ave, Ninilchik AK
              </Link>,
              "Fairbanks / Ninilchik ~$80k with septic + power",
              "Alaska is a hard no.",
            ],
            [
              <Link href="https://www.compass.com/homedetails/48150-333rd-St-Jefferson-SD-57038/2G5HO8_pid/">
                48150 333rd St, Jefferson SD
              </Link>,
              "$88.5k, 2.5 ac, septic + rural water, near Sioux City",
              "Sold 28 May 2026.",
            ],
            [
              <Link href="https://www.compass.com/homedetails/392-8-Mile-Rd-Riverton-WY-82501/LGO17_pid/">
                392 8 Mile Rd, Riverton WY
              </Link>,
              "$75k, 6.7 ac, septic in, RV/tiny home allowed, no HOA",
              "Sold. Electric was at the road, not on the lot.",
            ],
            [
              <Link href="https://www.compass.com/homedetails/95a-Par-2-Yerington-Nv-89447-Yerington-NV-89447/CNHHP_pid/">
                95A Par 2, Yerington NV
              </Link>,
              "10 ac, $39.9k, no HOA",
              "Power at street; septic needed. Representative of the NV raw-acreage cluster.",
            ],
            [
              <Link href="https://www.compass.com/homedetails/19010-N-South-Bank-Rd-Nine-Mile-Falls-WA-99026/8LMBN_pid/">
                19010 N South Bank Rd, Nine Mile Falls WA
              </Link>,
              "10 ac, power + septic, $235k",
              "WA wages are 0% but this is not the $100k vacant cap.",
            ],
            [
              <Link href="https://www.granitenorthland.com/displayprop.php?Id=5078649">
                Lebanon NH 5.11 ac
              </Link>,
              "$199k, electric at street",
              "NH is 0-tax and snows; it is not this budget.",
            ],
            [
              <Link href="https://garrettsrealty.com/home/1330-river-rd-clarkson-ky-42726-68e90496">
                1330 River Rd, Clarkson KY (2.24 ac)
              </Link>,
              "$38k, water + electric at the road",
              "MLS 1720104. Adjacent lot. No septic. Do not confuse with 1720108.",
            ],
          ]}
        />
      </Stack>

      <Divider />

      <Stack gap={8}>
        <H2>Next move</H2>
        <H3>Call first</H3>
        <Text>
          Gainesville (Riley Collins, 417-712-1924) and Clarkson MLS 1720108
          (Ashlie Pearce, 502-536-9036) on status, lagoon vs tank, and RV/STR.
          Lee Hollow only if the ROFR offer dies (Alison Seay, 931-542-7882).
        </Text>
        <H3>Daily Slack hunt</H3>
        <Text>
          v3 draft opened 7 Nov (vacant + house/RV). Confirm it is saved,
          9:00 local, and v2 is off. Spencer still $119k — no price-drop ping.
        </Text>
        <H3>If you will stretch cash for the use-match</H3>
        <Text>
          Casper at $240k is the turnkey RV layout (three dumps, 50-amp) in a
          0-tax state. That is the 2028-house pool, not this $100k hunt, and
          it spends the cash-house money.
        </Text>
        <Text tone="secondary">
          Scan going forward: all US states except Alaska and Texas, equal
          weight. Skip perc-only, electric-at-the-road-only, HOA/POA, and
          sub-acre lots. Say refresh to re-hit MLS.
        </Text>
      </Stack>
    </Stack>
  );
}
