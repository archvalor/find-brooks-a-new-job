import {
  Callout,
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
  useHostTheme,
} from "cursor/canvas";

export default function GalvestonSep2027Cruises() {
  const theme = useHostTheme();

  return (
    <Stack gap={24} style={{ padding: 24, maxWidth: 980 }}>
      <Stack gap={8}>
        <H1>Galveston 7–8 night cruises, Sep 2027</H1>
        <Text tone="secondary">
          Filter: 7 or 8 nights only. Dropped Horizon, Symphony, Icon 6-nights,
          and Jubilee 6-nights. Birthday: Friday 1 Oct 2027. Sources:
          Galveston Cruise Guide calendars; CruiseTimetables; Pure Holidays;
          Carnival / Royal Caribbean itinerary pages (checked Sep 2026).
        </Text>
      </Stack>

      <Grid columns={3} gap={12}>
        <Stat value="4 ships" label="Still in the running" tone="success" />
        <Stat value="3 trips" label="Onboard on 1 Oct (7–8 nights)" />
        <Stat value="Icon 8-night" label="Only 8-night that covers the birthday" />
      </Grid>

      <Callout tone="info" title="Shortlist if Oct 1 should be onboard">
        Carnival Breeze 25 Sep (7-night), MSC Seascape 26 Sep (7-night), or
        Icon of the Seas 25 Sep (8-night). Liberty 1 Oct (7-night) leaves
        that afternoon. Liberty 24 Sep gets you home the morning of the
        birthday — skip it for a celebration at sea.
      </Callout>

      <Callout tone="warning" title="Food vs alcohol on these sailings">
        None of the advertised interior/balcony fares are all-inclusive for
        alcohol. Main meals are included; soda, cocktails, specialty
        restaurants, and most room service are not. The only onboard
        all-inclusive drinks product on this list is MSC Yacht Club on
        Seascape (Premium Extra package in the fare, 15 alcoholic drinks
        per day). Carnival CHEERS! from Galveston does not activate until
        6:00 a.m. on day 2 (Texas law).
      </Callout>

      <Stack gap={8}>
        <H2>MSC Yacht Club on Seascape, 26 Sep 2027</H2>
        <Text size="small" tone="secondary">
          7-night Galveston round-trip. Prices are cruise-only, two adults
          sharing, taxes and port fees included, checked 15 Sep 2026 on a
          US agency listing. MSC.com can quote differently. Hotel service
          charges (~$23 pp/night in the Caribbean for Yacht Club, about
          $160 pp) may still post unless prepaid.
        </Text>
        <Table
          striped
          headers={["Yacht Club cabin", "Per person", "Cabin total (2)", "Vs Bella inside $555"]}
          rows={[
            [
              "Interior Suite (YIN) — no window, Yacht Club access",
              "$2,129",
              "$4,258",
              "About 3.8×",
            ],
            [
              "Deluxe Suite (YC1) — balcony, ~25 m² + 8 m² balcony",
              "$3,189",
              "$6,378",
              "About 5.7×",
            ],
            ["Grand Suite (YCP)", "$3,299", "$6,598", "About 5.9×"],
            ["Royal Suite (YC3)", "$5,659", "$11,318", "About 10×"],
            ["Owner’s Suite (YC4)", "$8,219", "$16,438", "About 15×"],
          ]}
          rowTone={["success", "info", "neutral", "neutral", "neutral"]}
        />
        <Text size="small" tone="secondary">
          That sailing is in Cozumel on Friday 1 Oct (birthday in port).
          Regular balcony on the same voyage was listed about $805 pp;
          a non-Yacht Club suite about $1,385 pp (meals only, drinks extra).
        </Text>
      </Stack>

      <Stack gap={8}>
        <H2>What the ticket includes</H2>
        <Table
          striped
          headers={["Ship / line", "Food in the fare", "Alcohol in the fare", "How to add drinks"]}
          rows={[
            [
              "Carnival Breeze / Jubilee",
              "Yes: main dining, Lido buffet, Guy’s Burger, BlueIguana, pizza, soft-serve. Steakhouse / sushi extra.",
              "No. Tap water, lemonade, iced tea, basic coffee/tea at meals only.",
              "CHEERS! ~$84 pp/day pre-cruise (incl. 20% service). Drinks ≤ $20; 15 alcoholic/day. All 21+ in the cabin must buy. Galveston: starts day 2.",
            ],
            [
              "Liberty / Icon (Royal Caribbean)",
              "Yes: Main Dining Room, Windjammer, plus casual spots (Icon has many included venues). Chops, Izumi, Giovanni’s extra.",
              "No. Basic drinks at meals; soda and bar drinks extra.",
              "Deluxe Beverage Package (drinks ≤ ~$14). All legal-age adults in the cabin must buy. Works on CocoCay. Starbucks / minibar / most room service extra.",
            ],
            [
              "MSC Seascape (Bella / Fantastica / Aurea)",
              "Yes: buffet + main restaurant. Specialty restaurants extra. Aurea adds flexible dining, not free drinks.",
              "No. Welcome Prosecco in Aurea only.",
              "Buy Easy / Premium Extra / alcohol-free packages. All guests in the cabin typically must buy. Aurea gets a package discount.",
            ],
            [
              "MSC Seascape Yacht Club",
              "Yes, plus Yacht Club restaurant, lounge food, 24-hour butler / room service.",
              "Yes: Premium Extra included (drinks ≤ $16; 15 alcoholic/day). Mini-bar restocked (alcohol there does not count against the 15).",
              "Already in the Yacht Club fare. Cabin cost is typically 2–3× a standard balcony.",
            ],
          ]}
        />
        <Text size="small" tone="secondary">
          Daily service gratuities are also extra on Carnival, Royal
          Caribbean, and standard MSC cabins. Virgin, Viking, and luxury
          lines (Regent, Silversea) are closer to true all-inclusive — none
          of them sail this Galveston shortlist in Sep 2027.
        </Text>
      </Stack>

      <Stack gap={8}>
        <H2>Birthday-week 7–8 nights</H2>
        <Row gap={8} wrap>
          <Pill active size="sm">
            Value: Breeze 25 Sep / MSC 26 Sep
          </Pill>
          <Pill size="sm">Ship-as-destination: Icon 25 Sep</Pill>
          <Pill size="sm">Leave on the day: Liberty 1 Oct</Pill>
        </Row>
        <Table
          striped
          stickyHeader
          headers={[
            "Departs",
            "Ship",
            "Nights",
            "Ports",
            "Back",
            "1 Oct",
          ]}
          rows={[
            [
              "Fri 24 Sep",
              "Liberty of the Seas",
              "7",
              "Cozumel, Roatán, Costa Maya",
              "Fri 1 Oct",
              "Disembark AM",
            ],
            [
              "Sat 25 Sep",
              "Carnival Breeze",
              "7",
              "Montego Bay, Grand Cayman, Cozumel",
              "Sat 2 Oct",
              "At sea",
            ],
            [
              "Sat 25 Sep",
              "Icon of the Seas",
              "8",
              "Cozumel, Costa Maya, CocoCay (30 Sep)",
              "Sun 3 Oct",
              "At sea",
            ],
            [
              "Sun 26 Sep",
              "MSC Seascape",
              "7",
              "Costa Maya, Roatán, Cozumel",
              "Sun 3 Oct",
              "At sea",
            ],
            [
              "Fri 1 Oct",
              "Liberty of the Seas",
              "7",
              "Cozumel, Roatán, Costa Maya",
              "Fri 8 Oct",
              "Embark PM",
            ],
            [
              "Sat 2 Oct",
              "Carnival Breeze",
              "7",
              "Western Caribbean (same weekly pattern)",
              "Sat 9 Oct",
              "Day after",
            ],
            [
              "Sat 2 Oct",
              "Carnival Jubilee",
              "8",
              "Celebration Key, Half Moon Cay, Nassau",
              "Sun 10 Oct",
              "Day after",
            ],
            [
              "Sun 3 Oct",
              "MSC Seascape",
              "7",
              "Costa Maya, Roatán, Cozumel",
              "Sun 10 Oct",
              "Day after",
            ],
          ]}
          rowTone={[
            "warning",
            "success",
            "success",
            "success",
            "info",
            "neutral",
            "neutral",
            "neutral",
          ]}
        />
        <Text size="small" tone="secondary">
          Sample interiors (headline, will move): Breeze 25 Sep about $670 pp
          (CruiseTimetables); Icon 25 Sep about $1,100–$1,800 pp depending on
          site; MSC early-Sep 7-nights from about $540 pp. Taxes, drinks,
          and Wi-Fi are extra.
        </Text>
      </Stack>

      <Stack gap={8}>
        <H2>How the 7–8 night products differ</H2>
        <Table
          striped
          headers={["Product", "What you get", "Trade-off"]}
          rows={[
            [
              "Breeze 7-night WC",
              "Jamaica + Cayman + Mexico; older Fun Ship",
              "Cheaper; more port variety than Liberty that week",
            ],
            [
              "MSC Seascape 7-night WC",
              "Mexico + Honduras; newer ship, European-leaning",
              "Often lowest fare; dining/service style differs from Carnival/Royal",
            ],
            [
              "Liberty 7-night WC",
              "Cozumel, Roatán, Costa Maya; Friday turnaround",
              "Leaves on the birthday (1 Oct) or returns on it (24 Sep)",
            ],
            [
              "Jubilee 8-night Bahamas",
              "Celebration Key, Half Moon Cay, Nassau; Excel-class ship",
              "Next sailing is 2 Oct — misses 1 Oct unless you take 18 Sep (home 26 Sep)",
            ],
            [
              "Icon 8-night",
              "Newest mega-ship + private island CocoCay",
              "Only 8-night that covers 1 Oct; 2–3× the interior fare",
            ],
          ]}
        />
      </Stack>

      <Stack gap={8}>
        <H2>All 7–8 night Galveston departures in Sep 2027</H2>
        <Table
          striped
          stickyHeader
          headers={["Date", "7–8 night sailings"]}
          rows={[
            ["Fri 3", "Liberty — 7-night Western Caribbean"],
            ["Sat 4", "Breeze — 7-night WC; Jubilee — 8-night Bahamas"],
            ["Sun 5", "MSC Seascape — 7-night WC"],
            ["Fri 10", "Liberty — 7-night Western Caribbean"],
            ["Sat 11", "Breeze — 7-night Bahamas; Icon — 8-night CocoCay"],
            ["Sun 12", "MSC Seascape — 7-night WC"],
            ["Fri 17", "Liberty — 7-night Western Caribbean"],
            ["Sat 18", "Breeze — 7-night WC; Jubilee — 8-night Bahamas"],
            ["Sun 19", "MSC Seascape — 7-night WC"],
            ["Fri 24", "Liberty — 7-night Western Caribbean (home 1 Oct AM)"],
            ["Sat 25", "Breeze — 7-night WC; Icon — 8-night CocoCay"],
            ["Sun 26", "MSC Seascape — 7-night WC"],
          ]}
        />
      </Stack>

      <Divider />
      <Text size="small" tone="secondary" style={{ color: theme.text.tertiary }}>
        Confirm on carnival.com, royalcaribbean.com, and mscruises.com before
        a deposit. Hurricane-season ports can swap.
      </Text>
    </Stack>
  );
}
