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

export default function ModularBasementListings() {
  return (
    <Stack gap={24}>
      <Stack gap={8}>
        <H1>Already-built modular + basement</H1>
        <Text tone="secondary">
          Live search 23 Nov 2026, night ET. Same house locks: more than 1
          acre, utility power, septic or city sewer, no HOA, cash under about
          $300k, inside 30 minutes of a metro of about 100,000, US except
          Alaska and Texas. The house has to be a modular already set on a
          basement, not a HUD manufactured home and not a vacant lot package.
        </Text>
      </Stack>

      <Grid columns={3} gap={12}>
        <Stat value="0" label="Active pages that clear every lock" />
        <Stat value="1" label="Sold comps that did clear the locks" />
        <Stat value="1" label="Active true modular held only by the clock" />
      </Grid>

      <Callout tone="warning" title="This stack is rare under $300k near a 100k metro">
        MLS often prints “modular” on HUD double-wides. Those stay off. True
        modular plus a basement plus more than an acre usually prices over
        the cash ceiling, or it sits past 30 minutes of a large city.
      </Callout>

      <Stack gap={8}>
        <H2>Recently dropped, and it did fit</H2>
        <Text>
          This is the page that already existed as a modular ranch on a
          basement, on more than an acre, with septic, and inside the Canton
          clock. It sold in August 2025.
        </Text>
        <Table
          headers={["Listing", "Sold", "Acres", "Basement", "Clock"]}
          columnAlign={["left", "right", "right", "left", "left"]}
          rowTone={["info"]}
          rows={[
            [
              <Link href="https://www.coldwellbankerhomes.com/ohio/5075-state-route-250-nw/pid_67959043/">
                5075 State Route 250 NW, Beach City OH
              </Link>,
              "$256,000",
              "1.01",
              "Full, laundry in the lower level. 1999 modular/prefab ranch, 1,352 sq ft.",
              "Sold 4 Aug 2025. Septic and well. About 25 minutes to Canton.",
            ],
          ]}
        />
        <Text tone="tertiary">
          Source: MLS Now 5131470, Coldwell Banker closed file. Land.com still
          shows Active from a June 2025 scrape; the broker page is Closed.
        </Text>
      </Stack>

      <Divider />

      <Stack gap={8}>
        <H2>On the market, missing one lock</H2>
        <Table
          headers={["Listing", "Ask", "Why it is not on the board"]}
          columnAlign={["left", "right", "left"]}
          rows={[
            [
              <Link href="https://www.yorkhomes.net/homes/87-Denholm-Road/MIFFLINTOWN/PA/17059/183517495/">
                87 Denholm Rd, Mifflintown PA
              </Link>,
              "$175,000",
              "The listing says modular, not a double-wide. Full basement, 1.36 acres, septic, 200-amp. Harrisburg is about 50 minutes. Clock fails.",
            ],
            [
              <Link href="https://www.coldwellbankerhomes.com/ky/williamstown/1565-simpson-ridge-rd/pid_74849284/">
                1565 Simpson Ridge Rd, Williamstown KY
              </Link>,
              "$250,000",
              "Remarks say modular on a walkout basement, 10.11 acres, septic, listed 20 Nov 2026. Howard Hanna codes it Manufactured Housing. Florence is about 28 minutes; Cincinnati is about 52. Treat as HUD until a title or HUD label is checked.",
            ],
            [
              <Link href="https://www.coldwellbankerhomes.com/mo/union/2246-camp-mo-val-rd/pid_74755759/">
                2246 Camp Mo-Val Rd, Union MO
              </Link>,
              "$300,000",
              "Remarks say modular; other MLS pages say manufactured. Unfinished walkout, 8-ft pour, 7.9 acres, septic. Coming Soon / Active. St. Louis is 45–54 minutes.",
            ],
          ]}
        />
      </Stack>

      <Stack gap={8}>
        <H2>Also dropped, clock or type failed</H2>
        <Table
          headers={["Listing", "Close", "Why it is only a note"]}
          columnAlign={["left", "left", "left"]}
          rows={[
            [
              <Link href="https://www.tudorsquare.com/real-estate/17724-boone-robinson-road-patriot-in-47038/208528/205793434">
                17724 Boone Robinson Rd, Patriot IN
              </Link>,
              "Sold 26 Oct 2026 · $240,000",
              "2011 modular, full unfinished walkout, 2.5 acres, no HOA. Switzerland County is past 30 minutes of Cincinnati.",
            ],
            [
              <Link href="https://www.coldwellbankerhomes.com/me/norway/744-harrison-rd/pid_69723552/">
                744 Harrison Rd, Norway ME
              </Link>,
              "Sold 3 Apr 2026 · $370,000",
              "2021 modular ranch, unfinished walkout, 1.44 acres. Over the ~$300k ceiling. Lewiston-Auburn is the nearer metro and is still a stretch.",
            ],
            [
              <Link href="https://www.movoto.com/millersburg-ia/922-fillmore-st-millersburg-ia-52308/pid_j7vqoliqdh/">
                922 Fillmore St, Millersburg IA
              </Link>,
              "Sold 15 May 2026 · $200,000",
              "Builder named Modular, 1.81 acres, laundry in the basement. MLS type is Manufactured House. Iowa City is past 30 minutes.",
            ],
          ]}
        />
      </Stack>
    </Stack>
  );
}
