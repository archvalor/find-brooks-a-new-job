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
    name: "Cursor-powered ops studio",
    fit: "High",
    pay: "Paid diagnostic in 30–60 days if outreach is real",
    job: "Yes — 3–6 retainers",
    tone: "success" as const,
    why: "Facilitation is the sale; Cursor is how 10 hours still deliver SOPs, checklists, and owner dashboards. Field-service owners need not know the tool name.",
  },
  {
    rank: "2",
    name: "Productized agent install (non-software firms)",
    fit: "High — Cursor is visible",
    pay: "Fastest yes from buyers already shopping AI",
    job: "Yes — 3–5 retainers",
    tone: "success" as const,
    why: "Agencies, bookkeeping, insurance, similar 8–40 person firms. $4k–$8k install of skills + workflows, then $2.5k–$5k/mo office hours. This is the explicit Cursor income.",
  },
  {
    rank: "3",
    name: "Employed through 1 Oct 2028, then buy a WFH business",
    fit: "High for house + age 50",
    pay: "W-2 continues",
    job: "The purchase is the job",
    tone: "info" as const,
    why: "Ten hours is enough for diligence plus conversations, not to replace ~$152k. $30k is a search budget, not a buyout.",
  },
  {
    rank: "4",
    name: "Independent ServiceNow + agents",
    fit: "High money, high old-career gravity",
    pay: "Fastest if past SN people will take a call",
    job: "Bridge only unless it becomes the studio",
    tone: "warning" as const,
    why: "Allowed now. Easy to become contractor IT instead of an owned firm. Use to fund #1/#2, not as the destination.",
  },
  {
    rank: "5",
    name: "Workshops, skill packs, a Cursor product",
    fit: "Medium ceiling, slow start",
    pay: "Needs a list or distribution",
    job: "Possible in year two",
    tone: "warning" as const,
    why: "No audience yet. Do not spend the $30k building a marketplace or course stack first.",
  },
  {
    rank: "—",
    name: "Creator, gigs, another W-2",
    fit: "Bridge only",
    pay: "Unreliable or not owned",
    job: "No",
    tone: "neutral" as const,
    why: "Destination is an owned business. Another corporate IT job is closed.",
  },
];

