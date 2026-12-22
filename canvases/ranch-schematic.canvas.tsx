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
  useHostTheme,
} from "cursor/canvas";

const S = 8;
const OX = 88;
const OY = 148;

function X(ft: number) {
  return OX + ft * S;
}
function Y(ft: number) {
  return OY + ft * S;
}

export default function RanchSchematic() {
  return (
    <Stack gap={24}>
      <Stack gap={8}>
        <H1>Ranch schematic</H1>
        <Text tone="secondary">
          One-story house for Brooks and his spouse. Revised 19 Nov 2026. A
          builder or residential designer still has to turn this into permit
          drawings for whatever county the lot is in.
        </Text>
      </Stack>

      <Row gap={20} wrap>
        <Stat value="1,568" label="Finished area, main floor" />
        <Stat value="1,568" label="Basement shell, unfinished" />
        <Stat value="1,568" label="Finished total" />
        <Stat value="8 ft" label="Clear height, both levels" />
      </Row>

      <Callout tone="warning" title="This is a program drawing, not a sealed set">
        No architect or engineer has stamped it. Wall thicknesses, stair
        headroom, the see-through fireplace listing, and the bedroom egress
        windows have to be checked against the code of the county that issues
        the permit. Finished area is the 1,568 sq ft main floor. The basement
        is a dry shell and is outside that count. The $250,000 target is
        house construction only. Land, the well, septic or sewer, and the
        driveway are separate.
      </Callout>

      <Stack gap={6}>
        <H2>Main floor</H2>
        <Text tone="secondary" size="small">
          North is up. The front door is on the south wall and opens into the
          kitchen. The screened porch is on the north and opens into that same
          open room. The stair is on the east, on the right as you walk in the
          front door. Gross heated footprint is 56 ft by 28 ft. The porch and
          carport are outside that rectangle.
        </Text>
        <MainPlan />
      </Stack>

      <Stack gap={6}>
        <H2>Basement</H2>
        <Text tone="secondary" size="small">
          Same 56 by 28 footprint, left unfinished. Concrete floor, no framed
          rooms, and no band room. Mechanical equipment sits on the east side,
          clear of the stair. The chimney is a pier under the fireplace. The
          open floor is the space for a later finish.
        </Text>
        <BasementPlan />
      </Stack>

      <H2>Room schedule</H2>
      <Table
        headers={["Room", "Size", "Area", "What it holds"]}
        columnAlign={["left", "left", "right", "left"]}
        rows={[
          [
            "Master bedroom",
            "16'-0\" × 18'-0\"",
            "300 sq ft",
            "King, south windows, two reach-in closets on the west wall. Door from the living room beside the fireplace",
          ],
          [
            "Master bath",
            "10'-6\" × 10'-0\"",
            "105 sq ft",
            "Custom tile shower 4×5 with a bench, one sink, toilet. Door from the bedroom only",
          ],
          [
            "Reach-in closets",
            "2'-4\" × 6'-2\" each",
            "29 sq ft",
            "Both in the master bedroom, on the west wall",
          ],
          [
            "Spare bedroom",
            "12'-0\" × 12'-0\"",
            "144 sq ft",
            "Full bed, a reach-in closet, and a door to the living room",
          ],
          [
            "Hall half bath",
            "5'-6\" × 8'-0\"",
            "44 sq ft",
            "Toilet and sink. Door to the open room",
          ],
          [
            "Living",
            "18'-0\" × 16'-0\"",
            "288 sq ft",
            "Open to the kitchen. See-through fire on the west wall. Master door beside the fire",
          ],
          [
            "Kitchen",
            "13'-0\" × 28'-0\"",
            "364 sq ft",
            "Open to the living room and the north porch. Fridge, stove, wall oven, and microwave on the porch wall, with a window and a door",
          ],
          [
            "Mudroom",
            "8'-0\" × 11'-0\"",
            "88 sq ft",
            "Washer, dryer, door to the carport, door to the kitchen",
          ],
          [
            "Stair",
            "4'-0\" × 13'-0\"",
            "52 sq ft",
            "East side. On the right when you enter the front door",
          ],
          [
            "Basement shell",
            "56'-0\" × 28'-0\"",
            "—",
            "Unfinished. Air handler, water heater, panel, chimney pier, stair. Open floor for a later finish. Outside the 1,568",
          ],
          [
            "Screened porch",
            "16'-0\" × 12'-0\"",
            "192 sq ft",
            "North side. Opens into the kitchen. Firewood by the door. Outside the heated area",
          ],
          [
            "Carport",
            "12'-0\" × 20'-0\"",
            "240 sq ft",
            "One car, roof tied to the house. Outside the heated area",
          ],
        ]}
      />
      <Text tone="tertiary" size="small">
        Finished area is the exterior gross of the main floor, 56 × 28.
        Room areas are interior clear and do not add back to 1,568 because
        the kitchen and living room are one open space and the walls are
        separate. The basement shell is the same footprint and is outside
        that count. Source: Brooks, 19 Nov 2026.
      </Text>

      <H2>What a builder prices in the house</H2>
      <Table
        headers={["In the $250,000 house", "Outside this budget"]}
        rows={[
          [
            "Poured full basement shell, unfinished, footing drain, sump, passive radon vent",
            "Land",
          ],
          [
            "2×6 walls, attic R-49, zone 4 insulation, asphalt gable roof at 7/12",
            "Well, pressure tank, and the trench to the house",
          ],
          [
            "Fiber-cement siding. Masonry chimney priced in the base",
            "Septic tank or a sewer tap",
          ],
          [
            "Listed see-through wood fireplace, 20 inch hearth both sides",
            "Driveway and the apron",
          ],
          [
            "Heat pump, air handler, ducted hood, heat-pump water heater",
            "Solar panels and the inverter",
          ],
          [
            "Custom tile shower, half bath, laundry hookups, kitchen hookups",
            "Washer, dryer, fridge, range, dishwasher (owner-supplied)",
          ],
          [
            "200-amp panel, 1.25 inch conduit to the south roof, inverter wall space",
            "Brick veneer (price this as an alternate)",
          ],
          [
            "50-amp generator inlet with a listed breaker interlock",
            "The generator itself",
          ],
          [
            "Screened porch and the 1-car carport",
            "RV pad",
          ],
          [
            "Empty breaker spaces so a later basement finish can add circuits",
            "Finishing any basement room. No band room and no theater are in this build",
          ],
        ]}
      />

      <H3>If the bids come back over $250,000</H3>
      <Text>
        The basement finish is already out of this build. Ask for the
        fiber-cement price first. Brick is already an alternate. Then shorten
        the porch from 12 ft to 8 ft deep. Then price the shower as a
        fiberglass 4×5 stall instead of tile. The basement shell and the
        fireplace stay in the house. Finishing a room downstairs is a later
        project.
      </Text>

      <Divider />

      <H2>Specification notes</H2>
      <Stack gap={10}>
        <Text>
          Structure. One story, full basement, floor-to-floor about 9 ft so
          both ceilings can be 8 ft clear. Exterior walls 2×6 with R-20 in the
          cavity and R-5 continuous. Basement walls R-15 continuous so a later
          finish does not have to open the concrete. The basement floor stays
          concrete, with no dropped ceiling. Vented attic, R-49. Gable ridge runs
          east-west. The south slope stays clear for a future solar array.
          The porch is a lower shed on the north and does not cover that south
          slope. Keep plumbing vents off the south slope.
        </Text>
        <Text>
          Fireplace. Listed see-through wood-burning unit on a masonry chimney
          with its own footing. The chimney lands as a pier in the unfinished
          basement, under the fireplace. Hearth
          extends 20 inches into the master and 20 inches into the living
          room. The master door is in the living-room wall, immediately north
          of that hearth. The spare room has its own door to the living room.
          Firewood lives on the screened porch, beside the opening into the
          kitchen, up off the deck.
        </Text>
        <Text>
          Entry. The front door is centered on the south wall of the kitchen,
          with a small stoop. The screened porch, 12 ft deep by 16 ft wide,
          is on the north and opens into the same open kitchen. A clear path
          runs from that porch opening to the front door. The basement stair
          is on the east side of the kitchen, on the right as you walk in the
          front door. Daily car entry is still the mudroom, between the
          kitchen and the carport.
        </Text>
        <Text>
          Mechanical. One heat pump. The air handler, heat-pump water heater,
          future pressure-tank pad, and the 30 inch filter bay sit in the
          unfinished basement on the east side, clear of the stair. Ducts run
          in the basement ceiling for the main floor. Sleeve the basement wall
          for a future 1 inch water line. Hose bib at the porch and at the
          carport.
        </Text>
        <Text>
          Electrical. 200-amp panel on the north basement wall, on the
          mechanical side. Empty spaces for a future solar backfeed. Conduit
          from the attic above the south roof down to the panel. A clear wall
          beside the panel for a future inverter. A 50-amp inlet on the north
          exterior, interlocked with the           main breaker. Empty breaker spaces remain for a later basement
          finish. This build does not run a band circuit or a projector
          circuit. Fan-rated boxes in the master, the living room, and the
          porch.
        </Text>
        <Text>
          Basement shell. The lower level is one open unfinished space, 56 by
          28 ft, with no rooms framed. A band room is not roughed in. The
          floor is there to finish later, as whatever room he wants then.
          Both main-floor bedrooms keep their egress windows. The basement
          has no sleeping room in this build, so it has no egress well.
        </Text>
        <Text>
          Master shower. Site-built tile, about 4 ft by 5 ft, linear drain,
          built-in bench, fixed glass panel, one vanity, toilet, no tub. The
          closets are in the bedroom, on the west wall, and are not part of
          the bath. The only door into this bath is from the master bedroom.
          A guest in the spare room crosses the living room, enters beside
          the fireplace, and walks through the master to the shower.
        </Text>
        <Text tone="secondary" size="small">
          Climate assumed for the drawings: mixed four-season, light snow
          (Tennessee, Kentucky, Missouri, inland Carolinas). No hurricane-wind
          package. If the lot is in a high-wind county, the roof spec changes
          and the bid changes with it.
        </Text>
      </Stack>
    </Stack>
  );
}

