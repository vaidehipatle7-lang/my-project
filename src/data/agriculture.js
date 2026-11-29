export const districts = [
  { name: "Pune",       lat: 18.5204, lng: 73.8567, crops: ["Sugarcane","Wheat","Onion"],       soil: "Black Cotton",  rainfall: 722  },
  { name: "Nashik",     lat: 19.9975, lng: 73.7898, crops: ["Grapes","Onion","Tomato"],          soil: "Red Laterite",  rainfall: 680  },
  { name: "Nagpur",     lat: 21.1458, lng: 79.0882, crops: ["Orange","Cotton","Soybean"],        soil: "Black Cotton",  rainfall: 1034 },
  { name: "Aurangabad", lat: 19.8762, lng: 75.3433, crops: ["Cotton","Soybean","Jowar"],         soil: "Medium Black",  rainfall: 628  },
  { name: "Solapur",    lat: 17.6805, lng: 75.9064, crops: ["Sugarcane","Jowar","Pomegranate"],  soil: "Black Cotton",  rainfall: 543  },
  { name: "Kolhapur",   lat: 16.705,  lng: 74.2433, crops: ["Sugarcane","Soybean","Paddy"],      soil: "Laterite",      rainfall: 1200 },
  { name: "Amravati",   lat: 20.9374, lng: 77.7796, crops: ["Cotton","Soybean","Orange"],        soil: "Black Cotton",  rainfall: 876  },
  { name: "Latur",      lat: 18.4088, lng: 76.5604, crops: ["Soybean","Tur","Cotton"],           soil: "Deep Black",    rainfall: 601  },
  { name: "Nanded",     lat: 19.1383, lng: 77.3210, crops: ["Soybean","Jowar","Cotton"],         soil: "Medium Black",  rainfall: 852  },
  { name: "Satara",     lat: 17.6869, lng: 74.0183, crops: ["Sugarcane","Strawberry","Ginger"],  soil: "Laterite",      rainfall: 921  },
];

export const villages = {
  Pune:       ["Khed","Junnar","Maval","Mulshi","Velhe","Bhor","Indapur"],
  Nashik:     ["Igatpuri","Trimbakeshwar","Sinnar","Nandgaon","Malegaon","Baglan"],
  Nagpur:     ["Ramtek","Katol","Narkhed","Savner","Hingna","Butibori"],
  Aurangabad: ["Kannad","Vaijapur","Gangapur","Soygaon","Khuldabad","Paithan"],
  Solapur:    ["Barshi","Pandharpur","Mangalvedha","Mohol","Akkalkot","Sangola"],
  Kolhapur:   ["Panhala","Radhanagari","Kagal","Hatkanangle","Shirol","Karvir"],
  Amravati:   ["Achalpur","Daryapur","Anjangaon","Chandur Bazar","Warud","Morshi"],
  Latur:      ["Udgir","Ausa","Nilanga","Renapur","Chakur","Deoni"],
  Nanded:     ["Mudkhed","Biloli","Bhokar","Kinwat","Loha","Deglur"],
  Satara:     ["Mahabaleshwar","Patan","Wai","Khandala","Man","Phaltan"],
};

export const cropData = [
  { crop: "Sugarcane", area: 1050, production: 8200, yieldVal: 78   },
  { crop: "Cotton",    area: 1420, production: 2100, yieldVal: 14.8 },
  { crop: "Soybean",   area: 980,  production: 1320, yieldVal: 13.5 },
  { crop: "Onion",     area: 340,  production: 5600, yieldVal: 164  },
  { crop: "Jowar",     area: 760,  production: 980,  yieldVal: 12.9 },
  { crop: "Wheat",     area: 520,  production: 1560, yieldVal: 30   },
  { crop: "Grapes",    area: 120,  production: 2400, yieldVal: 200  },
  { crop: "Orange",    area: 280,  production: 1120, yieldVal: 40   },
];

export const fertilizerData = [
  { type: "Urea",    usage: 2400, cost: 270  },
  { type: "DAP",     usage: 1800, cost: 1350 },
  { type: "MOP",     usage: 960,  cost: 870  },
  { type: "NPK",     usage: 1240, cost: 1200 },
  { type: "SSP",     usage: 780,  cost: 380  },
  { type: "Organic", usage: 620,  cost: 150  },
];

export const soilData = [
  { type: "Black Cotton", percentage: 45 },
  { type: "Red Laterite", percentage: 22 },
  { type: "Medium Black", percentage: 18 },
  { type: "Laterite",     percentage: 10 },
  { type: "Sandy Loam",   percentage: 5  },
];

export const irrigationData = [
  { method: "Drip",      percentage: 32 },
  { method: "Sprinkler", percentage: 25 },
  { method: "Flood",     percentage: 28 },
  { method: "Canal",     percentage: 10 },
  { method: "Rain-fed",  percentage: 5  },
];

export const monthlyRainfall = [
  { month: "Jan", rainfall: 2   },
  { month: "Feb", rainfall: 1   },
  { month: "Mar", rainfall: 4   },
  { month: "Apr", rainfall: 12  },
  { month: "May", rainfall: 28  },
  { month: "Jun", rainfall: 168 },
  { month: "Jul", rainfall: 312 },
  { month: "Aug", rainfall: 298 },
  { month: "Sep", rainfall: 201 },
  { month: "Oct", rainfall: 82  },
  { month: "Nov", rainfall: 18  },
  { month: "Dec", rainfall: 5   },
];

export function predictYield(rainfall, fertilizer, area) {
  const rainfallFactor = Math.min(rainfall / 800, 1.4);
  const fertFactor     = Math.min(fertilizer / 200, 1.5);
  const baseYield      = 25; // quintals/hectare
  return Math.round(baseYield * rainfallFactor * fertFactor * area * 10) / 10;
}
