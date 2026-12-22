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

export default function SimilarRanchListings() {
  return (
    <Stack gap={24}>
      <Stack gap={8}>
        <H1>Houses like this ranch, still for sale</H1>
        <Text tone="secondary">
          Broker and MLS pages opened 20 Nov 2026. Each house is one story,
          about two bedrooms, with a basement and a fireplace. Finished area
          sits near the plan’s 1,568 sq ft. Alaska and Texas were left out.
          Every asking price is under the $300,000 cash ceiling.
        </Text>
      </Stack>

      <Row gap={20} wrap>
        <Stat value="8" label="Active listings opened today" />
        <Stat value="$245,000" label="Closest match, Walkertown NC" tone="success" />
        <Stat value="$159,900" label="Lowest ask, Belleville IL" />
        <Stat value="$275,000" label="Closest program, Marion NC" />
      </Row>

      <Callout tone="info" title="Existing houses, asking prices">
        Walkertown is the nearest in size, baths, and an unfinished basement
        with a wood fire. Marion is the nearest to the program: brick, wood
        fireplace, full unfinished basement, covered porch, and a carport.
        The West did not turn up a two-bedroom basement ranch with a
        fireplace that was still active on the pages opened today.
      </Callout>

      <H2>On the market</H2>
      <Table
        headers={["House", "Ask", "Size", "Why it is on this list"]}
        columnAlign={["left", "right", "left", "left"]}
        rowTone={["success", "info", "neutral", "neutral", "neutral", "neutral", "neutral", "neutral"]}
        striped
        rows={[
          [
            <Link href="https://triadmls.com/properties/NC/Walkertown/27051/10207/3515-williston-road-walkertown-nc-27051/839021370">
              3515 Williston Rd, Walkertown NC
            </Link>,
            "$245,000",
            "2 bed, 1.5 bath, 1,476 sq ft",
            "Brick ranch. Full walkout basement with a fireplace and a wood stove. Sunroom. No HOA. 0.65 acre. Triad MLS, updated 10 Nov 2026.",
          ],
          [
            <Link href="https://www.howardhanna.com/property/4073-nc-226a-highway-marion-nc-28752-370005856736">
              4073 NC 226A Hwy, Marion NC
            </Link>,
            "$275,000",
            "2 bed, 1 bath, 1,218 sq ft",
            "Brick. Wood fireplace. Full unfinished basement. Covered porch and attached carport. Well and septic. 1.25 acres. Howard Hanna said Active.",
          ],
          [
            <Link href="https://primemls.com/properties/VT/Derby/05830/10181/138-pelow-hill-derby-vt-05830/843296443">
              138 Pelow Hill, Derby VT
            </Link>,
            "$269,000",
            "2 bed, 2 bath, 1,453 sq ft",
            "Ranch with a living-room fireplace, mudroom, and a partly finished basement. Town water and sewer. 0.62 acre. PrimeMLS, updated 20 Nov 2026.",
          ],
          [
            <Link href="https://property.mibor.com/properties/IN/Indianapolis/46203/10198/1505-s-arlington-avenue-indianapolis-in-46203/840389919">
              1505 S Arlington Ave, Indianapolis IN
            </Link>,
            "$239,000",
            "2 bed, 1 bath, 1,300 sq ft",
            "Stone ranch. Fireplace. Full dry unfinished basement with an egress window. Tiled shower. 0.37 acre. MIBOR, updated 13 Nov 2026.",
          ],
          [
            <Link href="https://www.remax-michigan.com/realestate/details/143103103/2911-white-road-au-gres-mi-48703">
              2911 White Rd, Au Gres MI
            </Link>,
            "$249,900",
            "2 bed, 2 bath, 1,400 sq ft",
            "Ranch near Lake Huron. Fireplace, fuel not stated. Partial basement. Covered patio. Well, private sewer, and a generator. 1.84 acres. Still Active, listed 9 Oct 2026.",
          ],
          [
            <Link href="https://tarrantandharman.com/properties/IL/Belleville/62223/11399/33-southern-drive-belleville-il-62223/825902245">
              33 Southern Dr, Belleville IL
            </Link>,
            "$159,900",
            "2 bed, 1 bath, 1,908 sq ft",
            "Gas fireplace in the living room and another in the basement. Screened patio about 12 by 17 ft. No HOA. 0.44 acre. MARIS, updated 18 Nov 2026.",
          ],
          [
            <Link href="https://www.coldwellbanker.com/ky/beattyville/6897-highway-52-w/lid-P00800000HF1nylBQyTh5mnlJ8uZJUOQURflsJ39">
              6897 Hwy 52, Beattyville KY
            </Link>,
            "$249,900",
            "3 bed, 2 bath, 2,288 sq ft",
            "Ranch on 4.7 acres. Wood fireplace in the basement living room, covered porch, and a carport. The 2,288 sq ft counts basement area the listing calls non-compliant. Heat pump. Updated 20 Nov 2026.",
          ],
          [
            <Link href="https://www.leadingre.com/property/kentland-properties/d3zkv">
              303 N 2nd St, Kentland IN
            </Link>,
            "$168,900",
            "2 bed, 1 bath, 1,132 sq ft",
            "Open ranch. Brick fireplace. Full unfinished basement. Two covered porches and main-floor laundry. Smaller than the plan. LeadingRE said Active.",
          ],
        ]}
      />
      <Text size="small" tone="tertiary">
        Source: the listing page linked in each row, opened 20 Nov 2026.
        Square feet are the figure on that page.
      </Text>

      <Divider />

      <H2>Close, then set aside</H2>
      <Text tone="secondary">
        Americus matches the size, the brick, and two masonry fireplaces, and
        it sits on a slab. York and Spokane were the right size and already
        sold, so they are not on the buy list.
      </Text>
      <Table
        headers={["House", "Price", "Why it is off"]}
        columnAlign={["left", "right", "left"]}
        rows={[
          [
            <Link href="https://www.coldwellbanker.com/ga/americus/252-howard-johnson-rd/lid-P00800000HKYfEAkcbx7ktuQN3RRa3RR3P75Dkz3">
              252 Howard Johnson Rd, Americus GA
            </Link>,
            "$199,900",
            "Active, updated 20 Nov 2026. 1,662 sq ft brick ranch, two fireplaces, carport. Slab. No basement.",
          ],
          [
            <Link href="https://www.coldwellbanker.com/pa/york/4062-old-orchard-rd/lid-P00800000HDmIdlchAmp17dioyu0mvWXil9ccjOP">
              4062 Old Orchard Rd, York PA
            </Link>,
            "$250,000",
            "Sold 14 Aug 2026. Brick ranch, 1,544 sq ft, wood and gas fireplaces, partly finished basement.",
          ],
          [
            <Link href="https://www.coldwellbanker.com/wa/spokane/3011-w-rowan-ave/lid-P00800000HFUST8m9X4qil6zSXkkDPnqbJ4fe8Aw">
              3011 W Rowan Ave, Spokane WA
            </Link>,
            "$294,900",
            "Sold 31 Aug 2026. 1,550 sq ft ranch, wood fireplace, full basement. The western match that had already closed.",
          ],
        ]}
      />
    </Stack>
  );
}
