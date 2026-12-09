
document.addEventListener("DOMContentLoaded", function () {

    /* =====================================
       LANGUAGE SYSTEM
    ===================================== */

    const translations = {

        en: {
            logoAlt: "Athavale's official logo",
            navHome: "Home",
            navProducts: "Products",
            navAbout: "About Us",
            navContact: "Contact",
            navCart: "Cart",
            heroWelcome: "WELCOME TO ATHAVALE'S",
            heroTitle: "The Taste of Ratnagiri Alphonso,<br>Delivered to Your Home.",
            heroButton: "Explore Products",
            productsEyebrow: "OUR COLLECTION",
            productsTitle: "Explore Our Products",
            productsSubtitle: "Discover the finest quality products from Athavale's.",
            productImageAlt: "Fresh Ratnagiri Alphonso Hapus mangoes",
            productCategory: "FRESH FROM RATNAGIRI",
            productName: "Ratnagiri Alphonso Mangoes",
            productDescription: "Experience the rich taste, aroma and sweetness of authentic Ratnagiri Alphonso mangoes.",
            viewProduct: "View Product",
            familyImageAlt: "The family behind Athavale's",
            aboutEyebrow: "WHO WE ARE",
            aboutTitle: "A Family with a Shared Vision.",
            aboutDescription: "Athavale's is a family-led venture, built with a simple belief - to create something meaningful together.",
            valuesEyebrow: "WHAT WE BELIEVE IN",
            valuesTitle: "Values that Guide Us.",
            valuesSubtitle: "Everything we do is guided by a few simple but important values.",
            qualityTitle: "QUALITY",
            qualityDescription: "Thoughtful choices. Better experiences.",
            honestyTitle: "HONESTY",
            honestyDescription: "Transparency in everything we do.",
            trustTitle: "TRUST",
            trustDescription: "Relationships that last.",
            contactEyebrow: "GET IN TOUCH",
            contactTitle: "Contact Us",
            contactSubtitle: "Have a question? We'd love to hear from you.",
            whatsappTitle: "WhatsApp",
            whatsappDescription: "Have questions or want to place an order? Connect with us directly on WhatsApp.",
            whatsappButton: "Chat on WhatsApp",
            instagramTitle: "Instagram",
            instagramDescription: "Follow our journey and stay connected with the latest updates from Athavale's.",
            instagramButton: "Follow on Instagram",
            footerDescription: "Bringing the taste of Ratnagiri Alphonso mangoes closer to your home.",
            quickLinks: "Quick Links",
            connectWithUs: "Connect With Us",
            navWhatsApp: "WhatsApp",
            navInstagram: "Instagram",
            copyright: "© 2027 Athavale's. All Rights Reserved.",

            productFavourite: "Customer Favourite",
            productDescriptionFull: "Experience the rich taste, natural sweetness and beautiful aroma of authentic Ratnagiri Alphonso mangoes.",
            selectBox: "Select Your Box",
            dozen: "Dozen",
            price: "Price",
            seasonal: "Seasonal Availability",
            addCart: "Add to Cart",
            addedCart: "Added to Cart!",
            buyNow: "Buy Now",
            deliveryNote: "Free delivery available in Badlapur.",
            knowMangoes: "KNOW YOUR MANGOES",
            aboutProduct: "About This Product",
            aboutProductSubtitle: "Discover the story behind our Ratnagiri Alphonso mangoes.",
            roots: "Our Roots – Adivare, Ratnagiri",
            rootsP1: "Our journey begins in our very own mango orchard in Adivare, a village in Ratnagiri, Maharashtra.",
            rootsP2: "Every year, we grow our Alphonso mangoes in our own orchard. From carefully packing the mangoes to arranging their transportation, we personally look after every step of the journey.",
            rootsP3: "At Athavale's, we take pride in bringing the harvest from our own orchard to our customers.",
            orchardLocation: "Our Orchard Location",
            orchardSubtitle: "A glimpse of the place where our mango journey begins.",
            exploreMap: "Explore Adivare on Google Maps",
            reviewEyebrow: "YOUR EXPERIENCE MATTERS",
            reviewsTitle: "Customer Reviews",
            reviewsSubtitle: "Share your experience with Athavale's.",
            writeReview: "Write a Review",
            yourName: "Your Name",
            enterName: "Enter your name",
            yourRating: "Your Rating",
            selectRating: "Select rating",
            excellent: "Excellent",
            veryGood: "Very Good",
            good: "Good",
            average: "Average",
            poor: "Poor",
            yourReview: "Your Review",
            shareExperience: "Share your experience...",
            submitReview: "Submit Review",
            reviewsEmpty: "Customer reviews will appear here.",

            cartEyebrow: "YOUR SHOPPING BAG",
            cartTitle: "Shopping Cart",
            cartSubtitle: "Review your selected products before checkout.",
            emptyCart: "Your cart is empty",
            emptyCartText: "Looks like you haven't added anything to your cart yet.",
            exploreProducts: "Explore Products",
            orderSummary: "Order Summary",
            subtotal: "Subtotal",
            delivery: "Delivery",
            toConfirm: "To be confirmed",
            total: "Total",
            proceedCheckout: "Proceed to Checkout",
            continueShopping: "Continue Shopping",
            remove: "Remove",
            perBox: "/ box",

            checkoutTitle: "Checkout",
            checkoutSubtitle: "Enter your details to complete your order.",
            deliveryDetails: "Delivery Details",
            fullName: "Full Name",
            enterFullName: "Enter your full name",
            mobileNumber: "Mobile Number",
            enterMobile: "Enter 10-digit mobile number",
            fullAddress: "Full Address",
            enterAddress: "House no., Building, Street, Area",
            pinCode: "PIN Code",
            enterPin: "Enter 6-digit PIN code",
            continueOrder: "Continue to Place Order",
            yourOrder: "Your Order",
            cartItemsAppear: "Your cart items will appear here.",
            freeDelivery: "Free Delivery",
            chargesConfirm: "Charges to be confirmed",
            cartEmptyAlert: "Your cart is empty.",
            selectQuantityAlert: "Please select a box quantity first.",
            validQuantityAlert: "Please select a valid box quantity.",
            fillReviewAlert: "Please fill in all review details."
        },

        hi: {
            logoAlt: "आठवले's आधिकारिक लोगो",
            navHome: "होम",
            navProducts: "उत्पाद",
            navAbout: "हमारे बारे में",
            navContact: "संपर्क",
            navCart: "कार्ट",
            heroWelcome: "आठवले's में आपका स्वागत है",
            heroTitle: "रत्नागिरी हापुस का स्वाद,<br>अब आपके घर तक।",
            heroButton: "उत्पाद देखें",
            productsEyebrow: "हमारा संग्रह",
            productsTitle: "हमारे उत्पाद देखें",
            productsSubtitle: "आठवले's के बेहतरीन गुणवत्ता वाले उत्पादों को जानें।",
            productImageAlt: "ताज़े रत्नागिरी हापुस आम",
            productCategory: "सीधे रत्नागिरी से",
            productName: "रत्नागिरी हापुस आम",
            productDescription: "असली रत्नागिरी हापुस आमों के भरपूर स्वाद, खुशबू और प्राकृतिक मिठास का अनुभव करें।",
            viewProduct: "उत्पाद देखें",
            familyImageAlt: "आठवले's के पीछे का परिवार",
            aboutEyebrow: "हम कौन हैं",
            aboutTitle: "एक साझा सोच वाला परिवार।",
            aboutDescription: "आठवले's एक पारिवारिक पहल है, जिसकी शुरुआत साथ मिलकर कुछ सार्थक बनाने के विश्वास से हुई है।",
            valuesEyebrow: "हमारे विश्वास",
            valuesTitle: "हमारे मार्गदर्शक मूल्य।",
            valuesSubtitle: "हमारा हर काम कुछ सरल लेकिन महत्वपूर्ण मूल्यों से प्रेरित है।",
            qualityTitle: "गुणवत्ता",
            qualityDescription: "सोच-समझकर किए गए चुनाव। बेहतर अनुभव।",
            honestyTitle: "ईमानदारी",
            honestyDescription: "हमारे हर काम में पारदर्शिता।",
            trustTitle: "विश्वास",
            trustDescription: "लंबे समय तक निभने वाले रिश्ते।",
            contactEyebrow: "हमसे जुड़ें",
            contactTitle: "संपर्क करें",
            contactSubtitle: "कोई सवाल है? हमें आपसे बात करके खुशी होगी।",
            whatsappTitle: "व्हाट्सऐप",
            whatsappDescription: "कोई सवाल है या ऑर्डर देना चाहते हैं? सीधे व्हाट्सऐप पर हमसे जुड़ें।",
            whatsappButton: "व्हाट्सऐप पर बात करें",
            instagramTitle: "इंस्टाग्राम",
            instagramDescription: "हमारी यात्रा से जुड़ें और आठवले's की नई जानकारियों से अपडेट रहें।",
            instagramButton: "इंस्टाग्राम पर फॉलो करें",
            footerDescription: "रत्नागिरी हापुस का स्वाद आपके घर तक पहुँचाते हुए।",
            quickLinks: "त्वरित लिंक",
            connectWithUs: "हमसे जुड़ें",
            navWhatsApp: "व्हाट्सऐप",
            navInstagram: "इंस्टाग्राम",
            copyright: "© 2027 आठवले's. सर्वाधिकार सुरक्षित।",

            productFavourite: "ग्राहकों की पसंद",
            productDescriptionFull: "असली रत्नागिरी हापुस आमों के भरपूर स्वाद, प्राकृतिक मिठास और मनमोहक खुशबू का अनुभव करें।",
            selectBox: "अपना बॉक्स चुनें",
            dozen: "दर्जन",
            price: "कीमत",
            seasonal: "मौसमी उपलब्धता",
            addCart: "कार्ट में जोड़ें",
            addedCart: "कार्ट में जोड़ दिया!",
            buyNow: "अभी खरीदें",
            deliveryNote: "बदलापुर में मुफ्त डिलीवरी उपलब्ध है।",
            knowMangoes: "अपने आमों को जानें",
            aboutProduct: "इस उत्पाद के बारे में",
            aboutProductSubtitle: "हमारे रत्नागिरी हापुस आमों की कहानी जानें।",
            roots: "हमारी जड़ें – आदिवरे, रत्नागिरी",
            rootsP1: "हमारी यात्रा महाराष्ट्र के रत्नागिरी जिले के आदिवरे गाँव में स्थित अपने आम के बाग से शुरू होती है।",
            rootsP2: "हर साल हम अपने ही बाग में हापुस आम उगाते हैं। आमों की सावधानीपूर्वक पैकिंग से लेकर उनके परिवहन की व्यवस्था तक, हम हर कदम का व्यक्तिगत ध्यान रखते हैं।",
            rootsP3: "आठवले's में हमें अपने बाग की फसल सीधे ग्राहकों तक पहुँचाने पर गर्व है।",
            orchardLocation: "हमारे बाग का स्थान",
            orchardSubtitle: "उस जगह की एक झलक जहाँ से आमों की हमारी यात्रा शुरू होती है।",
            exploreMap: "गूगल मैप्स पर आदिवरे देखें",
            reviewEyebrow: "आपका अनुभव हमारे लिए महत्वपूर्ण है",
            reviewsTitle: "ग्राहकों की समीक्षाएँ",
            reviewsSubtitle: "आठवले's के साथ अपना अनुभव साझा करें।",
            writeReview: "समीक्षा लिखें",
            yourName: "आपका नाम",
            enterName: "अपना नाम लिखें",
            yourRating: "आपकी रेटिंग",
            selectRating: "रेटिंग चुनें",
            excellent: "बेहतरीन",
            veryGood: "बहुत अच्छा",
            good: "अच्छा",
            average: "औसत",
            poor: "खराब",
            yourReview: "आपकी समीक्षा",
            shareExperience: "अपना अनुभव साझा करें...",
            submitReview: "समीक्षा भेजें",
            reviewsEmpty: "ग्राहकों की समीक्षाएँ यहाँ दिखाई देंगी।",

            cartEyebrow: "आपका शॉपिंग बैग",
            cartTitle: "शॉपिंग कार्ट",
            cartSubtitle: "चेकआउट से पहले चुने गए उत्पादों की जाँच करें।",
            emptyCart: "आपका कार्ट खाली है",
            emptyCartText: "लगता है आपने अभी तक कार्ट में कुछ नहीं जोड़ा है।",
            exploreProducts: "उत्पाद देखें",
            orderSummary: "ऑर्डर का सारांश",
            subtotal: "उप-कुल",
            delivery: "डिलीवरी",
            toConfirm: "पुष्टि की जानी है",
            total: "कुल राशि",
            proceedCheckout: "चेकआउट के लिए आगे बढ़ें",
            continueShopping: "खरीदारी जारी रखें",
            remove: "हटाएँ",
            perBox: "/ बॉक्स",

            checkoutTitle: "चेकआउट",
            checkoutSubtitle: "अपना ऑर्डर पूरा करने के लिए अपनी जानकारी भरें।",
            deliveryDetails: "डिलीवरी का विवरण",
            fullName: "पूरा नाम",
            enterFullName: "अपना पूरा नाम लिखें",
            mobileNumber: "मोबाइल नंबर",
            enterMobile: "10 अंकों का मोबाइल नंबर लिखें",
            fullAddress: "पूरा पता",
            enterAddress: "मकान नंबर, बिल्डिंग, सड़क, क्षेत्र",
            pinCode: "पिन कोड",
            enterPin: "6 अंकों का पिन कोड लिखें",
            continueOrder: "ऑर्डर देने के लिए आगे बढ़ें",
            yourOrder: "आपका ऑर्डर",
            cartItemsAppear: "आपके कार्ट के उत्पाद यहाँ दिखाई देंगे।",
            freeDelivery: "मुफ्त डिलीवरी",
            chargesConfirm: "डिलीवरी शुल्क की पुष्टि की जाएगी",
            cartEmptyAlert: "आपका कार्ट खाली है।",
            selectQuantityAlert: "कृपया पहले बॉक्स की मात्रा चुनें।",
            validQuantityAlert: "कृपया सही बॉक्स मात्रा चुनें।",
            fillReviewAlert: "कृपया समीक्षा की सभी जानकारी भरें।"
        },

        mr: {
            logoAlt: "आठवले's अधिकृत लोगो",
            navHome: "मुख्यपृष्ठ",
            navProducts: "उत्पादने",
            navAbout: "आमच्याबद्दल",
            navContact: "संपर्क",
            navCart: "कार्ट",
            heroWelcome: "आठवले's मध्ये आपले स्वागत आहे",
            heroTitle: "रत्नागिरी हापूसची चव,<br>आता थेट तुमच्या घरी.",
            heroButton: "उत्पादने पहा",
            productsEyebrow: "आमचा संग्रह",
            productsTitle: "आमची उत्पादने पहा",
            productsSubtitle: "आठवले's ची उत्कृष्ट दर्जाची उत्पादने जाणून घ्या.",
            productImageAlt: "ताजे रत्नागिरी हापूस आंबे",
            productCategory: "थेट रत्नागिरीहून",
            productName: "रत्नागिरी हापूस आंबे",
            productDescription: "अस्सल रत्नागिरी हापूस आंब्यांची समृद्ध चव, सुगंध आणि नैसर्गिक गोडव्याचा अनुभव घ्या.",
            viewProduct: "उत्पादन पहा",
            familyImageAlt: "आठवले's च्या मागील कुटुंब",
            aboutEyebrow: "आम्ही कोण आहोत",
            aboutTitle: "एक समान ध्येय असलेले कुटुंब.",
            aboutDescription: "आठवले's हा कुटुंबाने एकत्रितपणे सुरू केलेला उपक्रम आहे. एकत्र मिळून काहीतरी अर्थपूर्ण घडवण्याचा आमचा विश्वास आहे.",
            valuesEyebrow: "आमची मूल्ये",
            valuesTitle: "आम्हाला दिशा देणारी मूल्ये.",
            valuesSubtitle: "आमच्या प्रत्येक कृतीमागे काही साधी पण महत्त्वाची मूल्ये आहेत.",
            qualityTitle: "दर्जा",
            qualityDescription: "विचारपूर्वक निवड. उत्तम अनुभव.",
            honestyTitle: "प्रामाणिकपणा",
            honestyDescription: "प्रत्येक गोष्टीत पारदर्शकता.",
            trustTitle: "विश्वास",
            trustDescription: "दीर्घकाळ टिकणारी नाती.",
            contactEyebrow: "आमच्याशी संपर्क साधा",
            contactTitle: "संपर्क",
            contactSubtitle: "काही प्रश्न आहेत? आम्हाला तुमच्याशी बोलायला आवडेल.",
            whatsappTitle: "व्हॉट्सॲप",
            whatsappDescription: "काही प्रश्न आहेत किंवा ऑर्डर द्यायची आहे? थेट व्हॉट्सॲपवर आमच्याशी संपर्क साधा.",
            whatsappButton: "व्हॉट्सॲपवर बोला",
            instagramTitle: "इन्स्टाग्राम",
            instagramDescription: "आमच्या प्रवासाशी जोडलेले राहा आणि आठवले's च्या नवीन अपडेट्स जाणून घ्या.",
            instagramButton: "इन्स्टाग्रामवर फॉलो करा",
            footerDescription: "रत्नागिरी हापूसची चव तुमच्या घरापर्यंत पोहोचवत आहोत.",
            quickLinks: "महत्त्वाच्या लिंक्स",
            connectWithUs: "आमच्याशी जोडा",
            navWhatsApp: "व्हॉट्सॲप",
            navInstagram: "इन्स्टाग्राम",
            copyright: "© 2027 आठवले's. सर्व हक्क राखीव.",

            productFavourite: "ग्राहकांची पसंती",
            productDescriptionFull: "अस्सल रत्नागिरी हापूस आंब्यांची समृद्ध चव, नैसर्गिक गोडवा आणि मनमोहक सुगंध अनुभव घ्या.",
            selectBox: "तुमची पेटी निवडा",
            dozen: "डझन",
            price: "किंमत",
            seasonal: "हंगामी उपलब्धता",
            addCart: "कार्टमध्ये जोडा",
            addedCart: "कार्टमध्ये जोडले!",
            buyNow: "आत्ताच खरेदी करा",
            deliveryNote: "बदलापूरमध्ये मोफत डिलिव्हरी उपलब्ध आहे.",
            knowMangoes: "तुमचे आंबे जाणून घ्या",
            aboutProduct: "या उत्पादनाबद्दल",
            aboutProductSubtitle: "आमच्या रत्नागिरी हापूस आंब्यांची गोष्ट जाणून घ्या.",
            roots: "आमची मुळे – आदिवरे, रत्नागिरी",
            rootsP1: "आमचा प्रवास महाराष्ट्रातील रत्नागिरी जिल्ह्यातील आदिवरे या गावातील आमच्या स्वतःच्या आंब्याच्या बागेतून सुरू होतो.",
            rootsP2: "दरवर्षी आम्ही आमच्या स्वतःच्या बागेत हापूस आंबे पिकवतो. आंब्यांचे काळजीपूर्वक पॅकिंग करण्यापासून ते त्यांच्या वाहतुकीची व्यवस्था करण्यापर्यंत प्रत्येक टप्प्यावर आम्ही स्वतः लक्ष देतो.",
            rootsP3: "आठवले's येथे आमच्या स्वतःच्या बागेतील आंब्यांचा हंगाम ग्राहकांपर्यंत पोहोचवण्याचा आम्हाला अभिमान आहे.",
            orchardLocation: "आमच्या आंब्याच्या बागेचे ठिकाण",
            orchardSubtitle: "जिथून आमच्या आंब्यांचा प्रवास सुरू होतो त्या ठिकाणाची एक झलक.",
            exploreMap: "गुगल मॅप्सवर आदिवरे पहा",
            reviewEyebrow: "तुमचा अनुभव आमच्यासाठी महत्त्वाचा आहे",
            reviewsTitle: "ग्राहकांचे अभिप्राय",
            reviewsSubtitle: "आठवले's सोबतचा तुमचा अनुभव सांगा.",
            writeReview: "अभिप्राय लिहा",
            yourName: "तुमचे नाव",
            enterName: "तुमचे नाव लिहा",
            yourRating: "तुमचे रेटिंग",
            selectRating: "रेटिंग निवडा",
            excellent: "उत्कृष्ट",
            veryGood: "खूप छान",
            good: "छान",
            average: "ठीक",
            poor: "खराब",
            yourReview: "तुमचा अभिप्राय",
            shareExperience: "तुमचा अनुभव सांगा...",
            submitReview: "अभिप्राय पाठवा",
            reviewsEmpty: "ग्राहकांचे अभिप्राय येथे दिसतील.",

            cartEyebrow: "तुमची खरेदीची पिशवी",
            cartTitle: "शॉपिंग कार्ट",
            cartSubtitle: "चेकआउट करण्यापूर्वी निवडलेल्या उत्पादनांची खात्री करा.",
            emptyCart: "तुमचा कार्ट रिकामा आहे",
            emptyCartText: "तुम्ही अजून कार्टमध्ये कोणतेही उत्पादन जोडलेले दिसत नाही.",
            exploreProducts: "उत्पादने पहा",
            orderSummary: "ऑर्डरचा तपशील",
            subtotal: "एकूण उपरक्कम",
            delivery: "डिलिव्हरी",
            toConfirm: "पुष्टी करणे बाकी",
            total: "एकूण रक्कम",
            proceedCheckout: "चेकआउटसाठी पुढे जा",
            continueShopping: "खरेदी सुरू ठेवा",
            remove: "काढून टाका",
            perBox: "/ पेटी",

            checkoutTitle: "चेकआउट",
            checkoutSubtitle: "तुमची ऑर्डर पूर्ण करण्यासाठी तुमची माहिती भरा.",
            deliveryDetails: "डिलिव्हरीचा तपशील",
            fullName: "पूर्ण नाव",
            enterFullName: "तुमचे पूर्ण नाव लिहा",
            mobileNumber: "मोबाईल नंबर",
            enterMobile: "१० अंकी मोबाईल नंबर लिहा",
            fullAddress: "संपूर्ण पत्ता",
            enterAddress: "घर क्रमांक, इमारत, रस्ता, परिसर",
            pinCode: "पिन कोड",
            enterPin: "६ अंकी पिन कोड लिहा",
            continueOrder: "ऑर्डर देण्यासाठी पुढे जा",
            yourOrder: "तुमची ऑर्डर",
            cartItemsAppear: "तुमच्या कार्टमधील उत्पादने येथे दिसतील.",
            freeDelivery: "मोफत डिलिव्हरी",
            chargesConfirm: "डिलिव्हरी शुल्काची पुष्टी केली जाईल",
            cartEmptyAlert: "तुमचा कार्ट रिकामा आहे.",
            selectQuantityAlert: "कृपया आधी पेटीची संख्या निवडा.",
            validQuantityAlert: "कृपया योग्य पेटीची संख्या निवडा.",
            fillReviewAlert: "कृपया अभिप्रायाची सर्व माहिती भरा."
        }
    };


    let currentLanguage = localStorage.getItem("athavalesLanguage") || "en";

    if (!translations[currentLanguage]) {
        currentLanguage = "en";
    }

    function t(key) {
        return translations[currentLanguage][key] ||
            translations.en[key] ||
            key;
    }


    /* =====================================
       LANGUAGE APPLICATION
    ===================================== */

    function setText(selector, key) {
        const element = document.querySelector(selector);
        if (element) element.textContent = t(key);
    }

    function setPlaceholder(selector, key) {
        const element = document.querySelector(selector);
        if (element) element.placeholder = t(key);
    }

    function applyTranslations() {

        document.documentElement.lang = currentLanguage;

        document.querySelectorAll("[data-i18n]").forEach(function (element) {
            const key = element.dataset.i18n;

            if (translations[currentLanguage][key]) {
                element.innerHTML = t(key);
            }
        });

        document.querySelectorAll("[data-i18n-alt]").forEach(function (element) {
            element.alt = t(element.dataset.i18nAlt);
        });

        const logoPath = currentLanguage === "en"
            ? "assets/logo-english.png"
            : "assets/logo-marathi.png";

        document.querySelectorAll("#siteLogo, #footerLogo").forEach(function (logo) {
            logo.src = logoPath;
            logo.alt = t("logoAlt");
        });


        /* PRODUCT PAGE */

        setText(".product-rating", "productFavourite");
        setText(".product-description", "productDescriptionFull");
        setText(".quantity-section h3", "selectBox");
        setText(".product-price span", "price");
        setText(".stock-status", "seasonal");
        setText("#addToCartBtn", "addCart");
        setText("#buyNowBtn", "buyNow");
        setText(".delivery-note", "deliveryNote");

        document.querySelectorAll(".quantity-option").forEach(function (button) {
            const quantity = button.dataset.quantity || "";
            const number = quantity.split(" ")[0];
            button.textContent = number + " " + t("dozen");
        });

        const productHeadings = document.querySelectorAll(".product-about-section .section-heading");

        if (productHeadings.length) {
            setText(".product-about-section .section-heading p", "knowMangoes");
            setText(".product-about-section .section-heading h2", "aboutProduct");
            setText(".product-about-section .section-heading span", "aboutProductSubtitle");
        }

        const aboutContent = document.querySelector(".product-about-content");

        if (aboutContent) {
            const headings = aboutContent.querySelectorAll("h3");
            const paragraphs = aboutContent.querySelectorAll("p");

            if (headings[0]) headings[0].textContent = t("roots");
            if (headings[1]) headings[1].textContent = t("orchardLocation");

            if (paragraphs[0]) paragraphs[0].textContent = t("rootsP1");
            if (paragraphs[1]) paragraphs[1].textContent = t("rootsP2");
            if (paragraphs[2]) paragraphs[2].textContent = t("rootsP3");
            if (paragraphs[3]) paragraphs[3].textContent = t("orchardSubtitle");
            if (paragraphs[4]) {
                const mapLink = paragraphs[4].querySelector("a");
                if (mapLink) mapLink.textContent = t("exploreMap");
            }
        }

        const mapFrame = document.querySelector(".adivare-map-wrapper iframe");
        if (mapFrame) {
            mapFrame.title = currentLanguage === "mr"
                ? "आदिवरे, रत्नागिरीचा नकाशा"
                : currentLanguage === "hi"
                    ? "आदिवरे, रत्नागिरी का नक्शा"
                    : "Geographical map of Adivare, Ratnagiri";
        }


        /* REVIEWS */

        const reviewSection = document.querySelector(".reviews-section");

        if (reviewSection) {
            setText(".reviews-section .section-heading p", "reviewEyebrow");
            setText(".reviews-section .section-heading h2", "reviewsTitle");
            setText(".reviews-section .section-heading span", "reviewsSubtitle");
            setText(".review-form h3", "writeReview");

            setText("label[for='reviewName']", "yourName");
            setText("label[for='reviewRating']", "yourRating");
            setText("label[for='reviewMessage']", "yourReview");

            setPlaceholder("#reviewName", "enterName");
            setPlaceholder("#reviewMessage", "shareExperience");

            setText("#customerReviewForm button[type='submit']", "submitReview");
            setText(".no-reviews-message p", "reviewsEmpty");

            const ratingSelect = document.getElementById("reviewRating");

            if (ratingSelect) {
                const options = ratingSelect.options;

                if (options[0]) options[0].textContent = t("selectRating");
                if (options[1]) options[1].textContent = "★★★★★ - " + t("excellent");
                if (options[2]) options[2].textContent = "★★★★ - " + t("veryGood");
                if (options[3]) options[3].textContent = "★★★ - " + t("good");
                if (options[4]) options[4].textContent = "★★ - " + t("average");
                if (options[5]) options[5].textContent = "★ - " + t("poor");
            }
        }


        /* CART PAGE */

        const cartSection = document.querySelector(".cart-section");

        if (cartSection) {
            setText(".cart-section .section-heading p", "cartEyebrow");
            setText(".cart-section .section-heading h2", "cartTitle");
            setText(".cart-section .section-heading span", "cartSubtitle");

            setText(".empty-cart h3", "emptyCart");

            const emptyText = document.querySelector(".empty-cart p");
            if (emptyText) emptyText.textContent = t("emptyCartText");

            setText(".empty-cart .primary-btn", "exploreProducts");
            setText(".cart-summary h3", "orderSummary");

            const summaryRows = document.querySelectorAll(".cart-summary .summary-row");

            if (summaryRows[0]) {
                summaryRows[0].querySelector("span").textContent = t("subtotal");
            }

            if (summaryRows[1]) {
                summaryRows[1].querySelector("span").textContent = t("delivery");
                summaryRows[1].querySelector("strong").textContent = t("toConfirm");
            }

            setText(".cart-summary .summary-total span", "total");
            setText(".cart-summary .checkout-btn", "proceedCheckout");
            setText(".cart-summary .continue-shopping", "continueShopping");
        }


        /* CHECKOUT PAGE */

        const checkoutSection = document.querySelector(".checkout-section");

        if (checkoutSection) {
            setText(".checkout-section h1", "checkoutTitle");

            const intro = checkoutSection.querySelector(":scope > .container > p");
            if (intro) intro.textContent = t("checkoutSubtitle");

            setText(".checkout-form h2", "deliveryDetails");
            setText("label[for='customerName']", "fullName");
            setText("label[for='customerMobile']", "mobileNumber");
            setText("label[for='customerAddress']", "fullAddress");
            setText("label[for='customerPincode']", "pinCode");

            setPlaceholder("#customerName", "enterFullName");
            setPlaceholder("#customerMobile", "enterMobile");
            setPlaceholder("#customerAddress", "enterAddress");
            setPlaceholder("#customerPincode", "enterPin");

            setText("#checkoutForm button[type='submit']", "continueOrder");
            setText(".checkout-order-summary h2", "yourOrder");

            const checkoutDeliveryLabel = document.querySelector(
                ".checkout-order-summary .summary-row:nth-of-type(2) span"
            );

            if (checkoutDeliveryLabel) {
                checkoutDeliveryLabel.textContent = t("delivery");
            }

            const checkoutSubtotalLabel = document.querySelector(
                ".checkout-order-summary .summary-row:nth-of-type(1) span"
            );

            if (checkoutSubtotalLabel) {
                checkoutSubtotalLabel.textContent = t("subtotal");
            }

            setText(".checkout-order-summary .summary-total span", "total");
        }


        /* FOOTERS */

        const footerText = document.querySelector(".site-footer .container > p");

        if (footerText) {
            footerText.textContent = t("copyright");
        }

        const simpleFooter = document.querySelector(".footer > p");

        if (simpleFooter) {
            simpleFooter.textContent = t("copyright");
        }


        /* LANGUAGE SELECTOR */

        const selector = document.getElementById("languageSelector");

        if (selector) {
            selector.value = currentLanguage;
        }

        renderCart();
        renderCheckout();
    }


    const languageSelector = document.getElementById("languageSelector");

    if (languageSelector) {
        languageSelector.addEventListener("change", function () {
            currentLanguage = languageSelector.value;

            localStorage.setItem("athavalesLanguage", currentLanguage);

            applyTranslations();
        });
    }


    /* =====================================
       IMAGE GALLERY
    ===================================== */

    const mainImage = document.getElementById("mainProductImage");
    const thumbnails = document.querySelectorAll(".thumbnail");
    const previousButton = document.querySelector(".gallery-prev");
    const nextButton = document.querySelector(".gallery-next");

    if (mainImage && thumbnails.length > 0) {
        let currentIndex = 0;

        const images = Array.from(thumbnails).map(function (thumbnail) {
            return thumbnail.dataset.image;
        });

        function showImage(index) {
            currentIndex = (index + images.length) % images.length;
            mainImage.src = images[currentIndex];

            thumbnails.forEach(function (thumbnail, i) {
                thumbnail.classList.toggle("active", i === currentIndex);
            });
        }

        thumbnails.forEach(function (thumbnail, index) {
            thumbnail.addEventListener("click", function () {
                showImage(index);
            });
        });

        if (nextButton) {
            nextButton.addEventListener("click", function () {
                showImage(currentIndex + 1);
            });
        }

        if (previousButton) {
            previousButton.addEventListener("click", function () {
                showImage(currentIndex - 1);
            });
        }

        let touchStartX = 0;

        mainImage.addEventListener("touchstart", function (event) {
            touchStartX = event.changedTouches[0].screenX;
        }, { passive: true });

        mainImage.addEventListener("touchend", function (event) {
            const touchEndX = event.changedTouches[0].screenX;
            const distance = touchEndX - touchStartX;

            if (Math.abs(distance) < 40) return;

            showImage(distance < 0 ? currentIndex + 1 : currentIndex - 1);
        }, { passive: true });

        showImage(0);
    }


    /* =====================================
       QUANTITY & PRICE SELECTION
    ===================================== */

    const quantityButtons = document.querySelectorAll(".quantity-option");
    const selectedPrice = document.getElementById("selectedPrice");

    quantityButtons.forEach(function (button) {
        button.addEventListener("click", function () {
            const price = Number(button.dataset.price);

            quantityButtons.forEach(function (item) {
                item.classList.remove("active");
                item.setAttribute("aria-pressed", "false");
            });

            button.classList.add("active");
            button.setAttribute("aria-pressed", "true");

            if (selectedPrice && Number.isFinite(price)) {
                selectedPrice.textContent = formatPrice(price);
            }
        });
    });


    /* =====================================
       CART STORAGE
    ===================================== */

    function getCart() {
        try {
            const cart = JSON.parse(localStorage.getItem("athavalesCart"));
            return Array.isArray(cart) ? cart : [];
        } catch (error) {
            return [];
        }
    }

    function saveCart(cart) {
        localStorage.setItem("athavalesCart", JSON.stringify(cart));
    }


    /* =====================================
       PRICE FORMAT
    ===================================== */

    function formatPrice(price) {
        return Number(price).toLocaleString("en-IN", {
            style: "currency",
            currency: "INR",
            maximumFractionDigits: 0
        });
    }


    /* =====================================
       CART COUNT
    ===================================== */

    function updateCartCount() {
        const cart = getCart();

        const totalItems = cart.reduce(function (total, item) {
            return total + item.quantity;
        }, 0);

        document.querySelectorAll(".cart-link .cart-count").forEach(function (badge) {
            badge.textContent = totalItems;
        });
    }


    /* =====================================
       ADD PRODUCT TO CART
    ===================================== */

    function addSelectedProductToCart() {
        const selectedOption = document.querySelector(".quantity-option.active");

        if (!selectedOption) {
            alert(t("selectQuantityAlert"));
            return false;
        }

        const selectedQuantity = selectedOption.dataset.quantity;
        const selectedPriceValue = Number(selectedOption.dataset.price);

        if (!selectedQuantity || !Number.isFinite(selectedPriceValue)) {
            alert(t("validQuantityAlert"));
            return false;
        }

        const cart = getCart();

        const existingItem = cart.find(function (item) {
            return item.id === selectedQuantity;
        });

        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({
                id: selectedQuantity,
                name: "Ratnagiri Alphonso Mangoes",
                box: selectedQuantity,
                price: selectedPriceValue,
                quantity: 1,
                image: "assets/mango-1.jpg"
            });
        }

        saveCart(cart);
        updateCartCount();

        return true;
    }


    /* =====================================
       ADD TO CART BUTTON
    ===================================== */

    const addToCartButton = document.getElementById("addToCartBtn");

    if (addToCartButton) {
        addToCartButton.addEventListener("click", function () {

            if (!addSelectedProductToCart()) return;

            addToCartButton.textContent = t("addedCart");

            setTimeout(function () {
                addToCartButton.textContent = t("addCart");
            }, 1500);

        });
    }


    /* =====================================
       BUY NOW BUTTON
    ===================================== */

    const buyNowButton = document.getElementById("buyNowBtn");

    if (buyNowButton) {
        buyNowButton.addEventListener("click", function () {

            if (!addSelectedProductToCart()) return;

            window.location.href = "checkout.html";

        });
    }


    /* =====================================
       CART DISPLAY
    ===================================== */

    const cartItemsContainer = document.getElementById("cartItems");
    const emptyCart = document.getElementById("emptyCart");
    const cartSummary = document.getElementById("cartSummary");

    function translatedQuantity(quantity) {
        const number = String(quantity).split(" ")[0];
        return number + " " + t("dozen");
    }

    function renderCart() {
        if (!cartItemsContainer) return;

        const cart = getCart();

        if (cart.length === 0) {
            cartItemsContainer.style.display = "none";
            if (emptyCart) emptyCart.style.display = "block";
            if (cartSummary) cartSummary.style.display = "none";

            updateCartCount();
            return;
        }

        cartItemsContainer.style.display = "block";
        if (emptyCart) emptyCart.style.display = "none";
        if (cartSummary) cartSummary.style.display = "block";

        let subtotal = 0;

        cartItemsContainer.innerHTML = cart.map(function (item) {
            const itemTotal = item.price * item.quantity;
            subtotal += itemTotal;

            return `
                <div class="cart-item">
                    <div class="cart-item-image">
                        <img src="${item.image}" alt="${t("productImageAlt")}">
                    </div>

                    <div class="cart-item-details">
                        <h3>${t("productName")}</h3>
                        <p class="cart-item-box">${translatedQuantity(item.box)}</p>
                        <p class="cart-item-price">
                            ${formatPrice(item.price)} ${t("perBox")}
                        </p>

                        <div class="cart-quantity-controls">
                            <button type="button" data-action="decrease"
                                data-id="${item.id}">−</button>

                            <span>${item.quantity}</span>

                            <button type="button" data-action="increase"
                                data-id="${item.id}">+</button>
                        </div>

                        <button type="button" class="remove-cart-item"
                            data-action="remove" data-id="${item.id}">
                            ${t("remove")}
                        </button>
                    </div>

                    <div class="cart-item-total">
                        ${formatPrice(itemTotal)}
                    </div>
                </div>
            `;
        }).join("");

        document.getElementById("cartSubtotal").textContent = formatPrice(subtotal);
        document.getElementById("cartTotal").textContent = formatPrice(subtotal);

        updateCartCount();
    }


    /* =====================================
       CART BUTTON ACTIONS
    ===================================== */

    if (cartItemsContainer) {
        cartItemsContainer.addEventListener("click", function (event) {
            const button = event.target.closest("button[data-action]");

            if (!button) return;

            const action = button.dataset.action;
            const itemId = button.dataset.id;
            const cart = getCart();

            const item = cart.find(function (product) {
                return product.id === itemId;
            });

            if (!item) return;

            if (action === "increase") {
                item.quantity += 1;
            }

            if (action === "decrease") {
                item.quantity = Math.max(1, item.quantity - 1);
            }

            if (action === "remove") {
                const updatedCart = cart.filter(function (product) {
                    return product.id !== itemId;
                });

                saveCart(updatedCart);
                renderCart();
                return;
            }

            saveCart(cart);
            renderCart();
        });
    }


    /* =====================================
       CHECKOUT PAGE
    ===================================== */

    const checkoutItems = document.getElementById("checkoutItems");
    const checkoutSubtotal = document.getElementById("checkoutSubtotal");
    const checkoutDelivery = document.getElementById("checkoutDelivery");
    const checkoutTotal = document.getElementById("checkoutTotal");
    const checkoutForm = document.getElementById("checkoutForm");

    function renderCheckout() {
        if (!checkoutItems) return;

        const cart = getCart();

        if (cart.length === 0) {
            checkoutItems.innerHTML = "<p>" + t("cartEmptyAlert") + "</p>";

            if (checkoutSubtotal) checkoutSubtotal.textContent = formatPrice(0);
            if (checkoutDelivery) checkoutDelivery.textContent = t("toConfirm");
            if (checkoutTotal) checkoutTotal.textContent = formatPrice(0);

            if (checkoutForm) {
                const submitButton = checkoutForm.querySelector("button[type='submit']");
                if (submitButton) submitButton.disabled = true;
            }

            return;
        }

        const submitButton = checkoutForm
            ? checkoutForm.querySelector("button[type='submit']")
            : null;

        if (submitButton) submitButton.disabled = false;

        const subtotal = cart.reduce(function (total, item) {
            return total + item.price * item.quantity;
        }, 0);

        checkoutItems.innerHTML = cart.map(function (item) {
            return `
                <div class="summary-row">
                    <span>${t("productName")} (${translatedQuantity(item.box)}) × ${item.quantity}</span>
                    <strong>${formatPrice(item.price * item.quantity)}</strong>
                </div>
            `;
        }).join("");

        checkoutSubtotal.textContent = formatPrice(subtotal);

        if (checkoutDelivery) {
            checkoutDelivery.textContent = t("toConfirm");
        }

        checkoutTotal.textContent = formatPrice(subtotal);
    }


    /* =====================================
       PIN CODE DELIVERY CHECK
    ===================================== */

    const pincodeInput = document.getElementById("customerPincode");

    if (pincodeInput) {
        pincodeInput.addEventListener("input", function () {
            const pincode = pincodeInput.value.trim();

            if (pincode.length === 6 && /^[0-9]{6}$/.test(pincode)) {
                if (pincode === "421503") {
                    checkoutDelivery.textContent = t("freeDelivery");
                } else {
                    checkoutDelivery.textContent = t("chargesConfirm");
                }
            } else {
                checkoutDelivery.textContent = t("toConfirm");
            }
        });
    }


    /* =====================================
       PLACE ORDER ON WHATSAPP
    ===================================== */

    if (checkoutForm) {
        checkoutForm.addEventListener("submit", function (event) {
            event.preventDefault();

            const cart = getCart();

            if (cart.length === 0) {
                alert(t("cartEmptyAlert"));
                return;
            }

            const name = document.getElementById("customerName").value.trim();
            const mobile = document.getElementById("customerMobile").value.trim();
            const address = document.getElementById("customerAddress").value.trim();
            const pincode = document.getElementById("customerPincode").value.trim();

            const subtotal = cart.reduce(function (total, item) {
                return total + item.price * item.quantity;
            }, 0);

            const deliveryMessage = pincode === "421503"
                ? t("freeDelivery")
                : t("chargesConfirm");

            let orderMessage;

            if (currentLanguage === "mr") {
                orderMessage = "नमस्कार आठवले's! मला ऑर्डर द्यायची आहे.\n\n";
                orderMessage += "ग्राहकाची माहिती\n";
                orderMessage += "नाव: " + name + "\n";
                orderMessage += "मोबाईल: " + mobile + "\n";
                orderMessage += "पत्ता: " + address + "\n";
                orderMessage += "पिन कोड: " + pincode + "\n\n";
                orderMessage += "ऑर्डरचा तपशील\n";
            } else if (currentLanguage === "hi") {
                orderMessage = "नमस्ते आठवले's! मैं ऑर्डर देना चाहता/चाहती हूँ।\n\n";
                orderMessage += "ग्राहक की जानकारी\n";
                orderMessage += "नाम: " + name + "\n";
                orderMessage += "मोबाइल: " + mobile + "\n";
                orderMessage += "पता: " + address + "\n";
                orderMessage += "पिन कोड: " + pincode + "\n\n";
                orderMessage += "ऑर्डर का विवरण\n";
            } else {
                orderMessage = "Hello Athavale's! I would like to place an order.\n\n";
                orderMessage += "CUSTOMER DETAILS\n";
                orderMessage += "Name: " + name + "\n";
                orderMessage += "Mobile: " + mobile + "\n";
                orderMessage += "Address: " + address + "\n";
                orderMessage += "PIN Code: " + pincode + "\n\n";
                orderMessage += "ORDER DETAILS\n";
            }

            cart.forEach(function (item) {
                orderMessage += t("productName") + "\n";
                orderMessage += t("selectBox") + ": " + translatedQuantity(item.box) + "\n";
                orderMessage += "Quantity: " + item.quantity + "\n";
                orderMessage += t("price") + ": " + formatPrice(item.price * item.quantity) + "\n\n";
            });

            orderMessage += t("subtotal") + ": " + formatPrice(subtotal) + "\n";
            orderMessage += t("delivery") + ": " + deliveryMessage + "\n";
            orderMessage += t("total") + ": " + formatPrice(subtotal) + "\n\n";

            if (currentLanguage === "mr") {
                orderMessage += "कृपया माझी ऑर्डर निश्चित करा. धन्यवाद!";
            } else if (currentLanguage === "hi") {
                orderMessage += "कृपया मेरा ऑर्डर कन्फर्म करें। धन्यवाद!";
            } else {
                orderMessage += "Please confirm my order. Thank you!";
            }

            const whatsappURL =
                "https://wa.me/919834417914?text=" + encodeURIComponent(orderMessage);

            window.open(whatsappURL, "_blank");
        });
    }


    /* =====================================
       CUSTOMER REVIEW ON WHATSAPP
    ===================================== */

    const customerReviewForm = document.getElementById("customerReviewForm");

    if (customerReviewForm) {
        customerReviewForm.addEventListener("submit", function (event) {
            event.preventDefault();

            const name = document.getElementById("reviewName").value.trim();
            const rating = document.getElementById("reviewRating").value;
            const review = document.getElementById("reviewMessage").value.trim();

            if (!name || !rating || !review) {
                alert(t("fillReviewAlert"));
                return;
            }

            const stars = "★".repeat(Number(rating)) +
                "☆".repeat(5 - Number(rating));

            let reviewMessage;

            if (currentLanguage === "mr") {
                reviewMessage = "नमस्कार आठवले's! मला माझा उत्पादनाबद्दलचा अभिप्राय द्यायचा आहे.\n\n";
                reviewMessage += "ग्राहकांचा अभिप्राय\n";
                reviewMessage += "उत्पादन: रत्नागिरी हापूस आंबे\n";
                reviewMessage += "नाव: " + name + "\n";
                reviewMessage += "रेटिंग: " + stars + " (" + rating + "/5)\n";
                reviewMessage += "अभिप्राय: " + review + "\n\nधन्यवाद!";
            } else if (currentLanguage === "hi") {
                reviewMessage = "नमस्ते आठवले's! मैं अपने उत्पाद की समीक्षा साझा करना चाहता/चाहती हूँ।\n\n";
                reviewMessage += "ग्राहक समीक्षा\n";
                reviewMessage += "उत्पाद: रत्नागिरी हापुस आम\n";
                reviewMessage += "नाम: " + name + "\n";
                reviewMessage += "रेटिंग: " + stars + " (" + rating + "/5)\n";
                reviewMessage += "समीक्षा: " + review + "\n\nधन्यवाद!";
            } else {
                reviewMessage = "Hello Athavale's! I would like to share my product review.\n\n";
                reviewMessage += "CUSTOMER REVIEW\n";
                reviewMessage += "Product: Ratnagiri Alphonso Mangoes\n";
                reviewMessage += "Name: " + name + "\n";
                reviewMessage += "Rating: " + stars + " (" + rating + "/5)\n";
                reviewMessage += "Review: " + review + "\n\n";
                reviewMessage += "Thank you!";
            }

            const whatsappURL =
                "https://wa.me/919834417914?text=" +
                encodeURIComponent(reviewMessage);

            window.open(whatsappURL, "_blank");

            customerReviewForm.reset();
        });
    }


    /* =====================================
       WEBSITE ANIMATIONS
    ===================================== */

    const animationStyle = document.createElement("style");

    animationStyle.textContent = `
        .athavale-hero-entrance {
            animation: athavaleHeroEntrance 1.2s ease both;
        }

        @keyframes athavaleHeroEntrance {
            from {
                opacity: 0;
                transform: translateY(40px);
            }

            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
    `;

    document.head.appendChild(animationStyle);


    /* HERO ENTRANCE */

    const heroContent = document.querySelector(".hero-placeholder .container");

    if (heroContent) {
        heroContent.classList.add("athavale-hero-entrance");
    }


    /* SCROLL REVEAL ELEMENTS */

    const revealElements = document.querySelectorAll(
        ".section-heading, " +
        ".product-card, " +
        ".about-story, " +
        ".value-card, " +
        ".contact-card, " +
        ".footer-brand, " +
        ".footer-links, " +
        ".footer-contact, " +
        ".footer-bottom"
    );


    /* SCROLL OBSERVER */

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {

        revealElements.forEach(function (element) {
            element.classList.add("is-visible");
        });

    } else if ("IntersectionObserver" in window) {

        const revealObserver = new IntersectionObserver(function (entries, observer) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    observer.unobserve(entry.target);
                }

            });

        }, {
            threshold: 0.08,
            rootMargin: "0px 0px -25px 0px"
        });


        revealElements.forEach(function (element) {
            element.classList.add("athavale-reveal");
            revealObserver.observe(element);
        });

    } else {

        revealElements.forEach(function (element) {
            element.classList.add("is-visible");
        });

    }


    /* =====================================
       INITIALIZE
    ===================================== */

    updateCartCount();
    applyTranslations();
    renderCart();
    renderCheckout();

});
