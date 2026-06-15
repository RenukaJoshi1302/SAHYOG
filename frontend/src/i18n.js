import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    translation: {
      "nav": {
        "diseaseAI": "Disease AI",
        "mandiPrices": "Mandi Prices",
        "aiAssistant": "AI Assistant",
        "cropAdvisor": "Crop Advisor",
        "dashboard": "Dashboard",
        "profile": "Profile",
        "logout": "Logout",
        "login": "Login",
        "getStarted": "Get Started"
      },
      "home": {
        "title": "Farming Smarter<br /><span class='gradient-text'>with AI by your</span><br /><span class='text-sage-300'>side</span>",
        "subtitle": "SAHYOG combines AI disease detection, live mandi prices, and intelligent farming advice to help Maharashtra farmers grow more, earn more, and waste less.",
        "startForFree": "Start for Free",
        "viewPrices": "View Mandi Prices",
        "scroll": "Scroll to explore",
        "stats": {
          "districts": "Districts Covered",
          "crops": "Crop Types",
          "accuracy": "AI Accuracy",
          "availability": "Always Available"
        },
        "featuresHeader": "Core Features",
        "featuresTitle": "Everything a farmer needs",
        "featuresSubtitle": "From disease diagnosis to market prices — SAHYOG is your complete digital farming companion.",
        "explore": "Explore",
        "features": {
          "disease": {
            "title": "AI Disease Detection",
            "desc": "Upload a photo of your crop and get instant AI-powered disease diagnosis with treatment recommendations.",
            "badge": "New"
          },
          "mandi": {
            "title": "Live Mandi Tracker",
            "desc": "Real-time market prices from all Maharashtra mandis. Find the best market to sell your produce.",
            "badge": "Live"
          },
          "assistant": {
            "title": "AI Farming Assistant",
            "desc": "Get personalized farming advice, crop planning, and expert guidance powered by cutting-edge AI.",
            "badge": "AI"
          }
        },
        "howHeader": "How It Works",
        "howTitle": "Simple as 1-2-3",
        "how": {
          "step1": {
            "title": "Take a Photo",
            "desc": "Photograph your crop or plant showing any suspected disease or problem."
          },
          "step2": {
            "title": "AI Analyzes",
            "desc": "Our Groq AI engine analyzes the image and identifies diseases with high precision."
          },
          "step3": {
            "title": "Get Solutions",
            "desc": "Receive detailed treatment plans, medicine recommendations, and prevention tips."
          }
        },
        "testHeader": "Farmer Stories",
        "testTitle": "Trusted by farmers",
        "test": [
          { "name": "Ramesh Patil", "village": "Ahmednagar", "crop": "Onion Farmer", "text": "SAHYOG helped me detect leaf curl disease early. Saved my entire crop worth ₹2 lakhs!" },
          { "name": "Sunita Jadhav", "village": "Nashik", "crop": "Grape Grower", "text": "The mandi tracker is amazing. I found a market offering 30% better price than my local mandi." },
          { "name": "Vijay Shinde", "village": "Solapur", "crop": "Sugarcane Farmer", "text": "The AI assistant gave me perfect sowing advice for this season. My yield increased by 40%." }
        ],
        "ctaTitle": "Ready to farm smarter?",
        "ctaDesc": "Join thousands of Maharashtra farmers already using SAHYOG to protect their crops and maximize earnings.",
        "ctaBtn1": "Get Started Free",
        "ctaBtn2": "Try Disease AI"
      },
      "assistant": {
        "title": "SAHYOG AI",
        "subtitle": "SAHYOG Farming Assistant",
        "poweredBy": "Powered by Groq AI · Always online",
        "newChat": "New",
        "clearChat": "Clear",
        "quickPrompts": "Quick Questions",
        "recentChats": "Recent Chats",
        "placeholder": "Ask about crop disease, farming tips, mandi prices...",
        "footerHint": "SAHYOG AI specializes in Maharashtra agriculture. Press Enter to send."
      },
      "mandiTracker": {
        "title": "Live Mandi Tracker",
        "subtitle": "Maharashtra markets",
        "simulatedData": "Simulated Data",
        "refresh": "Refresh",
        "district": "District",
        "crop": "Crop",
        "searchMarket": "Search Market",
        "filterPlaceholder": "Filter markets...",
        "aiInsight": "AI Market Insight",
        "bestMarket": "Best market",
        "priceComparison": "Price Comparison",
        "marketPrices": "Market Prices",
        "markets": "markets",
        "fetching": "Fetching live prices...",
        "noMarkets": "No markets found",
        "table": {
          "market": "Market",
          "min": "Min",
          "modal": "Modal",
          "max": "Max",
          "qty": "Qty"
        },
        "topMarkets": "Top Markets",
        "bestPrices": "Best prices across Maharashtra",
        "loading": "Loading...",
        "priceGuide": "Price Guide",
        "unit": "Unit",
        "unitValue": "per Quintal (100 kg)",
        "currency": "Currency",
        "currencyValue": "Indian Rupee (₹)",
        "source": "Source",
        "sourceValue": "Maharashtra APMC",
        "updated": "Updated",
        "live": "Live"
      },
      "cropAdvisor": {
        "title": "Smart Crop Advisor",
        "subtitle": "AI-powered crop recommendation for your farm",
        "history": "History",
        "pastAnalyses": "Past Analyses",
        "noHistory": "No history yet",
        "newAnalysis": "← New Analysis",
        "getRecommendation": "Get AI Recommendation",
        "next": "Next",
        "back": "Back",
        "analyzing": "AI is analyzing your farm…",
        "analyzingDesc": "Gemini is studying your soil, climate, and market conditions",
        "bestCropLabel": "Best Crop Recommendation",
        "aiConfidence": "AI Confidence",
        "steps": { "location": "Location", "land": "Land", "soil": "Soil", "climate": "Climate", "preferences": "Preferences" },
        "stepDesc": { "1": "Tell us where your farm is located.", "2": "Describe your land and irrigation setup.", "3": "Share your soil characteristics for accurate matching.", "4": "Describe the climate conditions in your area.", "5": "Set your farming goals and preferences." },
        "fields": {
          "state": "State", "district": "District *", "taluka": "Taluka / Town", "village": "Village (optional)", "season": "Current Season *",
          "landArea": "Total Land Area *", "landType": "Land Type", "topography": "Topography", "irrigation": "Irrigation Available?",
          "waterSource": "Water Source", "waterQty": "Water Quantity",
          "soilType": "Soil Type *", "soilColor": "Soil Color", "soilPH": "pH Value (optional)",
          "nitrogen": "Nitrogen Level (N)", "phosphorus": "Phosphorus Level (P)", "potassium": "Potassium Level (K)", "organicMatter": "Organic Matter",
          "avgTemp": "Avg Temperature (°C)", "rainfall": "Annual Rainfall (mm)", "humidity": "Humidity", "wind": "Wind Conditions", "weather": "General Weather Pattern",
          "budget": "Budget Range", "profit": "Expected Profit Level", "duration": "Crop Duration Preference",
          "risk": "Risk Tolerance", "organic": "Organic Farming?", "prevCrop": "Previous Crop (optional)"
        },
        "results": {
          "duration": "Duration", "yield": "Yield", "investment": "Investment", "netProfit": "Net Profit",
          "difficulty": "Difficulty Level", "sustainability": "Sustainability Score",
          "aiReasoning": "AI Reasoning", "profitAnalysis": "Profit Analysis",
          "fertilizerRec": "Fertilizer Recommendations", "waterReq": "Water Requirements",
          "risks": "Risks Involved", "precautions": "Special Precautions", "farmerTips": "Farmer Tips",
          "marketDemand": "Market Demand", "altCrops": "Alternative Crops",
          "confidence": "confidence", "estInvestment": "Estimated Investment", "potRevenue": "Potential Revenue"
        }
      }
    }
  },
  mr: {
    translation: {
      "nav": {
        "diseaseAI": "रोग ओळख एआय",
        "mandiPrices": "बाजारभाव",
        "aiAssistant": "एआय सहाय्यक",
        "cropAdvisor": "पीक सल्लागार",
        "dashboard": "डॅशबोर्ड",
        "profile": "प्रोफाइल",
        "logout": "लॉगआउट",
        "login": "लॉगिन",
        "getStarted": "सुरुवात करा"
      },
      "home": {
        "title": "तुमच्या साथीला<br /><span class='gradient-text'>एआयसह हुशार</span><br /><span class='text-sage-300'>शेती</span>",
        "subtitle": "सहयोग एआय रोग ओळख, थेट बाजारभाव आणि बुद्धिमान शेती सल्ल्याची सांगड घालून महाराष्ट्रातील शेतकऱ्यांना अधिक उत्पादन, अधिक कमाई आणि कमी नुकसान करण्यास मदत करते.",
        "startForFree": "मोफत सुरू करा",
        "viewPrices": "बाजारभाव पहा",
        "scroll": "अधिक माहितीसाठी खाली स्क्रोल करा",
        "stats": {
          "districts": "जिल्ह्यांमध्ये उपलब्ध",
          "crops": "पिकांचे प्रकार",
          "accuracy": "एआय अचूकता",
          "availability": "नेहमी उपलब्ध"
        },
        "featuresHeader": "मुख्य वैशिष्ट्ये",
        "featuresTitle": "शेतकऱ्याला आवश्यक असणारे सर्व काही",
        "featuresSubtitle": "रोगाच्या निदानापासून ते बाजारभावापर्यंत — सहयोग हा तुमचा संपूर्ण डिजिटल शेती सोबती आहे.",
        "explore": "अन्वेषण करा",
        "features": {
          "disease": {
            "title": "एआय रोग ओळख",
            "desc": "तुमच्या पिकाचा फोटो अपलोड करा आणि उपचारांच्या शिफारशींसह त्वरित एआय-आधारित रोगाचे निदान मिळवा.",
            "badge": "नवीन"
          },
          "mandi": {
            "title": "थेट बाजारभाव ट्रॅकर",
            "desc": "महाराष्ट्रातील सर्व बाजार समित्यांमधील रिअल-टाइम बाजारभाव. तुमचे उत्पादन विकण्यासाठी सर्वोत्तम बाजार शोधा.",
            "badge": "थेट"
          },
          "assistant": {
            "title": "एआय शेती सहाय्यक",
            "desc": "अद्ययावत एआय द्वारे वैयक्तिकृत शेती सल्ला, पीक नियोजन आणि तज्ञांचे मार्गदर्शन मिळवा.",
            "badge": "एआय"
          }
        },
        "howHeader": "हे कसे काम करते",
        "howTitle": "१-२-३ इतके सोपे",
        "how": {
          "step1": {
            "title": "फोटो काढा",
            "desc": "कोणताही संशयित रोग किंवा समस्या दर्शविणाऱ्या तुमच्या पिकाचा किंवा झाडाचा फोटो काढा."
          },
          "step2": {
            "title": "एआय विश्लेषण करते",
            "desc": "आमचे Groq एआय इंजिन प्रतिमेचे विश्लेषण करते आणि उच्च अचूकतेसह रोगांची ओळख करते."
          },
          "step3": {
            "title": "उपाय मिळवा",
            "desc": "तपशीलवार उपचार योजना, औषधांच्या शिफारसी आणि प्रतिबंधात्मक टिप्स मिळवा."
          }
        },
        "testHeader": "शेतकऱ्यांच्या कथा",
        "testTitle": "शेतकऱ्यांचा विश्वास",
        "test": [
          { "name": "रमेश पाटील", "village": "अहमदनगर", "crop": "कांदा उत्पादक", "text": "सहयोगने मला लीफ कर्ल रोग लवकर शोधण्यात मदत केली. माझे २ लाख रुपयांचे संपूर्ण पीक वाचले!" },
          { "name": "सुनिता जाधव", "village": "नाशिक", "crop": "द्राक्ष उत्पादक", "text": "मंडी ट्रॅकर अप्रतिम आहे. मला माझ्या स्थानिक बाजारपेठेपेक्षा ३०% जास्त भाव देणारा बाजार सापडला." },
          { "name": "विजय शिंदे", "village": "सोलापूर", "crop": "ऊस उत्पादक", "text": "एआय सहाय्यकाने मला या हंगामासाठी अचूक पेरणीचा सल्ला दिला. माझ्या उत्पन्नात ४०% वाढ झाली." }
        ],
        "ctaTitle": "हुशारीने शेती करण्यास तयार आहात?",
        "ctaDesc": "त्यांच्या पिकांचे संरक्षण करण्यासाठी आणि जास्तीत जास्त कमाई करण्यासाठी सहयोगचा वापर करत असलेल्या महाराष्ट्रातील हजारो शेतकऱ्यांमध्ये सामील व्हा.",
        "ctaBtn1": "मोफत सुरुवात करा",
        "ctaBtn2": "रोग एआय वापरून पहा"
      },
      "assistant": {
        "title": "सहयोग एआय",
        "subtitle": "सहयोग शेती सहाय्यक",
        "poweredBy": "Groq एआय द्वारे समर्थित · नेहमी ऑनलाइन",
        "newChat": "नवीन",
        "clearChat": "पुसा",
        "quickPrompts": "त्वरित प्रश्न",
        "recentChats": "अलीकडील संभाषणे",
        "placeholder": "पिकांचे रोग, शेती टिप्स, बाजारभाव याबद्दल विचारा...",
        "footerHint": "सहयोग एआय महाराष्ट्र शेतीमध्ये तज्ञ आहे. पाठवण्यासाठी Enter दाबा."
      },
      "mandiTracker": {
        "title": "थेट बाजारभाव ट्रॅकर",
        "subtitle": "महाराष्ट्र बाजार समित्या",
        "simulatedData": "सिम्युलेटेड डेटा",
        "refresh": "रिफ्रेश करा",
        "district": "जिल्हा",
        "crop": "पीक",
        "searchMarket": "बाजार शोधा",
        "filterPlaceholder": "बाजार फिल्टर करा...",
        "aiInsight": "एआय बाजार विश्लेषण",
        "bestMarket": "सर्वोत्तम बाजार",
        "priceComparison": "किंमत तुलना",
        "marketPrices": "बाजार भाव",
        "markets": "बाजार",
        "fetching": "थेट किमती मिळवत आहे...",
        "noMarkets": "बाजार आढळले नाहीत",
        "table": {
          "market": "बाजार",
          "min": "किमान",
          "modal": "सर्वसाधारण",
          "max": "कमाल",
          "qty": "प्रमाण"
        },
        "topMarkets": "प्रमुख बाजार",
        "bestPrices": "महाराष्ट्रातील सर्वोत्तम किमती",
        "loading": "लोड होत आहे...",
        "priceGuide": "किंमत मार्गदर्शक",
        "unit": "एकक",
        "unitValue": "प्रति क्विंटल (१०० किलो)",
        "currency": "चलन",
        "currencyValue": "भारतीय रुपया (₹)",
        "source": "स्रोत",
        "sourceValue": "महाराष्ट्र कृषी उत्पन्न बाजार समिती",
        "updated": "अपडेटेड",
        "live": "थेट"
      },
      "cropAdvisor": {
        "title": "स्मार्ट पीक सल्लागार",
        "subtitle": "तुमच्या शेतासाठी एआय-आधारित पीक शिफारस",
        "history": "इतिहास",
        "pastAnalyses": "मागील विश्लेषणे",
        "noHistory": "अजून इतिहास नाही",
        "newAnalysis": "← नवीन विश्लेषण",
        "getRecommendation": "एआय शिफारस मिळवा",
        "next": "पुढे",
        "back": "मागे",
        "analyzing": "एआय तुमच्या शेताचे विश्लेषण करत आहे…",
        "analyzingDesc": "जेमिनी तुमची माती, हवामान आणि बाजाराच्या परिस्थितीचा अभ्यास करत आहे",
        "bestCropLabel": "सर्वोत्तम पीक शिफारस",
        "aiConfidence": "एआय आत्मविश्वास",
        "steps": { "location": "स्थान", "land": "जमीन", "soil": "माती", "climate": "हवामान", "preferences": "प्राधान्ये" },
        "stepDesc": { "1": "तुमचे शेत कुठे आहे ते सांगा.", "2": "तुमची जमीन आणि सिंचन व्यवस्था सांगा.", "3": "अचूक जुळणीसाठी मातीची माहिती द्या.", "4": "तुमच्या भागातील हवामान परिस्थिती सांगा.", "5": "तुमची शेती उद्दिष्टे आणि प्राधान्ये सेट करा." },
        "fields": {
          "state": "राज्य", "district": "जिल्हा *", "taluka": "तालुका / शहर", "village": "गाव (ऐच्छिक)", "season": "सध्याचा हंगाम *",
          "landArea": "एकूण जमीन क्षेत्र *", "landType": "जमिनीचा प्रकार", "topography": "भूगोल", "irrigation": "सिंचन उपलब्ध?",
          "waterSource": "पाण्याचा स्रोत", "waterQty": "पाण्याचे प्रमाण",
          "soilType": "मातीचा प्रकार *", "soilColor": "मातीचा रंग", "soilPH": "pH मूल्य (ऐच्छिक)",
          "nitrogen": "नायट्रोजन पातळी (N)", "phosphorus": "फॉस्फरस पातळी (P)", "potassium": "पोटॅशियम पातळी (K)", "organicMatter": "सेंद्रिय पदार्थ",
          "avgTemp": "सरासरी तापमान (°C)", "rainfall": "वार्षिक पर्जन्यमान (मिमी)", "humidity": "आर्द्रता", "wind": "वाऱ्याची परिस्थिती", "weather": "सामान्य हवामान नमुना",
          "budget": "बजेट श्रेणी", "profit": "अपेक्षित नफा पातळी", "duration": "पीक कालावधी प्राधान्य",
          "risk": "जोखीम सहनशीलता", "organic": "सेंद्रिय शेती?", "prevCrop": "मागील पीक (ऐच्छिक)"
        },
        "results": {
          "duration": "कालावधी", "yield": "उत्पन्न", "investment": "गुंतवणूक", "netProfit": "निव्वळ नफा",
          "difficulty": "कठीण पातळी", "sustainability": "टिकाऊपणा स्कोर",
          "aiReasoning": "एआय तर्क", "profitAnalysis": "नफा विश्लेषण",
          "fertilizerRec": "खत शिफारसी", "waterReq": "पाण्याची आवश्यकता",
          "risks": "जोखीम", "precautions": "विशेष सावधानता", "farmerTips": "शेतकरी टिप्स",
          "marketDemand": "बाजार मागणी", "altCrops": "पर्यायी पिके",
          "confidence": "आत्मविश्वास", "estInvestment": "अंदाजे गुंतवणूक", "potRevenue": "संभाव्य महसूल"
        }
      }
    }
  },
  hi: {
    translation: {
      "nav": {
        "diseaseAI": "रोग एआई",
        "mandiPrices": "मंडी भाव",
        "aiAssistant": "एआई सहायक",
        "cropAdvisor": "फसल सलाहकार",
        "dashboard": "डैशबोर्ड",
        "profile": "प्रोफ़ाइल",
        "logout": "लॉगआउट",
        "login": "लॉगिन",
        "getStarted": "शुरू करें"
      },
      "home": {
        "title": "आपके साथ<br /><span class='gradient-text'>एआई से समझदार</span><br /><span class='text-sage-300'>खेती</span>",
        "subtitle": "सहयोग एआई रोग का पता लगाने, लाइव मंडी भाव और स्मार्ट कृषि सलाह को मिलाकर महाराष्ट्र के किसानों को अधिक उगाने, अधिक कमाने और कम नुकसान करने में मदद करता है।",
        "startForFree": "मुफ्त में शुरू करें",
        "viewPrices": "मंडी भाव देखें",
        "scroll": "अधिक जानकारी के लिए नीचे स्क्रॉल करें",
        "stats": {
          "districts": "जिलों में उपलब्ध",
          "crops": "फसलों के प्रकार",
          "accuracy": "एआई सटीकता",
          "availability": "हमेशा उपलब्ध"
        },
        "featuresHeader": "मुख्य विशेषताएं",
        "featuresTitle": "एक किसान को जो कुछ भी चाहिए",
        "featuresSubtitle": "रोग निदान से लेकर बाजार मूल्य तक — सहयोग आपका संपूर्ण डिजिटल खेती साथी है।",
        "explore": "एक्सप्लोर करें",
        "features": {
          "disease": {
            "title": "एआई रोग पहचान",
            "desc": "अपनी फसल की एक तस्वीर अपलोड करें और उपचार की सिफारिशों के साथ तत्काल एआई-संचालित रोग निदान प्राप्त करें।",
            "badge": "नया"
          },
          "mandi": {
            "title": "लाइव मंडी ट्रैकर",
            "desc": "महाराष्ट्र की सभी मंडियों से वास्तविक समय के बाजार मूल्य। अपनी उपज बेचने के लिए सबसे अच्छा बाजार खोजें।",
            "badge": "लाइव"
          },
          "assistant": {
            "title": "एआई कृषि सहायक",
            "desc": "अत्याधुनिक एआई द्वारा संचालित व्यक्तिगत खेती सलाह, फसल योजना और विशेषज्ञ मार्गदर्शन प्राप्त करें।",
            "badge": "एआई"
          }
        },
        "howHeader": "यह कैसे काम करता है",
        "howTitle": "1-2-3 जितना आसान",
        "how": {
          "step1": {
            "title": "एक तस्वीर लें",
            "desc": "अपनी फसल या पौधे की तस्वीर लें जिसमें किसी भी संदिग्ध बीमारी या समस्या को दिखाया गया हो।"
          },
          "step2": {
            "title": "एआई विश्लेषण करता है",
            "desc": "हमारा Groq एआई इंजन छवि का विश्लेषण करता है और उच्च सटीकता के साथ बीमारियों की पहचान करता है।"
          },
          "step3": {
            "title": "समाधान प्राप्त करें",
            "desc": "विस्तृत उपचार योजनाएं, दवा की सिफारिशें और रोकथाम युक्तियां प्राप्त करें।"
          }
        },
        "testHeader": "किसान कहानियां",
        "testTitle": "किसानों द्वारा भरोसेमंद",
        "test": [
          { "name": "रमेश पाटिल", "village": "अहमदनगर", "crop": "प्याज किसान", "text": "सहयोग ने मुझे लीफ कर्ल रोग का जल्दी पता लगाने में मदद की। मेरी 2 लाख रुपये की पूरी फसल बचा ली!" },
          { "name": "सुनीता जाधव", "village": "नासिक", "crop": "अंगूर उत्पादक", "text": "मंडी ट्रैकर अद्भुत है। मुझे अपनी स्थानीय मंडी की तुलना में 30% बेहतर कीमत देने वाला बाज़ार मिला।" },
          { "name": "विजय शिंदे", "village": "सोलापुर", "crop": "गन्ना किसान", "text": "एआई सहायक ने मुझे इस सीज़न के लिए सही बुवाई सलाह दी। मेरी पैदावार में 40% की वृद्धि हुई।" }
        ],
        "ctaTitle": "समझदारी से खेती करने के लिए तैयार हैं?",
        "ctaDesc": "अपनी फसलों की रक्षा करने और कमाई को अधिकतम करने के लिए पहले से ही सहयोग का उपयोग कर रहे महाराष्ट्र के हजारों किसानों में शामिल हों।",
        "ctaBtn1": "मुफ्त में शुरू करें",
        "ctaBtn2": "रोग एआई आज़माएं"
      },
      "assistant": {
        "title": "सहयोग एआई",
        "subtitle": "सहयोग कृषि सहायक",
        "poweredBy": "Groq एआई द्वारा संचालित · हमेशा ऑनलाइन",
        "newChat": "नया",
        "clearChat": "साफ़ करें",
        "quickPrompts": "त्वरित प्रश्न",
        "recentChats": "हाल की बातचीत",
        "placeholder": "फसल रोग, खेती के टिप्स, मंडी भाव के बारे में पूछें...",
        "footerHint": "सहयोग एआई महाराष्ट्र कृषि में विशेषज्ञ है। भेजने के लिए Enter दबाएं।"
      },
      "mandiTracker": {
        "title": "लाइव मंडी ट्रैकर",
        "subtitle": "महाराष्ट्र मंडियां",
        "simulatedData": "सिम्युलेटेड डेटा",
        "refresh": "रिफ्रेश करें",
        "district": "ज़िला",
        "crop": "फ़सल",
        "searchMarket": "मंडी खोजें",
        "filterPlaceholder": "मंडी फ़िल्टर करें...",
        "aiInsight": "एआई बाजार विश्लेषण",
        "bestMarket": "सर्वश्रेष्ठ मंडी",
        "priceComparison": "मूल्य तुलना",
        "marketPrices": "मंडी भाव",
        "markets": "मंडियां",
        "fetching": "लाइव कीमतें प्राप्त कर रहा है...",
        "noMarkets": "कोई मंडी नहीं मिली",
        "table": {
          "market": "मंडी",
          "min": "न्यूनतम",
          "modal": "औसत",
          "max": "अधिकतम",
          "qty": "मात्रा"
        },
        "topMarkets": "प्रमुख मंडियां",
        "bestPrices": "महाराष्ट्र में सर्वोत्तम कीमतें",
        "loading": "लोड हो रहा है...",
        "priceGuide": "मूल्य मार्गदर्शिका",
        "unit": "इकाई",
        "unitValue": "प्रति क्विंटल (100 किलो)",
        "currency": "मुद्रा",
        "currencyValue": "भारतीय रुपया (₹)",
        "source": "स्रोत",
        "sourceValue": "महाराष्ट्र कृषि उपज मंडी समिति",
        "updated": "अद्यतन",
        "live": "लाइव"
      },
      "cropAdvisor": {
        "title": "स्मार्ट फसल सलाहकार",
        "subtitle": "आपके खेत के लिए एआई-आधारित फसल अनुशंसा",
        "history": "इतिहास",
        "pastAnalyses": "पिछले विश्लेषण",
        "noHistory": "अभी कोई इतिहास नहीं",
        "newAnalysis": "← नया विश्लेषण",
        "getRecommendation": "एआई अनुशंसा प्राप्त करें",
        "next": "आगे",
        "back": "वापस",
        "analyzing": "एआई आपके खेत का विश्लेषण कर रहा है…",
        "analyzingDesc": "जेमिनी आपकी मिट्टी, जलवायु और बाजार की स्थिति का अध्ययन कर रहा है",
        "bestCropLabel": "सर्वश्रेष्ठ फसल अनुशंसा",
        "aiConfidence": "एआई विश्वास",
        "steps": { "location": "स्थान", "land": "भूमि", "soil": "मिट्टी", "climate": "जलवायु", "preferences": "प्राथमिकताएं" },
        "stepDesc": { "1": "बताएं आपका खेत कहाँ स्थित है.", "2": "अपनी भूमि और सिंचाई व्यवस्था बताएं.", "3": "सटीक मिलान के लिए मिट्टी की जानकारी दें.", "4": "अपने क्षेत्र की जलवायु परिस्थिति बताएं.", "5": "अपने खेती के लक्ष्य और प्राथमिकताएं सेट करें." },
        "fields": {
          "state": "राज्य", "district": "जिला *", "taluka": "तालुका / शहर", "village": "गाँव (वैकल्पिक)", "season": "वर्तमान मौसम *",
          "landArea": "कुल भूमि क्षेत्र *", "landType": "भूमि प्रकार", "topography": "भौगोलिक स्थिति", "irrigation": "सिंचाई उपलब्ध?",
          "waterSource": "पानी का स्रोत", "waterQty": "पानी की मात्रा",
          "soilType": "मिट्टी का प्रकार *", "soilColor": "मिट्टी का रंग", "soilPH": "pH मान (वैकल्पिक)",
          "nitrogen": "नाइट्रोजन स्तर (N)", "phosphorus": "फॉस्फोरस स्तर (P)", "potassium": "पोटेशियम स्तर (K)", "organicMatter": "जैविक पदार्थ",
          "avgTemp": "औसत तापमान (°C)", "rainfall": "वार्षिक वर्षा (mm)", "humidity": "आर्द्रता", "wind": "हवा की स्थिति", "weather": "सामान्य मौसम पैटर्न",
          "budget": "बजट श्रेणी", "profit": "अपेक्षित लाभ स्तर", "duration": "फसल अवधि प्राथमिकता",
          "risk": "जोखिम सहनशीलता", "organic": "जैविक खेती?", "prevCrop": "पिछली फसल (वैकल्पिक)"
        },
        "results": {
          "duration": "अवधि", "yield": "उत्पादन", "investment": "निवेश", "netProfit": "शुद्ध लाभ",
          "difficulty": "कठिनाई स्तर", "sustainability": "स्थिरता स्कोर",
          "aiReasoning": "एआई तर्क", "profitAnalysis": "लाभ विश्लेषण",
          "fertilizerRec": "उर्वरक सिफारिशें", "waterReq": "पानी की आवश्यकता",
          "risks": "जोखिम", "precautions": "विशेष सावधानियां", "farmerTips": "किसान टिप्स",
          "marketDemand": "बाजार मांग", "altCrops": "वैकल्पिक फसलें",
          "confidence": "विश्वास", "estInvestment": "अनुमानित निवेश", "potRevenue": "संभावित राजस्व"
        }
      }
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: localStorage.getItem('sahyog_lang') || 'en',
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false // react already safes from xss
    }
  });

export default i18n;
