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
  Pill,
  Row,
  Stack,
  Stat,
  Table,
  Text,
  useHostTheme,
} from "cursor/canvas";

const PATHS = [
  {
    rank: "1",
    name: "Aerial data company (reports, not photos)",
    fit: "High if WFH can flex",
    pay: "Retainers: ~10 sites × ~$1,200/mo ≈ $152k",
    job: "Yes — B2B mapping / inspections",
    tone: "success" as const,
    why: "Drive to quarry, landfill, solar, or earthwork sites. Sell cubic yards and roof condition, not listings. Sticky monthly work.",
  },
  {
    rank: "2",
    name: "Drive + document high-value assets",
    fit: "High lifestyle fit (RV, driver)",
    pay: "Per-move fees; $152k needs volume or a book of dealers",
    job: "Yes if dealers retain you",
    tone: "success" as const,
    why: "RV driveaway, enclosed cars, boats on trailers. Drone condition set at pickup and delivery. Start in the client’s vehicle so $30k is not a truck note.",
  },
  {
    rank: "3",
    name: "HOA / PM roof-health subscriptions",
    fit: "Medium — needs a manager list",
    pay: "Portfolio contracts, not $150 flyovers",
    job: "Possible with 20+ building books",
    tone: "info" as const,
    why: "One buyer, many roofs. Pairs with a future TN/NC/AR/GA base. Slow without outbound.",
  },
  {
    rank: "4",
    name: "Storm / CAT surge + RV",
    fit: "High overlap with travel",
    pay: "Fat weeks, thin years",
    job: "Overflow only",
    tone: "warning" as const,
    why: "Carriers and adjusters pay for fast aerials after hail/wind. Do not build retire-at-50 on disaster season.",
  },
  {
    rank: "5",
    name: "Buy a mapping or small transport firm in 2028",
    fit: "High for the $152k number",
    pay: "Purchase SDE; $30k is search",
    job: "Yes — the company is the job",
    tone: "info" as const,
    why: "Part 107 plus driving makes diligence real. Same capital fight as any other buy vs the ~$200k cash-house cap.",
  },
  {
    rank: "6",
    name: "Pilot dispatch network",
    fit: "Year-two scale",
    pay: "After he can sell jobs",
    job: "Yes if he stops flying every hour",
    tone: "warning" as const,
    why: "Subcontract other 107 pilots. This is how a solo flyer becomes an owner. Not month one.",
  },
];

