import { Button, Callout, Divider, Grid, H1, H2, Link, Row, Stack, Text, useState } from "cursor/canvas";

const garden = "https://atlantabg.org/plan-your-visit/atlanta-garden-calendar/garden-lights-holiday-nights/";
const margot = "https://www.fourseasons.com/atlanta/seasonal/christmas/";
const rink = "https://www.parktavern.com/event/miracle-on-10th-street-ice-rink-christmas-bar/";
const symphony = "https://www.aso.org/events/detail/sounds-of-the-season-2";
const silk = "https://tickets.citywinery.com/event/silk-esgt04";
const ashland = "https://www.ashlandatlanta.com/sushi-menu";
const sushi = "https://poncecitymarket.com/directory/noriffish/";
const willies = "https://www.blindwilliesblues.com/musiccalendar";
const enzo = "https://enzo-itl.com/experience/christmas-eve-at-enzo-steakhouse-bar/";
const days = [
  {
    day: "Wed 23", title: "Wednesday · The Woodruff Arts Center",
    route: "Take a ride to 1280 Peachtree St NE. All three main stops share a campus. If arrival is late, head straight to Ponce City Market for the jazz session instead.",
    stops: [
      ["2:30 pm", "High Museum of Art", "https://high.org/visit/", "Look for Walter Wick’s miniature I SPY! sets and Martin Puryear’s sculptures. Last ticket at 4, galleries close at 5."],
      ["5 pm", "Dinner at Elise", "https://www.elise-atl.com/", "French and Italian cooking right on the plaza. Order seafood and house-made pasta à la carte, and tell the server you need to leave by 6:30. 404-540-7572."],
      ["7 pm", "Sounds of the Season", symphony, "Atlanta Symphony Orchestra and tenor Timothy Miller. The program runs from Tchaikovsky to George Michael, with a carol sing-along."],
    ],
    options: [
      ["Afternoon · Miracle on 10th Street", rink, "Walk to Park Tavern at 500 10th St NE for a covered rink and holiday bar. Open from 11:30 am, $30 for two with skates. Kitchen opens at 4:30. Closed Dec 24–25."],
      ["8 pm doors · Moonlust at Star Bar", "https://www.facebook.com/events/1724193189412999/", "Southern and blues rock in Little Five Points, with The Warsaw Clinic, a solo set by Mel Parsons and Unarmed Civilians. $25 advance or $30 cash at the door for two. Take a ride to 437 Moreland Ave NE."],
      ["7–10 pm · Three Taverns Ponce Brew Terminal", "https://poncecitymarket.com/event/the-wednesday-session-live-jazz/2026-12-23/", "Flexible arrival night: food hall dinner followed by live jazz, cocktails and BeltLine views at Ponce City Market. Rain or shine."],
      ["9–11:30 pm · Red Light Café jazz jam", "http://redlightcafe.com/events/wednesday-jazz-jam-gordon-vernick-quartet-dec-23-2026", "The Gordon Vernick Quartet invites musicians and singers to sit in. Full bar and kitchen. Doors 8, $10 to listen or $5 to perform. 553-1 Amsterdam Ave NE."],
      ["8 pm · Earnest Pugh", "https://tickets.citywinery.com/event/earnest-pugh-y110cj", "For gospel and a seated dinner show, go straight to City Winery at Ponce City Market instead. Doors at 6:30."],
      ["8:30 pm · Boo Hoo Ramblers", "https://www.facebook.com/events/1478682033787085/", "Blind Willie’s, 828 N Highland Ave NE. $10 each, 21+. Pair with an early pasta dinner at La Tavola."],
      ["6:30 or 9 pm · Joe Gransden & His Little Big Band", "https://www.eddiesattic.com/event/joe-gransden-his-little-big-band-with-special-guest-lavahi-sing-me-a-song-for-christmas-4/", "Swing and Christmas jazz with Lavahi. Eddie’s Attic in Decatur is farther out; $29.50 general admission. Link opens the late show."],
    ],
  },
  {
    day: "Thu 24", title: "Christmas Eve · Peachtree Street",
    route: "Allow roughly 20–25 minutes on foot from the Garden District to the Fox, 660 Peachtree St NE. Walk north on Peachtree to Loews at 1065 Peachtree or take MARTA one stop from North Avenue to Midtown.",
    stops: [
      ["1 pm", "NUTCRACKER! Magical Christmas Ballet", "https://www.foxtheatre.org/events/detail/nutcracker-magical-christmas-ballet-nut", "Doors at noon. This is the touring production at the Fox, with acrobatics and giant puppets. Allow time to see the theater itself."],
      ["5:45 pm", "Sushi and drinks at Ashland", ashland, "Share a yellowtail roll with jalapeño ($15 on the regular menu) before the music. Ask for seats near the performance and confirm holiday sushi service. Loews Atlanta Hotel, 404-745-5000."],
      ["6–8 pm", "Midtown Sessions · Joseph E. Reed", "https://www.midtownatl.com/do/midtown-sessions-at-ashland", "Stay at your table. Reed builds his arrangements live, layering guitar and violin over loops. The Midtown calendar lists Dec 24 specifically."],
      ["8:30 pm", "ENZO Midtown · Feast of the Seven Fishes", enzo, "Walk over to 1117 W Peachtree St NW for Italian seafood. The Midtown restaurant serves 5–10 pm. Call 470-283-2590 for two seats and confirm the last order time for the feast."],
    ],
    options: [
      ["Stay at Ashland for dinner", "https://www.ashlandatlanta.com/", "For one stop, order more sushi, sashimi and nigiri during Reed’s set instead of moving to ENZO."],
      ["7 pm · Jazz and ceviche at Casa Coya", "https://www.facebook.com/events/2519179645251852/", "Peruvian food and jazz together. Farther than Ashland: take a ride to 955 Memorial Dr SE, suite 512. The restaurant lists Dec 24; confirm the holiday performance at 470-270-8152 before traveling."],
      ["9 pm · Silk at City Winery", "https://tickets.citywinery.com/event/silk-bpg8cu", "Move the seated R&B concert to Christmas Eve to leave Saturday free for blues. Check the late show first; the 5:30 show may be sold out."],
    ],
  },
  {
    day: "Fri 25", title: "Christmas Day · Midtown to the Garden",
    route: "From the Four Seasons, walk east on 14th Street toward Piedmont Park. The Garden is next door at 1345 Piedmont Ave NE. Only the optional blues stop takes you across town.",
    stops: [
      ["1 pm", "Four Seasons Christmas brunch", margot, "75 14th St NE. Lobster, oysters, crab, shrimp and sushi. $350 for two before tax and service; non-guests welcome. Last seating at 3 pm."],
      ["3:30 pm", "Piedmont Park · Lake Clara Meer", "https://piedmontpark.org/maps/", "Take in the skyline from the dock and walk to the gazebo. Leave time to get to the Garden entrance. Skip the loop if it rains."],
      ["5:30 pm", "Garden Lights, Holiday Nights", garden, "Target dusk. Buy general admission before Friday; Premium Plus lets you arrive anytime that evening. Card only. Lights run until midnight, last entry at 11."],
      ["7:30 pm", "Longleaf inside the Garden", "https://atlantabg.org/map-location/longleaf-restaurant/", "The Garden Lights menu lists oysters Rockefeller ($22) and Mediterranean salmon ($34). Check for a Christmas table at 404-585-2061. Garden admission is separate and must precede your reservation by at least 15 minutes."],
      ["10 pm", "Tyler Neal at Northside Tavern", "https://www.facebook.com/events/2414807688924157/", "Christmas night blues. The event lists 10 pm. Rideshare to 1058 Howell Mill Rd NW; aim for 9:30. Bring ID and $20 cash for two covers."],
    ],
    options: [
      ["From 2 pm · The Sun Dial", "https://www.facebook.com/events/1878923146760161/", "Downtown skyline dining instead of brunch. The Christmas menu includes pan-seared sea bass. $310 for two plus tax and gratuity. Facebook lists 2 pm as the event start, not an available table."],
      ["4–9 pm · Tiny Lou’s", "https://www.facebook.com/events/1701633524954358/", "A three-course Christmas dinner at Hotel Clermont, 789 Ponce de Leon Ave NE, $210 for two before extras. Aim for 4 pm and move the garden entry to 7 pm if choosing this instead of brunch and Longleaf."],
      ["Christmas lunch or dinner at Ashland", "https://www.loewshotels.com/atlanta-hotel/discover/things-to-do-in-atlanta/christmas-day-dining-at-ashland", "Filet or scallops, $110 per person before tax and service. Lunch 11:30–2 or dinner 5:30–10. Move the lights later if you choose dinner."],
      ["ENZO Midtown", enzo, "Christmas dinner confirmed at Midtown only. Call 470-283-2590 for times; the Seven Fishes menu is advertised for Christmas Eve."],
    ],
  },
  {
    day: "Sat 26", title: "Saturday · Ponce City Market",
    route: "Walk to 10th and Monroe, then south on the Eastside Trail for the scenic route to Ponce City Market. Or rideshare to 675 Ponce de Leon Ave NE. City Winery is in the same complex at 650 North Ave NE.",
    stops: [
      ["2 pm", "Eastside BeltLine and Ponce City Market", "https://9milestation.com/plan-your-visit", "Browse the shops and food hall, then find the orange Roof kiosk in the courtyard."],
      ["4 pm", "Skate the Sky or enjoy the rooftop view", "https://poncecityroof.com/holidays-2026", "Skates are $5 each on top of roof entry, first come. A private heated lounge igloo starts at $150 including admission and skating for both."],
      ["6:30 pm", "NoriFish Roll Bar", sushi, "Order sushi and nigiri to share at the market’s roll bar, suite N151. This is the Ponce location, not the omakase rooms in Buckhead or Sandy Springs."],
      ["9 pm", "Silk · Home for Christmas", silk, "Doors at 8. A seated R&B concert with the original five members, New Jack Swing and slow jams. Table service during the show."],
    ],
    options: [
      ["From 11:30 am · Park Tavern", rink, "The rink and holiday bar reopen today. Skate here instead of on the rooftop, then follow the BeltLine to the market. $40 for two with skates in the afternoon."],
      ["8 pm · Joual at Smith’s Olde Bar", "https://app.opendate.io/e/joual-single-release-show-december-26-2026-814902", "Local indie rock with Ian Maman & The Funks and Jacob Botnick. The 7 pm Facebook time is doors. Eat early and ride to the Atlanta Room at 1578 Piedmont Ave NE."],
      ["6:15 pm · La Tavola, then Blind Willie’s", "https://www.latavolatrattoria.com/reservations", "For an Italian dinner and blues instead, ride to 992 Virginia Ave NE for house-made pasta. Walk south on North Highland to the 9 pm show below. Reserve at 404-873-5430."],
      ["5:30 pm · Early Silk show", "https://tickets.citywinery.com/event/silk-mocccd", "For an easier Sunday departure, skip the rooftop skate and eat at the concert instead. Doors at 4:30."],
      ["8 pm · Mother’s Finest", "https://www.livenation.com/event/vvG1zZ_fMmIlGS/mother-s-finest", "For funk rock, trade the market dinner for an early meal in Buckhead and take a rideshare to Buckhead Theatre. This is the farther option."],
      ["9 pm · Stoney Brooks & His Cottonmouth Combo", "https://www.facebook.com/events/1537715131534948/", "Blind Willie’s in Virginia-Highland. Doors at 7, $10 each, 21+. Take a ride from Ponce City Market."],
      ["10 pm · Albert White", "https://www.facebook.com/events/2110502072932915/", "Blues at Northside Tavern in West Midtown. $10 each, 21+. Facebook confirms the 10 pm start."],
    ],
  },
];