function MainPlan() {
  const theme = useHostTheme();
  const wall = theme.text.primary;
  const muted = theme.text.secondary;
  const faint = theme.text.tertiary;
  const line = theme.stroke.primary;
  const room = theme.fill.tertiary;
  const porch = theme.fill.secondary;
  const carport = theme.fill.quaternary;
  const hearth = theme.accent.primary;

  return (
    <svg viewBox="0 0 760 500" width="1480" role="img" aria-label="Main floor plan, north up">
      <rect x={X(35.2)} y={Y(-12)} width={16 * S} height={12 * S} fill={porch} stroke={wall} strokeWidth={2} />
      <rect x={X(0)} y={Y(0)} width={56 * S} height={28 * S} fill={room} stroke={wall} strokeWidth={3} />
      <rect x={X(39)} y={Y(28)} width={5 * S} height={3.4 * S} fill={porch} stroke={line} strokeWidth={1.5} />
      <rect x={X(56)} y={Y(8)} width={12 * S} height={20 * S} fill={carport} stroke={wall} strokeWidth={2} />
      <line x1={X(48.5)} y1={Y(0)} x2={X(51.15)} y2={Y(0)} stroke={porch} strokeWidth={6} />
      <line x1={X(39.4)} y1={Y(28)} x2={X(43.6)} y2={Y(28)} stroke={porch} strokeWidth={6} />
      <line x1={X(56)} y1={Y(20.2)} x2={X(56)} y2={Y(22.8)} stroke={carport} strokeWidth={6} />

      <InteriorWalls color={wall} />
      <Windows color={line} />
      <Hearth color={hearth} />
      <Fixtures color={muted} />

      <Label x={5.2} y={14.2} text="Closets" fill={muted} />
      <Label x={5.2} y={6.2} text="Master bath" fill={wall} />
      <Label x={5.2} y={7.6} text="Shower 4×5" fill={faint} />
      <Label x={9.2} y={16.2} text="Master" fill={wall} />
      <Label x={8.2} y={21.6} text="King" fill={muted} />
      <Label x={22.4} y={6.4} text="Spare" fill={wall} />
      <Label x={22.4} y={7.8} text="Full bed" fill={muted} />
      <Label x={32.2} y={3.6} text="Half" fill={wall} />
      <Label x={32.2} y={5.1} text="bath" fill={wall} />
      <Label x={24} y={16.5} text="Living" fill={wall} />
      <Label x={24} y={18} text="Open to kitchen" fill={faint} />
      <Label x={23} y={21.2} text="See-through fire" fill={hearth} />
      <Label x={41.5} y={12.5} text="Kitchen" fill={wall} />
      <Label x={37} y={2.2} text="Fridge" fill={muted} />
      <Label x={40} y={2.2} text="Stove" fill={muted} />
      <Label x={42.6} y={2.1} text="Oven" fill={muted} />
      <Label x={52} y={18.6} text="Mudroom" fill={wall} />
      <Label x={52} y={26.6} text="Laundry" fill={faint} />
      <Label x={52.2} y={15.1} text="Stair" fill={muted} />
      <Label x={41.5} y={29.8} text="Front door" fill={muted} />
      <Label x={43.2} y={-7.4} text="Screened porch 12 × 16" fill={wall} />
      <Label x={43.2} y={-5.6} text="Door and window" fill={muted} />
      <Label x={43.2} y={-3.8} text="Firewood by the door" fill={faint} />
      <Label x={62} y={17} text="Carport" fill={wall} />
      <Label x={62} y={18.4} text="12 × 20" fill={muted} />

      <text x={X(18)} y={Y(-14.2)} textAnchor="middle" fill={muted} fontSize={12}>
        56'-0" heated
      </text>
      <text
        x={X(-1.4)}
        y={Y(14)}
        textAnchor="middle"
        fill={muted}
        fontSize={12}
        transform={`rotate(-90 ${X(-1.4)} ${Y(14)})`}
      >
        28'-0"
      </text>
      <text x={X(64.5)} y={Y(-5.6)} textAnchor="middle" fill={faint} fontSize={12}>
        N
      </text>
      <line x1={X(66.2)} y1={Y(-3.4)} x2={X(66.2)} y2={Y(-4.8)} stroke={wall} strokeWidth={1.5} />
      <polygon
        points={`${X(66.2)},${Y(-5.4)} ${X(65.6)},${Y(-4.5)} ${X(66.8)},${Y(-4.5)}`}
        fill={wall}
      />
    </svg>
  );
}