export default function DriverDroneIncome() {
  const theme = useHostTheme();

  return (
    <Stack gap={24} style={{ padding: 24, maxWidth: 960 }}>
      <Stack gap={8}>
        <H1>Driver + drone income</H1>
        <Text tone="secondary">
          Brooks · 21 Sep 2026 · great driver; open to Part 107. Ranked by
          whether it can replace ~$152k as an owned business, not by how fun a
          weekend flight is. Not investment advice.
        </Text>
      </Stack>

      <Callout tone="warning" title="Pretty pictures are the trap">
        Real-estate listing stills are easy to enter and almost never become
        the job. Typical jobs are $75–$250 in a crowded market. The product
        that can hit ~$152k is a number or a report a company already budgets:
        stockpile volume, roof condition, construction progress, asset
        condition at handover.
      </Callout>

      <Grid columns={4} gap={12}>
        <Stat value="Part 107" label="Weeks of study in the 10-hour blocks" />
        <Stat value="~$3–8k" label="Serious airframe + liability (from $30k)" />
        <Stat value="Field days" label="WFH preference has to flex" />
        <Stat value="RV" label="Feature: the office can go to the site" />
      </Grid>

      <Stack gap={8}>
        <H2>Ranked options</H2>
        <Table
          headers={["#", "Path", "Fit", "On par with $152k?", "Can be the job", "Why"]}
          columnAlign={["left", "left", "left", "left", "left", "left"]}
          rowTone={PATHS.map((p) => p.tone)}
          rows={PATHS.map((p) => [
            p.rank,
            p.name,
            p.fit,
            p.pay,
            p.job,
            p.why,
          ])}
        />
      </Stack>

      <Grid columns={2} gap={16}>
        <Card>
          <CardHeader trailing={<Pill tone="success">Outside the box</Pill>}>
            Volumetrics, not vistas
          </CardHeader>
          <CardBody>
            <Text>
              Quarries, landfills, solar farms, and grading jobs pay monthly
              for cubic yards. Ten sites at about $1,200/month is the
              replacement-shaped math. You drive, you fly a mapping pattern,
              you send a PDF. Learning curve is photogrammetry software, not
              cinematography.
            </Text>
          </CardBody>
        </Card>
        <Card>
          <CardHeader trailing={<Pill tone="info">Driver wedge</Pill>}>
            Condition at mile zero and mile last
          </CardHeader>
          <CardBody>
            <Text>
              Dealers already pay to relocate RVs, cars, and boats. Almost
              nobody documents the asset in the air at both ends. That package
              is hard to comparison-shop. Do not finance a hot-shot truck to
              learn this; ride the client’s unit first.
            </Text>
          </CardBody>
        </Card>
      </Grid>

      <Divider />

      <Stack gap={8}>
        <H2>More field ideas (keep or kill)</H2>
        <Table
          headers={["Idea", "Verdict", "Why"]}
          rowTone={["info", "info", "warning", "neutral", "neutral", "danger"]}
          rows={[
            [
              "Marina / shoreline / dock surveys",
              "Later",
              "Fits the water-house goal. Insurance and slip marketing. Thin until he is parked in one coastal/lake market.",
            ],
            [
              "Thermal roofs + energy / insurance",
              "Add-on to #1",
              "Same buyer as condition reports. Extra payload cost. Do not make thermal the only offer.",
            ],
            [
              "Utility corridor / cell-tower flyovers",
              "Hard door, real money",
              "Vendors lists and insurance minimums. Worth chasing only after 107 + a mapping sample.",
            ],
            [
              "Vehicle-mounted mobile mapping + drone",
              "Year-two geek path",
              "Municipal / developer GIS. Higher skill, contract sales. Not easiest entry.",
            ],
            [
              "NRVIA-style RV inspections + drone roof",
              "Lifestyle, weak ceiling",
              "Fits living in an RV. $152k is 200+ inspections a year unless he builds a network of inspectors.",
            ],
            [
              "Uber, Flex, listing photos, weddings, OTR truck note",
              "No",
              "Bridges or body-and-capital traps. Not retire-at-50 and not the $152k plan.",
            ],
          ]}
        />
      </Stack>

      <Stack gap={12}>
        <H2>If this lane is the experiment</H2>
        <Grid columns={2} gap={16}>
          <Stack gap={8}>
            <H3>Next 90 days (still at Red Hat)</H3>
            <Text>
              1. Pass Part 107. Study in Mon/Tue/Fri afternoons. No cinematic
              drone yet.
            </Text>
            <Text>
              2. One sentence offer: “monthly stockpile / site volume” or
              “roof/solar condition PDF for GCs and PMs.”
            </Text>
            <Text>
              3. Ten conversations with quarry, solar-O&M, landfill, or
              commercial-roof buyers — not Realtors.
            </Text>
            <Text>
              4. Buy airframe + liability after a paid yes, not before. Cap
              gear out of the $30k.
            </Text>
          </Stack>
          <Stack gap={8}>
            <H3>Do not</H3>
            <Text>Quit in 2026 because flying is fun.</Text>
            <Text>Spend the build budget on a work truck or a cinema rig.</Text>
            <Text>Climb, roof, or run a labor crew.</Text>
            <Text>Treat CAT season or listing photos as the full-time plan.</Text>
          </Stack>
        </Grid>
      </Stack>

      <Row gap={8} wrap>
        <Pill tone="warning">WFH vs field days — must choose</Pill>
        <Pill tone="neutral">No labor still stands</Pill>
        <Pill tone="success">RV mobility helps mapping and CAT</Pill>
      </Row>
      <Text tone="tertiary" style={{ color: theme.text.tertiary }}>
        Figures are planning math from intake.md, not quoted contracts.
        Account identifiers were not stored.
      </Text>
    </Stack>
  );
}
