export interface TaxonomySubdomain {
  name: string;
  technologiesToResearch: string[];
}

export interface MasterDomain {
  letter: string;
  id: string;
  name: string;
  shortName: string;
  categoryTag: string;
  description: string;
  longScope: string;
  imageUrl: string;
  subdomains: TaxonomySubdomain[];
  specialFocus?: boolean;
}

export const MASTER_TAXONOMY: MasterDomain[] = [
  {
    letter: "A",
    id: "computing-digital",
    name: "Computing and Digital Technologies",
    shortName: "Computing & Digital",
    categoryTag: "Digital Systems",
    description: "Computational architectures, algorithms, quantum processing, AI models, and secure distributed ledgers.",
    longScope: "From Turing machines and von Neumann architectures to transformer neural networks, quantum annealing, homomorphic encryption, and edge computing.",
    imageUrl: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=1200&q=80",
    subdomains: [
      {
        name: "Computer Architecture & Hardware",
        technologiesToResearch: [
          "Superscalar Pipelining", "Out-of-Order Execution", "Branch Predictors",
          "High-Bandwidth Memory (HBM3e/HBM4)", "Cache Coherence Protocols", "TPU (Tensor Processing Unit)",
          "RISC-V Open Instruction Set Architecture", "Neuromorphic Memristor Chips"
        ]
      },
      {
        name: "Artificial Intelligence & Foundation Models",
        technologiesToResearch: [
          "Scaled Dot-Product Self-Attention Transformers", "FlashAttention Kernels", "Diffusion Probabilistic Models",
          "Mixture-of-Experts (MoE) Routing", "Reinforcement Learning from Human Feedback (RLHF)",
          "Graph Neural Networks (GNN)", "Convolutional Deep Networks"
        ]
      },
      {
        name: "Quantum & High-Performance Computing",
        technologiesToResearch: [
          "Superconducting Transmon Qubits", "Trapped-Ion Quantum Gates", "Topological Braiding Qubits",
          "Quantum Key Distribution (QKD)", "MPI Parallel Interconnects", "Exascale Liquid Cooling"
        ]
      },
      {
        name: "Cybersecurity & Cryptography",
        technologiesToResearch: [
          "Lattice-Based Post-Quantum Cryptography", "Zero-Knowledge SNARKs", "Homomorphic Encryption",
          "Hardware Security Modules (HSM)", "Air-Gapped Cold Storage"
        ]
      }
    ]
  },
  {
    letter: "B",
    id: "robotics-automation",
    name: "Robotics and Automation",
    shortName: "Robotics & Automation",
    categoryTag: "Cyber-Physical Systems",
    description: "Intelligent autonomous mechanisms, industrial manipulators, biomimetic kinematics, and surgical robotics.",
    longScope: "Synthesis of mechanical actuators, harmonic drives, LIDAR navigation, inverse kinematics, and real-time control loops.",
    imageUrl: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=1200&q=80",
    subdomains: [
      {
        name: "Industrial Manipulators & Kinematics",
        technologiesToResearch: [
          "6-Axis Articulated Robotic Arms", "SCARA High-Speed Assembly Robots", "Delta Parallel Picking Robots",
          "Harmonic Drive Strain Wave Gearing", "Cycloidal Reducers", "Force-Torque Sensors"
        ]
      },
      {
        name: "Autonomous Mobile & Biomorphic Robots",
        technologiesToResearch: [
          "Simultaneous Localization and Mapping (SLAM)", "Quadruped Dynamic Balancing", "Bipedal Zero-Moment Point Walkers",
          "Swarm Robotic Telemetry", "Soft Pneumatic Elastomer Actuators", "Exoskeleton Torque Augmentation"
        ]
      },
      {
        name: "Surgical & Micro-Robotics",
        technologiesToResearch: [
          "da Vinci EndoWrist Multi-Port Surgery", "Stereotactic Cranial Robotic Platforms", "Magnetic Endovascular Micro-Bots",
          "Intraocular Micron-Precision Manipulators"
        ]
      }
    ]
  },
  {
    letter: "C",
    id: "electrical-electronics",
    name: "Electrical and Electronics Technologies",
    shortName: "Electrical & Electronics",
    categoryTag: "Electromagnetism",
    description: "Semiconductor micro-fabrication, high-voltage direct current grids, solid-state transistors, and power conversion.",
    longScope: "From FinFET photolithography and gallium nitride power switches to synchronized utility grids and induction machines.",
    imageUrl: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80",
    subdomains: [
      {
        name: "Semiconductor Physics & Microelectronics",
        technologiesToResearch: [
          "Gate-All-Around (GAA) Nanosheet FETs", "Gallium Nitride (GaN) High-Electron-Mobility Transistors",
          "Silicon Carbide (SiC) Inverters", "Printed Circuit Board Blind Vias", "Surface Mount Technology (SMT)"
        ]
      },
      {
        name: "Power Systems & Grid Transmission",
        technologiesToResearch: [
          "Ultra-High Voltage Direct Current (UHVDC) 1100kV Lines", "Gas-Insulated Switchgear (GIS)",
          "Synchrophasor Phasor Measurement Units (PMU)", "Superconducting Magnetic Energy Storage (SMES)",
          "Solid-State Battery Management Systems (BMS)"
        ]
      }
    ]
  },
  {
    letter: "D",
    id: "aerospace-space",
    name: "Aerospace and Space Technologies",
    shortName: "Aerospace & Space",
    categoryTag: "Atmospheric & Celestial",
    description: "Supersonic aerodynamics, closed-cycle rocketry, orbital mechanics, ion propulsion, and space habitats.",
    longScope: "From Wright brothers wing warping to full-flow staged combustion rocket engines, deep-space optical communicators, and lunar regolith sintering.",
    imageUrl: "https://images.unsplash.com/photo-1517976487507-5b3a32f50438?auto=format&fit=crop&w=1200&q=80",
    subdomains: [
      {
        name: "Propulsion & Launch Vehicles",
        technologiesToResearch: [
          "Full-Flow Staged Combustion Rocket Engines", "Hall-Effect Xenon Ion Thrusters", "Rotating Detonation Rocket Engines (RDRE)",
          "Scramjet Air-Breathing Hypersonic Engines", "Nuclear Thermal Propulsion (NTP)"
        ]
      },
      {
        name: "Spacecraft Systems & Exploration",
        technologiesToResearch: [
          "Star Tracker Celestial Attitude Determination", "Control Moment Gyroscopes (CMG)", "Extravehicular Mobility Unit (EMU) Spacesuits",
          "Multi-Mission Radioisotope Thermoelectric Generators (MMRTG)", "Laser Retroreflector Arrays"
        ]
      }
    ]
  },
  {
    letter: "E",
    id: "sports-technologies",
    name: "Sports Technologies",
    shortName: "Sports Technologies",
    categoryTag: "Athletic Engineering & Biomechanics",
    description: "Ball tracking, decision review systems, wearable telemetry, aerodynamic sports equipment, and injury prevention.",
    longScope: "Comprehensive scientific exploration of every sport: cricket ball-tracking & UltraEdge, football goal-line & semi-automated offside, F1 kinetic energy recovery, high-speed camera photogrammetry, and carbon-composite athletic gear.",
    imageUrl: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1200&q=80",
    specialFocus: true,
    subdomains: [
      {
        name: "Cricket Technologies",
        technologiesToResearch: [
          "Hawk-Eye Multi-Camera Optical Ball-Tracking", "Decision Review System (DRS) Predictive Path Geometry",
          "UltraEdge & Snickometer Acoustic Wave Analysis", "HotSpot Thermal Infrared Contact Imaging",
          "Kookaburra & Dukes Cricket Ball 4-Piece Leather Engineering", "English Willow (Salix alba caerulea) Fibrous Metallurgy & Cane Handles",
          "Smart Bat Inertial Measurement Micro-Sensors (Spektacom)", "Zing LED Microcontroller Stumps and Bails",
          "Radar Doppler Speed Guns for Bowling Velocity", "Pitch Moisture & Hardness Penetrometers",
          "SubAir Sub-Surface Stadium Suction Drainage Systems", "High-Speed Biomechanical Bowling Action Motion Capture"
        ]
      },
      {
        name: "Football / Soccer Technologies",
        technologiesToResearch: [
          "Semi-Automated Offside Technology (SAOT) with 500Hz Connected Ball Sensor",
          "Goal-Line Technology (Hawk-Eye High-Speed Cameras & Magnetic Induction)",
          "Video Assistant Referee (VAR) Multi-Angle Quad-Split Feeds",
          "FIFA Quality Pro Thermally Bonded Match Ball Aerodynamics (Adidas Al Rihla)",
          "GPS / UWB Performance Tracking Vests (Catapult & STATSports)",
          "Smart Carbon-Fiber Football Boots with Adaptive Stud Geometry",
          "Hybrid Reinforced Turf (GrassMaster Matrix Stitching)"
        ]
      },
      {
        name: "Motorsport & Formula 1 Technologies",
        technologiesToResearch: [
          "Motor Generator Unit - Kinetic (MGU-K) 120kW Energy Recovery",
          "Motor Generator Unit - Heat (MGU-H) Turbocharger Shaft Recovery",
          "Drag Reduction System (DRS) Hydraulic Wing Actuation",
          "Carbon-Carbon Brake Discs Operating at 1,000°C",
          "Titanium Halo Cockpit Protection Structure (125 kN Load Certified)",
          "Real-Time Telemetry Transmitting 300+ Sensor Channels via 5GHz Band"
        ]
      },
      {
        name: "Tennis & Racket Sports",
        technologiesToResearch: [
          "Hawk-Eye Line Calling (10-Camera Triangulation, 3mm Accuracy)",
          "High-Modulus Carbon-Graphite Racket Layups with Basalt Dampers",
          "Polyester Monofilament String Spin Mechanics (Snap-Back Effect)",
          "Smart Grip Vibration Sensor Telemetry"
        ]
      },
      {
        name: "Athletics, Running & Cycling",
        technologiesToResearch: [
          "Pebax Foam Super-Shoes with Embedded Curved Carbon-Fiber Plates",
          "Monolithic Monocoque Wind-Tunnel Tested Time Trial Bicycles",
          "Photofinish Scanline Cameras (10,000 Lines Per Second Resolution)",
          "Starting Block False-Start Piezoelectric Force Sensors"
        ]
      },
      {
        name: "Swimming, Water Sports & Combat",
        technologiesToResearch: [
          "Polyurethane Biomimetic Fastskin Swimsuits (Sharkskin Dermal Denticles)",
          "Omega Quantum Touchpad Wall Precision Timers",
          "Boxing & MMA Accelerometer Mouthguards for Concussion Telemetry",
          "Carbon-Fiber Racing Rowing Shells and Fluid Dynamic Hydrofoils"
        ]
      }
    ]
  },
  {
    letter: "F",
    id: "medical-healthcare",
    name: "Medical and Healthcare Technologies",
    shortName: "Medical & Healthcare",
    categoryTag: "Biomedical Engineering",
    description: "Diagnostic tomography, robotic surgery, artificial organs, hemodialysis, and genetic engineering.",
    longScope: "Non-invasive magnetic resonance, photon-counting CT, ventricular assist devices, CRISPR-Cas9 endonuclease editing, and neural prostheses.",
    imageUrl: "https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=1200&q=80",
    subdomains: [
      {
        name: "Diagnostic Tomography & Imaging",
        technologiesToResearch: [
          "Superconducting 7.0 Tesla MRI", "Photon-Counting Computed Tomography (PCCT)",
          "Positron Emission Tomography (PET-CT Coincidence Detection)", " intravascular Ultrasound (IVUS)"
        ]
      },
      {
        name: "Life Support & Artificial Organs",
        technologiesToResearch: [
          "Extracorporeal Membrane Oxygenation (ECMO)", "Left Ventricular Assist Devices (LVAD Centrifugal Maglev)",
          "Hollow-Fiber Dialyzer Hemodialysis", "Implantable Cardioverter-Defibrillators (ICD)"
        ]
      },
      {
        name: "Genetic & Nanomedicine",
        technologiesToResearch: [
          "CRISPR-Cas9 Base & Prime Editing", "Lipid Nanoparticle mRNA Delivery", "Targeted Monoclonal Radioligand Therapy"
        ]
      }
    ]
  },
  {
    letter: "G",
    id: "agriculture-farming",
    name: "Agriculture and Farming Technologies",
    shortName: "Agriculture & Farming",
    categoryTag: "Agronomy & Biosystems",
    description: "Autonomous harvesting, precision multispectral drone diagnostics, hydroponic arrays, and soil telemetry.",
    longScope: "From traditional ox-drawn moldboard plows to autonomous RTK GPS tractors, controlled environment aeroponics, and biological nitrogen fixing.",
    imageUrl: "https://images.unsplash.com/photo-1586771107445-d3ca888129ff?auto=format&fit=crop&w=1200&q=80",
    subdomains: [
      {
        name: "Precision Agronomy & Robotics",
        technologiesToResearch: [
          "Multispectral NDVI Aerial Drone Crop Scouting", "Real-Time Kinematic (RTK) Autonomous Tractor Guidance",
          "Automated Drip Irrigation with Soil Tensiometers", "Variable Rate Fertilizer Applicators"
        ]
      },
      {
        name: "Controlled Environment Agriculture",
        technologiesToResearch: [
          "Vertical Aeroponic Nutrient Delivery Arrays", "Deep Water Culture Hydroponic Systems",
          "Smart Horticultural LED Narrow-Band Lighting", "Automated Biomass Sorting"
        ]
      }
    ]
  },
  {
    letter: "H",
    id: "food-beverage",
    name: "Food and Beverage Technologies",
    shortName: "Food & Beverage",
    categoryTag: "Biochemical Processing",
    description: "Thermal asepsis, lyophilization cryopreservation, bioreactor cellular agriculture, and modified atmosphere packaging.",
    longScope: "Food preservation science, ultra-high-temperature pasteurization, precision microbial fermentation, and supercritical CO2 extraction.",
    imageUrl: "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=1200&q=80",
    subdomains: [
      {
        name: "Food Preservation & Safety",
        technologiesToResearch: [
          "Lyophilization (Freeze-Drying)", "Ultra-High Temperature (UHT) Aseptic Processing",
          "Modified Atmosphere Packaging (MAP)", "High-Pressure Processing (HPP Non-Thermal Pasteurization)"
        ]
      },
      {
        name: "Cellular Agriculture & Modern Fermentation",
        technologiesToResearch: [
          "Bioreactor Cultivated Meat Tissue Scaffolds", "Precision Fermentation of Recombinant Proteins",
          "Supercritical Fluid Extraction (Decaffeination & Aromatics)"
        ]
      }
    ]
  },
  {
    letter: "I",
    id: "transportation-mobility",
    name: "Transportation and Mobility Technologies",
    shortName: "Transportation & Mobility",
    categoryTag: "Kinematic Transit",
    description: "Maglev levitation, high-speed rail, battery electric vehicles, hyperloop vacuum transit, and autonomous marine freight.",
    longScope: "Mechanical and electrical transit architectures across terrestrial, subterranean, atmospheric, and ocean corridors.",
    imageUrl: "https://images.unsplash.com/photo-1515263487990-61b07816b324?auto=format&fit=crop&w=1200&q=80",
    subdomains: [
      {
        name: "Rail & Guided Transit",
        technologiesToResearch: [
          "Superconducting Maglev (SCMaglev Electrodynamic Suspension)", "European Train Control System (ETCS Level 3)",
          "Continuously Welded Rail (CWR) Thermite Welding", "Regenerative Dynamic Braking"
        ]
      },
      {
        name: "Electric & Autonomous Vehicles",
        technologiesToResearch: [
          "800-Volt Silicon Carbide Powertrain Architecture", "Structural Battery Pack Cell-to-Chassis Integration",
          "Solid-State Frequency-Modulated Continuous Wave (FMCW) LIDAR", "Drive-by-Wire Steering Systems"
        ]
      }
    ]
  },
  {
    letter: "J",
    id: "mechanical-industrial",
    name: "Mechanical and Industrial Engineering",
    shortName: "Mechanical & Industrial",
    categoryTag: "Thermal & Kinematic",
    description: "Thermodynamic cycles, turbomachinery, 5-axis CNC machining, additive manufacturing, and hydraulic actuation.",
    longScope: "From ancient Archimedes water screws to multi-stage steam turbines, powder-bed metal 3D printing, and cryogenic mechanical bearings.",
    imageUrl: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1200&q=80",
    subdomains: [
      {
        name: "Additive & Subtractive Manufacturing",
        technologiesToResearch: [
          "Direct Metal Laser Sintering (DMLS)", "5-Axis High-Speed CNC Machining Centers",
          "Hot Isostatic Pressing (HIP)", "Electron Beam Freeform Fabrication"
        ]
      },
      {
        name: "Thermal Machinery & Hydraulics",
        technologiesToResearch: [
          "Combined-Cycle Gas Turbines (CCGT)", "Variable Displacement Axial Piston Pumps",
          "Ceramic Magnetic Bearings", "Centrifugal Multistage Compressors"
        ]
      }
    ]
  },
  {
    letter: "K",
    id: "energy-power",
    name: "Energy and Power Technologies",
    shortName: "Energy & Power",
    categoryTag: "Thermodynamic Generation",
    description: "Photovoltaic solar cells, horizontal wind turbines, tokamak magnetic fusion, geothermal tapping, and grid storage.",
    longScope: "From traditional post windmills to 16MW offshore direct-drive turbines, molten-salt nuclear reactors, and utility-scale flow batteries.",
    imageUrl: "https://images.unsplash.com/photo-1466611653911-95081537e5b7?auto=format&fit=crop&w=1200&q=80",
    subdomains: [
      {
        name: "Renewable Generation",
        technologiesToResearch: [
          "Tunnel Oxide Passivated Contact (TOPCon) Solar", "Perovskite-Silicon Tandem Photovoltaics",
          "16MW Permanent-Magnet Direct-Drive Offshore Wind Turbines", "Enhanced Geothermal Systems (EGS Hydraulic Fracturing)"
        ]
      },
      {
        name: "Nuclear & Advanced Storage",
        technologiesToResearch: [
          "Tokamak Magnetic Confinement Fusion (ITER)", "High-Temperature Gas-Cooled Small Modular Reactors (SMR)",
          "Vanadium Redox Flow Grid Batteries", "Compressed Air Energy Storage (CAES)"
        ]
      }
    ]
  },
  {
    letter: "L",
    id: "civil-construction",
    name: "Civil Engineering and Construction",
    shortName: "Civil & Construction",
    categoryTag: "Structural Habitats",
    description: "Seismic damping, post-tensioned reinforced concrete, tunnel boring machines, and skyscraper superstructures.",
    longScope: "From Roman pozzolana concrete and Gothic flying buttresses to tuned mass dampers, 3D concrete printing, and BIM digital twins.",
    imageUrl: "https://images.unsplash.com/photo-1541888946425-d0fbb186c5f7?auto=format&fit=crop&w=1200&q=80",
    subdomains: [
      {
        name: "Structural & Seismic Engineering",
        technologiesToResearch: [
          "Tuned Mass Dampers (Taipei 101 Pendulum)", "Base Isolation Elastomeric Lead-Rubber Bearings",
          "Post-Tensioned Ultra-High-Performance Concrete (UHPC)", "Self-Climbing Formwork Superstructures"
        ]
      },
      {
        name: "Underground & Monumental Civil Infrastructure",
        technologiesToResearch: [
          "Earth Pressure Balance Tunnel Boring Machines (EPB-TBM)", "Cable-Stayed Bridge Aerodynamic Fairings",
          "Automated Concrete Gantry 3D Printing", "Geotechnical Slurry Wall Diaphragms"
        ]
      }
    ]
  },
  {
    letter: "M",
    id: "materials-nanotech",
    name: "Materials Science and Nanotechnology",
    shortName: "Materials & Nanotech",
    categoryTag: "Condensed Matter",
    description: "Single-crystal nickel superalloys, graphene monolayers, carbon nanotubes, aerogels, and metamaterials.",
    longScope: "Crystalline synthesis, phase diagrams, non-linear optical metamaterials, and negative Poisson ratio structures.",
    imageUrl: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80",
    subdomains: [
      {
        name: "2D Materials & Nanostructures",
        technologiesToResearch: [
          "Chemical Vapor Deposition Graphene Monolayers", "Single-Walled Carbon Nanotubes (SWCNT)",
          "Silica Aerogels (Super-Insulative Matrix)", "Transition Metal Dichalcogenides (TMDs)"
        ]
      },
      {
        name: "Advanced Metallurgy & Metamaterials",
        technologiesToResearch: [
          "Directionally Solidified Single-Crystal Superalloys", "Nitinol Shape Memory Alloys",
          "Auxetic Metamaterials (Negative Poisson Ratio)", "High-Entropy Alloy (HEA) Solid Solutions"
        ]
      }
    ]
  },
  {
    letter: "N",
    id: "chemical-process",
    name: "Chemical and Process Technologies",
    shortName: "Chemical & Process",
    categoryTag: "Molecular Transformation",
    description: "Heterogeneous catalysis, Haber-Bosch ammonia synthesis, cryogenic distillation, and polymer cracking.",
    longScope: "Industrial reaction engineering, fluidized catalytic cracking, membrane separation, and green hydrogen electrolysis.",
    imageUrl: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=1200&q=80",
    subdomains: [
      {
        name: "Catalysis & Industrial Synthesis",
        technologiesToResearch: [
          "Haber-Bosch High-Pressure Ammonia Synthesis", "Fluidized Catalytic Cracking (FCC)",
          "Proton-Exchange Membrane (PEM) Water Electrolyzers", "Fischer-Tropsch Gas-to-Liquid Synthesis"
        ]
      },
      {
        name: "Separation & Cryogenics",
        technologiesToResearch: [
          "Fractional Cryogenic Air Separation Columns", "Zeolite Molecular Sieve Adsorption",
          "Continuous Flow Microchannel Chemical Reactors"
        ]
      }
    ]
  },
  {
    letter: "O",
    id: "defence-security",
    name: "Defence and Security Technologies",
    shortName: "Defence & Security",
    categoryTag: "Strategic & Tactical",
    description: "AESA radar, stealth radar-absorbent materials, directed-energy defense, and ballistic kinetic interceptors.",
    longScope: "Responsible educational documentation of electronic warfare, cryptographic communications, night vision micro-channel plates, and explosive detection.",
    imageUrl: "https://images.unsplash.com/photo-1508614589041-895b88991e3e?auto=format&fit=crop&w=1200&q=80",
    subdomains: [
      {
        name: "Sensors, Radar & Electronic Warfare",
        technologiesToResearch: [
          "Active Electronically Scanned Array (AESA) Radar", "Generation III Image Intensifier Tubes",
          "Infrared Search and Track (IRST) Passive Sensors", "Radar Absorbent Composite Materials (RAM)"
        ]
      },
      {
        name: "Defensive Interception & Robotics",
        technologiesToResearch: [
          "Hit-to-Kill Kinetic Ballistic Missile Defense", "Counter-Unmanned Aerial System (C-UAS) RF Jammers",
          "Automated Explosive Ordnance Disposal (EOD) Manipulators"
        ]
      }
    ]
  },
  {
    letter: "P",
    id: "communication-telecom",
    name: "Communication Technologies",
    shortName: "Communication & Telecom",
    categoryTag: "Information Transmission",
    description: "Dense wavelength division fiber multiplexing, 5G/6G beamforming, satellite constellations, and quantum cryptography.",
    longScope: "From the Morse electric telegraph to transoceanic submarine fiber cables, phased array antennas, and deep-space optical transceivers.",
    imageUrl: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=1200&q=80",
    subdomains: [
      {
        name: "Optical & Wireless Networks",
        technologiesToResearch: [
          "Dense Wavelength-Division Multiplexing (DWDM) Submarine Cables", "Massive MIMO Dynamic Beamforming",
          "Sub-Terahertz 6G Radio Transceivers", "Erbium-Doped Fiber Amplifiers (EDFA)"
        ]
      },
      {
        name: "Satellite & Quantum Transmission",
        technologiesToResearch: [
          "Low-Earth Orbit Satellite Constellation Intersatellite Laser Links",
          "Deep Space Optical Communications (DSOC Laser Transceiver)",
          "Satellite Quantum Entanglement Distribution"
        ]
      }
    ]
  },
  {
    letter: "Q",
    id: "marine-ocean",
    name: "Marine and Ocean Technologies",
    shortName: "Marine & Ocean",
    categoryTag: "Hydrodynamics & Subsea",
    description: "Deep-submergence pressure hulls, multibeam bathymetric sonar, autonomous underwater vehicles, and reverse osmosis.",
    longScope: "Naval architecture, wave piercing catamarans, acoustic Doppler current profilers, and subsea oil/gas wellheads.",
    imageUrl: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1200&q=80",
    subdomains: [
      {
        name: "Subsea Exploration & Robotics",
        technologiesToResearch: [
          "Deep-Submergence Titanium Pressure Spheres (DSV Alvin / Jiaolong)",
          "Autonomous Underwater Gliders with Buoyancy Engines",
          "Synthetic Aperture Sonar (SAS) Millimeter Seabed Mapping"
        ]
      },
      {
        name: "Marine Systems & Desalination",
        technologiesToResearch: [
          "Spiral-Wound Polyamide Reverse Osmosis Membranes", "Azipod 360-Degree Azimuthing Electric Marine Thrusters",
          "Offshore Tension-Leg Floating Platforms"
        ]
      }
    ]
  },
  {
    letter: "R",
    id: "environmental-climate",
    name: "Environmental and Climate Technologies",
    shortName: "Environmental & Climate",
    categoryTag: "Ecological Remediation",
    description: "Direct air carbon capture, flue-gas scrubbers, automated recycling sorters, and weather Doppler radars.",
    longScope: "Industrial emissions abatement, wetland phytoremediation, seismic early-warning networks, and atmospheric satellite spectrometry.",
    imageUrl: "https://images.unsplash.com/photo-1509391365360-2e959784a276?auto=format&fit=crop&w=1200&q=80",
    subdomains: [
      {
        name: "Carbon Abatement & Geoengineering",
        technologiesToResearch: [
          "Direct Air Capture with Solid Amine Adsorbents (DAC)", "Basaltic Mineral Carbonation Storage (CarbFix)",
          "Flue-Gas Wet Limestone Desulfurization Scrubbers"
        ]
      },
      {
        name: "Monitoring & Circular Economy",
        technologiesToResearch: [
          "Dual-Polarization Doppler Weather Radars", "Near-Infrared Optical Scrap Polymer Sorters",
          "Electrochemical Heavy Metal Wastewater Recovery"
        ]
      }
    ]
  },
  {
    letter: "S",
    id: "ancient-historical",
    name: "Ancient, Historical and Traditional Technologies",
    shortName: "Ancient & Historical",
    categoryTag: "Archaeological Innovation",
    description: "Roman hydraulic concrete, Hellenistic geared computers, Persian qanats, Damascus crucible steel, and astrolabes.",
    longScope: "The foundational mechanical, metallurgical, and civil engineering breakthroughs of antiquity across Greece, Rome, India, China, Egypt, and Mesopotamia.",
    imageUrl: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=1200&q=80",
    subdomains: [
      {
        name: "Classical Antiquity Mechanics",
        technologiesToResearch: [
          "The Antikythera Mechanism Epicyclic Astronomical Computer", "Archimedes Hydrostatic Screw Pump",
          "Hero of Alexandria's Aeolipile Reaction Steam Engine", "Ctesibius Force Water Pump & Hydraulic Organ"
        ]
      },
      {
        name: "Ancient Metallurgy & Architecture",
        technologiesToResearch: [
          "Roman Pozzolanic Concrete with Hot-Mixed Lime Clasts", "Wootz Crucible Steel (Damascus Pattern Formation)",
          "Persian Qanat Subterranean Aqueducts and Windcatcher Badgirs", "Chinese South-Pointing Mechanical Chariot Differential"
        ]
      }
    ]
  },
  {
    letter: "T",
    id: "entertainment-creative",
    name: "Entertainment, Gaming and Creative Technologies",
    shortName: "Entertainment & Gaming",
    categoryTag: "Visual & Interactive",
    description: "Real-time ray tracing, volumetric capture, haptic feedback, 3D game engines, and digital cinema sensors.",
    longScope: "From the Lumière cinématographe to Unreal Engine Nanite virtual geometry, spatial audio rendering, and generative neural VFX.",
    imageUrl: "https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=1200&q=80",
    subdomains: [
      {
        name: "Game Engines & Computer Graphics",
        technologiesToResearch: [
          "Hardware-Accelerated Bounding Volume Hierarchy Ray Tracing", "Virtual Micropolygon Geometry (Nanite)",
          "Optical Motion Capture (Vicon Infrared Retroreflective Markers)", "Binaural Spatial Head-Related Transfer Functions (HRTF)"
        ]
      },
      {
        name: "Cinematic & Interactive Media",
        technologiesToResearch: [
          "Large Format Global Shutter Digital Cinema Sensors (ARRI / RED)", "In-Camera VFX Virtual Production LED Volumes",
          "Electromagnetic Haptic Actuators"
        ]
      }
    ]
  },
  {
    letter: "U",
    id: "music-acoustics",
    name: "Music, Sound and Acoustics Technologies",
    shortName: "Music & Acoustics",
    categoryTag: "Electroacoustics",
    description: "Active noise cancellation, studio ribbon microphones, wavetable synthesis, acoustic diffusers, and cochlear implants.",
    longScope: "Physical acoustics, Stradivari violin wood treatment, vacuum tube condenser amplifiers, pulse-code modulation, and psychoacoustic codecs.",
    imageUrl: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=1200&q=80",
    subdomains: [
      {
        name: "Acoustic Transducers & Sound Processing",
        technologiesToResearch: [
          "Active Noise Cancellation (Feedforward and Feedback DSP)", "Condenser Large-Diaphragm Microphones with Gold Sputtering",
          "Line-Array Concert Sound Wavefront Dispersion", "Cochlear Multichannel Neural Implants"
        ]
      },
      {
        name: "Synthesis & Instrument Engineering",
        technologiesToResearch: [
          "Direct Digital Synthesis & Wavetable Oscillators", "Physical Modeling Sound Synthesis",
          "Anechoic Chamber Wedge Geometries"
        ]
      }
    ]
  },
  {
    letter: "V",
    id: "fashion-textile",
    name: "Fashion, Textile and Wearable Technologies",
    shortName: "Fashion & Textile",
    categoryTag: "Polymer Weaving & E-Textiles",
    description: "Ballistic aramid fibers, microporous waterproof membranes, electrospun nanofibers, and Jacquard punchcards.",
    longScope: "From historical spinning mules to Kevlar ballistic weaves, Gore-Tex PTFE expanded membranes, conductive silver yarns, and smart garments.",
    imageUrl: "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=1200&q=80",
    subdomains: [
      {
        name: "High-Performance Technical Textiles",
        technologiesToResearch: [
          "Poly-paraphenylene Terephthalamide (Kevlar) Ballistic Weaving", "Expanded Polytetrafluoroethylene (ePTFE Gore-Tex Membranes)",
          "Ultra-High Molecular Weight Polyethylene (Dyneema Fibers)", "Electrospun Antimicrobial Nanofiber Webs"
        ]
      },
      {
        name: "Smart Garments & Automation",
        technologiesToResearch: [
          "Conductive Silver-Coated Nylon E-Textiles", "Automated Computerized Jacquard Weaving Looms",
          "Seamless 3D Circular Knitting Machines"
        ]
      }
    ]
  },
  {
    letter: "W",
    id: "education-scientific",
    name: "Education and Scientific Research Technologies",
    shortName: "Education & Science",
    categoryTag: "Pedagogy & Instrumentation",
    description: "Particle accelerators, cryo-electron microscopy, virtual laboratory simulations, and laser interferometers.",
    longScope: "From Galileo's telescope to the Large Hadron Collider, LIGO gravitational wave interferometry, and interactive adaptive learning engines.",
    imageUrl: "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?auto=format&fit=crop&w=1200&q=80",
    subdomains: [
      {
        name: "Frontier Scientific Instruments",
        technologiesToResearch: [
          "Laser Interferometer Gravitational-Wave Observatory (LIGO)", "Cryogenic Electron Microscopy (Cryo-EM)",
          "Superconducting Radiofrequency Particle Accelerator Cavities", "Extreme Adaptive Optics for Giant Telescopes"
        ]
      },
      {
        name: "Educational Simulation & Pedagogy",
        technologiesToResearch: [
          "Haptic Virtual Surgical Dissection Simulators", "Interactive Cloud Jupyter Compute Laboratories",
          "Automated Formative Code Evaluation Pipelines"
        ]
      }
    ]
  },
  {
    letter: "X",
    id: "finance-commerce",
    name: "Finance, Business and Commerce Technologies",
    shortName: "Finance & Commerce",
    categoryTag: "FinTech & Transactional",
    description: "Unified Payments Interface, algorithmic high-frequency order books, biometric POS terminals, and cryptographic ledgers.",
    longScope: "From double-entry Venetian bookkeeping and pneumatic cash tubes to real-time microsecond matching engines and distributed consensus.",
    imageUrl: "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&w=1200&q=80",
    subdomains: [
      {
        name: "Payment Architecture & Settlement",
        technologiesToResearch: [
          "Unified Payments Interface (UPI Instant Interbank Protocol)", "EMV Contactless Dynamic Chip Cryptography",
          "Automated Teller Machine (ATM) Fraud Detection Sensors", "Point-of-Sale (POS) Optical NFC Terminals"
        ]
      },
      {
        name: "Trading Systems & Ledger Verification",
        technologiesToResearch: [
          "FPGA Low-Latency Exchange Order-Matching Engines", "Proof-of-Stake Distributed Consensus Protocols",
          "Automated Graph Database Anti-Money Laundering Detectors"
        ]
      }
    ]
  },
  {
    letter: "Y",
    id: "architecture-geography",
    name: "Architecture, Geography and Earth Sciences",
    shortName: "Architecture & Geosciences",
    categoryTag: "Spatial & Planetary",
    description: "Airborne LiDAR terrain modeling, synthetic aperture radar geodesy, broad-band seismographs, and building digital twins.",
    longScope: "Cartographic evolution from magnetic compass theodolites to satellite gravimetry (GRACE), tectonic interferometry, and BIM parametric design.",
    imageUrl: "https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=1200&q=80",
    subdomains: [
      {
        name: "Geodesy, LiDAR & Remote Sensing",
        technologiesToResearch: [
          "Airborne Topographic LiDAR Multi-Pulse Scanning", "Interferometric Synthetic Aperture Radar (InSAR Tectonic Mapping)",
          "Broadband Three-Component Seismometers", "Global Navigation Satellite Systems (GNSS Multi-Constellation RTK)"
        ]
      },
      {
        name: "Geospatial Information & Digital Twins",
        technologiesToResearch: [
          "Geographic Information Systems (GIS Spatial Vector/Raster Engine)",
          "City-Scale Parametric Digital Twin Environments", "3D Ground-Penetrating Radar (GPR Subsurface Tomography)"
        ]
      }
    ]
  },
  {
    letter: "Z",
    id: "overlooked-domains",
    name: "Additional and Overlooked Specialized Domains",
    shortName: "Overlooked & Specialized",
    categoryTag: "Niche & Professional",
    description: "Forensic mass spectrometers, watch escapements, dental lasers, veterinary ultrasound, and firefighting systems.",
    longScope: "Dedicated exploration of specialized fields often excluded from generic engineering compendiums: horology, forensic DNA phenotyping, deep-mine ventilation, and cultural heritage multi-spectral imaging.",
    imageUrl: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1200&q=80",
    subdomains: [
      {
        name: "Precision Horology & Watchmaking",
        technologiesToResearch: [
          "Co-Axial Mechanical Watch Escapements (George Daniels)", "Silicon Balance Springs with Paramagnetic Properties",
          "Tourbillon Gravity-Compensating Cages", "Atomic Cesium Fountain Clocks"
        ]
      },
      {
        name: "Forensic Science & Criminology",
        technologiesToResearch: [
          "Short Tandem Repeat (STR) Forensic DNA Profiling", "Gas Chromatography-Mass Spectrometry (GC-MS Arson & Toxicology)",
          "Automated Ballistic Identification Systems (ABIS Striation Matching)"
        ]
      },
      {
        name: "Dentistry & Specialized Healthcare",
        technologiesToResearch: [
          "Cone Beam Computed Tomography (CBCT Dental Implantology)", "Erbium Laser Hard-Tissue Dental Ablation",
          "CAD/CAM In-Office Ceramic Crown Milling"
        ]
      },
      {
        name: "Emergency Services & Disaster Response",
        technologiesToResearch: [
          "Hydraulic Rescue Spreaders and Cutters (Jaws of Life)", "Positive-Pressure Self-Contained Breathing Apparatus (SCBA)",
          "Thermal Acoustic Life-Detection Listening Sensors in Rubble"
        ]
      }
    ]
  }
];

