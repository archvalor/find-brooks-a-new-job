import {
  Callout,
  Divider,
  Grid,
  H1,
  H2,
  Stack,
  Stat,
  Table,
  Text,
} from "cursor/canvas";

export default function BroncoTireShops() {
  return (
    <Stack gap={20}>
      <Stack gap={6}>
        <H1>Michelin Defender LTX M/S2, then the shops</H1>
        <Text tone="secondary">
          2022 Ford Bronco Outer Banks, two tires, P255/70R18. Prices are the
          tires alone, before tax, mount, and alignment. Checked 2 Nov 2026.
          Shops are inside 20 miles of Ringgold and can align the front end.
        </Text>
      </Stack>

      <Grid columns={4} gap={16}>
        <Stat value="820 B A" label="UTQG, vs 540 A B now" />
        <Stat value="116T XL" label="Load and speed, part 03101" />
        <Stat value="70–75k" label="Mile warranty advertised" />
        <Stat value="$558" label="Lowest pair, before tax" tone="success" />
      </Grid>

      <Callout tone="warning" title="The rear in the photo is at the wear line">
        Lincoln’s head is fully visible in the tread groove, which is the penny
        test for about 2/32 inch. A new Defender starts at 12.5/32 inch, so
        this rear is roughly 10/32 inch shallower than a new tire, about 2
        percent smaller in diameter. Ford warns that uneven tread on a Bronco
        can hurt 4WD engagement and can damage the system. Two new fronts do
        not fix that. Four of this tire run about $1,116 to $1,148 before tax,
        over the $1,000 tire cap.
      </Callout>

      <H2>Shops by pair price</H2>
      <Table
        headers={[
          "Order",
          "Shop",
          "Miles",
          "Each",
          "Pair",
          "Alignment",
        ]}
        columnAlign={["right", "left", "right", "right", "right", "left"]}
        rowTone={["success", "info", "neutral"]}
        striped
        rows={[
          [
            "1",
            "Discount Tire, 1821 Gunbarrel Rd, Chattanooga",
            "8",
            "$278.99",
            "$557.98",
            "$89.99 extra",
          ],
          [
            "2",
            "Express Oil, 2572 Battlefield Pkwy, Fort Oglethorpe",
            "7",
            "$283.99",
            "$567.98",
            "Yes, price not listed",
          ],
          [
            "3",
            "Tire Discounters, 5422 Battlefield Pkwy, Ringgold",
            "4",
            "$312.00",
            "$624.00",
            "Extra on two tires; free with four",
          ],
        ]}
      />
      <Text size="small" tone="tertiary">
        Sources: Tire Rack ship-to-install price at Discount Tire Gunbarrel,
        which lists alignment at $89.99 for most vehicles. Express Oil catalog
        price dated 2 Nov 2026 while the site’s selected store was Bessemer,
        Alabama, so confirm the Fort Oglethorpe counter. Tire Discounters
        Ringgold page, quantity of two, in stock the same day; the $287 price
        applies only when buying four. Miles are approximate from Ringgold.
        Phone: Discount Tire (423) 242-0069, Express Oil (706) 866-1600, Tire
        Discounters (706) 937-5600.
      </Text>

      <Divider />

      <H2>Same $624 tire price, still inside 20 miles</H2>
      <Text>
        These Tire Discounters stores showed the same two-tire price once a
        store is selected. Alignment is the same offer: charged on a pair,
        included with four tires.
      </Text>
      <Table
        headers={["Shop", "Address", "About"]}
        columnAlign={["left", "left", "right"]}
        striped
        rows={[
          [
            "Fort Oglethorpe",
            "2925 Battlefield Pkwy, Fort Oglethorpe, GA",
            "6 miles",
          ],
          [
            "Gunbarrel",
            "1503 Gunbarrel Rd, Chattanooga, TN",
            "8 miles",
          ],
          [
            "Lee Highway",
            "6242 Lee Highway, Chattanooga, TN",
            "Inside 20",
          ],
          [
            "Downtown Dalton",
            "401 S Hamilton St, Dalton, GA",
            "18 miles",
          ],
          [
            "Thornton Avenue",
            "813 S Thornton Ave, Dalton, GA",
            "18 miles",
          ],
        ]}
      />

      <Callout tone="neutral" title="Left off the list">
        Costco on Cobb Parkway in Ringgold and Walmart at $266.99 a tire do not
        align. The closer Discount Tire at 2221 Battlefield Parkway in Fort
        Oglethorpe did not list alignment on its service menu. NTB on East
        Brainerd Road does align, and this tire’s price was not published
        there, so it is not in the cost order.
      </Callout>
    </Stack>
  );
}