function InteriorWalls({ color }: { color: string }) {
  const segs: Array<[number, number, number, number]> = [
    [10.5, 0, 10.5, 6.6],
    [10.5, 9.2, 10.5, 10],
    [0, 10, 10.5, 10],
    [16, 0, 16, 13.9],
    [16, 23.1, 16, 28],
    [16, 12, 22, 12],
    [24.6, 12, 28.8, 12],
    [28.8, 0, 28.8, 12],
    [29.4, 0, 29.4, 8],
    [29.4, 8, 31.2, 8],
    [33.6, 8, 35, 8],
    [35, 0, 35, 8],
    [51.4, 0, 51.4, 13.2],
    [55.4, 0.4, 55.4, 13.2],
    [48, 17, 48, 19.6],
    [48, 22.2, 48, 28],
    [48, 17, 56, 17],
  ];
  return (
    <g stroke={color} strokeWidth={2} fill="none">
      {segs.map(([x1, y1, x2, y2], i) => (
        <line key={i} x1={X(x1)} y1={Y(y1)} x2={X(x2)} y2={Y(y2)} />
      ))}
    </g>
  );
}

function Windows({ color }: { color: string }) {
  const glazing: Array<[number, number, number, number]> = [
    [3.2, 27.7, 9.5, 27.7],
    [18, 27.7, 29, 27.7],
    [17.4, 0.3, 26.5, 0.3],
    [30.2, 0.3, 33.8, 0.3],
    [44.1, 0.3, 47.9, 0.3],
  ];
  return (
    <g stroke={color} strokeWidth={3}>
      {glazing.map(([x1, y1, x2, y2], i) => (
        <line key={i} x1={X(x1)} y1={Y(y1)} x2={X(x2)} y2={Y(y2)} />
      ))}
    </g>
  );
}

