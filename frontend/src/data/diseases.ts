import { DiseaseInformation, Language } from "../types";

const diseasesEn: DiseaseInformation[] = [
  {
    id: "tomato-early-blight",
    name: "Tomato Early Blight",
    crop: "Tomato",
    overview:
      "A common fungal disease affecting tomato plants, typically appearing on older, lower leaves first and spreading upward under favorable conditions.",
    symptoms: [
      "Dark spots on older leaves",
      "Yellowing around affected areas",
      "Concentric ring patterns on leaf spots",
      "Leaf drop in severe cases",
    ],
    cause: [
      "Fungal infection associated with Alternaria species",
      "Prolonged leaf wetness and humidity",
      "Poor air circulation between plants",
    ],
    treatment: [
      "Remove severely affected leaves",
      "Maintain good airflow around plants",
      "Use appropriate disease-control treatment as advised locally",
    ],
    pesticide: ["Use locally approved fungicides according to agricultural guidance."],
    organicTreatment: [
      "Remove and dispose of infected plant material",
      "Maintain proper plant spacing and sanitation",
      "Apply neem-based sprays where locally recommended",
    ],
    prevention: [
      "Avoid prolonged leaf wetness",
      "Maintain field sanitation",
      "Inspect plants regularly",
      "Rotate crops each season",
    ],
    fertilizer: ["Maintain balanced plant nutrition with adequate potassium."],
    cropCare: [
      "Monitor plant health regularly",
      "Provide appropriate irrigation, avoiding overhead watering",
    ],
  },
  {
    id: "tomato-late-blight",
    name: "Tomato Late Blight",
    crop: "Tomato",
    overview:
      "A fast-spreading fungal-like disease that can severely damage tomato crops, especially in cool, moist conditions.",
    symptoms: [
      "Large irregular dark green to brown patches on leaves",
      "White fungal growth on leaf undersides in humid weather",
      "Rapid wilting of foliage",
    ],
    cause: [
      "Infection caused by Phytophthora infestans",
      "Cool, wet weather conditions",
    ],
    treatment: [
      "Remove and destroy infected plants promptly",
      "Improve field drainage and spacing",
      "Apply recommended fungicide treatment early",
    ],
    pesticide: ["Consult local agricultural extension for approved fungicides."],
    organicTreatment: [
      "Copper-based organic sprays where locally approved",
      "Remove infected debris from the field",
    ],
    prevention: [
      "Use resistant varieties where available",
      "Avoid overhead irrigation",
      "Ensure good field ventilation",
    ],
    fertilizer: ["Avoid excess nitrogen which encourages soft, susceptible growth."],
    cropCare: ["Inspect plants daily during humid seasons", "Stake plants for airflow"],
  },
  {
    id: "potato-late-blight",
    name: "Potato Late Blight",
    crop: "Potato",
    overview:
      "A destructive disease of potato foliage and tubers, historically responsible for major crop losses in humid regions.",
    symptoms: [
      "Water-soaked lesions on leaves",
      "Brown-black patches spreading quickly",
      "Foul odor from infected tubers",
    ],
    cause: ["Phytophthora infestans infection", "Cool and humid weather"],
    treatment: [
      "Remove affected foliage",
      "Apply recommended fungicide promptly",
      "Harvest healthy tubers carefully to avoid spread",
    ],
    pesticide: ["Use locally approved fungicides suited for potato late blight."],
    organicTreatment: ["Copper-based treatments where approved", "Improve field drainage"],
    prevention: [
      "Use certified disease-free seed potatoes",
      "Avoid dense planting",
      "Practice crop rotation",
    ],
    fertilizer: ["Maintain balanced nutrition; avoid excess nitrogen."],
    cropCare: ["Monitor fields closely during wet seasons", "Hill soil around plants properly"],
  },
  {
    id: "corn-common-rust",
    name: "Corn Common Rust",
    crop: "Corn",
    overview:
      "A fungal disease affecting maize leaves, generally more of a cosmetic and mild yield concern unless severe.",
    symptoms: [
      "Small reddish-brown pustules on leaves",
      "Pustules on both leaf surfaces",
      "Yellowing of surrounding tissue in severe cases",
    ],
    cause: ["Puccinia sorghi fungal infection", "Moderate temperatures with high humidity"],
    treatment: [
      "Apply fungicide if infection is severe",
      "Remove heavily infected leaves where practical",
    ],
    pesticide: ["Consult local guidance for approved fungicides for maize rust."],
    organicTreatment: ["Maintain field sanitation", "Encourage airflow through proper spacing"],
    prevention: [
      "Plant resistant hybrid varieties",
      "Avoid excessive plant density",
      "Rotate crops where feasible",
    ],
    fertilizer: ["Maintain balanced nitrogen and potassium levels."],
    cropCare: ["Scout fields regularly during the growing season"],
  },
  {
    id: "apple-scab",
    name: "Apple Scab",
    crop: "Apple",
    overview:
      "A widespread fungal disease of apple trees affecting leaves and fruit, reducing fruit quality and yield.",
    symptoms: [
      "Olive-green to black spots on leaves",
      "Scabby, corky lesions on fruit",
      "Premature leaf drop",
    ],
    cause: ["Venturia inaequalis fungal infection", "Wet spring weather"],
    treatment: [
      "Apply fungicide sprays at recommended intervals",
      "Remove fallen infected leaves in autumn",
    ],
    pesticide: ["Use orchard-approved fungicides according to local guidance."],
    organicTreatment: ["Sulfur-based organic sprays where approved", "Rake and destroy fallen leaves"],
    prevention: [
      "Choose scab-resistant apple varieties",
      "Prune trees for better air circulation",
      "Avoid overhead irrigation",
    ],
    fertilizer: ["Maintain balanced orchard nutrition program."],
    cropCare: ["Prune annually", "Monitor during wet spring conditions"],
  },
  {
    id: "apple-black-rot",
    name: "Apple Black Rot",
    crop: "Apple",
    overview:
      "A fungal disease of apple that causes frogeye leaf spots, fruit rot and cankers on branches; it survives in dead wood and mummified fruit.",
    symptoms: [
      "Brown leaf spots with purple borders (frogeye spots)",
      "Fruit rots brown, then turns black and shrivels",
      "Sunken, cracked cankers on limbs and branches",
    ],
    cause: [
      "Fungal infection caused by Botryosphaeria obtusa",
      "Spreads in warm, wet weather from cankers and mummified fruit",
    ],
    treatment: [
      "Prune out dead wood and cankers in dry weather and destroy them",
      "Remove severely affected leaves and fallen debris",
      "Maintain good airflow around plants",
    ],
    pesticide: ["Use locally approved fungicides according to agricultural guidance."],
    organicTreatment: [
      "Remove and dispose of infected plant material",
      "Maintain proper spacing and field sanitation",
    ],
    prevention: [
      "Keep trees vigorous and avoid wounding the bark",
      "Avoid prolonged leaf wetness",
      "Maintain field sanitation",
    ],
    fertilizer: ["Maintain balanced plant nutrition and avoid excess nitrogen."],
    cropCare: [
      "Monitor plant health regularly",
      "Water at the base and avoid wetting leaves",
    ],
  },
  {
    id: "apple-cedar-apple-rust",
    name: "Cedar Apple Rust",
    crop: "Apple",
    overview:
      "A fungal rust that needs both apple and juniper (red cedar) trees to complete its life cycle, causing bright orange spots on apple leaves.",
    symptoms: [
      "Bright yellow-orange spots on the upper leaf surface",
      "Small tube-like projections on the underside of the spots",
      "Premature leaf drop; fruit may also be spotted or deformed",
    ],
    cause: [
      "Fungal infection caused by Gymnosporangium juniperi-virginianae",
      "Spreads by spores between nearby juniper or red cedar trees and apple trees",
    ],
    treatment: [
      "Use a protectant fungicide in early spring as advised locally",
      "Remove severely affected leaves and fallen debris",
      "Maintain good airflow around plants",
    ],
    pesticide: ["Use locally approved fungicides according to agricultural guidance."],
    organicTreatment: [
      "Remove and dispose of infected plant material",
      "Maintain proper spacing and field sanitation",
    ],
    prevention: [
      "Choose rust-resistant varieties and remove nearby juniper where practical",
      "Avoid prolonged leaf wetness",
      "Maintain field sanitation",
    ],
    fertilizer: ["Maintain balanced plant nutrition and avoid excess nitrogen."],
    cropCare: [
      "Monitor plant health regularly",
      "Water at the base and avoid wetting leaves",
    ],
  },
  {
    id: "bell-pepper-bacterial-spot",
    name: "Bell Pepper Bacterial Spot",
    crop: "Bell Pepper",
    overview:
      "A bacterial disease of pepper that causes water-soaked leaf spots and scabby fruit spots, spreading quickly in warm, wet weather.",
    symptoms: [
      "Small water-soaked spots on leaves that turn brown with yellow halos",
      "Spots may merge into large dead patches",
      "Raised, scab-like spots on the fruit",
    ],
    cause: [
      "Bacterial infection caused by Xanthomonas species",
      "Spreads by rain splash, infected seed and contaminated tools",
    ],
    treatment: [
      "Remove and destroy infected plant parts promptly",
      "Avoid working among wet plants to limit spread",
      "Disinfect tools between plants",
    ],
    pesticide: ["Use locally approved copper-based bactericides according to agricultural guidance."],
    organicTreatment: [
      "Remove infected plant debris and sanitize tools",
      "Use copper-based products where locally approved",
    ],
    prevention: [
      "Use certified disease-free or treated seed",
      "Use clean, disease-free planting material",
      "Avoid overhead irrigation",
    ],
    fertilizer: ["Maintain balanced plant nutrition and avoid excess nitrogen."],
    cropCare: [
      "Monitor plant health regularly",
      "Keep leaves as dry as possible",
    ],
  },
  {
    id: "cherry-powdery-mildew",
    name: "Cherry Powdery Mildew",
    crop: "Cherry",
    overview:
      "A fungal disease that coats young cherry leaves and shoots with white powder, causing curling and early leaf drop.",
    symptoms: [
      "White powdery patches on young leaves and shoots",
      "Leaves curl upward, twist and turn dull or reddish",
      "Severe infection stunts shoots and causes early leaf drop",
    ],
    cause: [
      "Fungal infection caused by Podosphaera clandestina",
      "Favored by warm days, cool nights and poor airflow",
    ],
    treatment: [
      "Remove and destroy infected shoots and leaves",
      "Remove severely affected leaves and fallen debris",
      "Maintain good airflow around plants",
    ],
    pesticide: ["Use locally approved fungicides according to agricultural guidance."],
    organicTreatment: [
      "Remove and dispose of infected plant material",
      "Maintain proper spacing and field sanitation",
    ],
    prevention: [
      "Plant resistant varieties where available and prune for airflow",
      "Avoid prolonged leaf wetness",
      "Maintain field sanitation",
    ],
    fertilizer: ["Maintain balanced plant nutrition and avoid excess nitrogen."],
    cropCare: [
      "Monitor plant health regularly",
      "Water at the base and avoid wetting leaves",
    ],
  },
  {
    id: "corn-cercospora-leaf-spot",
    name: "Corn Cercospora Leaf Spot",
    crop: "Corn",
    overview:
      "A fungal leaf disease of corn (gray leaf spot) that makes rectangular gray-tan lesions and can blight the canopy in humid weather.",
    symptoms: [
      "Small tan to gray rectangular lesions along the leaf veins",
      "Lesions lengthen and merge in humid weather",
      "Lower leaves are affected first, then the infection moves upward",
    ],
    cause: [
      "Fungal infection caused by Cercospora zeae-maydis",
      "Survives in corn residue and spreads in warm, humid weather",
    ],
    treatment: [
      "Use a fungicide only if lesions reach the upper leaves, as locally advised",
      "Remove severely affected leaves and fallen debris",
      "Maintain good airflow around plants",
    ],
    pesticide: ["Use locally approved fungicides according to agricultural guidance."],
    organicTreatment: [
      "Remove and dispose of infected plant material",
      "Maintain proper spacing and field sanitation",
    ],
    prevention: [
      "Plant tolerant hybrids and rotate away from corn",
      "Avoid prolonged leaf wetness",
      "Maintain field sanitation",
    ],
    fertilizer: ["Maintain balanced plant nutrition and avoid excess nitrogen."],
    cropCare: [
      "Monitor plant health regularly",
      "Water at the base and avoid wetting leaves",
    ],
  },
  {
    id: "corn-northern-leaf-blight",
    name: "Corn Northern Leaf Blight",
    crop: "Corn",
    overview:
      "A fungal disease of corn that forms long, cigar-shaped gray-green lesions on the leaves and can reduce yield in cool, humid weather.",
    symptoms: [
      "Long, elliptical gray-green to tan lesions on the leaves",
      "Lesions start on lower leaves and move upward",
      "Dark spore growth may appear on lesions in humid weather",
    ],
    cause: [
      "Fungal infection caused by Exserohilum turcicum",
      "Survives in corn residue and spreads by wind and rain",
    ],
    treatment: [
      "Use a fungicide at early onset if upper leaves are threatened, as locally advised",
      "Remove severely affected leaves and fallen debris",
      "Maintain good airflow around plants",
    ],
    pesticide: ["Use locally approved fungicides according to agricultural guidance."],
    organicTreatment: [
      "Remove and dispose of infected plant material",
      "Maintain proper spacing and field sanitation",
    ],
    prevention: [
      "Choose resistant or tolerant hybrids and rotate crops",
      "Avoid prolonged leaf wetness",
      "Maintain field sanitation",
    ],
    fertilizer: ["Maintain balanced plant nutrition and avoid excess nitrogen."],
    cropCare: [
      "Monitor plant health regularly",
      "Water at the base and avoid wetting leaves",
    ],
  },
  {
    id: "grape-black-rot",
    name: "Grape Black Rot",
    crop: "Grape",
    overview:
      "A fungal disease of grape that causes leaf spots and turns berries into hard black mummies, spreading in warm, wet weather.",
    symptoms: [
      "Tan to brown leaf spots with a dark border and tiny black dots",
      "Berries develop a brown spot, then shrivel into hard black mummies",
      "Lesions can also appear on shoots and tendrils",
    ],
    cause: [
      "Fungal infection caused by Guignardia bidwellii",
      "Overwinters in mummified berries and canes, spreading by rain splash",
    ],
    treatment: [
      "Remove and destroy mummified berries and infected canes",
      "Remove severely affected leaves and fallen debris",
      "Maintain good airflow around plants",
    ],
    pesticide: ["Use locally approved fungicides according to agricultural guidance."],
    organicTreatment: [
      "Remove and dispose of infected plant material",
      "Maintain proper spacing and field sanitation",
    ],
    prevention: [
      "Remove all mummified berries in winter and prune for airflow",
      "Avoid prolonged leaf wetness",
      "Maintain field sanitation",
    ],
    fertilizer: ["Maintain balanced plant nutrition and avoid excess nitrogen."],
    cropCare: [
      "Monitor plant health regularly",
      "Water at the base and avoid wetting leaves",
    ],
  },
  {
    id: "grape-esca-black-measles",
    name: "Grape Esca (Black Measles)",
    crop: "Grape",
    overview:
      "A trunk disease of grape caused by wood-rot fungi, showing tiger-stripe leaves and spotted berries; infected vines slowly decline.",
    symptoms: [
      "Tiger-stripe pattern: yellow or red-brown bands between green veins",
      "Dark spots on berries; berries may crack or dry",
      "Dark, decayed wood visible in a trunk cross-section",
    ],
    cause: [
      "Complex of wood-rot fungi entering through pruning wounds",
      "Spreads slowly inside the vine over several years",
    ],
    treatment: [
      "There is no reliable cure; cut out and destroy infected wood in dry weather",
      "Remove severely affected leaves and fallen debris",
      "Maintain good airflow around plants",
    ],
    pesticide: ["Use locally approved fungicides according to agricultural guidance."],
    organicTreatment: [
      "Remove and dispose of infected plant material",
      "Maintain proper spacing and field sanitation",
    ],
    prevention: [
      "Use clean planting material and prune only in dry weather",
      "Avoid prolonged leaf wetness",
      "Maintain field sanitation",
    ],
    fertilizer: ["Maintain balanced plant nutrition and avoid excess nitrogen."],
    cropCare: [
      "Monitor plant health regularly",
      "Water at the base and avoid wetting leaves",
    ],
  },
  {
    id: "grape-leaf-blight",
    name: "Grape Leaf Blight",
    crop: "Grape",
    overview:
      "A fungal leaf disease of grape that forms dark-brown spots, dries the leaves and causes early leaf fall in warm, humid weather.",
    symptoms: [
      "Angular to irregular dark-brown spots, often with a yellow edge",
      "Spots merge and leaves dry up and fall early",
      "Heavy leaf loss weakens vines and lowers fruit quality",
    ],
    cause: [
      "Fungal infection caused by Pseudocercospora vitis",
      "Spreads by splashed spores in warm, humid, wet weather",
    ],
    treatment: [
      "Remove and destroy infected leaves and fallen debris",
      "Remove severely affected leaves and fallen debris",
      "Maintain good airflow around plants",
    ],
    pesticide: ["Use locally approved fungicides according to agricultural guidance."],
    organicTreatment: [
      "Remove and dispose of infected plant material",
      "Maintain proper spacing and field sanitation",
    ],
    prevention: [
      "Prune and train vines for good airflow",
      "Avoid prolonged leaf wetness",
      "Maintain field sanitation",
    ],
    fertilizer: ["Maintain balanced plant nutrition and avoid excess nitrogen."],
    cropCare: [
      "Monitor plant health regularly",
      "Water at the base and avoid wetting leaves",
    ],
  },
  {
    id: "peach-bacterial-spot",
    name: "Peach Bacterial Spot",
    crop: "Peach",
    overview:
      "A bacterial disease of peach that causes angular leaf spots, early leaf drop and sunken spots on fruit, spreading in wet, windy weather.",
    symptoms: [
      "Small angular water-soaked spots on leaves that turn purple-brown",
      "Heavy infection yellows leaves and causes early leaf drop",
      "Sunken dark spots, pitting or cracking on fruit",
    ],
    cause: [
      "Bacterial infection caused by Xanthomonas arboricola pv. pruni",
      "Overwinters in twig cankers and spreads by wind-driven rain",
    ],
    treatment: [
      "Prune out infected twigs in dry weather and destroy them",
      "Avoid working among wet plants to limit spread",
      "Disinfect tools between plants",
    ],
    pesticide: ["Use locally approved copper-based bactericides according to agricultural guidance."],
    organicTreatment: [
      "Remove infected plant debris and sanitize tools",
      "Use copper-based products where locally approved",
    ],
    prevention: [
      "Plant tolerant varieties where available",
      "Use clean, disease-free planting material",
      "Avoid overhead irrigation",
    ],
    fertilizer: ["Maintain balanced plant nutrition and avoid excess nitrogen."],
    cropCare: [
      "Monitor plant health regularly",
      "Keep leaves as dry as possible",
    ],
  },
  {
    id: "potato-early-blight",
    name: "Potato Early Blight",
    crop: "Potato",
    overview:
      "A common fungal disease of potato that forms dark, ring-patterned spots on older leaves and can reduce tuber yield.",
    symptoms: [
      "Dark brown circular spots with concentric rings",
      "Lesions first appear on older, lower leaves",
      "Yellow halo surrounding the lesions",
    ],
    cause: [
      "Fungal infection caused by Alternaria solani",
      "Favored by warm weather, leaf wetness and stressed plants",
    ],
    treatment: [
      "Use a fungicide at the first sign of disease, as locally advised",
      "Remove severely affected leaves and fallen debris",
      "Maintain good airflow around plants",
    ],
    pesticide: ["Use locally approved fungicides according to agricultural guidance."],
    organicTreatment: [
      "Remove and dispose of infected plant material",
      "Maintain proper spacing and field sanitation",
    ],
    prevention: [
      "Plant certified seed tubers and rotate crops",
      "Avoid prolonged leaf wetness",
      "Maintain field sanitation",
    ],
    fertilizer: ["Maintain balanced plant nutrition and avoid excess nitrogen."],
    cropCare: [
      "Monitor plant health regularly",
      "Water at the base and avoid wetting leaves",
    ],
  },
  {
    id: "strawberry-leaf-scorch",
    name: "Strawberry Leaf Scorch",
    crop: "Strawberry",
    overview:
      "A fungal disease of strawberry that causes purple spots, scorched-looking leaves and weaker plants in warm, wet weather.",
    symptoms: [
      "Many small purple spots on the upper leaf surface",
      "Spots merge and leaves look scorched, dry and may curl",
      "Severe infection weakens plants and lowers yield",
    ],
    cause: [
      "Fungal infection caused by Diplocarpon earlianum",
      "Survives on old infected leaves and spreads by splashed spores",
    ],
    treatment: [
      "Remove and destroy infected leaves and renovate beds after harvest",
      "Remove severely affected leaves and fallen debris",
      "Maintain good airflow around plants",
    ],
    pesticide: ["Use locally approved fungicides according to agricultural guidance."],
    organicTreatment: [
      "Remove and dispose of infected plant material",
      "Maintain proper spacing and field sanitation",
    ],
    prevention: [
      "Plant resistant varieties and certified disease-free plants",
      "Avoid prolonged leaf wetness",
      "Maintain field sanitation",
    ],
    fertilizer: ["Maintain balanced plant nutrition and avoid excess nitrogen."],
    cropCare: [
      "Monitor plant health regularly",
      "Water at the base and avoid wetting leaves",
    ],
  },
  {
    id: "tomato-bacterial-spot",
    name: "Tomato Bacterial Spot",
    crop: "Tomato",
    overview:
      "A bacterial disease of tomato that causes dark, water-soaked spots on leaves and scabby spots on fruit, spreading by wind-driven rain.",
    symptoms: [
      "Small, water-soaked, circular spots on leaves, stems and fruit",
      "Spots turn dark brown to black with yellow borders",
      "Fruit spots are raised and scabby",
    ],
    cause: [
      "Bacterial infection caused by Xanthomonas species",
      "Spreads by wind-driven rain, contaminated seed, transplants and tools",
    ],
    treatment: [
      "Remove infected leaves and plants, and use a copper-based product as locally advised",
      "Avoid working among wet plants to limit spread",
      "Disinfect tools between plants",
    ],
    pesticide: ["Use locally approved copper-based bactericides according to agricultural guidance."],
    organicTreatment: [
      "Remove infected plant debris and sanitize tools",
      "Use copper-based products where locally approved",
    ],
    prevention: [
      "Use disease-free, certified seed and healthy transplants",
      "Use clean, disease-free planting material",
      "Avoid overhead irrigation",
    ],
    fertilizer: ["Maintain balanced plant nutrition and avoid excess nitrogen."],
    cropCare: [
      "Monitor plant health regularly",
      "Keep leaves as dry as possible",
    ],
  },
  {
    id: "tomato-septoria-leaf-spot",
    name: "Tomato Septoria Leaf Spot",
    crop: "Tomato",
    overview:
      "A fungal disease of tomato that forms many small spots with dark borders on lower leaves and can strip the plant of leaves in wet weather.",
    symptoms: [
      "Many small circular spots with dark brown borders and light gray centers",
      "Tiny black dots visible in the center of the spots",
      "Starts on lower leaves and progresses upward",
    ],
    cause: [
      "Fungal infection caused by Septoria lycopersici",
      "Thrives in warm, wet, humid conditions",
    ],
    treatment: [
      "Remove infected leaves at the first sign",
      "Remove severely affected leaves and fallen debris",
      "Maintain good airflow around plants",
    ],
    pesticide: ["Use locally approved fungicides according to agricultural guidance."],
    organicTreatment: [
      "Remove and dispose of infected plant material",
      "Maintain proper spacing and field sanitation",
    ],
    prevention: [
      "Avoid overhead irrigation and rotate crops",
      "Avoid prolonged leaf wetness",
      "Maintain field sanitation",
    ],
    fertilizer: ["Maintain balanced plant nutrition and avoid excess nitrogen."],
    cropCare: [
      "Monitor plant health regularly",
      "Water at the base and avoid wetting leaves",
    ],
  },
  {
    id: "tomato-yellow-leaf-curl-virus",
    name: "Tomato Yellow Leaf Curl Virus",
    crop: "Tomato",
    overview:
      "A viral disease of tomato spread by whiteflies that curls and yellows the leaves and stunts the plant; infected plants cannot be cured.",
    symptoms: [
      "Upward curling and cupping of leaves",
      "Yellowing of leaf edges and areas between the veins",
      "Stunted plants with small, deformed leaflets",
    ],
    cause: [
      "Tomato yellow leaf curl virus (TYLCV)",
      "Spread from plant to plant by whiteflies",
    ],
    treatment: [
      "There is no cure; remove and destroy infected plants",
      "Control whiteflies using locally recommended methods",
    ],
    pesticide: ["Use locally recommended insecticides against whiteflies according to agricultural guidance."],
    organicTreatment: [
      "Use yellow sticky traps and reflective mulch",
      "Apply neem-based sprays against whiteflies where locally recommended",
    ],
    prevention: [
      "Plant resistant or tolerant varieties",
      "Use insect-proof nets in nurseries",
      "Remove weeds that host whiteflies",
    ],
    fertilizer: ["Maintain balanced plant nutrition to keep plants vigorous."],
    cropCare: [
      "Check the underside of leaves for whiteflies every week",
      "Remove infected plants early to protect healthy ones",
    ],
  },
  {
    id: "apple-healthy",
    name: "Healthy Apple",
    crop: "Apple",
    overview:
      "The Apple leaf looks healthy, with no visible signs of disease. Keep inspecting plants regularly.",
    symptoms: ["No visible disease symptoms"],
    cause: ["No disease detected"],
    treatment: ["No treatment needed"],
    pesticide: ["No pesticide needed"],
    organicTreatment: ["Continue good sanitation and spacing practices"],
    prevention: [
      "Inspect plants regularly",
      "Maintain field sanitation",
      "Provide balanced nutrition and proper irrigation",
    ],
    fertilizer: ["Maintain balanced plant nutrition."],
    cropCare: [
      "Continue regular monitoring",
      "Keep leaves dry and well ventilated where possible",
    ],
  },
  {
    id: "bell-pepper-healthy",
    name: "Healthy Bell Pepper",
    crop: "Bell Pepper",
    overview:
      "The Bell Pepper leaf looks healthy, with no visible signs of disease. Keep inspecting plants regularly.",
    symptoms: ["No visible disease symptoms"],
    cause: ["No disease detected"],
    treatment: ["No treatment needed"],
    pesticide: ["No pesticide needed"],
    organicTreatment: ["Continue good sanitation and spacing practices"],
    prevention: [
      "Inspect plants regularly",
      "Maintain field sanitation",
      "Provide balanced nutrition and proper irrigation",
    ],
    fertilizer: ["Maintain balanced plant nutrition."],
    cropCare: [
      "Continue regular monitoring",
      "Keep leaves dry and well ventilated where possible",
    ],
  },
  {
    id: "cherry-healthy",
    name: "Healthy Cherry",
    crop: "Cherry",
    overview:
      "The Cherry leaf looks healthy, with no visible signs of disease. Keep inspecting plants regularly.",
    symptoms: ["No visible disease symptoms"],
    cause: ["No disease detected"],
    treatment: ["No treatment needed"],
    pesticide: ["No pesticide needed"],
    organicTreatment: ["Continue good sanitation and spacing practices"],
    prevention: [
      "Inspect plants regularly",
      "Maintain field sanitation",
      "Provide balanced nutrition and proper irrigation",
    ],
    fertilizer: ["Maintain balanced plant nutrition."],
    cropCare: [
      "Continue regular monitoring",
      "Keep leaves dry and well ventilated where possible",
    ],
  },
  {
    id: "corn-healthy",
    name: "Healthy Corn",
    crop: "Corn",
    overview:
      "The Corn leaf looks healthy, with no visible signs of disease. Keep inspecting plants regularly.",
    symptoms: ["No visible disease symptoms"],
    cause: ["No disease detected"],
    treatment: ["No treatment needed"],
    pesticide: ["No pesticide needed"],
    organicTreatment: ["Continue good sanitation and spacing practices"],
    prevention: [
      "Inspect plants regularly",
      "Maintain field sanitation",
      "Provide balanced nutrition and proper irrigation",
    ],
    fertilizer: ["Maintain balanced plant nutrition."],
    cropCare: [
      "Continue regular monitoring",
      "Keep leaves dry and well ventilated where possible",
    ],
  },
  {
    id: "grape-healthy",
    name: "Healthy Grape",
    crop: "Grape",
    overview:
      "The Grape leaf looks healthy, with no visible signs of disease. Keep inspecting plants regularly.",
    symptoms: ["No visible disease symptoms"],
    cause: ["No disease detected"],
    treatment: ["No treatment needed"],
    pesticide: ["No pesticide needed"],
    organicTreatment: ["Continue good sanitation and spacing practices"],
    prevention: [
      "Inspect plants regularly",
      "Maintain field sanitation",
      "Provide balanced nutrition and proper irrigation",
    ],
    fertilizer: ["Maintain balanced plant nutrition."],
    cropCare: [
      "Continue regular monitoring",
      "Keep leaves dry and well ventilated where possible",
    ],
  },
  {
    id: "peach-healthy",
    name: "Healthy Peach",
    crop: "Peach",
    overview:
      "The Peach leaf looks healthy, with no visible signs of disease. Keep inspecting plants regularly.",
    symptoms: ["No visible disease symptoms"],
    cause: ["No disease detected"],
    treatment: ["No treatment needed"],
    pesticide: ["No pesticide needed"],
    organicTreatment: ["Continue good sanitation and spacing practices"],
    prevention: [
      "Inspect plants regularly",
      "Maintain field sanitation",
      "Provide balanced nutrition and proper irrigation",
    ],
    fertilizer: ["Maintain balanced plant nutrition."],
    cropCare: [
      "Continue regular monitoring",
      "Keep leaves dry and well ventilated where possible",
    ],
  },
  {
    id: "potato-healthy",
    name: "Healthy Potato",
    crop: "Potato",
    overview:
      "The Potato leaf looks healthy, with no visible signs of disease. Keep inspecting plants regularly.",
    symptoms: ["No visible disease symptoms"],
    cause: ["No disease detected"],
    treatment: ["No treatment needed"],
    pesticide: ["No pesticide needed"],
    organicTreatment: ["Continue good sanitation and spacing practices"],
    prevention: [
      "Inspect plants regularly",
      "Maintain field sanitation",
      "Provide balanced nutrition and proper irrigation",
    ],
    fertilizer: ["Maintain balanced plant nutrition."],
    cropCare: [
      "Continue regular monitoring",
      "Keep leaves dry and well ventilated where possible",
    ],
  },
  {
    id: "strawberry-healthy",
    name: "Healthy Strawberry",
    crop: "Strawberry",
    overview:
      "The Strawberry leaf looks healthy, with no visible signs of disease. Keep inspecting plants regularly.",
    symptoms: ["No visible disease symptoms"],
    cause: ["No disease detected"],
    treatment: ["No treatment needed"],
    pesticide: ["No pesticide needed"],
    organicTreatment: ["Continue good sanitation and spacing practices"],
    prevention: [
      "Inspect plants regularly",
      "Maintain field sanitation",
      "Provide balanced nutrition and proper irrigation",
    ],
    fertilizer: ["Maintain balanced plant nutrition."],
    cropCare: [
      "Continue regular monitoring",
      "Keep leaves dry and well ventilated where possible",
    ],
  },
  {
    id: "tomato-healthy",
    name: "Healthy Tomato",
    crop: "Tomato",
    overview:
      "The Tomato leaf looks healthy, with no visible signs of disease. Keep inspecting plants regularly.",
    symptoms: ["No visible disease symptoms"],
    cause: ["No disease detected"],
    treatment: ["No treatment needed"],
    pesticide: ["No pesticide needed"],
    organicTreatment: ["Continue good sanitation and spacing practices"],
    prevention: [
      "Inspect plants regularly",
      "Maintain field sanitation",
      "Provide balanced nutrition and proper irrigation",
    ],
    fertilizer: ["Maintain balanced plant nutrition."],
    cropCare: [
      "Continue regular monitoring",
      "Keep leaves dry and well ventilated where possible",
    ],
  },
];

