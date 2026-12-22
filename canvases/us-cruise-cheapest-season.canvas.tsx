import {
  Callout,
  Card,
  CardBody,
  CardHeader,
  Divider,
  Grid,
  H1,
  H2,
  Pill,
  Row,
  Stack,
  Stat,
  Table,
  Text,
  UsageBar,
  useHostTheme,
} from "cursor/canvas";

/** Median advertised “from” fare, Caribbean US-volume sailings. */
const CARIBBEAN_MEDIAN_PPN = [
  { month: "Jan", fare: 126, note: "Dry season; high demand" },
  { month: "Feb", fare: 131, note: "Dry, calm seas" },
  { month: "Mar", fare: 139, note: "Spring break bump" },
  { month: "Apr", fare: 122, note: "Shoulder, still dry" },
  { month: "May", fare: 127, note: "Warm, pre-storm" },
  { month: "Jul", fare: 159, note: "School-out peak" },
  { month: "Aug", fare: 126, note: "Storm season ramps" },
  { month: "Sep", fare: 105, note: "Lowest; hurricane peak" },
  { month: "Oct", fare: 109, note: "Still cheap; storm tail" },
  { month: "Nov", fare: 119, note: "Value without peak storms" },
  { month: "Dec", fare: 156, note: "Holiday peak" },
];

const PEAK = 159;

export default function UsCruiseCheapestSeason() {
  const theme = useHostTheme();

  return (
    <Stack gap={24} style={{ padding: 24, maxWidth: 920 }}>
      <Stack gap={8}>
        <H1>Cheapest US cruise season</H1>
        <Text tone="secondary">
          For sailings from US ports (Caribbean volume dominates). Birthday
          target: Friday 1 Oct 2027 — inside the cheap window. Sources:
          CruiseCaptain median Caribbean “from” fares (upcoming sailings as of
          8 Aug 2026); Royal Caribbean season guide; NOAA hurricane climatology.
        </Text>
      </Stack>

      <Grid columns={3} gap={12}>
        <Stat value="September" label="Cheapest month to sail" tone="success" />
        <Stat value="Sep–mid Nov" label="Cheapest stretch overall" />
        <Stat value="33%" label="Sep vs Dec median Caribbean fare" />
      </Grid>

      <Callout tone="info" title="Answer in one line">
        The cheapest time of year to take a cruise from the United States is
        late September through mid-November — September is usually the
        rock-bottom month. Those discounts exist because Atlantic hurricane
        season peaks around 10 September (NOAA). November is the usual
        compromise: still cheap, storms fading.
      </Callout>

      <Card>
        <CardHeader>Caribbean median fare by month ($ per person per night)</CardHeader>
        <CardBody>
          <Stack gap={10}>
            <Text size="small" tone="secondary">
              Higher bar = closer to the year’s highest median (July $159). June
              had too few sailings in this dataset to score.
            </Text>
            {CARIBBEAN_MEDIAN_PPN.map((row) => (
              <Stack key={row.month} gap={0}>
                <UsageBar
                  total={PEAK}
                  topLeftLabel={`${row.month}  $${row.fare}`}
                  topRightLabel={row.note}
                  segments={[
                    {
                      id: row.month,
                      value: row.fare,
                      color:
                        row.month === "Sep" || row.month === "Oct"
                          ? "green"
                          : row.month === "Dec" || row.month === "Jul"
                            ? "orange"
                            : "blue",
                    },
                  ]}
                />
              </Stack>
            ))}
            <Text size="small" tone="secondary">
              Source: CruiseCaptain Caribbean medians · 7,585+ upcoming
              sailings · as of 8 Aug 2026. Headline fares; extras, taxes, and
              cabin mix still move the real bill.
            </Text>
          </Stack>
        </CardBody>
      </Card>

      <Stack gap={8}>
        <H2>What “cheapest” means by US itinerary</H2>
        <Table
          headers={["Region (US departures)", "Cheapest sail window", "Avoid if price is the goal", "Trade-off"]}
          columnAlign={["left", "left", "left", "left"]}
          rows={[
            [
              "Caribbean / Bahamas / Mexico (FL, TX, Gulf)",
              "September, then October; April also a shoulder",
              "Christmas–New Year, spring break, July",
              "Jun 1–Nov 30 hurricane season; peak ~Sep 10",
            ],
            [
              "Alaska (Seattle / Vancouver)",
              "May and September (season ~late Apr–early Oct)",
              "June–August, especially July",
              "Cooler, wetter, shorter days on cheap dates",
            ],
            [
              "Hawaii / repositioning / transatlantic from US",
              "Often Oct–Nov and Apr–May reposition weeks",
              "Peak summer and holiday weeks",
              "Best per-night value; more sea days",
            ],
          ]}
          rowTone={["success", "info", "neutral"]}
        />
      </Stack>

      <Grid columns={2} gap={16}>
        <Card>
          <CardHeader>When to book (not when to sail)</CardHeader>
          <CardBody>
            <Stack gap={8}>
              <Text>
                Wave season (January–March) and late-November Black Friday /
                Cyber Monday sales are when lines pile on perks — onboard
                credit, drinks, reduced deposits — for sailings later in the
                year. Book 6–12 months ahead for cabin choice; last-minute
                (about 4–6 weeks out) can dump unsold hurricane-season cabins.
              </Text>
              <Row gap={8} wrap>
                <Pill active size="sm">
                  Book Jan–Mar 2027 for Oct 2027
                </Pill>
                <Pill size="sm">Watch Nov 2026 sales</Pill>
              </Row>
            </Stack>
          </CardBody>
        </Card>
        <Card>
          <CardHeader>Fit for 1 Oct 2027</CardHeader>
          <CardBody>
            <Stack gap={8}>
              <Text>
                Friday 1 October 2027 lands in the cheap Caribbean window and
                at the tail of Alaska season. A 7-night from Florida departing
                the weekend before or after the birthday is the usual US
                pattern (Saturday/Sunday Miami, Port Canaveral, Fort
                Lauderdale, Tampa, Galveston).
              </Text>
              <Text tone="secondary" size="small">
                Price win is real; itinerary changes in a storm week are also
                real. Travel insurance and a flexible fare matter more in this
                month than in February.
              </Text>
            </Stack>
          </CardBody>
        </Card>
      </Grid>

      <Divider />
      <Text size="small" tone="secondary" style={{ color: theme.text.tertiary }}>
        Not a fare quote. Medians move with ship, cabin, and how far out you
        book. Peak weeks (July, Christmas) can still look “cheap” on a 3-night
        Bahamas hop while a 7-night in September undercuts them on per-night
        cost.
      </Text>
    </Stack>
  );
}
