import { CropInformation, Language } from "../types";

const cropsEn: CropInformation[] = [
  {
    id: "tomato",
    name: "Tomato",
    overview:
      "A widely grown warm-season crop, sensitive to fungal diseases in humid conditions but generally productive with proper care.",
    watering: "Water at the base regularly, keeping soil evenly moist but avoiding waterlogging.",
    fertilizer: "Use balanced fertilizer with adequate potassium during fruiting stages.",
    commonDiseaseRisks: ["Early Blight", "Late Blight", "Leaf Curl Virus"],
    prevention: [
      "Rotate crops each season",
      "Avoid overhead watering",
      "Provide adequate plant spacing",
    ],
    generalCare: [
      "Stake or cage plants for support",
      "Prune lower leaves for airflow",
      "Inspect plants weekly",
    ],
  },
  {
    id: "potato",
    name: "Potato",
    overview:
      "A staple root crop that thrives in cool climates but is vulnerable to blight in wet, humid weather.",
    watering: "Maintain consistent soil moisture, especially during tuber formation.",
    fertilizer: "Apply balanced fertilizer with moderate nitrogen and higher potassium.",
    commonDiseaseRisks: ["Late Blight", "Early Blight", "Common Scab"],
    prevention: [
      "Use certified disease-free seed potatoes",
      "Practice crop rotation",
      "Avoid dense planting",
    ],
    generalCare: [
      "Hill soil around plants as they grow",
      "Monitor foliage during wet seasons",
      "Harvest carefully to avoid tuber damage",
    ],
  },
  {
    id: "corn",
    name: "Corn / Maize",
    overview:
      "A staple cereal crop grown widely, generally resilient but susceptible to certain rust and blight diseases.",
    watering: "Requires consistent moisture, particularly during tasseling and silking stages.",
    fertilizer: "Apply nitrogen-rich fertilizer in split doses through the growing season.",
    commonDiseaseRisks: ["Common Rust", "Leaf Blight", "Stalk Rot"],
    prevention: [
      "Plant resistant hybrid varieties",
      "Avoid overly dense planting",
      "Rotate with non-cereal crops",
    ],
    generalCare: [
      "Scout fields regularly for pests and disease",
      "Ensure proper drainage",
      "Control weeds early in the season",
    ],
  },
  {
    id: "apple",
    name: "Apple",
    overview:
      "A perennial fruit tree crop requiring consistent orchard management to prevent common fungal diseases.",
    watering: "Deep, infrequent watering is preferred over frequent shallow watering.",
    fertilizer: "Apply balanced orchard fertilizer in early spring based on soil testing.",
    commonDiseaseRisks: ["Apple Scab", "Fire Blight", "Powdery Mildew"],
    prevention: [
      "Choose disease-resistant varieties",
      "Prune annually for airflow",
      "Remove fallen leaves and fruit debris",
    ],
    generalCare: [
      "Prune during dormant season",
      "Monitor during wet spring weather",
      "Thin fruit for better quality",
    ],
  },
  {
    id: "bell-pepper",
    name: "Bell Pepper",
    overview:
      "A warm-season vegetable that grows best in full sun and well-drained soil; sensitive to bacterial leaf diseases in warm, wet weather.",
    watering: "Water regularly at the base, keeping soil evenly moist; avoid wetting leaves and waterlogging.",
    fertilizer: "Use balanced fertilizer, with extra potassium and calcium once fruits begin to set.",
    commonDiseaseRisks: ["Bacterial Spot"],
    prevention: [
      "Use certified disease-free seed or transplants",
      "Rotate crops and avoid planting after tomato or pepper",
      "Avoid working among wet plants",
    ],
    generalCare: [
      "Stake or cage plants to support the fruit",
      "Mulch to keep soil moisture even",
      "Inspect leaves weekly",
    ],
  },
  {
    id: "grape",
    name: "Grape",
    overview:
      "A perennial climbing vine grown for fruit that needs good sunlight and airflow; prone to fungal diseases in humid weather.",
    watering: "Water deeply but not too often once established, keeping water off leaves and bunches.",
    fertilizer: "Apply balanced fertilizer based on soil needs; avoid excess nitrogen that causes dense, disease-prone growth.",
    commonDiseaseRisks: ["Black Rot", "Esca (Black Measles)", "Leaf Blight"],
    prevention: [
      "Prune and train vines for good airflow",
      "Remove mummified berries and fallen leaves",
      "Avoid overhead irrigation",
    ],
    generalCare: [
      "Prune every year during the dormant season",
      "Support vines on a trellis",
      "Monitor leaves and bunches closely in wet weather",
    ],
  },
  {
    id: "cherry",
    name: "Cherry",
    overview:
      "A temperate fruit tree that prefers cool winters and well-drained soil; can suffer from fungal leaf and fruit diseases in humid weather.",
    watering: "Water young trees regularly; mature trees need deep watering in dry spells, without waterlogging.",
    fertilizer: "Use balanced fertilizer in early spring based on soil needs; avoid excess nitrogen.",
    commonDiseaseRisks: ["Powdery Mildew"],
    prevention: [
      "Prune for an open canopy and good airflow",
      "Remove infected shoots and fallen leaves",
      "Avoid overhead irrigation",
    ],
    generalCare: [
      "Prune during the dormant season",
      "Thin crowded branches",
      "Monitor leaves in warm, humid weather",
    ],
  },
  {
    id: "peach",
    name: "Peach",
    overview:
      "A warm-temperate fruit tree that needs full sun and well-drained soil; sensitive to bacterial and fungal diseases in wet spring weather.",
    watering: "Water deeply and regularly during fruit development, keeping soil moist but not waterlogged.",
    fertilizer: "Apply balanced fertilizer based on soil needs; excess nitrogen promotes soft growth that is prone to disease.",
    commonDiseaseRisks: ["Bacterial Spot"],
    prevention: [
      "Plant tolerant varieties where available",
      "Prune out infected twigs and keep the canopy open",
      "Avoid overhead irrigation",
    ],
    generalCare: [
      "Prune every year for light and airflow",
      "Thin fruit for better size and quality",
      "Monitor trees during wet spring weather",
    ],
  },
  {
    id: "strawberry",
    name: "Strawberry",
    overview:
      "A low-growing perennial fruit crop that likes full sun and well-drained soil; leaf diseases spread quickly in warm, humid, wet conditions.",
    watering: "Water at the base regularly, keeping soil moist but not waterlogged; drip irrigation works well.",
    fertilizer: "Use balanced fertilizer based on soil needs; avoid excess nitrogen that promotes soft, leafy growth.",
    commonDiseaseRisks: ["Leaf Scorch"],
    prevention: [
      "Plant certified disease-free plants",
      "Remove old and infected leaves",
      "Space plants for good airflow",
    ],
    generalCare: [
      "Mulch with straw to keep fruit clean and dry",
      "Renovate beds after harvest",
      "Inspect leaves weekly",
    ],
  },
];

