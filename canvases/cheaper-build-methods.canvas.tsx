import {
  Callout,
  Divider,
  H1,
  H2,
  Link,
  Row,
  Stack,
  Stat,
  Table,
  Text,
} from "cursor/canvas";

export default function CheaperBuildMethods() {
  return (
    <Stack gap={24}>
      <Stack gap={8}>
        <H1>Cheaper ways to build this ranch</H1>
        <Text tone="secondary">
          Same program: 1,568 sq ft, one story, two bedrooms, open kitchen,
          screened porch, one-car carport, and a wood fireplace. House contract
          only. Land, well, septic, and the driveway stay out, the same way
          they stayed out of the stick-built range. Prices are 2026 planning
          ranges, not bids.
        </Text>
      </Stack>

      <Row gap={20} wrap>
        <Stat value="$340k–$500k" label="Stick-built house contract" />
        <Stat value="$230k–$360k" label="Modular, basement kept" tone="success" />
        <Stat value="$210k–$320k" label="Post-frame on a slab" />
        <Stat value="$150k–$230k" label="HUD home, no basement" tone="warning" />
      </Row>

      <Callout tone="info" title="Where the $250,000 budget actually fits">
        A catalog modular ranch can land near $250,000 when the fireplace is
        a factory unit and the lot can take a truck and a crane. A post-frame
        house on a slab can land there too. The unfinished basement and a
        site-built see-through chimney push both of those middles above
        $250,000. Cabinets, the tile shower, and the heat pump cost about the
        same in every method.
      </Callout>

      <H2>Methods that can cost less than stick</H2>
      <Table
        stickyHeader
        striped
        headers={["Method", "This house", "Floor plan", "What changes"]}
        columnAlign={["left", "right", "left", "left"]}
        rowTone={["success", "info", "warning"]}
        rows={[
          [
            "Modular, state code",
            "$230k–$360k",
            "Catalog ranch, two modules",
            "Factory builds the rooms. The basement, porch, carport, and masonry chimney are site work. A 1,771 sq ft Tennessee ranch was quoted around $205,000 delivered and set, before this basement and chimney.",
          ],
          [
            "Post-frame, barndominium",
            "$210k–$320k slab",
            "Same rooms under one roof",
            "Clear-span frame, then the same walls inside. Porch and carport can share that roof. A basement has to be engineered in and adds about $55,000–$80,000. The outside reads as metal unless it is skinned.",
          ],
          [
            "HUD manufactured",
            "$150k–$230k",
            "Catalog double-wide",
            "Cheapest complete house. Pier foundation, factory fireplace, no 56 by 28 basement. The house-on-the-lot buy board still excludes manufactured homes. The county has to allow one on the acreage.",
          ],
        ]}
      />
      <Text size="small" tone="tertiary">
        Modular and post-frame bands are this 1,568 sq ft house with the porch
        and carport. The modular band also keeps the unfinished basement and a
        site fireplace. The HUD band is home, delivery, a porch, and a pier
        foundation. Sources: S&T Construction, 28 Aug 2026; Exclusive TN Homes,
        27 Oct 2026; Census manufactured-home average for 2025; Requity
        land-home budgets, 29 Oct 2026; Barndo Finder basement note, Oct 2026.
      </Text>

      <Divider />

      <H2>Methods that keep the drawing and the price</H2>
      <Table
        headers={["Method", "This house", "What it does"]}
        columnAlign={["left", "right", "left"]}
        rows={[
          [
            "Panelized stick",
            "$320k–$480k",
            "The same plan, with walls built in a factory and raised on site. Faster dry-in. The published 2026 bands sit with stick-built, not under it.",
          ],
          [
            "SIPs",
            "Stick price or higher",
            "Foam panels for the walls and roof. Tighter house. The wall package runs above a 2x6 wall, and labor savings rarely clear the $250,000 line on this plan.",
          ],
          [
            "ICF",
            "About 5–20% over stick",
            "Concrete walls in foam forms. Strong envelope. Useful for a basement wall. The whole house prices above a wood frame.",
          ],
          [
            "Log or timber frame",
            "Above stick",
            "Upper Cumberland builders already price these as custom. The floor plan can match. The budget does not.",
          ],
        ]}
      />

      <H2>Shells that do not produce this house</H2>
      <Text>
        Shipping containers are 8 feet wide, so a 28-foot ranch becomes a row
        of joined boxes, and a basement is a second project. Printed concrete,
        straw, cob, and earthbag are not a cheaper permitted path for this
        plan in this climate when a crew does the work. A yurt, Quonset, or
        A-frame cannot hold the 56 by 28 room layout.
      </Text>

      <Callout tone="neutral" title="Three quotes, one scope sheet">
        Ask a modular dealer, a post-frame builder, and a stick builder to
        price the same sheet: 1,568 sq ft, unfinished basement, 12 by 16
        screened porch, one-car carport, wood fireplace, heat pump. Have each
        one say whether the crane can reach the lot. Cash removes the
        appraisal gap that makes some lenders dislike a barndominium.
      </Callout>
    </Stack>
  );
}
