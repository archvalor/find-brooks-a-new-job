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
    name: "Buy a boring business in 2028",
    learn: "P&Ls, diligence, managing a manager",
    entry: "Search now; buy at quit",
    pay: "Purchase ~$150k SDE if the deal is real",
    job: "Yes — the company is the job",
    tone: "success" as const,
  },
  {
    rank: "2",
    name: "Independent insurance (P&C or benefits)",
    learn: "State license + selling",
    entry: "Weeks to a few months",
    pay: "$152k in year 3–5 full-time, not at 10 hrs/wk",
    job: "Yes — residual book",
    tone: "success" as const,
  },
  {
    rank: "3",
    name: "Bookkeeping practice (not CPA)",
    learn: "QBO / books / a tax partner",
    entry: "3–6 months to be useful",
    pay: "~20–30 retainers at $500–$800/mo",
    job: "Yes — WFH retainers",
    tone: "info" as const,
  },
  {
    rank: "4",
    name: "High-ticket B2B sales W-2 after 2028",
    learn: "Product + quota",
    entry: "Get hired (device, industrial, commercial insurance)",
    pay: "On par with $152k if quota is hit",
    job: "A job, not an owned business",
    tone: "warning" as const,
  },
  {
    rank: "5",
    name: "Franchise with a hired manager",
    learn: "Their playbook + hiring",
    entry: "Easy system; hard capital and WFH",
    pay: "Only if unit economics survive royalties",
    job: "Yes if absentee actually works",
    tone: "warning" as const,
  },
];

export default function EasiestEntryIncome() {
  const theme = useHostTheme();

  return (
    <Stack gap={24} style={{ padding: 24, maxWidth: 960 }}>
      <Stack gap={8}>
        <H1>Easiest entry to ~$152k</H1>
        <Text tone="secondary">
          Brooks · 15 Sep 2026 · existing TPM / ServiceNow / Cursor stack not
          required. Ranked by ease of getting in, then whether it can replace
          ~$152k total comp as the job. Not investment advice.
        </Text>
      </Stack>

      <Callout tone="warning" title="The trade you cannot skip">
        Easy to start and ~$152k almost never travel together at 10 hours/week.
        Until 1 Oct 2028 you can license, take clients, or search for a
        purchase. You cannot replace Red Hat pay with a brand-new skill in that
        window. Ecommerce, dropshipping, vending, YouTube, and trading are easy
        to open and not on par with the number.
      </Callout>

      <Grid columns={4} gap={12}>
        <Stat value="~$152k" label="Number to match (salary + 6% match)" />
        <Stat value="10 hrs" label="Until quit — ~1,000 hours total" />
        <Stat value="~$30k" label="Build budget (not a buyout)" />
        <Stat value="~$327k" label="Taxable + managed (house vs buy)" />
      </Grid>

      <Stack gap={8}>
        <H2>Ranked options</H2>
        <Table
          headers={[
            "#",
            "Path",
            "New skill",
            "Time to enter",
            "On par with $152k?",
            "Can be the job",
          ]}
          columnAlign={["left", "left", "left", "left", "left", "left"]}
          rowTone={PATHS.map((p) => p.tone)}
          rows={PATHS.map((p) => [
            p.rank,
            p.name,
            p.learn,
            p.entry,
            p.pay,
            p.job,
          ])}
        />
      </Stack>

      <Grid columns={2} gap={16}>
        <Card>
          <CardHeader trailing={<Pill tone="success">#1</Pill>}>
            Why buying is the easiest match
          </CardHeader>
          <CardBody>
            <Text>
              You are not inventing demand. A laundromat, self-storage site,
              delivery route, or home-service company with a manager already
              throws off cash. Target seller’s discretionary earnings near the
              replacement number, at a price you can fund with SBA plus part of
              the ~$327k — knowing that same pile is the cash-house pool.
            </Text>
          </CardBody>
        </Card>
        <Card>
          <CardHeader trailing={<Pill tone="info">#2–3</Pill>}>
            Why license paths are the easiest skills
          </CardHeader>
          <CardBody>
            <Text>
              Insurance: state exam, then a book of renewals. Bookkeeping: months
              of software and a monthly retainer motion. Both are WFH-capable
              and do not need your IT history. Both still require selling to
              strangers; a thin network slows year one. Neither is $152k at 10
              hours/week.
            </Text>
          </CardBody>
        </Card>
      </Grid>

      <Divider />

      <Stack gap={8}>
        <H2>Not on par (easy door, wrong ceiling)</H2>
        <Table
          headers={["Idea", "Why it looks easy", "Why it fails the $152k test"]}
          rows={[
            [
              "Ecommerce / FBA / dropshipping",
              "Open a store this month",
              "$30k is easily spent on ads and inventory. Outcome is a gamble, not a salary.",
            ],
            [
              "Vending / ATMs from scratch",
              "Simple machines",
              "Reaching $152k net means a large route, restocking, and locations — not WFH, not $30k.",
            ],
            [
              "YouTube / courses / trading",
              "Laptop only",
              "No audience, 10 hours/week, and trading is not a job replacement plan.",
            ],
            [
              "Real estate agent",
              "License in months",
              "Pay is feast/famine. Ten hours/week will not print $152k. Also competes with the cash-house goal.",
            ],
            [
              "Trades / driving / nursing OT",
              "Clear training ladders",
              "Manual or shift work. WFH and no-labor constraints close these.",
            ],
          ]}
        />
      </Stack>

      <Stack gap={12}>
        <H2>If this is the lens: next 90 days</H2>
        <Text>
          Pick one. Starting all three is how 10 hours/week produces nothing.
        </Text>
        <Grid columns={3} gap={12}>
          <Stack gap={8}>
            <H3>Acquisition</H3>
            <Text>
              Learn to read a P&L and a trailing-12. Watch listings in one
              industry only. Talk to a business broker. Spend $0 on a brand.
            </Text>
          </Stack>
          <Stack gap={8}>
            <H3>Insurance</H3>
            <Text>
              Look up your resident-state P&C or benefits license steps. Do not
              join a recruiting-heavy life-insurance shop as the plan.
            </Text>
          </Stack>
          <Stack gap={8}>
            <H3>Books</H3>
            <Text>
              One software path (QuickBooks-type) and a price for monthly books.
              First paying client before more certificates.
            </Text>
          </Stack>
        </Grid>
      </Stack>

      <Row gap={8} wrap>
        <Pill tone="warning">House cash vs buyout cash is the same ~$327k</Pill>
        <Pill tone="neutral">Own-a-business vs sales W-2 still open</Pill>
      </Row>
      <Text tone="tertiary" style={{ color: theme.text.tertiary }}>
        Figures rounded from intake.md. Account identifiers were not stored.
      </Text>
    </Stack>
  );
}