const cropsNe: CropInformation[] = [
  {
    id: "tomato",
    name: "टमाटर",
    overview:
      "व्यापक रूपमा खेती गरिने न्यानो मौसमको बाली, आर्द्र अवस्थामा फफूंदीजन्य रोगप्रति संवेदनशील तर उचित हेरचाहमा राम्रो उत्पादन दिने।",
    watering: "जरामा नियमित पानी दिनुहोस्, माटो समान रूपमा ओसिलो राख्नुहोस् तर पानी जम्न नदिनुहोस्।",
    fertilizer: "फल लाग्ने अवस्थामा पर्याप्त पोटासियमसहित सन्तुलित मल प्रयोग गर्नुहोस्।",
    commonDiseaseRisks: ["अर्ली ब्लाइट", "लेट ब्लाइट", "लिफ कर्ल भाइरस"],
    prevention: [
      "हरेक सिजनमा बाली फेरबदल गर्नुहोस्",
      "माथिबाट पानी नहाल्नुहोस्",
      "बोटहरू बीच पर्याप्त दूरी राख्नुहोस्",
    ],
    generalCare: [
      "सहाराको लागि बोटलाई काठ वा पिंजरा दिनुहोस्",
      "हावा आवतजावतको लागि तल्ला पातहरू काटछाँट गर्नुहोस्",
      "साप्ताहिक रूपमा बोट निरीक्षण गर्नुहोस्",
    ],
  },
  {
    id: "potato",
    name: "आलु",
    overview:
      "चिसो हावापानीमा राम्रो हुने प्रमुख कन्दमूल बाली, तर आर्द्र मौसममा ब्लाइट रोगप्रति संवेदनशील।",
    watering: "विशेष गरी गेडा बन्ने बेलामा माटोमा निरन्तर चिस्यान कायम राख्नुहोस्।",
    fertilizer: "मध्यम नाइट्रोजन र बढी पोटासियमसहित सन्तुलित मल प्रयोग गर्नुहोस्।",
    commonDiseaseRisks: ["लेट ब्लाइट", "अर्ली ब्लाइट", "कमन स्क्याब"],
    prevention: [
      "प्रमाणित रोगमुक्त बीउ आलु प्रयोग गर्नुहोस्",
      "बाली फेरबदल अभ्यास गर्नुहोस्",
      "घना रोपाइँ नगर्नुहोस्",
    ],
    generalCare: [
      "बोट बढ्दै जाँदा वरिपरि माटो उठाउनुहोस्",
      "आर्द्र सिजनमा पातको निगरानी गर्नुहोस्",
      "गेडालाई क्षति नपुर्‍याई सावधानीपूर्वक झिक्नुहोस्",
    ],
  },
  {
    id: "corn",
    name: "मकै",
    overview:
      "व्यापक रूपमा खेती गरिने प्रमुख अन्न बाली, सामान्यतया बलियो तर केही रस्ट र ब्लाइट रोगप्रति संवेदनशील।",
    watering: "विशेष गरी फूल लाग्ने बेलामा निरन्तर चिस्यान आवश्यक पर्छ।",
    fertilizer: "बढ्दो सिजनभरि विभाजित मात्रामा नाइट्रोजनयुक्त मल प्रयोग गर्नुहोस्।",
    commonDiseaseRisks: ["कमन रस्ट", "लिफ ब्लाइट", "स्टक रट"],
    prevention: [
      "प्रतिरोधी हाइब्रिड जातहरू रोप्नुहोस्",
      "अत्यधिक घना रोपाइँबाट बच्नुहोस्",
      "अन्न बाहेकका बालीसँग फेरबदल गर्नुहोस्",
    ],
    generalCare: [
      "कीरा र रोगको लागि नियमित रूपमा खेत जाँच गर्नुहोस्",
      "उचित जलनिकास सुनिश्चित गर्नुहोस्",
      "सिजनको सुरुमै झारपात नियन्त्रण गर्नुहोस्",
    ],
  },
  {
    id: "apple",
    name: "स्याउ",
    overview:
      "सामान्य फफूंदीजन्य रोगबाट बच्न निरन्तर बगैंचा व्यवस्थापन आवश्यक पर्ने बहुवर्षीय फलफूल बाली।",
    watering: "पटक-पटक थोरै पानी दिनुभन्दा गहिरो र कम पटक पानी दिनु उपयुक्त हुन्छ।",
    fertilizer: "माटो परीक्षणको आधारमा वसन्त सुरुमा सन्तुलित बगैंचा मल प्रयोग गर्नुहोस्।",
    commonDiseaseRisks: ["एप्पल स्क्याब", "फायर ब्लाइट", "पाउडरी मिल्ड्यु"],
    prevention: [
      "रोग-प्रतिरोधी जातहरू छनौट गर्नुहोस्",
      "हावा आवतजावतको लागि वार्षिक काटछाँट गर्नुहोस्",
      "झरेका पात र फलका फोहोर हटाउनुहोस्",
    ],
    generalCare: [
      "सुषुप्त सिजनमा काटछाँट गर्नुहोस्",
      "आर्द्र वसन्त मौसममा निगरानी गर्नुहोस्",
      "राम्रो गुणस्तरको लागि फल पातलो पार्नुहोस्",
    ],
  },
  {
    id: "bell-pepper",
    name: "भेडे खुर्सानी",
    overview:
      "पूर्ण घाम र राम्रो निकास भएको माटोमा राम्रो हुने न्यानो मौसमको तरकारी बाली; न्यानो र भिजेको मौसममा ब्याक्टेरियाजन्य पात रोगप्रति संवेदनशील।",
    watering: "जरामा नियमित पानी दिनुहोस्, माटो समान रूपमा ओसिलो राख्नुहोस्; पात भिजाउन र पानी जम्न नदिनुहोस्।",
    fertilizer: "सन्तुलित मल प्रयोग गर्नुहोस्, फल लाग्न थालेपछि थप पोटासियम र क्याल्सियम दिनुहोस्।",
    commonDiseaseRisks: ["ब्याक्टेरियल स्पट"],
    prevention: [
      "प्रमाणित रोगमुक्त बीउ वा विरुवा प्रयोग गर्नुहोस्",
      "बाली फेरबदल गर्नुहोस् र टमाटर वा खुर्सानीपछि फेरि नरोप्नुहोस्",
      "भिजेका बोटबीच काम गर्नबाट जोगिनुहोस्",
    ],
    generalCare: [
      "फलको भारको लागि बोटलाई सहारा दिनुहोस्",
      "माटोको चिस्यान समान राख्न मल्च प्रयोग गर्नुहोस्",
      "साप्ताहिक रूपमा पातहरू निरीक्षण गर्नुहोस्",
    ],
  },
  {
    id: "grape",
    name: "अंगुर",
    overview:
      "फलका लागि खेती गरिने बहुवर्षीय लहरा बाली, जसलाई राम्रो घाम र हावा आवतजावत चाहिन्छ; आर्द्र मौसममा फफूंदीजन्य रोगप्रति संवेदनशील।",
    watering: "जरा जमेपछि गहिरो तर कम पटक पानी दिनुहोस्, पात र घारामा पानी नपरोस् भन्ने ध्यान दिनुहोस्।",
    fertilizer: "माटो परीक्षण अनुसार सन्तुलित मल दिनुहोस्; घना र रोगप्रति संवेदनशील वृद्धि गराउने अत्यधिक नाइट्रोजनबाट जोगिनुहोस्।",
    commonDiseaseRisks: ["ब्ल्याक रट", "एस्का (ब्ल्याक मिजल्स)", "लिफ ब्लाइट"],
    prevention: [
      "राम्रो हावा आवतजावतको लागि लहरालाई काटछाँट र व्यवस्थित गर्नुहोस्",
      "सुकेका दाना र झरेका पातहरू हटाउनुहोस्",
      "माथिबाट सिंचाइ नगर्नुहोस्",
    ],
    generalCare: [
      "सुषुप्त सिजनमा हरेक वर्ष काटछाँट गर्नुहोस्",
      "लहरालाई जालीमा सहारा दिनुहोस्",
      "भिजेको मौसममा पात र घारा नजिकबाट निगरानी गर्नुहोस्",
    ],
  },
  {
    id: "cherry",
    name: "चेरी",
    overview:
      "चिसो जाडो र राम्रो निकास भएको माटो मन पराउने समशीतोष्ण फलफूलको रूख; आर्द्र मौसममा फफूंदीजन्य पात र फलका रोगबाट प्रभावित हुन सक्छ।",
    watering: "साना रूखमा नियमित पानी दिनुहोस्; ठूला रूखलाई सुक्खा समयमा गहिरो सिंचाइ दिनुहोस् र पानी जम्न नदिनुहोस्।",
    fertilizer: "वसन्तको सुरुमा माटो परीक्षण अनुसार सन्तुलित मल दिनुहोस्; अत्यधिक नाइट्रोजनबाट जोगिनुहोस्।",
    commonDiseaseRisks: ["पाउडरी मिल्ड्यु"],
    prevention: [
      "खुला छहारी र हावा आवतजावतको लागि काटछाँट गर्नुहोस्",
      "संक्रमित हाँगा र झरेका पातहरू हटाउनुहोस्",
      "माथिबाट सिंचाइ नगर्नुहोस्",
    ],
    generalCare: [
      "सुषुप्त सिजनमा काटछाँट गर्नुहोस्",
      "भीडभाड भएका हाँगाहरू पातलो पार्नुहोस्",
      "न्यानो र आर्द्र मौसममा पातहरू निगरानी गर्नुहोस्",
    ],
  },
  {
    id: "peach",
    name: "आरु",
    overview:
      "पूर्ण घाम र राम्रो निकास भएको माटो चाहिने समशीतोष्ण फलफूलको रूख; वसन्तको भिजेको मौसममा ब्याक्टेरिया र फफूंदीजन्य रोगप्रति संवेदनशील।",
    watering: "फल बन्ने बेला नियमित गहिरो सिंचाइ दिनुहोस्, माटो ओसिलो राख्नुहोस् तर पानी जम्न नदिनुहोस्।",
    fertilizer: "माटो परीक्षण अनुसार सन्तुलित मल दिनुहोस्; अत्यधिक नाइट्रोजनले रोगप्रति संवेदनशील नरम वृद्धि गराउँछ।",
    commonDiseaseRisks: ["ब्याक्टेरियल स्पट"],
    prevention: [
      "उपलब्ध भए सहनशील जात लगाउनुहोस्",
      "संक्रमित हाँगा काटी छहारी खुला राख्नुहोस्",
      "माथिबाट सिंचाइ नगर्नुहोस्",
    ],
    generalCare: [
      "प्रकाश र हावा आवतजावतको लागि हरेक वर्ष काटछाँट गर्नुहोस्",
      "राम्रो आकार र गुणस्तरको लागि फल पातलो पार्नुहोस्",
      "भिजेको वसन्त मौसममा रूखहरू निगरानी गर्नुहोस्",
    ],
  },
  {
    id: "strawberry",
    name: "स्ट्रबेरी",
    overview:
      "पूर्ण घाम र राम्रो निकास भएको माटो मन पराउने होचो बहुवर्षीय फलफूल बाली; न्यानो र आर्द्र मौसममा पात रोगहरू छिट्टै फैलिन्छन्।",
    watering: "जरामा नियमित पानी दिनुहोस्, माटो ओसिलो राख्नुहोस् तर पानी जम्न नदिनुहोस्; थोपा सिंचाइ उत्तम हुन्छ।",
    fertilizer: "माटो परीक्षण अनुसार सन्तुलित मल दिनुहोस्; नरम, पातदार वृद्धि गराउने अत्यधिक नाइट्रोजनबाट जोगिनुहोस्।",
    commonDiseaseRisks: ["लिफ स्कर्च"],
    prevention: [
      "प्रमाणित रोगमुक्त बिरुवा लगाउनुहोस्",
      "पुराना र संक्रमित पातहरू हटाउनुहोस्",
      "राम्रो हावा आवतजावतको लागि बिरुवाबीच दूरी राख्नुहोस्",
    ],
    generalCare: [
      "फल सफा र सुक्खा राख्न परालको मल्च प्रयोग गर्नुहोस्",
      "कटनीपछि बेडको नवीकरण गर्नुहोस्",
      "साप्ताहिक रूपमा पातहरू निरीक्षण गर्नुहोस्",
    ],
  },
];

export function getCrops(language: Language): CropInformation[] {
  return language === "ne" ? cropsNe : cropsEn;
}

export function findCropById(id: string, language: Language): CropInformation | undefined {
  return getCrops(language).find((c) => c.id === id);
}
