/**
 * ============================================================================
 * KEVIN MAO — PORTFOLIO CONTENT & SETTINGS
 * ============================================================================
 *
 * HI KEVIN!
 * This is the ONLY file you need to edit to update your website.
 *
 * HOW TO EDIT:
 *  - Change any text inside quotes "like this".
 *  - Keep the commas (,) at the end of lines, and keep brackets [ ] / { } intact.
 *  - To add a new project: copy one project block inside `projects: [ ... ]`,
 *    paste it at the top of the list, and update the title, text, and image paths.
 *  - To preview your changes: simply double-click `index.html` in your folder!
 *  - For a full step-by-step guide, see `HOW_TO_UPDATE.md`.
 * ============================================================================
 */

window.PORTFOLIO_DATA = {
  // --------------------------------------------------------------------------
  // 1. PROFILE & HERO SECTION
  // --------------------------------------------------------------------------
  profile: {
    fullName: "Yixin (Kevin) Mao",
    shortName: "Kevin Mao",
    monogram: "YM",
    role: "Master of Architecture Candidate",
    school: "University of Toronto · John H. Daniels Faculty of Architecture",
    location: "Toronto, Canada",
    coordinates: "43.6532° N, 79.3832° W",
    availability: "Available for Architectural Designer Roles · Canada & US",
    heroHeadline: "Yixin (Kevin) Mao",
    heroIntro:
      "My work focuses on tight urban infill, modular housing, physical modeling, and digital fabrication, backed by internship experience on civic, transit, and mixed-use projects.",
    studioPhoto: "assets/profile/studio-model.webp",
    studioPhotoCaption: "Sectional physical model for College Street Mixed-Use, Toronto",
    portraitPhoto: "assets/profile/portrait.webp",
    portfolioPdf: "Kevin Mao portfolio.pdf",
    resumePdf: "Kevin Mao Resume.pdf",
    bio: [
      "I am a Master of Architecture candidate at the University of Toronto's John H. Daniels Faculty of Architecture. My studio work focuses on narrow urban infill sites, modular housing, structural precedent studies, and CNC timber fabrication.",
      "During internships at the East China Architectural Design & Research Institute and the China Architecture Design Group, I worked on schematic design, master planning, facade modeling, physical models, and renderings for civic, transit, and hospitality projects.",
      "My toolkit includes Revit, Rhino 3D, Grasshopper, AutoCAD, Enscape, D5 Render, and the Adobe Creative Suite, along with shop fabrication using laser cutters, 3D printers, and CNC mills. I value clear drawings, hands-on testing, and close collaboration with project teams."
    ],
    languages: ["English", "Mandarin"]
  },

  // --------------------------------------------------------------------------
  // 2. CONTACT & NETWORKING LINKS
  //    Leave any social URL as "" (empty quotes) to hide that link automatically.
  // --------------------------------------------------------------------------
  contact: {
    email: "kevinmao2003@gmail.com",
    phone: "+1 (647) 863-3506",
    address: "Toronto, Canada · Open to Relocation (Canada & US)",
    linkedin: "",   // Example: "https://www.linkedin.com/in/kevin-mao/"
    instagram: "",  // Example: "https://www.instagram.com/kevinmao.arch/"
    github: ""      // Example: "https://github.com/your-username"
  },

  // --------------------------------------------------------------------------
  // 3. PROJECT CATEGORIES (Filter tabs in the Selected Works section)
  // --------------------------------------------------------------------------
  categories: [
    { id: "all", label: "All Works" },
    { id: "architecture", label: "Architecture" },
    { id: "fabrication", label: "Fabrication" },
    { id: "urban-research", label: "Urban Research" }
  ],

  // --------------------------------------------------------------------------
  // 4. SELECTED WORKS (Ordered Reverse-Chronologically: 2026 → 2022)
  //    Categories must match one of the IDs above:
  //    "architecture" | "fabrication" | "urban-research"
  // --------------------------------------------------------------------------
  projects: [
    {
      id: "the-berg",
      number: "01",
      title: "The Berg",
      subtitle: "Shell pavilion and subterranean waffle structure",
      category: "architecture",
      categoryLabel: "Architecture",
      year: "Winter 2026",
      studio: "Master of Architecture · Design Studio 2 (Site, Matter, Ecology & Indigenous Storywork)",
      type: "Graduate Studio Project",
      location: "Toronto, Canada",
      duration: "2 Weeks",
      instructor: "Laura Miller",
      collaborators: "Individual",
      tools: "Rhino 3D, Laser Cutting, Physical Modeling, Adobe Creative Suite",
      coverImage: "assets/projects/06-the-berg/hero-model.webp",
      summary:
        "A pavilion inspired by Inuit perspectives on icebergs, pairing a curved upper canopy with a deep waffle-grid structure below grade.",
      description: [
        "In Inuit traditions, icebergs are understood as powerful natural forms where only a small portion is visible above the water. This project uses that proportion as a structural and spatial starting point.",
        "The pavilion is shaped as an irregular polygon whose curved upper shell and subterranean waffle grid act as a single continuous volume. Stairs, entries, and a central skylight are cut directly into the form so circulation moves cleanly through both levels."
      ],
      plates: [
        {
          image: "assets/projects/06-the-berg/hero-model.webp",
          caption: "Final Physical Model: upper shell canopy and subterranean waffle grid",
          aspect: "wide"
        },
        {
          image: "assets/projects/06-the-berg/process-models.webp",
          caption: "Sectional rib studies and interior scale model views",
          aspect: "portrait"
        }
      ]
    },
    {
      id: "college-street-mixed-use",
      number: "02",
      title: "College Street Mixed-Use",
      subtitle: "Five-story urban infill building in downtown Toronto",
      category: "architecture",
      categoryLabel: "Architecture",
      year: "Fall 2025",
      studio: "Master of Architecture · Design Studio 1",
      type: "Graduate Studio Project",
      location: "College Street, Toronto",
      duration: "6 Weeks",
      instructor: "Carol Moukheiber",
      collaborators: "Individual",
      tools: "Rhino 3D, AutoCAD, Physical Modeling, Adobe Illustrator & Photoshop",
      coverImage: "assets/projects/01-comprehensive-facilities/axonometric.webp",
      summary:
        "A five-story mixed-use infill building stepping from a street-level gallery up to shared workspaces, an architecture office, and a public rooftop cafe.",
      description: [
        "Designed for a narrow infill lot on College Street in Toronto, this five-story building stacks public and private programs vertically. A ground-floor exhibition space opens directly to the street, leading up to coworking floors, a dedicated architecture studio, and a rooftop cafe and terrace.",
        "Because neighboring party walls block light on both the east and west sides, the plan removes standard interior partitions. Instead, rooms are defined by wall openings and shifts in floor height, linked by an accessible elevator core and paired indoor and outdoor stairs."
      ],
      plates: [
        {
          image: "assets/projects/01-comprehensive-facilities/axonometric.webp",
          caption: "Cutaway Axonometric: vertical stacking and structural bays",
          aspect: "portrait"
        },
        {
          image: "assets/projects/01-comprehensive-facilities/plans.webp",
          caption: "Floor Plans (L1–L5): spatial layout and circulation routes",
          aspect: "wide"
        },
        {
          image: "assets/projects/01-comprehensive-facilities/section.webp",
          caption: "Longitudinal Section: stepped floor plates and stair connections",
          aspect: "wide"
        },
        {
          image: "assets/projects/01-comprehensive-facilities/section-perspective.webp",
          caption: "Section Perspective: daylight and spatial depth across five floors",
          aspect: "portrait"
        },
        {
          image: "assets/projects/01-comprehensive-facilities/physical-models.webp",
          caption: "Physical Model Photos: modular structural frame and staircases",
          aspect: "wide"
        }
      ]
    },
    {
      id: "student-residence",
      number: "03",
      title: "Student Residence",
      subtitle: "Modular stepped housing and roof garden at the University of Toronto",
      category: "architecture",
      categoryLabel: "Architecture",
      year: "Winter 2024",
      studio: "Architecture Studio IV · Daniels Year-End Exhibition",
      type: "Undergraduate Studio · Exhibited",
      location: "West of Robarts Library, Toronto",
      duration: "4 Weeks",
      instructor: "Hadi El-Shayeb",
      collaborators: "Individual",
      tools: "Rhino 3D, AutoCAD, Laser Cutting, Physical Modeling, Adobe Creative Suite",
      coverImage: "assets/projects/02-student-residence/cover-models.webp",
      summary:
        "A modular student residence west of Robarts Library built from repeated double-bedroom units arranged into a stepped courtyard and roof garden.",
      description: [
        "Located just west of Robarts Library on the University of Toronto campus, this residence adapts the modular approach of Steven Holl's Simmons Hall. By adding, subtracting, and rotating repeated bedroom modules, the building opens up shared outdoor and indoor spaces.",
        "The massing steps down toward a central courtyard to create an accessible roof garden. Elevators, fire stairs, and common lounges sit at the taller northwest and southeast corners, while four units on each floor are converted into group study rooms."
      ],
      plates: [
        {
          image: "assets/projects/02-student-residence/cover-models.webp",
          caption: "Physical Model Photos: stepped courtyard massing and corner entry",
          aspect: "wide"
        },
        {
          image: "assets/projects/02-student-residence/site-axonometric.webp",
          caption: "Site Axonometric: context adjacent to Robarts Library",
          aspect: "wide"
        },
        {
          image: "assets/projects/02-student-residence/building-analysis.webp",
          caption: "Diagrams: massing steps, program zones, and green terraces",
          aspect: "portrait"
        },
        {
          image: "assets/projects/02-student-residence/variants-and-units.webp",
          caption: "Massing Options and Unit Floor Plans (1:50)",
          aspect: "wide"
        },
        {
          image: "assets/projects/02-student-residence/final-plans-section.webp",
          caption: "Final Drawings: 2nd, 4th, and 7th floor plans with street elevation and section",
          aspect: "wide"
        }
      ]
    },
    {
      id: "magnetic-disturbance-display",
      number: "04",
      title: "Magnetic Disturbance Display",
      subtitle: "Parametric magnetic fields milled in solid timber",
      category: "fabrication",
      categoryLabel: "Fabrication",
      year: "Winter 2024",
      studio: "Machine Design Practices · Daniels Year-End Exhibition",
      type: "Digital Fabrication · Exhibited",
      location: "Daniels Fabrication Lab, University of Toronto",
      duration: "4 Weeks",
      instructor: "Nicholas Hoban",
      collaborators: "Abdul, Kevin",
      tools: "Rhino 3D, Grasshopper, CNC Milling, Wood Fabrication",
      coverImage: "assets/projects/07-magnetic-disturbance/cover-surface.webp",
      summary:
        "A two-part digital fabrication project turning simulated magnetic fields into CNC-milled wood panels and modular timber columns.",
      description: [
        "Selected for the Daniels Faculty Year-End Exhibition, this project tests ways to give physical form to magnetic fields. Using Grasshopper, we simulated attraction and repulsion patterns based on point location, field strength, and falloff distance.",
        "In the first phase, the resulting surfaces were CNC-milled and lightly scorched into solid wood boards to highlight the grain along the cut lines. In the second phase, the same field logic was wrapped around cylinders to mill four curved columns that attach to a shared base with embedded magnets."
      ],
      plates: [
        {
          image: "assets/projects/07-magnetic-disturbance/wood-cnc-study.webp",
          caption: "Phase I: Grasshopper field script and CNC-milled wood relief panels",
          aspect: "portrait"
        },
        {
          image: "assets/projects/07-magnetic-disturbance/sculptural-columns.webp",
          caption: "Phase II: milled timber columns and magnetic base assembly",
          aspect: "portrait"
        }
      ]
    },
    {
      id: "one-house-village",
      number: "05",
      title: "One House Village",
      subtitle: "Twin-tower live-work house in Kensington Market",
      category: "architecture",
      categoryLabel: "Architecture",
      year: "Fall 2023",
      studio: "Architecture Studio III",
      type: "Undergraduate Studio Project",
      location: "Kensington Market, Toronto",
      duration: "4 Weeks",
      instructor: "Carol Leila Moukheiber",
      collaborators: "Individual",
      tools: "Rhino 3D, AutoCAD, Physical Timber Modeling, Adobe Creative Suite",
      coverImage: "assets/projects/04-one-house-village/isometric-section.webp",
      summary:
        "A twin-tower live-work house on a 5 × 11 m Kensington Market lot, dividing eight rooms across two compact wood-framed volumes.",
      description: [
        "One House Village is a narrow infill home in Kensington Market designed for two designers and their children. Building on my precedent study of Shim-Sutcliffe's Craven Road House, the design separates quiet studio work from family life while bringing daylight deep into the lot.",
        "The 5 × 11 m site is split into two slender wood-framed towers containing eight rooms for sleeping, working, dining, and gathering. An exterior stair and a small entry court connect the two volumes."
      ],
      plates: [
        {
          image: "assets/projects/04-one-house-village/isometric-section.webp",
          caption: "Split Isometric Section: twin-tower layout and interior rooms",
          aspect: "wide"
        },
        {
          image: "assets/projects/04-one-house-village/site-axonometric.webp",
          caption: "Massing study and Kensington Market site axonometric",
          aspect: "portrait"
        },
        {
          image: "assets/projects/04-one-house-village/floor-plans.webp",
          caption: "Floor Plans (1st–4th floors): circulation and room layouts",
          aspect: "portrait"
        },
        {
          image: "assets/projects/04-one-house-village/elevation-section.webp",
          caption: "Street elevation and longitudinal section",
          aspect: "portrait"
        },
        {
          image: "assets/projects/04-one-house-village/physical-models.webp",
          caption: "Physical model photos: wood framing and exterior stair details",
          aspect: "portrait"
        }
      ]
    },
    {
      id: "craven-roadhouse-research",
      number: "06",
      title: "Craven Road House Study",
      subtitle: "Structural and spatial analysis of Shim-Sutcliffe's live-work house",
      category: "urban-research",
      categoryLabel: "Urban Research",
      year: "Fall 2023",
      studio: "Architecture Studio III",
      type: "Precedent Study & Model",
      location: "Craven Road, Toronto",
      duration: "3 Weeks",
      instructor: "Carol Leila Moukheiber",
      collaborators: "Individual",
      tools: "Rhino 3D, AutoCAD, Basswood Physical Modeling, Architectural Drawing",
      coverImage: "assets/projects/03-craven-roadhouse/exploded-axonometric.webp",
      summary:
        "An exploded axonometric, measured drawing set, and basswood model analyzing how Shim-Sutcliffe's 1,100 sq ft Craven Road House balances living and working.",
      description: [
        "Designed by Shim-Sutcliffe Architects, Toronto's 1,100-square-foot Craven Road House combines the scale of a neighborhood clapboard cottage with the open ceilings and daylighting of a work loft.",
        "Built on a 5 × 10 m lot with a $100,000 budget, the house relies on straightforward wood framing, plywood cladding, and built-in millwork. Placing the front entry at the center of the plan cuts down hallway space and cleanly divides the studio from the living area."
      ],
      plates: [
        {
          image: "assets/projects/03-craven-roadhouse/exploded-axonometric.webp",
          caption: "Exploded Axonometric: roof trusses, millwork, and wood envelope",
          aspect: "portrait"
        },
        {
          image: "assets/projects/03-craven-roadhouse/orthographic-drawings.webp",
          caption: "Orthographic Drawings: floor plans, elevations, and sections",
          aspect: "portrait"
        },
        {
          image: "assets/projects/03-craven-roadhouse/physical-models.webp",
          caption: "Sectional Basswood Model: wood framing and interior daylight",
          aspect: "portrait"
        }
      ]
    },
    {
      id: "cairo-city-research",
      number: "07",
      title: "Cairo Urban & Ecological Atlas",
      subtitle: "Population growth, water systems, and urban mapping of Cairo",
      category: "urban-research",
      categoryLabel: "Urban Research",
      year: "Fall 2023",
      studio: "Landscape Ecology",
      type: "Mapping & Urban Research",
      location: "Cairo, Egypt",
      duration: "4 Weeks",
      instructor: "Hadi El-Shayeb",
      collaborators: "Individual",
      tools: "Data Visualization, Cartographic Mapping, Adobe Illustrator & InDesign",
      coverImage: "assets/projects/08-cairo-city-research/historical-atlas.webp",
      summary:
        "A three-panel map series tracking Cairo's rapid population growth across past, present, and future scenarios to study housing and water pressure.",
      description: [
        "Rapid population growth over the past century has put heavy pressure on housing, infrastructure, and freshwater supply across Greater Cairo.",
        "Organized into three chronological panels (Past, Present, and Future), this research brings together census data, Nile River topography, informal housing growth, and farmland loss to examine long-term planning approaches for density, water, and food supply."
      ],
      plates: [
        {
          image: "assets/projects/08-cairo-city-research/past-stage.webp",
          caption: "Stage I (Past): historical population curve and Nile settlement growth",
          aspect: "wide"
        },
        {
          image: "assets/projects/08-cairo-city-research/present-stage.webp",
          caption: "Stage II (Present): water use, demographics, and informal housing",
          aspect: "wide"
        },
        {
          image: "assets/projects/08-cairo-city-research/future-stage.webp",
          caption: "Stage III (Future): projected density, water demand, and planning responses",
          aspect: "wide"
        }
      ]
    },
    {
      id: "kensington-market-report",
      number: "08",
      title: "Kensington Market Survey",
      subtitle: "Measured drawings and building types in central Toronto",
      category: "urban-research",
      categoryLabel: "Urban Research",
      year: "Fall 2022",
      studio: "Design Studio II",
      type: "Group Urban Survey",
      location: "Kensington Market, Toronto",
      duration: "8 Weeks",
      instructor: "Matthew De Santis",
      collaborators: "Cordelia, Jack, Kevin",
      tools: "Measured Field Survey, Rhino 3D, AutoCAD, Adobe Illustrator",
      coverImage: "assets/projects/05-kensington-market/isometric-intersection.webp",
      summary:
        "A measured architectural survey documenting the street sections, corner buildings, and mixed-use history of Toronto's Kensington Market.",
      description: [
        "Dating back to the nineteenth century, Kensington Market is one of Toronto's most active mixed-use neighborhoods. Through field measurements and drawings, our team documented how different waves of residents adapted its houses and storefronts over time.",
        "The survey pairs isometric street intersections, cross-sections, and cutaway building drawings to show how Victorian rowhouses, small shops, and outdoor market stalls work together at street level."
      ],
      plates: [
        {
          image: "assets/projects/05-kensington-market/isometric-intersection.webp",
          caption: "Isometric Intersection: block pattern, setbacks, and corner buildings",
          aspect: "wide"
        },
        {
          image: "assets/projects/05-kensington-market/street-sections.webp",
          caption: "Street Sections: sidewalk widths, tree canopy, and building heights",
          aspect: "wide"
        },
        {
          image: "assets/projects/05-kensington-market/representative-buildings.webp",
          caption: "Representative Buildings: cutaway axonometrics of adapted storefronts",
          aspect: "wide"
        }
      ]
    }
  ],

  // --------------------------------------------------------------------------
  // 5. PROFESSIONAL EXPERIENCE (Reverse-Chronological)
  // --------------------------------------------------------------------------
  experience: [
    {
      period: "Jun 2024 — Aug 2024",
      firm: "East China Architectural Design & Research Institute",
      role: "Architectural Design Intern",
      location: "China",
      projects: [
        {
          name: "Nanping Cultural Center",
          city: "Nanping, China",
          tasks: "Floor-plan zoning diagrams and interior venue layout studies."
        },
        {
          name: "Shandong Gold Headquarters",
          city: "Shandong, China",
          tasks: "Site master planning, concept studies, precedent research, physical models, and renderings."
        },
        {
          name: "Jinan Railway Building",
          city: "Shandong, China",
          tasks: "Facade modeling, architectural floor plans, space planning, and renderings."
        },
        {
          name: "Kangding Resort Hotel",
          city: "Sichuan, China",
          tasks: "3D and physical modeling of a pedestrian bridge, resettlement housing layouts, and renderings."
        }
      ]
    },
    {
      period: "Jul 2023 — Aug 2023",
      firm: "China Architecture Design Group",
      role: "Architectural & Urban Design Intern",
      location: "China",
      projects: [
        {
          name: "Pingshan Urban Investment Project",
          city: "Shenzhen, China",
          tasks: "Public corridor and pedestrian bridge design, 3D and physical models, open-space calculations, transit diagrams, and skyline renderings."
        },
        {
          name: "Beijing Transit Acoustic Corridor",
          city: "Beijing, China",
          tasks: "Soundproof barrier design for an urban subway line."
        }
      ]
    },
    {
      period: "May 2023 — Jul 2023",
      firm: "East China Architectural Design & Research Institute",
      role: "Architectural Intern",
      location: "China",
      projects: [
        {
          name: "North Bund Block 91",
          city: "Shanghai, China",
          tasks: "Floor-plan functional zoning and site context renderings."
        },
        {
          name: "Shijingshan Plot 636",
          city: "Beijing, China",
          tasks: "Architectural floor plans, site plans, building sections, and facade modeling."
        },
        {
          name: "Nantong Zilang 1st Primary School",
          city: "Nantong, China",
          tasks: "Precedent research, site documentation, land-use diagrams, and campus master planning."
        },
        {
          name: "Commercial Redevelopment & Precedent Studies",
          city: "Anhui & Shanghai, China",
          tasks: "Precedent research, preliminary cost estimates, daylight renderings, and 3D and physical modeling."
        }
      ]
    }
  ],

  // --------------------------------------------------------------------------
  // 6. EDUCATION (Reverse-Chronological)
  // --------------------------------------------------------------------------
  education: [
    {
      period: "Sep 2025 — Mar 2026",
      institution: "University of Toronto",
      faculty: "John H. Daniels Faculty of Architecture, Landscape, and Design",
      degree: "Master of Architecture",
      details:
        "Coursework in architectural design, urban design, digital fabrication, structures, and building systems."
    },
    {
      period: "Sep 2021 — Jun 2025",
      institution: "University of Toronto",
      faculty: "John H. Daniels Faculty of Architecture, Landscape, and Design",
      degree: "Honors B.A., Specialist in Architectural Studies (High Distinction)",
      details:
        "Top 25% GPA in major courses · Daniels College Admission Scholarship · Focus in machine design, physical computing, and building environments."
    }
  ],

  // --------------------------------------------------------------------------
  // 7. ACADEMIC HONORS & COMPETITIONS (Reverse-Chronological)
  // --------------------------------------------------------------------------
  honors: [
    {
      year: "Oct 2024",
      title: "HYP Cup International Architectural Design Competition",
      detail: "Competition Entry"
    },
    {
      year: "Aug 2024",
      title: "Isarch International Student Architecture Award",
      detail: "Competition Entry"
    },
    {
      year: "2024",
      title: "Daniels Faculty Year-End Exhibition",
      detail: "Selected works: Student Residence and Magnetic Disturbance Display"
    },
    {
      year: "2021 — 2024",
      title: "Daniels College Admission Scholarship",
      detail: "University of Toronto entrance scholarship"
    }
  ],

  // --------------------------------------------------------------------------
  // 8. SKILLS & TOOLKIT
  // --------------------------------------------------------------------------
  skills: {
    digital: [
      "Revit",
      "Rhino 3D",
      "Grasshopper",
      "AutoCAD",
      "Enscape",
      "D5 Render",
      "Adobe Photoshop",
      "Adobe Illustrator",
      "Adobe InDesign",
      "SketchUp",
      "Microsoft Office"
    ],
    fabrication: [
      "Physical Modeling",
      "Laser Cutting",
      "3D Printing",
      "CNC Milling",
      "Freehand Sketching",
      "Architectural Photography",
      "Design Presentation"
    ]
  }
};