const diseasesNe: DiseaseInformation[] = [
  {
    id: "tomato-early-blight",
    name: "Tomato Early Blight",
    crop: "टमाटर",
    overview:
      "टमाटरका बोटमा देखिने सामान्य फफूंदीजन्य रोग, जुन प्रायः पुराना, तल्ला पातहरूमा पहिले देखिन्छ र अनुकूल अवस्थामा माथितिर फैलिन्छ।",
    symptoms: [
      "पुराना पातहरूमा गाढा दागहरू",
      "प्रभावित क्षेत्रको वरिपरि पहेंलोपन",
      "पातका दागहरूमा वृत्ताकार तह",
      "गम्भीर अवस्थामा पात झर्ने",
    ],
    cause: [
      "Alternaria प्रजातिसँग सम्बन्धित फफूंदी संक्रमण",
      "पातमा लामो समयसम्म चिस्यान र उच्च आर्द्रता",
      "बोटहरू बीच हावा आवतजावतको कमी",
    ],
    treatment: [
      "गम्भीर रूपमा प्रभावित पातहरू हटाउनुहोस्",
      "बोटहरू वरिपरि राम्रो हावा आवतजावत कायम राख्नुहोस्",
      "स्थानीय सल्लाह अनुसार उपयुक्त रोग नियन्त्रण उपचार प्रयोग गर्नुहोस्",
    ],
    pesticide: ["कृषि मार्गदर्शन अनुसार स्थानीय रूपमा स्वीकृत फफूंदीनाशक प्रयोग गर्नुहोस्।"],
    organicTreatment: [
      "संक्रमित बिरुवाका भागहरू हटाई नष्ट गर्नुहोस्",
      "उचित दूरी र सरसफाइ कायम राख्नुहोस्",
      "स्थानीय रूपमा सिफारिस गरिएमा नीम आधारित स्प्रे प्रयोग गर्नुहोस्",
    ],
    prevention: [
      "पातमा लामो समय चिस्यान नराख्नुहोस्",
      "खेतबारीको सरसफाइ कायम राख्नुहोस्",
      "बोटहरू नियमित रूपमा निरीक्षण गर्नुहोस्",
      "हरेक सिजनमा बाली फेरबदल गर्नुहोस्",
    ],
    fertilizer: ["पर्याप्त पोटासियमसहित सन्तुलित बिरुवा पोषण कायम राख्नुहोस्।"],
    cropCare: [
      "बोटको स्वास्थ्य नियमित रूपमा निगरानी गर्नुहोस्",
      "माथिबाट पानी नहालीकन उपयुक्त सिंचाइ गर्नुहोस्",
    ],
  },
  {
    id: "tomato-late-blight",
    name: "Tomato Late Blight",
    crop: "टमाटर",
    overview:
      "चाँडै फैलिने फफूंदी जस्तै रोग जसले चिसो र आर्द्र मौसममा टमाटरको बालीलाई गम्भीर क्षति पुर्‍याउन सक्छ।",
    symptoms: [
      "पातमा ठूला अनियमित गाढा हरियोदेखि खैरो दागहरू",
      "आर्द्र मौसममा पातको तल्लो भागमा सेतो फफूंदी वृद्धि",
      "पातहरू छिटो ओइलाउने",
    ],
    cause: [
      "Phytophthora infestans बाट हुने संक्रमण",
      "चिसो, आर्द्र मौसमी अवस्था",
    ],
    treatment: [
      "संक्रमित बोटहरू तुरुन्तै हटाई नष्ट गर्नुहोस्",
      "खेतको जलनिकास र दूरी सुधार गर्नुहोस्",
      "सिफारिस गरिएको फफूंदीनाशक उपचार समयमै लगाउनुहोस्",
    ],
    pesticide: ["स्वीकृत फफूंदीनाशकको लागि स्थानीय कृषि कार्यालयसँग सल्लाह लिनुहोस्।"],
    organicTreatment: [
      "स्थानीय रूपमा स्वीकृत भएमा तामा आधारित जैविक स्प्रे",
      "खेतबाट संक्रमित फोहोर हटाउनुहोस्",
    ],
    prevention: [
      "उपलब्ध भएमा प्रतिरोधी जातहरू प्रयोग गर्नुहोस्",
      "माथिबाट सिंचाइ नगर्नुहोस्",
      "खेतमा राम्रो हावा आवतजावत सुनिश्चित गर्नुहोस्",
    ],
    fertilizer: ["नरम र संक्रमणयोग्य वृद्धि बढाउने अत्यधिक नाइट्रोजन नराख्नुहोस्।"],
    cropCare: ["आर्द्र सिजनमा दैनिक बोट निरीक्षण गर्नुहोस्", "हावा आवतजावतको लागि बोटलाई सहारा दिनुहोस्"],
  },
  {
    id: "potato-late-blight",
    name: "Potato Late Blight",
    crop: "आलु",
    overview:
      "आलुका पात र गेडाहरूलाई हानि पुर्‍याउने विनाशकारी रोग, जसले आर्द्र क्षेत्रहरूमा ऐतिहासिक रूपमा ठूलो बाली नोक्सानी गराएको छ।",
    symptoms: [
      "पातमा पानी सोसिएका दागहरू",
      "छिटो फैलिने खैरो-कालो दागहरू",
      "संक्रमित गेडाबाट दुर्गन्ध",
    ],
    cause: ["Phytophthora infestans संक्रमण", "चिसो र आर्द्र मौसम"],
    treatment: [
      "प्रभावित पातहरू हटाउनुहोस्",
      "सिफारिस गरिएको फफूंदीनाशक समयमै लगाउनुहोस्",
      "फैलावट रोक्न स्वस्थ गेडाहरू सावधानीपूर्वक भित्र्याउनुहोस्",
    ],
    pesticide: ["आलुको लेट ब्लाइटको लागि स्थानीय रूपमा स्वीकृत फफूंदीनाशक प्रयोग गर्नुहोस्।"],
    organicTreatment: ["स्वीकृत भएमा तामा आधारित उपचार", "खेतको जलनिकास सुधार गर्नुहोस्"],
    prevention: [
      "प्रमाणित रोगमुक्त बीउ आलु प्रयोग गर्नुहोस्",
      "घना रोपाइँ नगर्नुहोस्",
      "बाली फेरबदल अभ्यास गर्नुहोस्",
    ],
    fertilizer: ["सन्तुलित पोषण कायम राख्नुहोस्; अत्यधिक नाइट्रोजनबाट बच्नुहोस्।"],
    cropCare: ["आर्द्र सिजनमा खेतको नजिकबाट निगरानी गर्नुहोस्", "बोट वरिपरि माटो उचित रूपमा उठाउनुहोस्"],
  },
  {
    id: "corn-common-rust",
    name: "Corn Common Rust",
    crop: "मकै",
    overview:
      "मकैका पातलाई असर गर्ने फफूंदीजन्य रोग, जुन सामान्यतया गम्भीर नभएसम्म सौन्दर्य र सामान्य उत्पादनसँग मात्र सम्बन्धित हुन्छ।",
    symptoms: [
      "पातमा साना रातो-खैरो फोकाहरू",
      "पातका दुवैतिर फोकाहरू",
      "गम्भीर अवस्थामा वरिपरिको तन्तु पहेंलो हुने",
    ],
    cause: ["Puccinia sorghi फफूंदी संक्रमण", "मध्यम तापक्रम र उच्च आर्द्रता"],
    treatment: [
      "संक्रमण गम्भीर भएमा फफूंदीनाशक लगाउनुहोस्",
      "सम्भव भएसम्म धेरै संक्रमित पातहरू हटाउनुहोस्",
    ],
    pesticide: ["मकैको रस्टको लागि स्वीकृत फफूंदीनाशकको लागि स्थानीय मार्गदर्शन लिनुहोस्।"],
    organicTreatment: ["खेतको सरसफाइ कायम राख्नुहोस्", "उचित दूरी मार्फत हावा आवतजावत बढाउनुहोस्"],
    prevention: [
      "प्रतिरोधी हाइब्रिड जातहरू रोप्नुहोस्",
      "अत्यधिक घना रोपाइँबाट बच्नुहोस्",
      "सम्भव भएमा बाली फेरबदल गर्नुहोस्",
    ],
    fertilizer: ["सन्तुलित नाइट्रोजन र पोटासियम स्तर कायम राख्नुहोस्।"],
    cropCare: ["बढ्दो सिजनमा नियमित रूपमा खेत निरीक्षण गर्नुहोस्"],
  },
  {
    id: "apple-scab",
    name: "Apple Scab",
    crop: "स्याउ",
    overview:
      "स्याउका रूखहरूमा व्यापक रूपमा देखिने फफूंदीजन्य रोग, जसले पात र फललाई असर गरी गुणस्तर र उत्पादन घटाउँछ।",
    symptoms: [
      "पातमा जैतुनी-हरियोदेखि कालो दागहरू",
      "फलमा खस्रा, कड्किएका दागहरू",
      "समयभन्दा अगाडि पात झर्ने",
    ],
    cause: ["Venturia inaequalis फफूंदी संक्रमण", "आर्द्र वसन्त मौसम"],
    treatment: [
      "सिफारिस गरिएको अन्तरालमा फफूंदीनाशक स्प्रे गर्नुहोस्",
      "शरद ऋतुमा झरेका संक्रमित पातहरू हटाउनुहोस्",
    ],
    pesticide: ["स्थानीय मार्गदर्शन अनुसार बगैंचामा स्वीकृत फफूंदीनाशक प्रयोग गर्नुहोस्।"],
    organicTreatment: ["स्वीकृत भएमा सल्फर आधारित जैविक स्प्रे", "झरेका पातहरू बटुली नष्ट गर्नुहोस्"],
    prevention: [
      "स्क्याब-प्रतिरोधी स्याउ जातहरू छनौट गर्नुहोस्",
      "राम्रो हावा आवतजावतको लागि रूखहरू काटछाँट गर्नुहोस्",
      "माथिबाट सिंचाइ नगर्नुहोस्",
    ],
    fertilizer: ["सन्तुलित बगैंचा पोषण कार्यक्रम कायम राख्नुहोस्।"],
    cropCare: ["वार्षिक रूपमा काटछाँट गर्नुहोस्", "आर्द्र वसन्त अवस्थामा निगरानी गर्नुहोस्"],
  },
  {
    id: "apple-black-rot",
    name: "Apple Black Rot",
    crop: "स्याउ",
    overview:
      "स्याउमा लाग्ने फफूंदीजन्य रोग, जसले पातमा 'फ्रगआई' दाग, फल कुहिने र हाँगामा घाउ बनाउँछ; यो सुकेको काठ र सुकेका फलमा बाँचिरहन्छ।",
    symptoms: [
      "बैजनी किनारासहित खैरो पातका दागहरू (फ्रगआई दाग)",
      "फल खैरो भई कुहिन्छ, पछि कालो भएर खुम्चिन्छ",
      "हाँगा र हाँगाबिगाहरूमा धसिएका, चर्केका घाउहरू",
    ],
    cause: [
      "Botryosphaeria obtusa फफूंदीको संक्रमण",
      "न्यानो र भिजेको मौसममा घाउ र सुकेका फलबाट फैलिन्छ",
    ],
    treatment: [
      "सुक्खा मौसममा सुकेको काठ र घाउहरू काटेर नष्ट गर्नुहोस्",
      "गम्भीर रूपमा प्रभावित पात र झरेका अवशेषहरू हटाउनुहोस्",
      "बोटहरू वरिपरि राम्रो हावा आवतजावत कायम राख्नुहोस्",
    ],
    pesticide: ["कृषि मार्गदर्शन अनुसार स्थानीय रूपमा स्वीकृत फफूंदीनाशक प्रयोग गर्नुहोस्।"],
    organicTreatment: [
      "संक्रमित बिरुवाका भागहरू हटाई नष्ट गर्नुहोस्",
      "उचित दूरी र खेतबारीको सरसफाइ कायम राख्नुहोस्",
    ],
    prevention: [
      "रूखलाई स्वस्थ राख्नुहोस् र बोक्रामा चोट नलगाउनुहोस्",
      "पातमा लामो समय चिस्यान नराख्नुहोस्",
      "खेतबारीको सरसफाइ कायम राख्नुहोस्",
    ],
    fertilizer: ["सन्तुलित बिरुवा पोषण कायम राख्नुहोस् र अत्यधिक नाइट्रोजन नदिनुहोस्।"],
    cropCare: [
      "बोटको स्वास्थ्य नियमित रूपमा निगरानी गर्नुहोस्",
      "जरामा पानी दिनुहोस् र पात भिजाउनबाट जोगिनुहोस्",
    ],
  },
  {
    id: "apple-cedar-apple-rust",
    name: "Cedar Apple Rust",
    crop: "स्याउ",
    overview:
      "स्याउ र जुनिपर (रातो देवदार) दुवै रूखमा जीवनचक्र पूरा गर्ने फफूंदीजन्य रस्ट रोग, जसले स्याउका पातमा चम्किलो सुन्तला रङका दाग बनाउँछ।",
    symptoms: [
      "पातको माथिल्लो सतहमा चम्किलो पहेँलो-सुन्तला रङका दागहरू",
      "दागहरूको तल्लो भागमा साना नली जस्ता उठेका भागहरू",
      "समयभन्दा अगावै पात झर्ने; फल पनि दागी वा बिग्रिएको हुन सक्छ",
    ],
    cause: [
      "Gymnosporangium juniperi-virginianae फफूंदीको संक्रमण",
      "नजिकैका जुनिपर वा रातो देवदार र स्याउका रूखबीच बीजाणुबाट फैलिन्छ",
    ],
    treatment: [
      "स्थानीय सल्लाह अनुसार वसन्त ऋतुको सुरुमा सुरक्षात्मक फफूंदीनाशक प्रयोग गर्नुहोस्",
      "गम्भीर रूपमा प्रभावित पात र झरेका अवशेषहरू हटाउनुहोस्",
      "बोटहरू वरिपरि राम्रो हावा आवतजावत कायम राख्नुहोस्",
    ],
    pesticide: ["कृषि मार्गदर्शन अनुसार स्थानीय रूपमा स्वीकृत फफूंदीनाशक प्रयोग गर्नुहोस्।"],
    organicTreatment: [
      "संक्रमित बिरुवाका भागहरू हटाई नष्ट गर्नुहोस्",
      "उचित दूरी र खेतबारीको सरसफाइ कायम राख्नुहोस्",
    ],
    prevention: [
      "रस्ट-प्रतिरोधी जात छान्नुहोस् र सम्भव भए नजिकैका जुनिपर हटाउनुहोस्",
      "पातमा लामो समय चिस्यान नराख्नुहोस्",
      "खेतबारीको सरसफाइ कायम राख्नुहोस्",
    ],
    fertilizer: ["सन्तुलित बिरुवा पोषण कायम राख्नुहोस् र अत्यधिक नाइट्रोजन नदिनुहोस्।"],
    cropCare: [
      "बोटको स्वास्थ्य नियमित रूपमा निगरानी गर्नुहोस्",
      "जरामा पानी दिनुहोस् र पात भिजाउनबाट जोगिनुहोस्",
    ],
  },
  {
    id: "bell-pepper-bacterial-spot",
    name: "Bell Pepper Bacterial Spot",
    crop: "भेडे खुर्सानी",
    overview:
      "खुर्सानीमा लाग्ने ब्याक्टेरियाजन्य रोग, जसले पातमा पानी भिजे जस्ता दाग र फलमा खस्रा दाग बनाउँछ; न्यानो र भिजेको मौसममा छिट्टै फैलिन्छ।",
    symptoms: [
      "पातमा साना पानी भिजे जस्ता दाग, जो पहेँलो घेरासहित खैरो हुन्छन्",
      "दागहरू मिलेर ठूला मरेका भाग बन्न सक्छन्",
      "फलमा उठेका, खस्रा दागहरू",
    ],
    cause: [
      "Xanthomonas प्रजातिको ब्याक्टेरिया संक्रमण",
      "पानीका छिटा, संक्रमित बीउ र दूषित औजारबाट फैलिन्छ",
    ],
    treatment: [
      "संक्रमित बिरुवाका भागहरू तुरुन्तै हटाई नष्ट गर्नुहोस्",
      "फैलिन नदिन भिजेका बोटबीच काम गर्नबाट जोगिनुहोस्",
      "बोटहरू बीच औजारहरू किटाणुरहित गर्नुहोस्",
    ],
    pesticide: ["कृषि मार्गदर्शन अनुसार स्थानीय रूपमा स्वीकृत तामा आधारित ब्याक्टेरियानाशक प्रयोग गर्नुहोस्।"],
    organicTreatment: [
      "संक्रमित बिरुवाका अवशेष हटाउनुहोस् र औजार सफा गर्नुहोस्",
      "स्थानीय रूपमा स्वीकृत भएमा तामा आधारित उत्पादन प्रयोग गर्नुहोस्",
    ],
    prevention: [
      "प्रमाणित रोगमुक्त वा उपचार गरिएको बीउ प्रयोग गर्नुहोस्",
      "सफा, रोगमुक्त रोपण सामग्री प्रयोग गर्नुहोस्",
      "माथिबाट सिंचाइ नगर्नुहोस्",
    ],
    fertilizer: ["सन्तुलित बिरुवा पोषण कायम राख्नुहोस् र अत्यधिक नाइट्रोजन नदिनुहोस्।"],
    cropCare: [
      "बोटको स्वास्थ्य नियमित रूपमा निगरानी गर्नुहोस्",
      "पातहरू सकेसम्म सुक्खा राख्नुहोस्",
    ],
  },
  {
    id: "cherry-powdery-mildew",
    name: "Cherry Powdery Mildew",
    crop: "चेरी",
    overview:
      "चेरीका नयाँ पात र हाँगामा सेतो धुलो जस्तो तह बनाउने फफूंदीजन्य रोग, जसले पात खुम्चिने र चाँडै झर्ने बनाउँछ।",
    symptoms: [
      "नयाँ पात र हाँगामा सेता धुलो जस्ता दागहरू",
      "पात माथितिर खुम्चिन्छन्, बाङ्गिन्छन् र फिक्का वा रातो हुन्छन्",
      "गम्भीर संक्रमणले हाँगाको वृद्धि रोक्छ र पात चाँडै झर्छ",
    ],
    cause: [
      "Podosphaera clandestina फफूंदीको संक्रमण",
      "न्यानो दिन, चिसो रात र कमजोर हावा आवतजावतमा बढी फैलिन्छ",
    ],
    treatment: [
      "संक्रमित हाँगा र पातहरू हटाई नष्ट गर्नुहोस्",
      "गम्भीर रूपमा प्रभावित पात र झरेका अवशेषहरू हटाउनुहोस्",
      "बोटहरू वरिपरि राम्रो हावा आवतजावत कायम राख्नुहोस्",
    ],
    pesticide: ["कृषि मार्गदर्शन अनुसार स्थानीय रूपमा स्वीकृत फफूंदीनाशक प्रयोग गर्नुहोस्।"],
    organicTreatment: [
      "संक्रमित बिरुवाका भागहरू हटाई नष्ट गर्नुहोस्",
      "उचित दूरी र खेतबारीको सरसफाइ कायम राख्नुहोस्",
    ],
    prevention: [
      "उपलब्ध भए प्रतिरोधी जात लगाउनुहोस् र हावा आवतजावतको लागि काटछाँट गर्नुहोस्",
      "पातमा लामो समय चिस्यान नराख्नुहोस्",
      "खेतबारीको सरसफाइ कायम राख्नुहोस्",
    ],
    fertilizer: ["सन्तुलित बिरुवा पोषण कायम राख्नुहोस् र अत्यधिक नाइट्रोजन नदिनुहोस्।"],
    cropCare: [
      "बोटको स्वास्थ्य नियमित रूपमा निगरानी गर्नुहोस्",
      "जरामा पानी दिनुहोस् र पात भिजाउनबाट जोगिनुहोस्",
    ],
  },
  {
    id: "corn-cercospora-leaf-spot",
    name: "Corn Cercospora Leaf Spot",
    crop: "मकै",
    overview:
      "मकैमा लाग्ने फफूंदीजन्य पात रोग (ग्रे लिफ स्पट), जसले आयताकार खैरो-खरानी दाग बनाउँछ र आर्द्र मौसममा पूरै पात सुकाउन सक्छ।",
    symptoms: [
      "पातको नसाको समानान्तर साना खैरो देखि खरानी रङका आयताकार दागहरू",
      "आर्द्र मौसममा दागहरू लामा हुँदै एक आपसमा मिल्छन्",
      "पहिले तल्ला पातहरू प्रभावित हुन्छन्, पछि संक्रमण माथि फैलिन्छ",
    ],
    cause: [
      "Cercospora zeae-maydis फफूंदीको संक्रमण",
      "मकैका अवशेषमा बाँचेर न्यानो र आर्द्र मौसममा फैलिन्छ",
    ],
    treatment: [
      "दागहरू माथिल्ला पातसम्म पुगेमा मात्र स्थानीय सल्लाह अनुसार फफूंदीनाशक प्रयोग गर्नुहोस्",
      "गम्भीर रूपमा प्रभावित पात र झरेका अवशेषहरू हटाउनुहोस्",
      "बोटहरू वरिपरि राम्रो हावा आवतजावत कायम राख्नुहोस्",
    ],
    pesticide: ["कृषि मार्गदर्शन अनुसार स्थानीय रूपमा स्वीकृत फफूंदीनाशक प्रयोग गर्नुहोस्।"],
    organicTreatment: [
      "संक्रमित बिरुवाका भागहरू हटाई नष्ट गर्नुहोस्",
      "उचित दूरी र खेतबारीको सरसफाइ कायम राख्नुहोस्",
    ],
    prevention: [
      "सहनशील हाइब्रिड लगाउनुहोस् र मकैपछि अर्को बाली फेरबदल गर्नुहोस्",
      "पातमा लामो समय चिस्यान नराख्नुहोस्",
      "खेतबारीको सरसफाइ कायम राख्नुहोस्",
    ],
    fertilizer: ["सन्तुलित बिरुवा पोषण कायम राख्नुहोस् र अत्यधिक नाइट्रोजन नदिनुहोस्।"],
    cropCare: [
      "बोटको स्वास्थ्य नियमित रूपमा निगरानी गर्नुहोस्",
      "जरामा पानी दिनुहोस् र पात भिजाउनबाट जोगिनुहोस्",
    ],
  },
  {
    id: "corn-northern-leaf-blight",
    name: "Corn Northern Leaf Blight",
    crop: "मकै",
    overview:
      "मकैमा लाग्ने फफूंदीजन्य रोग, जसले पातमा लामा, चुरोट आकारका खरानी-हरिया दाग बनाउँछ र चिसो, आर्द्र मौसममा उत्पादन घटाउन सक्छ।",
    symptoms: [
      "पातमा लामा, अण्डाकार खरानी-हरियो देखि खैरो दागहरू",
      "दागहरू तल्ला पातबाट सुरु भई माथि फैलिन्छन्",
      "आर्द्र मौसममा दागहरूमा कालो बीजाणु देखिन सक्छ",
    ],
    cause: [
      "Exserohilum turcicum फफूंदीको संक्रमण",
      "मकैका अवशेषमा बाँचेर हावा र पानीबाट फैलिन्छ",
    ],
    treatment: [
      "माथिल्ला पात जोखिममा परेमा सुरुमै स्थानीय सल्लाह अनुसार फफूंदीनाशक प्रयोग गर्नुहोस्",
      "गम्भीर रूपमा प्रभावित पात र झरेका अवशेषहरू हटाउनुहोस्",
      "बोटहरू वरिपरि राम्रो हावा आवतजावत कायम राख्नुहोस्",
    ],
    pesticide: ["कृषि मार्गदर्शन अनुसार स्थानीय रूपमा स्वीकृत फफूंदीनाशक प्रयोग गर्नुहोस्।"],
    organicTreatment: [
      "संक्रमित बिरुवाका भागहरू हटाई नष्ट गर्नुहोस्",
      "उचित दूरी र खेतबारीको सरसफाइ कायम राख्नुहोस्",
    ],
    prevention: [
      "प्रतिरोधी वा सहनशील हाइब्रिड छान्नुहोस् र बाली फेरबदल गर्नुहोस्",
      "पातमा लामो समय चिस्यान नराख्नुहोस्",
      "खेतबारीको सरसफाइ कायम राख्नुहोस्",
    ],
    fertilizer: ["सन्तुलित बिरुवा पोषण कायम राख्नुहोस् र अत्यधिक नाइट्रोजन नदिनुहोस्।"],
    cropCare: [
      "बोटको स्वास्थ्य नियमित रूपमा निगरानी गर्नुहोस्",
      "जरामा पानी दिनुहोस् र पात भिजाउनबाट जोगिनुहोस्",
    ],
  },
  {
    id: "grape-black-rot",
    name: "Grape Black Rot",
    crop: "अंगुर",
    overview:
      "अंगुरमा लाग्ने फफूंदीजन्य रोग, जसले पातमा दाग बनाउँछ र अंगुरका दानालाई कडा कालो सुकेको दानामा बदल्छ; न्यानो र भिजेको मौसममा फैलिन्छ।",
    symptoms: [
      "कालो किनारा र साना कालो थोप्लासहित खैरो पातका दागहरू",
      "दानामा खैरो दाग लागेर पछि खुम्चिई कडा कालो सुकेको दाना बन्छ",
      "हाँगा र लहरे डाँठमा पनि दाग देखिन सक्छ",
    ],
    cause: [
      "Guignardia bidwellii फफूंदीको संक्रमण",
      "सुकेका दाना र हाँगामा जाडो काटेर पानीका छिटाबाट फैलिन्छ",
    ],
    treatment: [
      "सुकेका दाना र संक्रमित हाँगाहरू हटाई नष्ट गर्नुहोस्",
      "गम्भीर रूपमा प्रभावित पात र झरेका अवशेषहरू हटाउनुहोस्",
      "बोटहरू वरिपरि राम्रो हावा आवतजावत कायम राख्नुहोस्",
    ],
    pesticide: ["कृषि मार्गदर्शन अनुसार स्थानीय रूपमा स्वीकृत फफूंदीनाशक प्रयोग गर्नुहोस्।"],
    organicTreatment: [
      "संक्रमित बिरुवाका भागहरू हटाई नष्ट गर्नुहोस्",
      "उचित दूरी र खेतबारीको सरसफाइ कायम राख्नुहोस्",
    ],
    prevention: [
      "जाडोमा सबै सुकेका दाना हटाउनुहोस् र हावा आवतजावतको लागि काटछाँट गर्नुहोस्",
      "पातमा लामो समय चिस्यान नराख्नुहोस्",
      "खेतबारीको सरसफाइ कायम राख्नुहोस्",
    ],
    fertilizer: ["सन्तुलित बिरुवा पोषण कायम राख्नुहोस् र अत्यधिक नाइट्रोजन नदिनुहोस्।"],
    cropCare: [
      "बोटको स्वास्थ्य नियमित रूपमा निगरानी गर्नुहोस्",
      "जरामा पानी दिनुहोस् र पात भिजाउनबाट जोगिनुहोस्",
    ],
  },
  {
    id: "grape-esca-black-measles",
    name: "Grape Esca (Black Measles)",
    crop: "अंगुर",
    overview:
      "काठ कुहाउने फफूंदीले अंगुरको डाँठमा लाग्ने रोग, जसले पातमा बाघको धर्का जस्तो रेखा र दानामा दाग बनाउँछ; संक्रमित लहरा बिस्तारै कमजोर हुन्छ।",
    symptoms: [
      "बाघको धर्का जस्तो ढाँचा: हरिया नसाबीच पहेँलो वा रातो-खैरो पट्टी",
      "दानामा कालो दाग; दाना चर्कन वा सुक्न सक्छ",
      "डाँठ काट्दा भित्र कालो, कुहिएको काठ देखिन्छ",
    ],
    cause: [
      "काटछाँटका घाउबाट छिर्ने काठ कुहाउने फफूंदीहरूको समूह",
      "धेरै वर्षसम्म लहराभित्र बिस्तारै फैलिन्छ",
    ],
    treatment: [
      "भरपर्दो उपचार छैन; सुक्खा मौसममा संक्रमित काठ काटेर नष्ट गर्नुहोस्",
      "गम्भीर रूपमा प्रभावित पात र झरेका अवशेषहरू हटाउनुहोस्",
      "बोटहरू वरिपरि राम्रो हावा आवतजावत कायम राख्नुहोस्",
    ],
    pesticide: ["कृषि मार्गदर्शन अनुसार स्थानीय रूपमा स्वीकृत फफूंदीनाशक प्रयोग गर्नुहोस्।"],
    organicTreatment: [
      "संक्रमित बिरुवाका भागहरू हटाई नष्ट गर्नुहोस्",
      "उचित दूरी र खेतबारीको सरसफाइ कायम राख्नुहोस्",
    ],
    prevention: [
      "सफा रोपण सामग्री प्रयोग गर्नुहोस् र सुक्खा मौसममा मात्र काटछाँट गर्नुहोस्",
      "पातमा लामो समय चिस्यान नराख्नुहोस्",
      "खेतबारीको सरसफाइ कायम राख्नुहोस्",
    ],
    fertilizer: ["सन्तुलित बिरुवा पोषण कायम राख्नुहोस् र अत्यधिक नाइट्रोजन नदिनुहोस्।"],
    cropCare: [
      "बोटको स्वास्थ्य नियमित रूपमा निगरानी गर्नुहोस्",
      "जरामा पानी दिनुहोस् र पात भिजाउनबाट जोगिनुहोस्",
    ],
  },
  {
    id: "grape-leaf-blight",
    name: "Grape Leaf Blight",
    crop: "अंगुर",
    overview:
      "अंगुरमा लाग्ने फफूंदीजन्य पात रोग, जसले गाढा खैरो दाग बनाउँछ, पात सुकाउँछ र न्यानो, आर्द्र मौसममा चाँडै झार्छ।",
    symptoms: [
      "प्रायः पहेँलो किनारासहित कोणयुक्त वा बेढङ्गी गाढा खैरो दागहरू",
      "दागहरू मिलेर पात सुक्छन् र चाँडै झर्छन्",
      "धेरै पात झर्दा लहरा कमजोर हुन्छ र फलको गुणस्तर घट्छ",
    ],
    cause: [
      "Pseudocercospora vitis फफूंदीको संक्रमण",
      "न्यानो, आर्द्र र भिजेको मौसममा पानीका छिटाबाट बीजाणु फैलिन्छ",
    ],
    treatment: [
      "संक्रमित पात र झरेका अवशेष हटाई नष्ट गर्नुहोस्",
      "गम्भीर रूपमा प्रभावित पात र झरेका अवशेषहरू हटाउनुहोस्",
      "बोटहरू वरिपरि राम्रो हावा आवतजावत कायम राख्नुहोस्",
    ],
    pesticide: ["कृषि मार्गदर्शन अनुसार स्थानीय रूपमा स्वीकृत फफूंदीनाशक प्रयोग गर्नुहोस्।"],
    organicTreatment: [
      "संक्रमित बिरुवाका भागहरू हटाई नष्ट गर्नुहोस्",
      "उचित दूरी र खेतबारीको सरसफाइ कायम राख्नुहोस्",
    ],
    prevention: [
      "राम्रो हावा आवतजावतको लागि लहरालाई काटछाँट र व्यवस्थित गर्नुहोस्",
      "पातमा लामो समय चिस्यान नराख्नुहोस्",
      "खेतबारीको सरसफाइ कायम राख्नुहोस्",
    ],
    fertilizer: ["सन्तुलित बिरुवा पोषण कायम राख्नुहोस् र अत्यधिक नाइट्रोजन नदिनुहोस्।"],
    cropCare: [
      "बोटको स्वास्थ्य नियमित रूपमा निगरानी गर्नुहोस्",
      "जरामा पानी दिनुहोस् र पात भिजाउनबाट जोगिनुहोस्",
    ],
  },
  {
    id: "peach-bacterial-spot",
    name: "Peach Bacterial Spot",
    crop: "आरु",
    overview:
      "आरुमा लाग्ने ब्याक्टेरियाजन्य रोग, जसले पातमा कोणयुक्त दाग, चाँडै पात झर्ने र फलमा धसिएका दाग बनाउँछ; भिजेको र हावा चल्ने मौसममा फैलिन्छ।",
    symptoms: [
      "पातमा साना कोणयुक्त पानी भिजे जस्ता दाग, जो बैजनी-खैरो हुन्छन्",
      "गम्भीर संक्रमणले पात पहेँलो बनाउँछ र चाँडै झार्छ",
      "फलमा धसिएका कालो दाग, खाल्डा वा चर्किने",
    ],
    cause: [
      "Xanthomonas arboricola pv. pruni ब्याक्टेरियाको संक्रमण",
      "हाँगाका घाउमा जाडो काटेर हावासहितको वर्षाबाट फैलिन्छ",
    ],
    treatment: [
      "सुक्खा मौसममा संक्रमित हाँगाहरू काटेर नष्ट गर्नुहोस्",
      "फैलिन नदिन भिजेका बोटबीच काम गर्नबाट जोगिनुहोस्",
      "बोटहरू बीच औजारहरू किटाणुरहित गर्नुहोस्",
    ],
    pesticide: ["कृषि मार्गदर्शन अनुसार स्थानीय रूपमा स्वीकृत तामा आधारित ब्याक्टेरियानाशक प्रयोग गर्नुहोस्।"],
    organicTreatment: [
      "संक्रमित बिरुवाका अवशेष हटाउनुहोस् र औजार सफा गर्नुहोस्",
      "स्थानीय रूपमा स्वीकृत भएमा तामा आधारित उत्पादन प्रयोग गर्नुहोस्",
    ],
    prevention: [
      "उपलब्ध भए सहनशील जात लगाउनुहोस्",
      "सफा, रोगमुक्त रोपण सामग्री प्रयोग गर्नुहोस्",
      "माथिबाट सिंचाइ नगर्नुहोस्",
    ],
    fertilizer: ["सन्तुलित बिरुवा पोषण कायम राख्नुहोस् र अत्यधिक नाइट्रोजन नदिनुहोस्।"],
    cropCare: [
      "बोटको स्वास्थ्य नियमित रूपमा निगरानी गर्नुहोस्",
      "पातहरू सकेसम्म सुक्खा राख्नुहोस्",
    ],
  },
  {
    id: "potato-early-blight",
    name: "Potato Early Blight",
    crop: "आलु",
    overview:
      "आलुमा लाग्ने सामान्य फफूंदीजन्य रोग, जसले पुराना पातमा घेरा भएका गाढा दाग बनाउँछ र गेडाको उत्पादन घटाउन सक्छ।",
    symptoms: [
      "वृत्ताकार तहसहितका गाढा खैरो गोला दागहरू",
      "दागहरू पहिले पुराना, तल्ला पातमा देखिन्छन्",
      "दागहरू वरिपरि पहेँलो घेरा",
    ],
    cause: [
      "Alternaria solani फफूंदीको संक्रमण",
      "न्यानो मौसम, पातमा चिस्यान र कमजोर बोटमा बढी फैलिन्छ",
    ],
    treatment: [
      "रोगको पहिलो लक्षण देखिनासाथ स्थानीय सल्लाह अनुसार फफूंदीनाशक प्रयोग गर्नुहोस्",
      "गम्भीर रूपमा प्रभावित पात र झरेका अवशेषहरू हटाउनुहोस्",
      "बोटहरू वरिपरि राम्रो हावा आवतजावत कायम राख्नुहोस्",
    ],
    pesticide: ["कृषि मार्गदर्शन अनुसार स्थानीय रूपमा स्वीकृत फफूंदीनाशक प्रयोग गर्नुहोस्।"],
    organicTreatment: [
      "संक्रमित बिरुवाका भागहरू हटाई नष्ट गर्नुहोस्",
      "उचित दूरी र खेतबारीको सरसफाइ कायम राख्नुहोस्",
    ],
    prevention: [
      "प्रमाणित बीउ गेडा लगाउनुहोस् र बाली फेरबदल गर्नुहोस्",
      "पातमा लामो समय चिस्यान नराख्नुहोस्",
      "खेतबारीको सरसफाइ कायम राख्नुहोस्",
    ],
    fertilizer: ["सन्तुलित बिरुवा पोषण कायम राख्नुहोस् र अत्यधिक नाइट्रोजन नदिनुहोस्।"],
    cropCare: [
      "बोटको स्वास्थ्य नियमित रूपमा निगरानी गर्नुहोस्",
      "जरामा पानी दिनुहोस् र पात भिजाउनबाट जोगिनुहोस्",
    ],
  },
  {
    id: "strawberry-leaf-scorch",
    name: "Strawberry Leaf Scorch",
    crop: "स्ट्रबेरी",
    overview:
      "स्ट्रबेरीमा लाग्ने फफूंदीजन्य रोग, जसले बैजनी दाग, डढेको जस्तो पात र कमजोर बोट बनाउँछ; न्यानो र भिजेको मौसममा बढी फैलिन्छ।",
    symptoms: [
      "पातको माथिल्लो सतहमा धेरै साना बैजनी दागहरू",
      "दागहरू मिलेर पात डढेको जस्तो, सुकेको र खुम्चिएको देखिन्छ",
      "गम्भीर संक्रमणले बोट कमजोर बनाउँछ र उत्पादन घटाउँछ",
    ],
    cause: [
      "Diplocarpon earlianum फफूंदीको संक्रमण",
      "पुराना संक्रमित पातमा बाँचेर पानीका छिटाबाट फैलिन्छ",
    ],
    treatment: [
      "संक्रमित पातहरू हटाई नष्ट गर्नुहोस् र कटनीपछि बेडको नवीकरण गर्नुहोस्",
      "गम्भीर रूपमा प्रभावित पात र झरेका अवशेषहरू हटाउनुहोस्",
      "बोटहरू वरिपरि राम्रो हावा आवतजावत कायम राख्नुहोस्",
    ],
    pesticide: ["कृषि मार्गदर्शन अनुसार स्थानीय रूपमा स्वीकृत फफूंदीनाशक प्रयोग गर्नुहोस्।"],
    organicTreatment: [
      "संक्रमित बिरुवाका भागहरू हटाई नष्ट गर्नुहोस्",
      "उचित दूरी र खेतबारीको सरसफाइ कायम राख्नुहोस्",
    ],
    prevention: [
      "प्रतिरोधी जात र प्रमाणित रोगमुक्त बिरुवा लगाउनुहोस्",
      "पातमा लामो समय चिस्यान नराख्नुहोस्",
      "खेतबारीको सरसफाइ कायम राख्नुहोस्",
    ],
    fertilizer: ["सन्तुलित बिरुवा पोषण कायम राख्नुहोस् र अत्यधिक नाइट्रोजन नदिनुहोस्।"],
    cropCare: [
      "बोटको स्वास्थ्य नियमित रूपमा निगरानी गर्नुहोस्",
      "जरामा पानी दिनुहोस् र पात भिजाउनबाट जोगिनुहोस्",
    ],
  },
  {
    id: "tomato-bacterial-spot",
    name: "Tomato Bacterial Spot",
    crop: "टमाटर",
    overview:
      "टमाटरमा लाग्ने ब्याक्टेरियाजन्य रोग, जसले पातमा गाढा, पानी भिजे जस्ता दाग र फलमा खस्रा दाग बनाउँछ; हावासहितको वर्षाबाट फैलिन्छ।",
    symptoms: [
      "पात, डाँठ र फलमा साना, पानी भिजे जस्ता गोला दागहरू",
      "दागहरू पहेँलो किनारासहित गाढा खैरो वा कालो हुन्छन्",
      "फलका दागहरू उठेका र खस्रा हुन्छन्",
    ],
    cause: [
      "Xanthomonas प्रजातिको ब्याक्टेरिया संक्रमण",
      "हावासहितको वर्षा, दूषित बीउ, विरुवा र औजारबाट फैलिन्छ",
    ],
    treatment: [
      "संक्रमित पात र बोटहरू हटाउनुहोस् र स्थानीय सल्लाह अनुसार तामा आधारित उत्पादन प्रयोग गर्नुहोस्",
      "फैलिन नदिन भिजेका बोटबीच काम गर्नबाट जोगिनुहोस्",
      "बोटहरू बीच औजारहरू किटाणुरहित गर्नुहोस्",
    ],
    pesticide: ["कृषि मार्गदर्शन अनुसार स्थानीय रूपमा स्वीकृत तामा आधारित ब्याक्टेरियानाशक प्रयोग गर्नुहोस्।"],
    organicTreatment: [
      "संक्रमित बिरुवाका अवशेष हटाउनुहोस् र औजार सफा गर्नुहोस्",
      "स्थानीय रूपमा स्वीकृत भएमा तामा आधारित उत्पादन प्रयोग गर्नुहोस्",
    ],
    prevention: [
      "रोगमुक्त, प्रमाणित बीउ र स्वस्थ विरुवा प्रयोग गर्नुहोस्",
      "सफा, रोगमुक्त रोपण सामग्री प्रयोग गर्नुहोस्",
      "माथिबाट सिंचाइ नगर्नुहोस्",
    ],
    fertilizer: ["सन्तुलित बिरुवा पोषण कायम राख्नुहोस् र अत्यधिक नाइट्रोजन नदिनुहोस्।"],
    cropCare: [
      "बोटको स्वास्थ्य नियमित रूपमा निगरानी गर्नुहोस्",
      "पातहरू सकेसम्म सुक्खा राख्नुहोस्",
    ],
  },
  {
    id: "tomato-septoria-leaf-spot",
    name: "Tomato Septoria Leaf Spot",
    crop: "टमाटर",
    overview:
      "टमाटरमा लाग्ने फफूंदीजन्य रोग, जसले तल्ला पातमा गाढा किनारासहित धेरै साना दाग बनाउँछ र भिजेको मौसममा बोटका पात झार्न सक्छ।",
    symptoms: [
      "गाढा खैरो किनारा र हल्का खरानी केन्द्रसहित धेरै साना गोला दागहरू",
      "दागको बीचमा साना कालो थोप्लाहरू देखिन्छन्",
      "तल्ला पातबाट सुरु भई माथितिर फैलिन्छ",
    ],
    cause: [
      "Septoria lycopersici फफूंदीको संक्रमण",
      "न्यानो, भिजेको र आर्द्र अवस्थामा बढी फैलिन्छ",
    ],
    treatment: [
      "पहिलो लक्षण देखिनासाथ संक्रमित पातहरू हटाउनुहोस्",
      "गम्भीर रूपमा प्रभावित पात र झरेका अवशेषहरू हटाउनुहोस्",
      "बोटहरू वरिपरि राम्रो हावा आवतजावत कायम राख्नुहोस्",
    ],
    pesticide: ["कृषि मार्गदर्शन अनुसार स्थानीय रूपमा स्वीकृत फफूंदीनाशक प्रयोग गर्नुहोस्।"],
    organicTreatment: [
      "संक्रमित बिरुवाका भागहरू हटाई नष्ट गर्नुहोस्",
      "उचित दूरी र खेतबारीको सरसफाइ कायम राख्नुहोस्",
    ],
    prevention: [
      "माथिबाट सिंचाइ नगर्नुहोस् र बाली फेरबदल गर्नुहोस्",
      "पातमा लामो समय चिस्यान नराख्नुहोस्",
      "खेतबारीको सरसफाइ कायम राख्नुहोस्",
    ],
    fertilizer: ["सन्तुलित बिरुवा पोषण कायम राख्नुहोस् र अत्यधिक नाइट्रोजन नदिनुहोस्।"],
    cropCare: [
      "बोटको स्वास्थ्य नियमित रूपमा निगरानी गर्नुहोस्",
      "जरामा पानी दिनुहोस् र पात भिजाउनबाट जोगिनुहोस्",
    ],
  },
  {
    id: "tomato-yellow-leaf-curl-virus",
    name: "Tomato Yellow Leaf Curl Virus",
    crop: "टमाटर",
    overview:
      "सेतो झिंगाले फैलाउने टमाटरको भाइरल रोग, जसले पात खुम्च्याउँछ, पहेँलो बनाउँछ र बोटको वृद्धि रोक्छ; संक्रमित बोट निको पार्न सकिँदैन।",
    symptoms: [
      "पात माथितिर खुम्चिने र कचौरा जस्तो हुने",
      "पातको किनारा र नसाबीचको भाग पहेँलो हुने",
      "बोटको वृद्धि रोकिने र साना, बिग्रिएका पातहरू",
    ],
    cause: [
      "टमाटर पहेँलो पात खुम्चिने भाइरस (TYLCV)",
      "सेतो झिंगाद्वारा एक बोटबाट अर्को बोटमा फैलिन्छ",
    ],
    treatment: [
      "निको पार्ने उपाय छैन; संक्रमित बोटहरू हटाई नष्ट गर्नुहोस्",
      "स्थानीय रूपमा सिफारिस गरिएका तरिकाले सेतो झिंगा नियन्त्रण गर्नुहोस्",
    ],
    pesticide: ["सेतो झिंगाविरुद्ध कृषि मार्गदर्शन अनुसार स्थानीय रूपमा सिफारिस गरिएको कीटनाशक प्रयोग गर्नुहोस्।"],
    organicTreatment: [
      "पहेँलो टाँस्ने पासो र प्रतिबिम्बित मल्च प्रयोग गर्नुहोस्",
      "स्थानीय रूपमा सिफारिस गरिएमा सेतो झिंगाविरुद्ध नीम आधारित स्प्रे प्रयोग गर्नुहोस्",
    ],
    prevention: [
      "प्रतिरोधी वा सहनशील जात लगाउनुहोस्",
      "नर्सरीमा कीरा छिर्न नसक्ने जाली प्रयोग गर्नुहोस्",
      "सेतो झिंगालाई आश्रय दिने झारपात हटाउनुहोस्",
    ],
    fertilizer: ["बोट बलियो राख्न सन्तुलित बिरुवा पोषण कायम राख्नुहोस्।"],
    cropCare: [
      "हरेक हप्ता पातको मुनिपट्टि सेतो झिंगा छ कि छैन जाँच गर्नुहोस्",
      "स्वस्थ बोट जोगाउन संक्रमित बोटहरू चाँडै हटाउनुहोस्",
    ],
  },
  {
    id: "apple-healthy",
    name: "Healthy Apple",
    crop: "स्याउ",
    overview:
      "स्याउको पात स्वस्थ देखिन्छ, रोगका कुनै स्पष्ट लक्षण छैनन्। बोटहरू नियमित निरीक्षण गरिरहनुहोस्।",
    symptoms: ["रोगका कुनै स्पष्ट लक्षण देखिएनन्"],
    cause: ["कुनै रोग पत्ता लागेन"],
    treatment: ["उपचार आवश्यक छैन"],
    pesticide: ["कीटनाशक वा फफूंदीनाशक आवश्यक छैन"],
    organicTreatment: ["राम्रो सरसफाइ र उचित दूरी कायम राख्नुहोस्"],
    prevention: [
      "बोटहरू नियमित रूपमा निरीक्षण गर्नुहोस्",
      "खेतबारीको सरसफाइ कायम राख्नुहोस्",
      "सन्तुलित पोषण र उचित सिंचाइ दिनुहोस्",
    ],
    fertilizer: ["सन्तुलित बिरुवा पोषण कायम राख्नुहोस्।"],
    cropCare: [
      "नियमित निगरानी जारी राख्नुहोस्",
      "सम्भव भएसम्म पातहरू सुक्खा र हावादार राख्नुहोस्",
    ],
  },
  {
    id: "bell-pepper-healthy",
    name: "Healthy Bell Pepper",
    crop: "भेडे खुर्सानी",
    overview:
      "भेडे खुर्सानीको पात स्वस्थ देखिन्छ, रोगका कुनै स्पष्ट लक्षण छैनन्। बोटहरू नियमित निरीक्षण गरिरहनुहोस्।",
    symptoms: ["रोगका कुनै स्पष्ट लक्षण देखिएनन्"],
    cause: ["कुनै रोग पत्ता लागेन"],
    treatment: ["उपचार आवश्यक छैन"],
    pesticide: ["कीटनाशक वा फफूंदीनाशक आवश्यक छैन"],
    organicTreatment: ["राम्रो सरसफाइ र उचित दूरी कायम राख्नुहोस्"],
    prevention: [
      "बोटहरू नियमित रूपमा निरीक्षण गर्नुहोस्",
      "खेतबारीको सरसफाइ कायम राख्नुहोस्",
      "सन्तुलित पोषण र उचित सिंचाइ दिनुहोस्",
    ],
    fertilizer: ["सन्तुलित बिरुवा पोषण कायम राख्नुहोस्।"],
    cropCare: [
      "नियमित निगरानी जारी राख्नुहोस्",
      "सम्भव भएसम्म पातहरू सुक्खा र हावादार राख्नुहोस्",
    ],
  },
  {
    id: "cherry-healthy",
    name: "Healthy Cherry",
    crop: "चेरी",
    overview:
      "चेरीको पात स्वस्थ देखिन्छ, रोगका कुनै स्पष्ट लक्षण छैनन्। बोटहरू नियमित निरीक्षण गरिरहनुहोस्।",
    symptoms: ["रोगका कुनै स्पष्ट लक्षण देखिएनन्"],
    cause: ["कुनै रोग पत्ता लागेन"],
    treatment: ["उपचार आवश्यक छैन"],
    pesticide: ["कीटनाशक वा फफूंदीनाशक आवश्यक छैन"],
    organicTreatment: ["राम्रो सरसफाइ र उचित दूरी कायम राख्नुहोस्"],
    prevention: [
      "बोटहरू नियमित रूपमा निरीक्षण गर्नुहोस्",
      "खेतबारीको सरसफाइ कायम राख्नुहोस्",
      "सन्तुलित पोषण र उचित सिंचाइ दिनुहोस्",
    ],
    fertilizer: ["सन्तुलित बिरुवा पोषण कायम राख्नुहोस्।"],
    cropCare: [
      "नियमित निगरानी जारी राख्नुहोस्",
      "सम्भव भएसम्म पातहरू सुक्खा र हावादार राख्नुहोस्",
    ],
  },
  {
    id: "corn-healthy",
    name: "Healthy Corn",
    crop: "मकै",
    overview:
      "मकैको पात स्वस्थ देखिन्छ, रोगका कुनै स्पष्ट लक्षण छैनन्। बोटहरू नियमित निरीक्षण गरिरहनुहोस्।",
    symptoms: ["रोगका कुनै स्पष्ट लक्षण देखिएनन्"],
    cause: ["कुनै रोग पत्ता लागेन"],
    treatment: ["उपचार आवश्यक छैन"],
    pesticide: ["कीटनाशक वा फफूंदीनाशक आवश्यक छैन"],
    organicTreatment: ["राम्रो सरसफाइ र उचित दूरी कायम राख्नुहोस्"],
    prevention: [
      "बोटहरू नियमित रूपमा निरीक्षण गर्नुहोस्",
      "खेतबारीको सरसफाइ कायम राख्नुहोस्",
      "सन्तुलित पोषण र उचित सिंचाइ दिनुहोस्",
    ],
    fertilizer: ["सन्तुलित बिरुवा पोषण कायम राख्नुहोस्।"],
    cropCare: [
      "नियमित निगरानी जारी राख्नुहोस्",
      "सम्भव भएसम्म पातहरू सुक्खा र हावादार राख्नुहोस्",
    ],
  },
  {
    id: "grape-healthy",
    name: "Healthy Grape",
    crop: "अंगुर",
    overview:
      "अंगुरको पात स्वस्थ देखिन्छ, रोगका कुनै स्पष्ट लक्षण छैनन्। बोटहरू नियमित निरीक्षण गरिरहनुहोस्।",
    symptoms: ["रोगका कुनै स्पष्ट लक्षण देखिएनन्"],
    cause: ["कुनै रोग पत्ता लागेन"],
    treatment: ["उपचार आवश्यक छैन"],
    pesticide: ["कीटनाशक वा फफूंदीनाशक आवश्यक छैन"],
    organicTreatment: ["राम्रो सरसफाइ र उचित दूरी कायम राख्नुहोस्"],
    prevention: [
      "बोटहरू नियमित रूपमा निरीक्षण गर्नुहोस्",
      "खेतबारीको सरसफाइ कायम राख्नुहोस्",
      "सन्तुलित पोषण र उचित सिंचाइ दिनुहोस्",
    ],
    fertilizer: ["सन्तुलित बिरुवा पोषण कायम राख्नुहोस्।"],
    cropCare: [
      "नियमित निगरानी जारी राख्नुहोस्",
      "सम्भव भएसम्म पातहरू सुक्खा र हावादार राख्नुहोस्",
    ],
  },
  {
    id: "peach-healthy",
    name: "Healthy Peach",
    crop: "आरु",
    overview:
      "आरुको पात स्वस्थ देखिन्छ, रोगका कुनै स्पष्ट लक्षण छैनन्। बोटहरू नियमित निरीक्षण गरिरहनुहोस्।",
    symptoms: ["रोगका कुनै स्पष्ट लक्षण देखिएनन्"],
    cause: ["कुनै रोग पत्ता लागेन"],
    treatment: ["उपचार आवश्यक छैन"],
    pesticide: ["कीटनाशक वा फफूंदीनाशक आवश्यक छैन"],
    organicTreatment: ["राम्रो सरसफाइ र उचित दूरी कायम राख्नुहोस्"],
    prevention: [
      "बोटहरू नियमित रूपमा निरीक्षण गर्नुहोस्",
      "खेतबारीको सरसफाइ कायम राख्नुहोस्",
      "सन्तुलित पोषण र उचित सिंचाइ दिनुहोस्",
    ],
    fertilizer: ["सन्तुलित बिरुवा पोषण कायम राख्नुहोस्।"],
    cropCare: [
      "नियमित निगरानी जारी राख्नुहोस्",
      "सम्भव भएसम्म पातहरू सुक्खा र हावादार राख्नुहोस्",
    ],
  },
  {
    id: "potato-healthy",
    name: "Healthy Potato",
    crop: "आलु",
    overview:
      "आलुको पात स्वस्थ देखिन्छ, रोगका कुनै स्पष्ट लक्षण छैनन्। बोटहरू नियमित निरीक्षण गरिरहनुहोस्।",
    symptoms: ["रोगका कुनै स्पष्ट लक्षण देखिएनन्"],
    cause: ["कुनै रोग पत्ता लागेन"],
    treatment: ["उपचार आवश्यक छैन"],
    pesticide: ["कीटनाशक वा फफूंदीनाशक आवश्यक छैन"],
    organicTreatment: ["राम्रो सरसफाइ र उचित दूरी कायम राख्नुहोस्"],
    prevention: [
      "बोटहरू नियमित रूपमा निरीक्षण गर्नुहोस्",
      "खेतबारीको सरसफाइ कायम राख्नुहोस्",
      "सन्तुलित पोषण र उचित सिंचाइ दिनुहोस्",
    ],
    fertilizer: ["सन्तुलित बिरुवा पोषण कायम राख्नुहोस्।"],
    cropCare: [
      "नियमित निगरानी जारी राख्नुहोस्",
      "सम्भव भएसम्म पातहरू सुक्खा र हावादार राख्नुहोस्",
    ],
  },
  {
    id: "strawberry-healthy",
    name: "Healthy Strawberry",
    crop: "स्ट्रबेरी",
    overview:
      "स्ट्रबेरीको पात स्वस्थ देखिन्छ, रोगका कुनै स्पष्ट लक्षण छैनन्। बोटहरू नियमित निरीक्षण गरिरहनुहोस्।",
    symptoms: ["रोगका कुनै स्पष्ट लक्षण देखिएनन्"],
    cause: ["कुनै रोग पत्ता लागेन"],
    treatment: ["उपचार आवश्यक छैन"],
    pesticide: ["कीटनाशक वा फफूंदीनाशक आवश्यक छैन"],
    organicTreatment: ["राम्रो सरसफाइ र उचित दूरी कायम राख्नुहोस्"],
    prevention: [
      "बोटहरू नियमित रूपमा निरीक्षण गर्नुहोस्",
      "खेतबारीको सरसफाइ कायम राख्नुहोस्",
      "सन्तुलित पोषण र उचित सिंचाइ दिनुहोस्",
    ],
    fertilizer: ["सन्तुलित बिरुवा पोषण कायम राख्नुहोस्।"],
    cropCare: [
      "नियमित निगरानी जारी राख्नुहोस्",
      "सम्भव भएसम्म पातहरू सुक्खा र हावादार राख्नुहोस्",
    ],
  },
  {
    id: "tomato-healthy",
    name: "Healthy Tomato",
    crop: "टमाटर",
    overview:
      "टमाटरको पात स्वस्थ देखिन्छ, रोगका कुनै स्पष्ट लक्षण छैनन्। बोटहरू नियमित निरीक्षण गरिरहनुहोस्।",
    symptoms: ["रोगका कुनै स्पष्ट लक्षण देखिएनन्"],
    cause: ["कुनै रोग पत्ता लागेन"],
    treatment: ["उपचार आवश्यक छैन"],
    pesticide: ["कीटनाशक वा फफूंदीनाशक आवश्यक छैन"],
    organicTreatment: ["राम्रो सरसफाइ र उचित दूरी कायम राख्नुहोस्"],
    prevention: [
      "बोटहरू नियमित रूपमा निरीक्षण गर्नुहोस्",
      "खेतबारीको सरसफाइ कायम राख्नुहोस्",
      "सन्तुलित पोषण र उचित सिंचाइ दिनुहोस्",
    ],
    fertilizer: ["सन्तुलित बिरुवा पोषण कायम राख्नुहोस्।"],
    cropCare: [
      "नियमित निगरानी जारी राख्नुहोस्",
      "सम्भव भएसम्म पातहरू सुक्खा र हावादार राख्नुहोस्",
    ],
  },
];