function Hearth({ color }: { color: string }) {
  return (
    <g>
      <rect
        x={X(14.4)}
        y={Y(16.9)}
        width={3.2 * S}
        height={6.2 * S}
        fill={color}
        opacity={0.35}
        stroke={color}
        strokeWidth={1.5}
      />
      <rect x={X(15.4)} y={Y(17.7)} width={1.2 * S} height={4.6 * S} fill={color} />
    </g>
  );
}

function Fixtures({ color }: { color: string }) {
  return (
    <g fill="none" stroke={color} strokeWidth={1}>
      <rect x={X(0.5)} y={Y(0.5)} width={4.2 * S} height={5.2 * S} />
      <rect x={X(0.7)} y={Y(0.7)} width={3.8 * S} height={0.7 * S} />
      <rect x={X(5.4)} y={Y(0.6)} width={4.4 * S} height={1.7 * S} />
      <rect x={X(5.4)} y={Y(3)} width={1.6 * S} height={2.2 * S} />
      <rect x={X(0)} y={Y(10.5)} width={2.3 * S} height={6.2 * S} />
      <rect x={X(0)} y={Y(17)} width={2.3 * S} height={6.2 * S} />
      <rect x={X(5)} y={Y(18.4)} width={6.4 * S} height={6.7 * S} />
      <rect x={X(17.2)} y={Y(0.5)} width={4.8 * S} height={2 * S} />
      <rect x={X(19)} y={Y(4)} width={4.5 * S} height={6.3 * S} />
      <rect x={X(35.55)} y={Y(0.55)} width={3 * S} height={2.75 * S} />
      <rect x={X(38.7)} y={Y(0.55)} width={2.55 * S} height={2.45 * S} />
      <rect x={X(41.4)} y={Y(0.55)} width={2.5 * S} height={2.35 * S} />
      <rect x={X(44.05)} y={Y(0.55)} width={4.2 * S} height={2.25 * S} />
      <rect x={X(44.8)} y={Y(23.2)} width={3 * S} height={4.2 * S} />
      <rect x={X(30.5)} y={Y(26.2)} width={8 * S} height={1.6 * S} />
      <rect x={X(49.2)} y={Y(23.4)} width={5.4 * S} height={2.2 * S} />
      <line x1={X(51.8)} y1={Y(1.2)} x2={X(55)} y2={Y(12.4)} />
    </g>
  );
}