export default function AtlantaChristmas() {
  const [filter, setFilter] = useState("All days");
  return <Stack gap={18} style={{maxWidth: 850, margin: "0 auto", padding: 16}}>
    <Stack gap={6}>
      <H1>Christmas for two in Midtown Atlanta</H1>
      <Text tone="secondary">December 23–27, 2026 · Eastern time · Sunday morning departure</Text>
      <Text>From the Midtown Garden District, allow about 10–15 minutes on foot to the south edge of Piedmont Park. Use the Charles Allen gate for the lake or 10th and Monroe for the BeltLine. Bring ID and cash for the 21+ blues clubs.</Text>
      <Row wrap gap={12}>
        {["Charles Allen Gate Piedmont Park", "Fox Theatre", "Ashland Loews Atlanta", "ENZO Midtown", "Ponce City Market"].map(place =>
          <Link key={place} href={"https://www.google.com/maps/dir/?api=1&travelmode=walking&destination=" + encodeURIComponent(place + ", Atlanta, GA")}>{place}</Link>)}
      </Row>
      <Text size="small" tone="secondary">Walking directions use your current location. Times are estimates.</Text>
    </Stack>
    <Callout title="Check these first">
      <Text><Link href={enzo}>ENZO on Christmas Eve</Link>, <Link href={margot}>Christmas brunch</Link>, <Link href={garden}>Garden Lights</Link>, <Link href={symphony}>Wednesday’s symphony</Link> and <Link href={silk}>Saturday’s Silk show</Link>. Meal and walking times are suggestions. No seats or tables held.</Text>
    </Callout>
    <Row wrap gap={6}>
      {["All days", ...days.map(d => d.day)].map(label =>
        <Button key={label} variant={filter === label ? "primary" : "secondary"} onClick={() => setFilter(label)}>{label}</Button>)}
    </Row>
    {days.filter(d => filter === "All days" || d.day === filter).map(d =>
      <Stack gap={14} key={d.day}>
        <Divider />
        <Stack gap={5}><H2>{d.title}</H2><Text tone="secondary">{d.route}</Text></Stack>
        {d.stops.map(([time, title, url, details]) =>
          <Grid key={title} columns="72px minmax(0,1fr)" gap={10} align="start">
            <Text weight="semibold" style={{fontVariantNumeric: "tabular-nums"}}>{time}</Text>
            <Stack gap={3}>
              <Text weight="semibold"><Link href={url}>{title}</Link></Text>
              <Text>{details}</Text>
            </Stack>
          </Grid>)}
        <details>
          <summary style={{cursor: "pointer", paddingBlock: 6}}>Other shows and dining options ({d.options.length})</summary>
          <Stack gap={10} style={{paddingTop: 6}}>
            {d.options.map(([title, url, details]) =>
              <Text key={title} tone="secondary"><Link href={url}>{title}</Link> — {details}</Text>)}
          </Stack>
        </details>
      </Stack>)}
    <Divider />
    <Text size="small" tone="secondary">Checked December 21, 2026 · <Link href="https://www.facebook.com/events/explore/us-atlanta/107991659233606/this_week/">Facebook Events</Link> and venue calendars. <Link href="https://www.starbaratl.bar/shows/moonlust">Star Bar tickets</Link> · <Link href={willies}>Blind Willie’s</Link> · <Link href="https://www.northsidetavern.com/">Northside Tavern</Link> · <Link href="https://www.sundialrestaurant.com/christmas-2026">Sun Dial menu</Link>. Holiday availability can change.</Text>
  </Stack>;
}
