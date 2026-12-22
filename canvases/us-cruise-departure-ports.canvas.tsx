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

export default function UsCruiseDeparturePorts() {
  const theme = useHostTheme();

  return (
    <Stack gap={24} style={{ padding: 24, maxWidth: 980 }}>
      <Stack gap={8}>
        <H1>Where US cruises depart</H1>
        <Text tone="secondary">
          Homeports (you board here), not ports of call (the ship visits). The
          US has 25+ embarkation ports. Lines and ships rotate; search the
          exact week of 1 Oct 2027 before locking flights or an RV parking
          plan. Sources: Cruise HQ 2026 port guide; Carnival / NCL / Royal
          Caribbean departure directories (checked 2026); Port Canaveral /
          PortMiami FY2025 passenger counts; VisitNorfolk 2026–27 schedule.
        </Text>
      </Stack>

      <Grid columns={3} gap={12}>
        <Stat value="Florida" label="Most sailings, year-round Caribbean" tone="success" />
        <Stat value="~25+" label="US / PR embarkation ports" />
        <Stat value="Canaveral / Miami" label="Busiest (FY2025 ~8.6m each)" />
      </Grid>

      <Callout tone="info" title="Homeport vs stop">
        A cruise liner “departs” from a homeport (embarkation). The same city
        can also be a port of call on someone else’s itinerary. Charleston and
        Juneau are often stops, not weekly big-ship starts. Vancouver, BC is
        a major Alaska start that is not a US port.
      </Callout>

      <Stack gap={8}>
        <H2>Florida and Gulf — Caribbean / Bahamas / Mexico</H2>
        <Text size="small" tone="secondary">
          Best match for cheap late-Sep to mid-Nov fares around the birthday.
        </Text>
        <Table
          striped
          stickyHeader
          headers={["Port", "Typical destinations", "Who usually sails"]}
          rows={[
            [
              "Port Canaveral, FL (Orlando area)",
              "Bahamas, Caribbean, Bermuda, Cozumel",
              "Royal Caribbean, Carnival, Disney, NCL, MSC",
            ],
            [
              "PortMiami, FL",
              "Caribbean, Bahamas, Mexico, Panama Canal, transatlantic",
              "Almost every major line",
            ],
            [
              "Port Everglades, Fort Lauderdale, FL",
              "Caribbean, Bahamas, Panama Canal, repositioning",
              "Royal Caribbean, Celebrity, Princess, HAL, Disney, luxury",
            ],
            [
              "Port Tampa Bay, FL",
              "Western Caribbean, Mexico, Belize, Honduras",
              "Carnival, Royal Caribbean, Celebrity, NCL",
            ],
            [
              "JAXPORT, Jacksonville, FL",
              "Bahamas, short Caribbean",
              "Carnival; some NCL dates",
            ],
            [
              "Palm Beach, FL",
              "Short Bahamas",
              "Smaller / limited inventory",
            ],
            [
              "Galveston, TX",
              "Western Caribbean, Yucatán, Roatán, Belize",
              "Carnival, Royal Caribbean, MSC, seasonal Disney",
            ],
            [
              "New Orleans, LA",
              "Western Caribbean, Mexico, Panama Canal",
              "Carnival, NCL, seasonal Royal Caribbean / Disney",
            ],
            [
              "Mobile, AL",
              "Western Caribbean, Cozumel",
              "Carnival",
            ],
          ]}
        />
      </Stack>

      <Stack gap={8}>
        <H2>East Coast — Bahamas, Bermuda, Caribbean, Canada / New England</H2>
        <Table
          striped
          stickyHeader
          headers={["Port", "Typical destinations", "Notes"]}
          rows={[
            [
              "Cape Liberty, Bayonne, NJ",
              "Caribbean, Bahamas, Bermuda, Canada/NE, transatlantic",
              "Royal Caribbean / Celebrity homeport (NYC metro)",
            ],
            [
              "Manhattan Cruise Terminal, NY",
              "Caribbean, Bermuda, Canada/NE, transatlantic, world",
              "NCL, Cunard, MSC, Princess, Viking (mix / seasonal)",
            ],
            [
              "Brooklyn Cruise Terminal, NY",
              "Caribbean, Bahamas, Bermuda, Canada/NE",
              "Carnival; seasonal Disney",
            ],
            [
              "Baltimore, MD",
              "Caribbean, Bahamas, Bermuda, Canada/NE",
              "Royal Caribbean",
            ],
            [
              "Half Moone, Norfolk, VA",
              "Bahamas, Bermuda, Eastern Caribbean, Canada",
              "Carnival Sunshine homeport on 2026–27 calendar",
            ],
            [
              "Boston, MA",
              "Canada/NE, Bermuda, Caribbean, transatlantic",
              "Mostly seasonal (NCL, Celebrity, HAL)",
            ],
            [
              "Philadelphia, PA",
              "Bahamas / Bermuda / Caribbean when listed",
              "NCL directory includes it; not year-round volume",
            ],
            [
              "Charleston, SC",
              "Mostly port of call now",
              "Carnival ended year-round homeport late 2024",
            ],
          ]}
        />
      </Stack>

      <Stack gap={8}>
        <H2>West Coast, Alaska, Hawaii, Puerto Rico</H2>
        <Table
          striped
          stickyHeader
          headers={["Port", "Typical destinations", "Season around 1 Oct"]}
          rows={[
            [
              "Seattle, WA",
              "Alaska Inside Passage; some Hawaii / reposition",
              "Alaska season ~late Apr–early Oct; Oct 1 is late",
            ],
            [
              "Los Angeles (San Pedro), CA",
              "Mexican Riviera, Hawaii, Panama Canal, Pacific",
              "Year-round mix; Princess, Royal, NCL, Virgin",
            ],
            [
              "Long Beach, CA",
              "Mexican Riviera, Catalina, Ensenada",
              "Carnival’s LA-area homeport",
            ],
            [
              "San Diego, CA",
              "Mexican Riviera, Hawaii, coast",
              "Often seasonal / limited",
            ],
            [
              "San Francisco, CA (Pier 27)",
              "Mexico, Alaska, Hawaii, coast",
              "Fewer ships; often repositioning",
            ],
            [
              "Honolulu, HI",
              "Inter-island (Pride of America); some South Pacific",
              "NCL year-round inter-island; others seasonal",
            ],
            [
              "Seward / Whittier, AK",
              "One-way Alaska (pairs with land / rail)",
              "Seasonal; you usually fly or rail in",
            ],
            [
              "Juneau / other AK towns",
              "Small-ship starts; mostly calls",
              "Not mainstream mega-ship homeports",
            ],
            [
              "San Juan, PR",
              "Southern Caribbean, USVI, ABC islands",
              "US territory; useful for more islands, fewer sea days",
            ],
          ]}
        />
      </Stack>

      <Stack gap={8}>
        <H2>Fit for Friday 1 Oct 2027</H2>
        <Row gap={8} wrap>
          <Pill active size="sm">
            Florida / Galveston: most options
          </Pill>
          <Pill size="sm">Alaska: last weeks of season</Pill>
          <Pill size="sm">Canada/NE: last weeks of season</Pill>
        </Row>
        <Text>
          If the goal is the cheapest US cruise around the birthday, start with
          round-trips from Port Canaveral, Miami, Fort Lauderdale, Tampa, or
          Galveston. Those ports run Caribbean inventory every week. Seattle
          and Boston are still possible that weekend but inventory thins as
          those seasons close.
        </Text>
        <Text tone="secondary" size="small">
          RV note: a drive-up homeport (Florida, Gulf, East Coast, West Coast)
          avoids a fly-in to Seward/Whittier. Parking and overnight staging
          near the terminal still need a booking.
        </Text>
      </Stack>

      <Divider />
      <Text size="small" tone="secondary" style={{ color: theme.text.tertiary }}>
        Line-by-port checkmarks go stale as ships move. Confirm on the cruise
        line’s “cruise from” search for your dates. Vancouver is the other
        big Alaska gateway and is not listed here.
      </Text>
    </Stack>
  );
}