function Label({ x, y, text, fill }: { x: number; y: number; text: string; fill: string }) {
  return (
    <text x={X(x)} y={Y(y)} textAnchor="middle" fill={fill} fontSize={11}>
      {text}
    </text>
  );
}

function BasementPlan() {
  const theme = useHostTheme();
  const wall = theme.text.primary;
  const muted = theme.text.secondary;
  const faint = theme.text.tertiary;
  const shell = theme.bg.editor;
  const mech = theme.fill.secondary;
  const accent = theme.accent.primary;

  return (
    <svg viewBox="0 0 680 370" width="1480" role="img" aria-label="Basement shell, north up">
      <g transform="translate(0,-108)">
        <rect x={X(0)} y={Y(0)} width={56 * S} height={28 * S} fill={shell} stroke={wall} strokeWidth={3} />
        <rect x={X(15.2)} y={Y(16.9)} width={2.4 * S} height={6.2 * S} fill={accent} opacity={0.8} />

        <g fill="none" stroke={muted} strokeWidth={1}>
          <rect x={X(31)} y={Y(1.4)} width={6 * S} height={3 * S} fill={mech} />
          <rect x={X(38)} y={Y(1.4)} width={3 * S} height={3 * S} />
          <rect x={X(42)} y={Y(1.4)} width={3 * S} height={3 * S} />
          <rect x={X(46)} y={Y(1.4)} width={3.6 * S} height={3 * S} />
          <line x1={X(51.8)} y1={Y(1.2)} x2={X(55)} y2={Y(12.4)} />
        </g>
        <line x1={X(51.4)} y1={Y(0)} x2={X(51.4)} y2={Y(13.2)} stroke={wall} strokeWidth={2} />
        <line x1={X(55.4)} y1={Y(0.4)} x2={X(55.4)} y2={Y(13.2)} stroke={wall} strokeWidth={2} />

        <Label x={14} y={10} text="Unfinished shell" fill={wall} />
        <Label x={14} y={11.6} text="Open floor, no rooms framed" fill={muted} />
        <Label x={14} y={13.2} text="56 × 28 for a later finish" fill={faint} />
        <Label x={16.4} y={16.4} text="Chimney" fill={accent} />
        <Label x={39} y={6.2} text="Mechanical" fill={wall} />
        <Label x={39} y={7.6} text="Air handler, water heater" fill={faint} />
        <Label x={39} y={8.8} text="Panel and future tank" fill={faint} />
        <Label x={53.4} y={14.8} text="Stair" fill={muted} />
        <text x={X(8)} y={Y(-1.6)} fill={faint} fontSize={11}>
          Unfinished shell. Generator inlet on the north wall.
        </text>
      </g>
    </svg>
  );
}
