export interface ProjectMilestone {
  title: string;
  status: "done" | "upcoming";
  date: string;
}

export interface ProjectProgressItem {
  component: string;
  status: "Completed" | "In Progress";
  note: string;
}

export const projectData = {
  name: "Gumu Khola Hydropower Project",
  company: "Gumukhola Bhayakure Hydropower Limited",
  status: "Testing & Commissioning",
  capacity: "950 kW",
  type: "Run-of-River",
  river: "Gumu Khola (perennial)",
  location: "Kalinchowk Rural Municipality, Dolakha District, Bagmati Province, Nepal",
  shortLocation: "Kalinchowk, Dolakha",
  gridConnection: "33 kV transmission line connected to Singati Substation",
  coordinates: {
    latitude: 27.7208,
    longitude: 86.1272,
    dms: "27°43'15\" N, 86°07'38\" E",
  },
  accessRoad: "2.75 km access road from powerhouse to headworks",
  locationDescription:
    "All main structures lie on the left bank of the Gumu Khola. The powerhouse is about 1 km upstream of the confluence of the Gumu Khola and the Tamakoshi River.",
  components: [
    "Weir",
    "Intake",
    "Settling Basin",
    "Water Conveyance",
    "Penstock",
    "Powerhouse",
  ],
  annualEnergy: "",
  expectedCOD: "",
  grossHead: "",
  designDischarge: "",
  turbine: "",
  headraceLength: "",
  penstockLength: "",
  transmissionLineLength: "",
  overview: [
    "The Gumu Khola Hydropower Project is a 950 kW run-of-river project in Kalinchowk Rural Municipality, Dolakha District. The Department of Electricity Development (DoED) granted the survey licence, and CEPAD Hydro Consultants Pvt. Ltd. carried out the feasibility study. The project has since received its generation licence and signed a Power Purchase Agreement.",
    "All main structures, from the weir and intake to the powerhouse, lie on the left bank of the Gumu Khola. Power is evacuated through a 33 kV transmission line connected to Singati Substation.",
  ],
  milestones: [
    { title: "Feasibility Study", status: "done", date: "" },
    { title: "EIA Approved", status: "done", date: "" },
    { title: "Detailed Design", status: "done", date: "" },
    { title: "Generation License Received", status: "done", date: "" },
    { title: "Grid Connection Agreement", status: "done", date: "" },
    { title: "Power Purchase Agreement (PPA)", status: "done", date: "" },
    { title: "33 kV Transmission Line Survey License", status: "done", date: "" },
    { title: "33 kV Transmission Line Feasibility Study", status: "done", date: "" },
    { title: "Commercial Operation", status: "upcoming", date: "" },
  ] satisfies ProjectMilestone[],
  progress: [
    {
      component: "Access Road",
      status: "Completed",
      note: "2.75 km, regularly maintained",
    },
    {
      component: "Land Acquisition",
      status: "Completed",
      note: "Headworks, powerhouse, headrace and penstock",
    },
    {
      component: "Camp Facilities",
      status: "Completed",
      note: "Headworks and powerhouse areas",
    },
    {
      component: "Headworks",
      status: "Completed",
      note: "",
    },
    {
      component: "Headrace & Penstock",
      status: "Completed",
      note: "Trench excavation and pipe installation",
    },
    {
      component: "Powerhouse & Tailrace",
      status: "In Progress",
      note: "Excavation completed",
    },
    {
      component: "Electromechanical Works",
      status: "Completed",
      note: "Fabricated, installed and internally tested",
    },
    {
      component: "33 kV Transmission Line",
      status: "Completed",
      note: "Connected to Singati Substation",
    },
    {
      component: "Hydro-mechanical & Pipe Works",
      status: "Completed",
      note: "Design and pipe installation",
    },
  ] satisfies ProjectProgressItem[],
};