export function getDiseases(language: Language): DiseaseInformation[] {
  return language === "ne" ? diseasesNe : diseasesEn;
}

export function findDiseaseByName(name: string): DiseaseInformation | undefined {
  const normalized = name.trim().toLowerCase();
  return diseasesEn.find((d) => d.name.toLowerCase() === normalized);
}

export function findDiseaseById(id: string, language: Language): DiseaseInformation | undefined {
  return getDiseases(language).find((d) => d.id === id);
}

function slugify(value: string): string {
  return value
    .toLowerCase()
    .replace(/\(maize\)/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/**
 * Maps a backend class name to a local disease id, e.g.
 *   "Corn (Maize) - Common Rust" -> "corn-common-rust"
 *   "Apple - Apple Scab"         -> "apple-scab"
 *   "Grape - Esca (Black Measles)" -> "grape-esca-black-measles"
 */
export function classNameToId(className: string): string {
  const [crop, ...rest] = className.split(" - ");
  const cropSlug = slugify(crop);
  const diseaseSlug = slugify(rest.join(" - "));
  if (!diseaseSlug) return cropSlug;
  return diseaseSlug.startsWith(`${cropSlug}-`) ? diseaseSlug : `${cropSlug}-${diseaseSlug}`;
}

export function findDiseaseByClassName(className: string): DiseaseInformation | undefined {
  const id = classNameToId(className);
  return diseasesEn.find((d) => d.id === id);
}
