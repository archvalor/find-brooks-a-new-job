import {
  Callout,
  Card,
  CardBody,
  CardHeader,
  H1,
  H2,
  Stack,
  Stat,
  Table,
  Text,
  Grid,
  BarChart,
  H3,
} from "cursor/canvas";

const PRIMALS = [
  { name: "Chuck", pct: 30 },
  { name: "Round", pct: 23 },
  { name: "Loin", pct: 21 },
  { name: "Rib", pct: 11 },
  { name: "Plate", pct: 7 },
  { name: "Brisket", pct: 5 },
  { name: "Flank", pct: 3 },
];

export default function ChattanoogaWholeCow() {
  return (
    <Stack gap={20}>
      <Stack gap={6}>
        <H1>The rib is the ribeye</H1>
        <Text tone="secondary">
          Every ribeye on a cow comes from the rib, the section over ribs 6
          through 12. A cow has two, one on each side. The piece you slice is
          the whole ribeye roll from a side. Strips and filets come from the
          loin, the section behind the rib.
        </Text>
        <Text size="small" tone="tertiary">
          Weights are typical for one side of a market steer. Local cattle
          vary. Confirm the roll is in the case before you drive. Checked 11
          Oct 2026.
        </Text>
      </Stack>

      <Grid columns={3} gap={16}>
        <Stat value="11%" label="Rib share of the carcass" />
        <Stat value="10–16 lb" label="One whole ribeye roll" />
        <Stat value="20–30 lb" label="Both rolls, every ribeye" />
      </Grid>

      <Callout tone="info" title="Words to use">
        Whole ribeye roll, uncut. Both sides if you have them. I will slice
        the steaks. Leave it as the roll.
      </Callout>

      <H2>What you are picking up</H2>
      <Text>
        Ask for the boneless ribeye roll. That is one long muscle. Slice
        straight across the face, about 1 inch, and each slice is a ribeye.
        One roll from a typical side is about 10–16 lb and becomes the full
        set of ribeyes from that side. Both rolls are every ribeye that cow
        can make.
      </Text>
      <Text>
        The bone-in version is the standing rib, also called a 7-bone rib or
        prime rib. Slicing that into cowboy steaks takes a saw. A knife is
        enough for the boneless roll.
      </Text>

      <H3>Where ribeyes sit on the carcass</H3>
      <BarChart
        horizontal
        height={260}
        categories={PRIMALS.map((p) => p.name)}
        series={[{ name: "Percent of carcass", data: PRIMALS.map((p) => p.pct) }]}
        valueSuffix="%"
        yMax={35}
        showValues
      />
      <Text size="small" tone="tertiary">
        Source: University of Wisconsin livestock extension, typical carcass
        cut-out. The rib is about 11%. The loin behind it is strips, filets,
        and T-bones.
      </Text>

      <Callout tone="warning" title="Norcold 1210">
        The freezer is rated at 3.6 cubic feet in two short doors. The roll
        is too long for a door. Keep the roll in the fridge compartment, slice
        it the same day, chill the steaks, then freeze them flat. Steaks from
        one roll fit. Both rolls fill the freezer, so freeze them in two
        batches. The RV needs to be level: about 3 degrees side to side.
      </Callout>

      <H2>Who to call from Ringgold</H2>
        <Text>
          Don’s is open Sunday and already cuts prime rib, which is this same
          muscle. Call before you go and use the words above so they hand you
          the roll instead of steaks from the case. Southern Steer, on
          Cherokee Boulevard, cuts ribeyes in the shop. Their quarter box is
          about 4 pounds of bone-in ribeye, vacuum sealed, mixed with other
          steaks. Hanging a loin there means they keep it in the dry ager and
          cut it on your date.
        </Text>
        <Table
          headers={["Place", "Ask for", "Phone", "Where"]}
          striped
          rowTone={["warning", "info", "neutral", "neutral"]}
          rows={[
            [
              "Southern Steer Butcher",
              "Ask if they will sell the whole ribeye roll uncut, to take home. Published offer is steaks they cut, or a loin they hang and cut. Sunday 10–5.",
              "423-615-8737",
              "20 Cherokee Blvd, Suite 124, Chattanooga, TN 37405",
            ],
            [
              "Don's Meat Shop",
              "Whole ribeye roll, uncut. Both sides if they have them. Open Sunday 9–6. Closed Tuesday.",
              "423-842-1256",
              "6408 Hixson Pike, Hixson, TN 37343",
            ],
          [
            "Main Street Meats",
            "Same words. Whole-animal shop. Counter is at 217 E Main St. Call first; the room opens around noon.",
            "423-602-9568",
            "217 E Main St, Chattanooga, TN 37408",
          ],
          [
            "Quail Run Farm",
            "Only if a half is the purchase. Tell them to leave that half's rib as an uncut ribeye roll. Market hours include Sunday 10–3.",
            "423-933-3123",
            "1345 Birmingham Hwy, Lookout Valley, TN 37419",
          ],
        ]}
      />

      <H2>What to say</H2>
      <Card>
        <CardHeader trailing="Read this">Phone script</CardHeader>
        <CardBody>
          <Text>
            I want the whole ribeye roll, uncut, the piece ribeyes are sliced
            from. Both sides if you have them. I will slice the steaks at
            home. About how many pounds is the roll, and can I pick it up
            today?
          </Text>
        </CardBody>
      </Card>
    </Stack>
  );
}
