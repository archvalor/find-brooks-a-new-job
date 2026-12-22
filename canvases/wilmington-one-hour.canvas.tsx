import {
  Callout,
  Divider,
  Grid,
  H1,
  H2,
  Link,
  Stack,
  Stat,
  Table,
  Text,
} from "cursor/canvas";

export default function WilmingtonOneHour() {
  return (
    <Stack gap={24}>
      <Stack gap={8}>
        <H1>One hour of Wilmington</H1>
        <Text tone="secondary">
          Live pull 29 Nov 2026, night ET. Clock is about one hour of
          downtown Wilmington, NC. House already on the lot, more than 1
          acre, utility power, septic or city sewer, no HOA, Active or
          Contingent, cash under about $300k. Modular on a basement would
          rank first. Stick and brick can stay without a basement. HUD
          manufactured stays out.
        </Text>
      </Stack>

      <Grid columns={3} gap={12}>
        <Stat value="2" label="Houses that still clear the locks" />
        <Stat value="1" label="New keep this pull" />
        <Stat value="$220k–$257k" label="Asking range on this board" />
      </Grid>

      <Callout
        tone="warning"
        title="This coast still has no basement keep"
      >
        Nothing Active tonight is a state-code modular on a basement inside
        this hour. The two keeps are crawl or an enclosed ground level, not
        a basement. Hallsboro went Pending since 23 Nov.
      </Callout>

      <Stack gap={8}>
        <H2>On the board</H2>
        <Table
          headers={["Listing", "Price", "Acres", "Drive", "Why it stays"]}
          columnAlign={["left", "right", "right", "left", "left"]}
          rowTone={["neutral", "info"]}
          rows={[
            [
              <Link href="https://www.homescb.com/homes/143-High-Hill-Road/Jacksonville/NC/28540/183269143/">
                143 High Hill Rd, Jacksonville NC
              </Link>,
              "$256,500",
              "1.38",
              "~50 min",
              "Still Active, same ask. 1960 brick ranch, crawl, septic, public water, no HOA. R-15: confirm a guest RV hookup.",
            ],
            [
              <Link href="https://global.bhhs.com/homes-for-sale/425-Colonial-Landing-Road-SE-Bolivia-NC-28422-436737812">
                425 Colonial Landing Rd SE, Bolivia NC
              </Link>,
              "$220,000",
              "1.06",
              "~35 min",
              "New to this board. Active, reduced 12 Oct. 2000 block house, 952 sq ft, septic, well, no HOA. Elevated living; enclosed ground level is storage, not a basement. Co-R-7500: confirm a guest RV hookup.",
            ],
          ]}
        />
        <Text tone="tertiary">
          Source: Hive MLS 100613789 and 100593291, broker pages opened 29
          Nov 2026. Drive times are downtown Wilmington.
        </Text>
      </Stack>

      <Divider />

      <Stack gap={8}>
        <H2>Dropped this pull</H2>
        <Table
          headers={["Listing", "Why it is off"]}
          columnAlign={["left", "left"]}
          rows={[
            [
              <Link href="https://global.bhhs.com/homes-for-sale/7711-Hallsboro-Road-S-Whiteville-NC-28472-441597119">
                7711 Hallsboro Rd S, Whiteville NC
              </Link>,
              "Was a keep at $95,000. Pending. Brick ranch, 1.27 acres, septic, crawl.",
            ],
            [
              <Link href="https://www.carolinacoastalgroup.com/homes/8206-Sidbury-Road/Wilmington/NC/28411/180146593/">
                8206 Sidbury Rd, Wilmington NC
              </Link>,
              "1.87 acres, brick ranch, septic, no HOA, crawl. Active Under Contract at $215,000.",
            ],
            [
              <Link href="https://www.thekeytowilmington.com/property-search/detail/87/100598147/3001-s-nc-11-hwy-teachey-nc-28464/">
                3001 S NC 11 Hwy, Teachey NC
              </Link>,
              "Brick bungalow, 1.44 acres, septic. Sold 4 Nov 2026 for $162,500.",
            ],
            [
              <Link href="https://www.sellingthecoastalcarolinas.com/homes/7655-Shaw-Highway/Rocky-Point/NC/28457/183625929/">
                7655 Shaw Hwy, Rocky Point NC
              </Link>,
              "Still Active $239,000. 1.65 acres. Septic needs replacement. Perc-only is a gap.",
            ],
            [
              <Link href="https://www.coldwellbanker.com/nc/atkinson/390-newtown-loop-rd/lid-P00800000HGcie3nYFzP8PcEIriild1eUDK70B6Q">
                390 Newtown Loop Rd, Atkinson NC
              </Link>,
              "Active $290,000, 1.21 acres, septic, crawl, no HOA. Steel frame 1990; treat as HUD until the page says modular or not a double-wide.",
            ],
            [
              <Link href="https://www.coldwellbankerhomes.com/nc/bolivia/200-randolphville-road-ne/pid_73038308/">
                200 Randolphville Rd NE, Bolivia NC
              </Link>,
              "Brick ranch, 5.52 acres, new septic. Pending at $199,999.",
            ],
            [
              <Link href="https://www.capcenter.com/homes/real-estate/5480-rl-lewis-lane-se-bolivia-nc-28422">
                5480 RL Lewis Ln SE, Bolivia NC
              </Link>,
              "Cottage, 2.88 acres, septic, no HOA. Asking $315,000.",
            ],
            [
              <Link href="https://www.cadencerealty.com/realestate/details/142067802/372-mallard-roost-drive-burgaw-nc-28425">
                372 Mallard Roost Dr, Burgaw NC
              </Link>,
              "New HUD manufactured on 1.18 acres.",
            ],
            [
              <Link href="https://www.homescb.com/homes/63-Joy-Lane/Currie/NC/28435/179155487/">
                63 Joy Ln, Currie NC
              </Link>,
              "Manufactured, 1.01 acres.",
            ],
            [
              <Link href="https://www.homescb.com/homes/1395-George-Ii-Highway-SE/Bolivia/NC/28422/181540427/">
                1395 George II Hwy SE, Bolivia NC
              </Link>,
              "2000 double-wide, 1.22 acres.",
            ],
            [
              <Link href="https://www.coldwellbankerhomes.com/nc/jacksonville/1851-burgaw-hwy/pid_71447612/">
                1851 Burgaw Hwy, Jacksonville NC
              </Link>,
              "Stick ranch, 1.21 acres, septic. Asking $350,000.",
            ],
            [
              <Link href="https://www.capcenter.com/homes/real-estate/717-porters-neck-road-wilmington-nc-28411">
                717 Porters Neck Rd, Wilmington NC
              </Link>,
              "Brick ranch, septic, no HOA. 0.56 acres and $325,000.",
            ],
          ]}
        />
      </Stack>
    </Stack>
  );
}