export default function IncomePathRanking() {
  const theme = useHostTheme();

  return (
    <Stack gap={24} style={{ padding: 24, maxWidth: 960 }}>
      <Stack gap={8}>
        <H1>Full-time income path</H1>
        <Text tone="secondary">
          Brooks · 15 Sep 2026 · “No IT” = no corporate IT job. Cursor is a
          delivery skill. Destination is an owned WFH business. Not investment
          advice.
        </Text>
      </Stack>

      <Callout tone="info" title="Cursor is not the product">
        Nobody pays for “I am good at Cursor.” They pay to stop dropped
        handoffs, slow quoting, and owner-in-every-decision. Cursor is how a
        10-hour week still ships that. Headline it only to buyers already
        shopping for AI (list B).
      </Callout>

      <Grid columns={4} gap={12}>
        <Stat value="~25 mo" label="Until planned quit (1 Oct 2028)" />
        <Stat value="10 hrs" label="Per week (Mon / Tue / Fri afternoon)" />
        <Stat value="~$152k" label="Comp to replace (salary + 6% match)" />
        <Stat value="~$30k" label="Build budget (keep $35k emergency)" />
      </Grid>

      <Stack gap={8}>
        <H2>Where Cursor actually earns</H2>
        <Table
          headers={["Lane", "Buyer", "What they buy", "Cursor’s job", "First price"]}
          columnAlign={["left", "left", "left", "left", "left"]}
          rowTone={["success", "success", "warning", "neutral"]}
          rows={[
            [
              "A — silent",
              "10–50 person HVAC / plumbing / electrical / restoration owners",
              "How work flows from call to cash",
              "Write SOPs, quoting checklists, owner dashboards in the 10-hour week",
              "$1.5k–$3.5k diagnostic → $2.5k–$5k/mo",
            ],
            [
              "B — explicit",
              "8–40 person agencies, bookkeeping, insurance, similar firms",
              "Agents that run proposals, follow-up, and internal SOPs",
              "Install skills + workflows; weekly office hours",
              "$4k–$8k install → $2.5k–$5k/mo",
            ],
            [
              "Bridge",
              "Past ServiceNow / delivery contacts (not Red Hat customers)",
              "Faster SN or delivery work with agents",
              "Same tools, old domain",
              "Project fees; convert or stop",
            ],
            [
              "Not yet",
              "Internet strangers / a marketplace",
              "Courses, skill packs, a product",
              "Needs distribution Brooks does not have",
              "Do not fund with the $30k",
            ],
          ]}
        />
      </Stack>

      <Callout tone="info" title="Math that can become the job">
        Three list-B retainers at $3,500/mo is ~$126k/year before tax, plus
        install fees in year one. That replaces RV-era lifestyle. It does not by
        itself fund a cash waterfront house plus retire-at-50 unless price or
        volume rises after 2028.
      </Callout>

      <Stack gap={8}>
        <H2>Ranked options</H2>
        <Text tone="secondary">
          Ranked by fit (owned WFH business, no corporate IT job, no labor),
          then time-to-reliable-pay, then whether it can become the job.
        </Text>
        <Table
          headers={["#", "Path", "Fit", "Time to pay", "Can be the job", "Why"]}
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

      <Divider />

      <Grid columns={3} gap={12}>
        <Card>
          <CardHeader>Cash-house pool</CardHeader>
          <CardBody>
            <Text>
              Taxable ~$243k + professionally managed ~$84k ≈ $327k. Do not
              spend emergency cash or retirement on a house or a startup brand.
            </Text>
          </CardBody>
        </Card>
        <Card>
          <CardHeader>Retirement (leave invested)</CardHeader>
          <CardBody>
            <Text>
              Brooks ~$508k + spouse ~$108k ≈ $616k. Useful for age 50, not a
              2029 closing.
            </Text>
          </CardBody>
        </Card>
        <Card>
          <CardHeader>Constraint that still bites</CardHeader>
          <CardBody>
            <Text>
              Ten hours/week and no audience. Cursor compresses delivery; it
              does not create a list. Paid conversations still come first.
            </Text>
          </CardBody>
        </Card>
      </Grid>

      <Stack gap={12}>
        <H2>This week</H2>
        <Grid columns={2} gap={16}>
          <Stack gap={8}>
            <H3>Do in the Mon/Tue/Fri blocks</H3>
            <Text>
              1. One-page offer with two headlines: list A (flow) and list B
              (agents in the firm). Same diagnostic → retainer shape.
            </Text>
            <Text>
              2. Forty owner names, split A/B. Five conversations per work
              block. Log which list said yes.
            </Text>
            <Text>
              3. If three paid installs or diagnostics close before Jan 2027,
              convert to retainers. That is the 2028 business.
            </Text>
          </Stack>
          <Stack gap={8}>
            <H3>Do not</H3>
            <Text>Quit before Oct 2028 unless revenue already replaces bills.</Text>
            <Text>Spend the $30k on a Cursor course stack or a product brand.</Text>
            <Text>Use Red Hat time, IP, or customers.</Text>
            <Text>Take another corporate IT job as the destination.</Text>
          </Stack>
        </Grid>
      </Stack>

      <Row gap={8} wrap>
        <Pill tone="success">No corporate IT job — resolved</Pill>
        <Pill tone="warning">Spouse income mismatch ($2.6k/mo vs $60k/yr)</Pill>
        <Pill tone="warning">Gross vs net $143k</Pill>
      </Row>
      <Text tone="tertiary" style={{ color: theme.text.tertiary }}>
        Figures rounded from Brooks’s intake and a Fidelity totals screenshot.
        Account identifiers were not stored.
      </Text>
    </Stack>
  );
}
