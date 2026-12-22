import {
  Callout,
  Divider,
  H1,
  H2,
  H3,
  Row,
  Stack,
  Stat,
  Table,
  Text,
} from "cursor/canvas";

export default function TopsideBuildCost() {
  return (
    <Stack gap={24}>
      <Stack gap={8}>
        <H1>Build cost at 706 Topside Drive</H1>
        <Text tone="secondary">
          Spencer, Van Buren County, Tennessee. The lot is listed at $119,000.
          This prices the current ranch on that ground: 1,568 sq ft finished,
          unfinished basement of the same size, screened porch, carport, and
          a brick see-through fireplace. Prices are from builder write-ups
          dated 2025 and 2026. This is not a bid.
        </Text>
      </Stack>

      <Row gap={20} wrap>
        <Stat value="$370k–$590k" label="Build on this lot, land extra" />
        <Stat value="About $450k" label="Planning middle" />
        <Stat value="$119,000" label="Asking price of the lot" />
        <Stat value="$490k–$710k" label="Buy the lot and build" />
      </Row>

      <Callout tone="warning" title="Above the $250,000 house budget">
        The $250,000 target was house construction only, and it assumed a
        cheaper foundation than this basement. On last year’s Upper Cumberland
        prices, the house contract for this plan is about $340,000 to
        $500,000 before the well and the power upgrade.
      </Callout>

      <Stack gap={8}>
        <H2>How the build range is built</H2>
        <Text tone="secondary" size="small">
          Heated-floor rate is the middle of the statewide construction-only
          band, applied to a simple ranch with fiber cement, laminate, and
          stock-to-semi cabinets. The basement, porch, carport, and masonry
          fireplace sit outside that rate.
        </Text>
        <Table
          headers={["Piece", "Low", "High", "Basis"]}
          columnAlign={["left", "right", "right", "left"]}
          rows={[
            [
              "Heated main floor, 1,568 sq ft",
              "$267,000",
              "$345,000",
              "$170–$220 per finished sq ft. Crawl or slab is inside this rate",
            ],
            [
              "Unfinished basement shell, 56 × 28",
              "$35,000",
              "$80,000",
              "Premium over that foundation. High end is plateau rock and a dry shell",
            ],
            [
              "Screened porch, 12 × 16",
              "$15,000",
              "$30,000",
              "Wood deck, screens, shed roof",
            ],
            [
              "Attached carport, 12 × 20",
              "$8,000",
              "$18,000",
              "Roof tied to the house",
            ],
            [
              "Brick see-through fireplace",
              "$12,000",
              "$25,000",
              "Masonry chimney and hearth. No stone surround",
            ],
            [
              "Site work this lot still needs",
              "$30,000",
              "$95,000",
              "Well, 200-amp service, pad, short drive, permits. Septic only if the installed system fails",
            ],
            [
              "Build on the lot",
              "$370,000",
              "$590,000",
              "Rounded. Middle of the stack is about $450,000",
            ],
          ]}
        />
      </Stack>

      <Stack gap={8}>
        <H2>What the listing already paid for</H2>
        <Table
          headers={["On the lot", "Effect on this house"]}
          rows={[
            [
              "Septic installed",
              "Saves a new system only if Van Buren County will let this two-bedroom house use it. Otherwise budget $8,000–$18,000",
            ],
            [
              "Circular driveway",
              "A full new drive is not required. Budget a spur and a carport pad, about $2,000–$8,000",
            ],
            [
              "About 1.5 acres cleared",
              "House pad grading is still required. Major clearing is not",
            ],
            [
              "50-amp electric and two RV hookups",
              "Power is at the site. A house still needs a 200-amp service. Budget $4,000–$15,000",
            ],
            [
              "No well in the listing",
              "A complete plateau well, pump, and tank is about $10,000–$25,000. Nearby Cumberland County wells since 2016 have a median depth of about 230 ft",
            ],
            [
              "Creek along the back",
              "Put the basement on the cleared ground, away from the creek. Wet ground is what pushes the basement toward $80,000",
            ],
          ]}
        />
      </Stack>

      <Divider />

      <Stack gap={6}>
        <H3>Sources, November 2025–November 2026</H3>
        <Text tone="secondary" size="small">
          Listing, 20 Nov 2026: soldbyfarley.com property 243934, also mirrored
          as active at $119,000 after a $10,000 cut. S&T Construction,
          Cookeville, 24 Sep 2026: Tennessee construction-only $140–$225 per
          sq ft, citing the NAHB 2024 Survey of Construction national median
          of $166; Upper Cumberland sits in the middle of the state range.
          Their 2026 companion piece puts a quality stick-built house at
          $180–$260 per sq ft. Johnson City builder guide: a full basement
          adds about $30,000–$60,000. PlansPlace, 2025, Upper South: a full
          basement on a 2,000 sq ft footprint runs about $55,000–$95,000
          against a slab of $15,000–$28,000. Crossville well guide, 2026:
          $22–$52 per foot; a complete system near 200–300 ft is about
          $10,000–$23,000. Cumberland County TDEC records, checked Nov 2026:
          wells drilled since 2016 have a median depth of 230 ft.
        </Text>
      </Stack>
    </Stack>
  );
}
