/**
 * translations.js — Complete UI string dictionary for all 10 supported languages.
 * Structure: translations[langCode].section.key
 */

const translations = {

  // ============================================================
  // ENGLISH
  // ============================================================
  en: {
    appName: 'AI Doctor',
    appTagline: 'Your Multilingual Wellness Assistant',
    splash: {
      loading: 'Loading your wellness companion…',
      pills: ['10 Languages', 'Voice Input', 'AI Powered'],
      disclaimer: 'Wellness guidance · Not medical advice',
    },
    nav: { chat: 'Chat', profile: 'Profile', settings: 'Settings', logout: 'Logout', wellness: 'Wellness Assistant' },
    login: {
      title: 'Welcome back', subtitle: 'Sign in to continue your wellness journey',
      mobile: 'Mobile Number', mobilePlaceholder: 'Enter your mobile number',
      password: 'Password', passwordPlaceholder: 'Enter your password',
      submit: 'Sign In →', signing: 'Signing in…',
      noAccount: "Don't have an account?", createAccount: 'Create account',
      security: 'Your health data is encrypted and never shared.',
      errors: {
        required: 'Please enter your mobile number and password.',
        invalid: 'Invalid mobile number or password. Please try again.',
      },
    },
    register: {
      title: 'Create Account', subtitle: 'Join your multilingual wellness assistant',
      step1: 'Account', step2: 'Preferences',
      name: 'Full Name', namePlaceholder: 'Enter your full name',
      mobile: 'Mobile Number', mobilePlaceholder: 'Enter your mobile number',
      password: 'Password', passwordPlaceholder: 'Create a password (min 6 chars)',
      language: 'Preferred Language', languageHint: 'AI will respond in this language',
      age: 'Age', agePlaceholder: 'Your age',
      gender: 'Gender',
      genderOptions: { unspecified: 'Prefer not to say', male: 'Male', female: 'Female', other: 'Other' },
      optional: '(optional)', next: 'Continue →', back: '← Back',
      submit: 'Create Account 🎉', creating: 'Creating…',
      alreadyHave: 'Already have an account?', signIn: 'Sign in',
      security: 'Your health data is encrypted and never shared.',
      errors: {
        name: 'Please enter your full name.', mobile: 'Please enter your mobile number.',
        mobileShort: 'Please enter a valid mobile number.',
        password: 'Please set a password (min 6 characters).', passwordShort: 'Password must be at least 6 characters.',
        language: 'Please select your preferred language.',
        mobileExists: 'This mobile number is already registered. Please login instead.',
      },
    },
    chat: {
      welcome: 'Hello', welcomeMessage: "I'm your AI wellness assistant. Tell me how you're feeling today — you can type or speak in your language.",
      placeholder: 'Type your symptoms or use the microphone…',
      send: 'Send', loadingHistory: 'Loading your conversations…',
      historyError: 'Could not load chat history. Start a new conversation below.',
      sendError: 'Could not reach AI Doctor. Please check your connection.',
      voiceStart: 'Start voice input', voiceStop: 'Stop recording',
      voiceListening: '🎤 Listening… speak now',
      voiceUnsupported: 'Voice input not supported. Please use Chrome or Edge.',
      suggestions: ['I feel tired and weak', 'I have a cough and sore throat', 'I cannot sleep well', 'I have a headache'],
      followupLabel: '💡 Suggested questions:',
    },
    emergency: {
      title: 'Emergency Alert',
      message: 'Your symptoms may indicate a serious condition requiring immediate medical attention.',
      call: '📞 Call 108 Now', dismiss: 'Dismiss',
    },
    profile: {
      title: 'Personal Information', name: 'Full Name', mobile: 'Mobile Number', mobileNote: 'Cannot change',
      age: 'Age', gender: 'Gender', language: 'AI Response Language',
      languageHint: 'The AI will respond in this language from your next message.',
      save: '💾 Save Changes', saving: 'Saving…', success: 'Profile updated successfully! ✓',
      loading: 'Loading profile…',
      genderOptions: { unspecified: 'Prefer not to say', male: 'Male', female: 'Female', other: 'Other' },
      safety: {
        title: '🛡️ AI Safety & Disclaimer',
        points: [
          'AI Doctor provides wellness guidance only — not medical diagnosis.',
          'Never prescribes medications or clinical treatments.',
          'Always encourages professional consultation for serious symptoms.',
          'Your conversations are securely encrypted.',
        ],
      },
      errors: { name: 'Name cannot be empty.', load: 'Could not load profile. Please try again.', save: 'Failed to save profile. Please try again.' },
    },
    common: { optional: 'optional', loading: 'Loading…', error: 'Something went wrong.', selectLanguage: 'Select Language' },
  },

  // ============================================================
  // HINDI
  // ============================================================
  hi: {
    appName: 'AI डॉक्टर',
    appTagline: 'आपका बहुभाषी स्वास्थ्य सहायक',
    splash: {
      loading: 'आपका स्वास्थ्य सहायक लोड हो रहा है…',
      pills: ['10 भाषाएँ', 'वॉइस इनपुट', 'AI संचालित'],
      disclaimer: 'स्वास्थ्य मार्गदर्शन · चिकित्सा सलाह नहीं',
    },
    nav: { chat: 'चैट', profile: 'प्रोफ़ाइल', settings: 'सेटिंग्स', logout: 'लॉगआउट', wellness: 'स्वास्थ्य सहायक' },
    login: {
      title: 'वापस स्वागत है', subtitle: 'अपनी स्वास्थ्य यात्रा जारी रखने के लिए साइन इन करें',
      mobile: 'मोबाइल नंबर', mobilePlaceholder: 'अपना मोबाइल नंबर दर्ज करें',
      password: 'पासवर्ड', passwordPlaceholder: 'अपना पासवर्ड दर्ज करें',
      submit: 'साइन इन करें →', signing: 'साइन इन हो रहा है…',
      noAccount: 'खाता नहीं है?', createAccount: 'खाता बनाएं',
      security: 'आपका स्वास्थ्य डेटा एन्क्रिप्टेड है और कभी साझा नहीं किया जाता।',
      errors: { required: 'कृपया मोबाइल नंबर और पासवर्ड दर्ज करें।', invalid: 'गलत मोबाइल नंबर या पासवर्ड। पुनः प्रयास करें।' },
    },
    register: {
      title: 'खाता बनाएं', subtitle: 'अपने बहुभाषी स्वास्थ्य सहायक से जुड़ें',
      step1: 'खाता', step2: 'प्राथमिकताएं',
      name: 'पूरा नाम', namePlaceholder: 'अपना पूरा नाम दर्ज करें',
      mobile: 'मोबाइल नंबर', mobilePlaceholder: 'अपना मोबाइल नंबर दर्ज करें',
      password: 'पासवर्ड', passwordPlaceholder: 'पासवर्ड बनाएं (न्यूनतम 6 अक्षर)',
      language: 'पसंदीदा भाषा', languageHint: 'AI इसी भाषा में जवाब देगा',
      age: 'आयु', agePlaceholder: 'आपकी आयु',
      gender: 'लिंग',
      genderOptions: { unspecified: 'बताना नहीं चाहते', male: 'पुरुष', female: 'महिला', other: 'अन्य' },
      optional: '(वैकल्पिक)', next: 'आगे बढ़ें →', back: '← वापस',
      submit: 'खाता बनाएं 🎉', creating: 'बनाया जा रहा है…',
      alreadyHave: 'पहले से खाता है?', signIn: 'साइन इन करें',
      security: 'आपका स्वास्थ्य डेटा एन्क्रिप्टेड है।',
      errors: {
        name: 'कृपया अपना पूरा नाम दर्ज करें।', mobile: 'कृपया मोबाइल नंबर दर्ज करें।',
        mobileShort: 'वैध मोबाइल नंबर दर्ज करें।', password: 'पासवर्ड बनाएं (न्यूनतम 6 अक्षर)।',
        passwordShort: 'पासवर्ड कम से कम 6 अक्षरों का होना चाहिए।', language: 'पसंदीदा भाषा चुनें।',
        mobileExists: 'यह मोबाइल नंबर पहले से पंजीकृत है।',
      },
    },
    chat: {
      welcome: 'नमस्ते', welcomeMessage: 'मैं आपका AI स्वास्थ्य सहायक हूं। आज आप कैसा महसूस कर रहे हैं? अपनी भाषा में टाइप या बोल सकते हैं।',
      placeholder: 'अपने लक्षण टाइप करें या माइक्रोफ़ोन का उपयोग करें…',
      send: 'भेजें', loadingHistory: 'बातचीत लोड हो रही है…',
      historyError: 'चैट इतिहास लोड नहीं हो सका।', sendError: 'AI डॉक्टर से संपर्क नहीं हो सका।',
      voiceStart: 'वॉइस इनपुट शुरू करें', voiceStop: 'रिकॉर्डिंग बंद करें',
      voiceListening: '🎤 सुन रहा है… अभी बोलें',
      voiceUnsupported: 'वॉइस इनपुट समर्थित नहीं। Chrome या Edge उपयोग करें।',
      suggestions: ['मुझे सिरदर्द हो रहा है', 'मुझे खांसी और गले में दर्द है', 'मुझे नींद नहीं आती', 'मैं थका हुआ महसूस कर रहा हूं'],
      followupLabel: '💡 सुझाए गए प्रश्न:',
    },
    emergency: {
      title: 'आपातकालीन चेतावनी',
      message: 'आपके लक्षण किसी गंभीर स्थिति का संकेत दे सकते हैं। तुरंत चिकित्सा सहायता लें।',
      call: '📞 108 पर कॉल करें', dismiss: 'बंद करें',
    },
    profile: {
      title: 'व्यक्तिगत जानकारी', name: 'पूरा नाम', mobile: 'मोबाइल नंबर', mobileNote: 'बदला नहीं जा सकता',
      age: 'आयु', gender: 'लिंग', language: 'AI प्रतिक्रिया भाषा',
      languageHint: 'AI अगले संदेश से इस भाषा में जवाब देगा।',
      save: '💾 परिवर्तन सहेजें', saving: 'सहेजा जा रहा है…', success: 'प्रोफ़ाइल सफलतापूर्वक अपडेट हुई! ✓',
      loading: 'प्रोफ़ाइल लोड हो रही है…',
      genderOptions: { unspecified: 'बताना नहीं चाहते', male: 'पुरुष', female: 'महिला', other: 'अन्य' },
      safety: {
        title: '🛡️ AI सुरक्षा और अस्वीकरण',
        points: ['AI डॉक्टर केवल स्वास्थ्य मार्गदर्शन प्रदान करता है।', 'कभी भी दवाएं नहीं सुझाता।', 'गंभीर लक्षणों के लिए डॉक्टर से मिलें।', 'बातचीत सुरक्षित रूप से एन्क्रिप्टेड है।'],
      },
      errors: { name: 'नाम खाली नहीं रह सकता।', load: 'प्रोफ़ाइल लोड नहीं हो सकी।', save: 'प्रोफ़ाइल सहेजने में विफल।' },
    },
    common: { optional: 'वैकल्पिक', loading: 'लोड हो रहा है…', error: 'कुछ गलत हो गया।', selectLanguage: 'भाषा चुनें' },
  },

  // ============================================================
  // MARATHI
  // ============================================================
  mr: {
    appName: 'AI डॉक्टर',
    appTagline: 'तुमचा बहुभाषिक आरोग्य सहाय्यक',
    splash: {
      loading: 'तुमचा आरोग्य सहाय्यक लोड होत आहे…',
      pills: ['10 भाषा', 'व्हॉइस इनपुट', 'AI संचालित'],
      disclaimer: 'आरोग्य मार्गदर्शन · वैद्यकीय सल्ला नाही',
    },
    nav: { chat: 'चॅट', profile: 'प्रोफाइल', settings: 'सेटिंग्ज', logout: 'लॉगआउट', wellness: 'आरोग्य सहाय्यक' },
    login: {
      title: 'पुन्हा स्वागत आहे', subtitle: 'आरोग्य प्रवास सुरू ठेवण्यासाठी साइन इन करा',
      mobile: 'मोबाइल नंबर', mobilePlaceholder: 'मोबाइल नंबर प्रविष्ट करा',
      password: 'पासवर्ड', passwordPlaceholder: 'पासवर्ड प्रविष्ट करा',
      submit: 'साइन इन करा →', signing: 'साइन इन होत आहे…',
      noAccount: 'खाते नाही?', createAccount: 'खाते तयार करा',
      security: 'तुमचा डेटा एन्क्रिप्टेड आहे.',
      errors: { required: 'मोबाइल नंबर आणि पासवर्ड प्रविष्ट करा.', invalid: 'चुकीचा मोबाइल नंबर किंवा पासवर्ड.' },
    },
    register: {
      title: 'खाते तयार करा', subtitle: 'बहुभाषिक आरोग्य सहाय्यकात सामील व्हा',
      step1: 'खाते', step2: 'प्राधान्ये',
      name: 'पूर्ण नाव', namePlaceholder: 'पूर्ण नाव प्रविष्ट करा',
      mobile: 'मोबाइल नंबर', mobilePlaceholder: 'मोबाइल नंबर प्रविष्ट करा',
      password: 'पासवर्ड', passwordPlaceholder: 'पासवर्ड तयार करा (किमान 6 अक्षरे)',
      language: 'पसंतीची भाषा', languageHint: 'AI याच भाषेत उत्तर देईल',
      age: 'वय', agePlaceholder: 'तुमचे वय',
      gender: 'लिंग',
      genderOptions: { unspecified: 'सांगणे पसंत नाही', male: 'पुरुष', female: 'महिला', other: 'इतर' },
      optional: '(पर्यायी)', next: 'पुढे →', back: '← मागे',
      submit: 'खाते तयार करा 🎉', creating: 'तयार होत आहे…',
      alreadyHave: 'आधीच खाते आहे?', signIn: 'साइन इन करा',
      security: 'तुमचा डेटा सुरक्षित आहे.',
      errors: {
        name: 'पूर्ण नाव प्रविष्ट करा.', mobile: 'मोबाइल नंबर प्रविष्ट करा.',
        mobileShort: 'वैध मोबाइल नंबर प्रविष्ट करा.', password: 'पासवर्ड तयार करा.',
        passwordShort: 'पासवर्ड किमान 6 अक्षरांचा असावा.', language: 'भाषा निवडा.',
        mobileExists: 'हा मोबाइल नंबर आधीच नोंदणीकृत आहे.',
      },
    },
    chat: {
      welcome: 'नमस्कार', welcomeMessage: 'मी तुमचा AI आरोग्य सहाय्यक आहे. आज तुम्हाला कसे वाटत आहे? तुमच्या भाषेत टाइप करा किंवा बोला.',
      placeholder: 'लक्षणे टाइप करा किंवा मायक्रोफोन वापरा…',
      send: 'पाठवा', loadingHistory: 'संभाषण लोड होत आहे…',
      historyError: 'चॅट इतिहास लोड होऊ शकला नाही.', sendError: 'AI डॉक्टरशी संपर्क होऊ शकला नाही.',
      voiceStart: 'व्हॉइस इनपुट सुरू करा', voiceStop: 'रेकॉर्डिंग थांबवा',
      voiceListening: '🎤 ऐकत आहे… आता बोला',
      voiceUnsupported: 'व्हॉइस इनपुट समर्थित नाही.',
      suggestions: ['मला डोकेदुखी होत आहे', 'मला खोकला आणि घसा दुखत आहे', 'मला झोप येत नाही', 'मला थकवा जाणवत आहे'],
      followupLabel: '💡 सुचवलेले प्रश्न:',
    },
    emergency: {
      title: 'आपत्कालीन इशारा',
      message: 'तुमची लक्षणे गंभीर स्थिती दर्शवू शकतात. ताबडतोब वैद्यकीय मदत घ्या.',
      call: '📞 108 वर कॉल करा', dismiss: 'बंद करा',
    },
    profile: {
      title: 'वैयक्तिक माहिती', name: 'पूर्ण नाव', mobile: 'मोबाइल नंबर', mobileNote: 'बदलता येत नाही',
      age: 'वय', gender: 'लिंग', language: 'AI प्रतिसाद भाषा',
      languageHint: 'AI पुढील संदेशापासून याच भाषेत उत्तर देईल.',
      save: '💾 बदल जतन करा', saving: 'जतन होत आहे…', success: 'प्रोफाइल यशस्वीरित्या अपडेट झाली! ✓',
      loading: 'प्रोफाइल लोड होत आहे…',
      genderOptions: { unspecified: 'सांगणे पसंत नाही', male: 'पुरुष', female: 'महिला', other: 'इतर' },
      safety: {
        title: '🛡️ AI सुरक्षा आणि अस्वीकरण',
        points: ['AI डॉक्टर केवळ आरोग्य मार्गदर्शन देतो.', 'कधीही औषधे सुचवत नाही.', 'गंभीर लक्षणांसाठी डॉक्टरांचा सल्ला घ्या.', 'बातचीत एन्क्रिप्टेड आहे.'],
      },
      errors: { name: 'नाव रिकामे ठेवता येत नाही.', load: 'प्रोफाइल लोड होऊ शकली नाही.', save: 'प्रोफाइल जतन करण्यात अयशस्वी.' },
    },
    common: { optional: 'पर्यायी', loading: 'लोड होत आहे…', error: 'काहीतरी चुकले.', selectLanguage: 'भाषा निवडा' },
  },

  // ============================================================
  // TAMIL
  // ============================================================
  ta: {
    appName: 'AI மருத்துவர்',
    appTagline: 'உங்கள் பன்மொழி நல உதவியாளர்',
    splash: {
      loading: 'உங்கள் நல உதவியாளர் ஏற்றப்படுகிறது…',
      pills: ['10 மொழிகள்', 'குரல் உள்ளீடு', 'AI இயக்கம்'],
      disclaimer: 'நல வழிகாட்டுதல் · மருத்துவ ஆலோசனை இல்லை',
    },
    nav: { chat: 'அரட்டை', profile: 'சுயவிவரம்', settings: 'அமைப்புகள்', logout: 'வெளியேறு', wellness: 'நல உதவியாளர்' },
    login: {
      title: 'மீண்டும் வரவேற்கிறோம்', subtitle: 'நல பயணத்தை தொடர உள்நுழையவும்',
      mobile: 'கைபேசி எண்', mobilePlaceholder: 'கைபேசி எண்ணை உள்ளிடவும்',
      password: 'கடவுச்சொல்', passwordPlaceholder: 'கடவுச்சொல்லை உள்ளிடவும்',
      submit: 'உள்நுழை →', signing: 'உள்நுழைகிறது…',
      noAccount: 'கணக்கு இல்லையா?', createAccount: 'கணக்கு உருவாக்கு',
      security: 'உங்கள் சுகாதார தரவு மறைகுறியாக்கப்பட்டது.',
      errors: { required: 'கைபேசி எண் மற்றும் கடவுச்சொல்லை உள்ளிடவும்.', invalid: 'தவறான கைபேசி எண் அல்லது கடவுச்சொல்.' },
    },
    register: {
      title: 'கணக்கை உருவாக்கு', subtitle: 'பன்மொழி நல உதவியாளரில் சேரவும்',
      step1: 'கணக்கு', step2: 'விருப்பங்கள்',
      name: 'முழு பெயர்', namePlaceholder: 'முழு பெயரை உள்ளிடவும்',
      mobile: 'கைபேசி எண்', mobilePlaceholder: 'கைபேசி எண்ணை உள்ளிடவும்',
      password: 'கடவுச்சொல்', passwordPlaceholder: 'கடவுச்சொல் உருவாக்கு (குறைந்தது 6)',
      language: 'விரும்பிய மொழி', languageHint: 'AI இந்த மொழியில் பதில் அளிக்கும்',
      age: 'வயது', agePlaceholder: 'வயது',
      gender: 'பாலினம்',
      genderOptions: { unspecified: 'கூற விரும்பவில்லை', male: 'ஆண்', female: 'பெண்', other: 'மற்றவை' },
      optional: '(விருப்பமானது)', next: 'தொடர →', back: '← பின்',
      submit: 'கணக்கை உருவாக்கு 🎉', creating: 'உருவாக்குகிறது…',
      alreadyHave: 'ஏற்கனவே கணக்கு உள்ளதா?', signIn: 'உள்நுழை',
      security: 'உங்கள் தரவு பாதுகாப்பாக உள்ளது.',
      errors: {
        name: 'முழு பெயரை உள்ளிடவும்.', mobile: 'கைபேசி எண்ணை உள்ளிடவும்.',
        mobileShort: 'சரியான கைபேசி எண்ணை உள்ளிடவும்.', password: 'கடவுச்சொல்லை உருவாக்கவும்.',
        passwordShort: 'குறைந்தது 6 எழுத்துக்கள் வேண்டும்.', language: 'மொழியை தேர்வு செய்யவும்.',
        mobileExists: 'இந்த கைபேசி எண் ஏற்கனவே பதிவு செய்யப்பட்டுள்ளது.',
      },
    },
    chat: {
      welcome: 'வணக்கம்', welcomeMessage: 'நான் உங்கள் AI நல உதவியாளர். இன்று எப்படி உணர்கிறீர்கள்? உங்கள் மொழியில் தட்டச்சு செய்யலாம் அல்லது பேசலாம்.',
      placeholder: 'அறிகுறிகளை தட்டச்சு செய்யவும் அல்லது மைக்ரோஃபோன் பயன்படுத்தவும்…',
      send: 'அனுப்பு', loadingHistory: 'உரையாடல்கள் ஏற்றப்படுகின்றன…',
      historyError: 'அரட்டை வரலாறை ஏற்ற முடியவில்லை.', sendError: 'AI மருத்துவரை அணுக முடியவில்லை.',
      voiceStart: 'குரல் உள்ளீட்டை தொடங்கு', voiceStop: 'பதிவை நிறுத்து',
      voiceListening: '🎤 கேட்கிறது… இப்போது பேசவும்',
      voiceUnsupported: 'குரல் உள்ளீடு ஆதரிக்கப்படவில்லை.',
      suggestions: ['தலைவலி இருக்கிறது', 'இருமல் மற்றும் தொண்டை வலி உள்ளது', 'தூக்கம் வரவில்லை', 'சோர்வாகவும் பலவீனமாகவும் உணர்கிறேன்'],
      followupLabel: '💡 பரிந்துரைக்கப்பட்ட கேள்விகள்:',
    },
    emergency: {
      title: 'அவசர எச்சரிக்கை',
      message: 'உங்கள் அறிகுறிகள் கடுமையான நிலையை சுட்டிக்காட்டலாம். உடனடியாக மருத்துவ உதவி பெறவும்.',
      call: '📞 108 ஐ அழை', dismiss: 'மூடு',
    },
    profile: {
      title: 'தனிப்பட்ட தகவல்', name: 'முழு பெயர்', mobile: 'கைபேசி எண்', mobileNote: 'மாற்ற முடியாது',
      age: 'வயது', gender: 'பாலினம்', language: 'AI பதில் மொழி',
      languageHint: 'AI அடுத்த செய்தியிலிருந்து இந்த மொழியில் பதில் அளிக்கும்.',
      save: '💾 மாற்றங்களை சேமி', saving: 'சேமிக்கிறது…', success: 'சுயவிவரம் வெற்றிகரமாக புதுப்பிக்கப்பட்டது! ✓',
      loading: 'சுயவிவரம் ஏற்றப்படுகிறது…',
      genderOptions: { unspecified: 'கூற விரும்பவில்லை', male: 'ஆண்', female: 'பெண்', other: 'மற்றவை' },
      safety: {
        title: '🛡️ AI பாதுகாப்பு மற்றும் மறுப்பு',
        points: ['AI மருத்துவர் நல வழிகாட்டுதலை மட்டும் வழங்குகிறார்.', 'மருந்துகளை பரிந்துரைப்பதில்லை.', 'தீவிர அறிகுறிகளுக்கு மருத்துவரை அணுகவும்.', 'உரையாடல்கள் பாதுகாப்பாக மறைகுறியாக்கப்பட்டுள்ளன.'],
      },
      errors: { name: 'பெயர் காலியாக இருக்க முடியாது.', load: 'சுயவிவரத்தை ஏற்ற முடியவில்லை.', save: 'சுயவிவரத்தை சேமிக்க முடியவில்லை.' },
    },
    common: { optional: 'விருப்பமானது', loading: 'ஏற்றுகிறது…', error: 'ஏதோ தவறு நடந்தது.', selectLanguage: 'மொழி தேர்வு செய்யவும்' },
  },

  // ============================================================
  // TELUGU
  // ============================================================
  te: {
    appName: 'AI డాక్టర్', appTagline: 'మీ బహుభాషా ఆరోగ్య సహాయకుడు',
    splash: { loading: 'మీ ఆరోగ్య సహాయకుడు లోడ్ అవుతున్నాడు…', pills: ['10 భాషలు', 'వాయిస్ ఇన్‌పుట్', 'AI ఆధారిత'], disclaimer: 'ఆరోగ్య మార్గదర్శకత్వం · వైద్య సలహా కాదు' },
    nav: { chat: 'చాట్', profile: 'ప్రొఫైల్', settings: 'సెట్టింగులు', logout: 'లాగ్‌అవుట్', wellness: 'ఆరోగ్య సహాయకుడు' },
    login: { title: 'తిరిగి స్వాగతం', subtitle: 'ఆరోగ్య ప్రయాణం కొనసాగించడానికి సైన్ ఇన్ చేయండి', mobile: 'మొబైల్ నంబర్', mobilePlaceholder: 'మొబైల్ నంబర్ నమోదు చేయండి', password: 'పాస్‌వర్డ్', passwordPlaceholder: 'పాస్‌వర్డ్ నమోదు చేయండి', submit: 'సైన్ ఇన్ చేయండి →', signing: 'సైన్ ఇన్ అవుతున్నది…', noAccount: 'ఖాతా లేదా?', createAccount: 'ఖాతా తయారు చేయండి', security: 'మీ ఆరోగ్య డేటా గుప్తీకరించబడింది.', errors: { required: 'మొబైల్ నంబర్ మరియు పాస్‌వర్డ్ నమోదు చేయండి.', invalid: 'తప్పు మొబైల్ నంబర్ లేదా పాస్‌వర్డ్.' } },
    register: { title: 'ఖాతా తయారు చేయండి', subtitle: 'బహుభాషా ఆరోగ్య సహాయకుడిలో చేరండి', step1: 'ఖాతా', step2: 'ప్రాధాన్యతలు', name: 'పూర్తి పేరు', namePlaceholder: 'పూర్తి పేరు నమోదు చేయండి', mobile: 'మొబైల్ నంబర్', mobilePlaceholder: 'మొబైల్ నంబర్ నమోదు చేయండి', password: 'పాస్‌వర్డ్', passwordPlaceholder: 'పాస్‌వర్డ్ తయారు చేయండి', language: 'ఇష్టమైన భాష', languageHint: 'AI ఈ భాషలో సమాధానం ఇస్తుంది', age: 'వయసు', agePlaceholder: 'వయసు', gender: 'లింగం', genderOptions: { unspecified: 'చెప్పడం ఇష్టం లేదు', male: 'పురుషుడు', female: 'స్త్రీ', other: 'ఇతర' }, optional: '(ఐచ్ఛికం)', next: 'కొనసాగించు →', back: '← వెనుకకు', submit: 'ఖాతా తయారు చేయండి 🎉', creating: 'తయారవుతున్నది…', alreadyHave: 'ఇప్పటికే ఖాతా ఉందా?', signIn: 'సైన్ ఇన్ చేయండి', security: 'మీ డేటా సురక్షితంగా ఉంది.', errors: { name: 'పూర్తి పేరు నమోదు చేయండి.', mobile: 'మొబైల్ నంబర్ నమోదు చేయండి.', mobileShort: 'చెల్లుబాటు నంబర్ నమోదు చేయండి.', password: 'పాస్‌వర్డ్ తయారు చేయండి.', passwordShort: 'కనీసం 6 అక్షరాలు వేండాలి.', language: 'భాష ఎంచుకోండి.', mobileExists: 'ఈ నంబర్ ఇప్పటికే నమోదు చేయబడింది.' } },
    chat: { welcome: 'నమస్కారం', welcomeMessage: 'నేను మీ AI ఆరోగ్య సహాయకుడిని. ఈరోజు ఎలా అనిపిస్తున్నది? భాషలో టైప్ చేయండి లేదా మాట్లాడండి.', placeholder: 'లక్షణాలు టైప్ చేయండి లేదా మైక్రోఫోన్ ఉపయోగించండి…', send: 'పంపు', loadingHistory: 'సంభాషణలు లోడ్ అవుతున్నాయి…', historyError: 'చాట్ చరిత్ర లోడ్ కాలేదు.', sendError: 'AI డాక్టర్‌ను చేరుకోలేకపోయాం.', voiceStart: 'వాయిస్ ప్రారంభించు', voiceStop: 'రికార్డింగ్ ఆపు', voiceListening: '🎤 వినడం జరుగుతున్నది…', voiceUnsupported: 'వాయిస్ ఇన్‌పుట్ మద్దతు లేదు.', suggestions: ['తలనొప్పి ఉంది', 'దగ్గు మరియు గొంతు నొప్పి ఉంది', 'నిద్ర రావడం లేదు', 'అలసట అనిపిస్తున్నది'], followupLabel: '💡 సూచించిన ప్రశ్నలు:' },
    emergency: { title: 'అత్యవసర హెచ్చరిక', message: 'లక్షణాలు తీవ్రమైన పరిస్థితిని సూచిస్తున్నాయి. వెంటనే వైద్య సహాయం పొందండి.', call: '📞 108 కు కాల్ చేయండి', dismiss: 'మూసివేయి' },
    profile: { title: 'వ్యక్తిగత సమాచారం', name: 'పూర్తి పేరు', mobile: 'మొబైల్ నంబర్', mobileNote: 'మార్చడం సాధ్యం కాదు', age: 'వయసు', gender: 'లింగం', language: 'AI సమాధాన భాష', languageHint: 'AI తదుపరి సందేశం నుండి ఈ భాషలో సమాధానం ఇస్తుంది.', save: '💾 మార్పులు సేవ్ చేయండి', saving: 'సేవ్ అవుతున్నది…', success: 'ప్రొఫైల్ విజయవంతంగా అప్‌డేట్ అయింది! ✓', loading: 'ప్రొఫైల్ లోడ్ అవుతున్నది…', genderOptions: { unspecified: 'చెప్పడం ఇష్టం లేదు', male: 'పురుషుడు', female: 'స్త్రీ', other: 'ఇతర' }, safety: { title: '🛡️ AI భద్రత', points: ['AI డాక్టర్ ఆరోగ్య మార్గదర్శకత్వం మాత్రమే.', 'మందులు సూచించడు.', 'తీవ్ర లక్షణాలకు వైద్యుడిని సంప్రదించండి.', 'సంభాషణలు సురక్షితంగా ఉన్నాయి.'] }, errors: { name: 'పేరు ఖాళీగా ఉండకూడదు.', load: 'ప్రొఫైల్ లోడ్ కాలేదు.', save: 'ప్రొఫైల్ సేవ్ కాలేదు.' } },
    common: { optional: 'ఐచ్ఛికం', loading: 'లోడ్ అవుతున్నది…', error: 'ఏదో తప్పు జరిగింది.', selectLanguage: 'భాష ఎంచుకోండి' },
  },

  // ============================================================
  // KANNADA
  // ============================================================
  kn: {
    appName: 'AI ವೈದ್ಯ', appTagline: 'ನಿಮ್ಮ ಬಹುಭಾಷಾ ಆರೋಗ್ಯ ಸಹಾಯಕ',
    splash: { loading: 'ಆರೋಗ್ಯ ಸಹಾಯಕ ಲೋಡ್ ಆಗುತ್ತಿದ್ದಾರೆ…', pills: ['10 ಭಾಷೆಗಳು', 'ಧ್ವನಿ ಇನ್‌ಪುಟ್', 'AI ಚಾಲಿತ'], disclaimer: 'ಆರೋಗ್ಯ ಮಾರ್ಗದರ್ಶನ · ವೈದ್ಯಕೀಯ ಸಲಹೆ ಅಲ್ಲ' },
    nav: { chat: 'ಚಾಟ್', profile: 'ಪ್ರೊಫೈಲ್', settings: 'ಸೆಟ್ಟಿಂಗ್‌ಗಳು', logout: 'ಲಾಗ್‌ಔಟ್', wellness: 'ಆರೋಗ್ಯ ಸಹಾಯಕ' },
    login: { title: 'ಮರಳಿ ಸ್ವಾಗತ', subtitle: 'ಆರೋಗ್ಯ ಪ್ರಯಾಣ ಮುಂದುವರಿಸಲು ಸೈನ್ ಇನ್ ಮಾಡಿ', mobile: 'ಮೊಬೈಲ್ ಸಂಖ್ಯೆ', mobilePlaceholder: 'ಮೊಬೈಲ್ ಸಂಖ್ಯೆ ನಮೂದಿಸಿ', password: 'ಪಾಸ್‌ವರ್ಡ್', passwordPlaceholder: 'ಪಾಸ್‌ವರ್ಡ್ ನಮೂದಿಸಿ', submit: 'ಸೈನ್ ಇನ್ →', signing: 'ಸೈನ್ ಇನ್ ಆಗುತ್ತಿದೆ…', noAccount: 'ಖಾತೆ ಇಲ್ಲವೇ?', createAccount: 'ಖಾತೆ ರಚಿಸಿ', security: 'ಡೇಟಾ ಎನ್‌ಕ್ರಿಪ್ಟ್ ಆಗಿದೆ.', errors: { required: 'ಸಂಖ್ಯೆ ಮತ್ತು ಪಾಸ್‌ವರ್ಡ್ ನಮೂದಿಸಿ.', invalid: 'ತಪ್ಪು ಸಂಖ್ಯೆ ಅಥವಾ ಪಾಸ್‌ವರ್ಡ್.' } },
    register: { title: 'ಖಾತೆ ರಚಿಸಿ', subtitle: 'ಬಹುಭಾಷಾ ಆರೋಗ್ಯ ಸಹಾಯಕರಲ್ಲಿ ಸೇರಿ', step1: 'ಖಾತೆ', step2: 'ಆದ್ಯತೆಗಳು', name: 'ಪೂರ್ಣ ಹೆಸರು', namePlaceholder: 'ಪೂರ್ಣ ಹೆಸರು ನಮೂದಿಸಿ', mobile: 'ಮೊಬೈಲ್ ಸಂಖ್ಯೆ', mobilePlaceholder: 'ಸಂಖ್ಯೆ ನಮೂದಿಸಿ', password: 'ಪಾಸ್‌ವರ್ಡ್', passwordPlaceholder: 'ಪಾಸ್‌ವರ್ಡ್ ರಚಿಸಿ', language: 'ಆದ್ಯತೆಯ ಭಾಷೆ', languageHint: 'AI ಈ ಭಾಷೆಯಲ್ಲಿ ಉತ್ತರಿಸುತ್ತದೆ', age: 'ವಯಸ್ಸು', agePlaceholder: 'ವಯಸ್ಸು', gender: 'ಲಿಂಗ', genderOptions: { unspecified: 'ಹೇಳಲು ಇಷ್ಟವಿಲ್ಲ', male: 'ಪುರುಷ', female: 'ಮಹಿಳೆ', other: 'ಇತರ' }, optional: '(ಐಚ್ಛಿಕ)', next: 'ಮುಂದುವರಿ →', back: '← ಹಿಂದೆ', submit: 'ಖಾತೆ ರಚಿಸಿ 🎉', creating: 'ರಚಿಸಲಾಗುತ್ತಿದೆ…', alreadyHave: 'ಖಾತೆ ಇದೆಯೇ?', signIn: 'ಸೈನ್ ಇನ್ ಮಾಡಿ', security: 'ಡೇಟಾ ಸುರಕ್ಷಿತ.', errors: { name: 'ಹೆಸರು ನಮೂದಿಸಿ.', mobile: 'ಸಂಖ್ಯೆ ನಮೂದಿಸಿ.', mobileShort: 'ಮಾನ್ಯ ಸಂಖ್ಯೆ ನಮೂದಿಸಿ.', password: 'ಪಾಸ್‌ವರ್ಡ್ ರಚಿಸಿ.', passwordShort: 'ಕನಿಷ್ಠ 6 ಅಕ್ಷರ.', language: 'ಭಾಷೆ ಆಯ್ಕೆ ಮಾಡಿ.', mobileExists: 'ಸಂಖ್ಯೆ ನೋಂದಾಯಿಸಲಾಗಿದೆ.' } },
    chat: { welcome: 'ನಮಸ್ಕಾರ', welcomeMessage: 'ನಾನು AI ಆರೋಗ್ಯ ಸಹಾಯಕ. ಇಂದು ಹೇಗೆ ಅನಿಸುತ್ತಿದೆ? ಭಾಷೆಯಲ್ಲಿ ಟೈಪ್ ಮಾಡಿ ಅಥವಾ ಮಾತಾಡಿ.', placeholder: 'ಲಕ್ಷಣಗಳನ್ನು ಟೈಪ್ ಮಾಡಿ ಅಥವಾ ಮೈಕ್ ಬಳಸಿ…', send: 'ಕಳುಹಿಸಿ', loadingHistory: 'ಸಂಭಾಷಣೆಗಳು ಲೋಡ್ ಆಗುತ್ತಿವೆ…', historyError: 'ಇತಿಹಾಸ ಲೋಡ್ ಆಗಲಿಲ್ಲ.', sendError: 'AI ವೈದ್ಯರನ್ನು ತಲುಪಲಾಗಲಿಲ್ಲ.', voiceStart: 'ಧ್ವನಿ ಪ್ರಾರಂಭಿಸಿ', voiceStop: 'ರೆಕಾರ್ಡಿಂಗ್ ನಿಲ್ಲಿಸಿ', voiceListening: '🎤 ಆಲಿಸುತ್ತಿದೆ…', voiceUnsupported: 'ಧ್ವನಿ ಇನ್‌ಪುಟ್ ಬೆಂಬಲಿಸುವುದಿಲ್ಲ.', suggestions: ['ತಲೆನೋವಿದೆ', 'ಕೆಮ್ಮು ಮತ್ತು ಗಂಟಲು ನೋವಿದೆ', 'ನಿದ್ರೆ ಬರುತ್ತಿಲ್ಲ', 'ಆಯಾಸ ಅನುಭವಿಸುತ್ತಿದ್ದೇನೆ'], followupLabel: '💡 ಸೂಚಿಸಿದ ಪ್ರಶ್ನೆಗಳು:' },
    emergency: { title: 'ತುರ್ತು ಎಚ್ಚರಿಕೆ', message: 'ಲಕ್ಷಣಗಳು ಗಂಭೀರ ಸ್ಥಿತಿ ಸೂಚಿಸಬಹುದು. ತಕ್ಷಣ ವೈದ್ಯ ಸಹಾಯ ಪಡೆಯಿರಿ.', call: '📞 108 ಗೆ ಕರೆ ಮಾಡಿ', dismiss: 'ಮುಚ್ಚಿ' },
    profile: { title: 'ವೈಯಕ್ತಿಕ ಮಾಹಿತಿ', name: 'ಪೂರ್ಣ ಹೆಸರು', mobile: 'ಮೊಬೈಲ್ ಸಂಖ್ಯೆ', mobileNote: 'ಬದಲಾಯಿಸಲು ಸಾಧ್ಯವಿಲ್ಲ', age: 'ವಯಸ್ಸು', gender: 'ಲಿಂಗ', language: 'AI ಪ್ರತಿಕ್ರಿಯೆ ಭಾಷೆ', languageHint: 'AI ಮುಂದಿನ ಸಂದೇಶದಿಂದ ಈ ಭಾಷೆಯಲ್ಲಿ ಉತ್ತರಿಸುತ್ತದೆ.', save: '💾 ಬದಲಾವಣೆ ಉಳಿಸಿ', saving: 'ಉಳಿಸಲಾಗುತ್ತಿದೆ…', success: 'ಪ್ರೊಫೈಲ್ ಯಶಸ್ವಿಯಾಗಿ ನವೀಕರಿಸಲಾಗಿದೆ! ✓', loading: 'ಪ್ರೊಫೈಲ್ ಲೋಡ್ ಆಗುತ್ತಿದೆ…', genderOptions: { unspecified: 'ಹೇಳಲು ಇಷ್ಟವಿಲ್ಲ', male: 'ಪುರುಷ', female: 'ಮಹಿಳೆ', other: 'ಇತರ' }, safety: { title: '🛡️ AI ಸುರಕ್ಷತೆ', points: ['AI ವೈದ್ಯ ಆರೋಗ್ಯ ಮಾರ್ಗದರ್ಶನ ಮಾತ್ರ.', 'ಔಷಧ ಶಿಫಾರಸು ಮಾಡುವುದಿಲ್ಲ.', 'ಗಂಭೀರ ಲಕ್ಷಣಕ್ಕೆ ವೈದ್ಯರನ್ನು ಸಂಪರ್ಕಿಸಿ.', 'ಸಂಭಾಷಣೆ ಎನ್‌ಕ್ರಿಪ್ಟ್ ಆಗಿದೆ.'] }, errors: { name: 'ಹೆಸರು ಖಾಲಿ ಇರಲು ಸಾಧ್ಯವಿಲ್ಲ.', load: 'ಪ್ರೊಫೈಲ್ ಲೋಡ್ ಆಗಲಿಲ್ಲ.', save: 'ಪ್ರೊಫೈಲ್ ಉಳಿಸಲಾಗಲಿಲ್ಲ.' } },
    common: { optional: 'ಐಚ್ಛಿಕ', loading: 'ಲೋಡ್ ಆಗುತ್ತಿದೆ…', error: 'ಏನೋ ತಪ್ಪಾಗಿದೆ.', selectLanguage: 'ಭಾಷೆ ಆಯ್ಕೆ ಮಾಡಿ' },
  },

  // ============================================================
  // BENGALI
  // ============================================================
  bn: {
    appName: 'AI ডাক্তার', appTagline: 'আপনার বহুভাষিক স্বাস্থ্য সহকারী',
    splash: { loading: 'স্বাস্থ্য সহকারী লোড হচ্ছে…', pills: ['১০ ভাষা', 'ভয়েস ইনপুট', 'AI চালিত'], disclaimer: 'স্বাস্থ্য নির্দেশনা · চিকিৎসা পরামর্শ নয়' },
    nav: { chat: 'চ্যাট', profile: 'প্রোফাইল', settings: 'সেটিংস', logout: 'লগআউট', wellness: 'স্বাস্থ্য সহকারী' },
    login: { title: 'আবার স্বাগতম', subtitle: 'স্বাস্থ্য যাত্রা চালিয়ে যেতে সাইন ইন করুন', mobile: 'মোবাইল নম্বর', mobilePlaceholder: 'মোবাইল নম্বর লিখুন', password: 'পাসওয়ার্ড', passwordPlaceholder: 'পাসওয়ার্ড লিখুন', submit: 'সাইন ইন করুন →', signing: 'সাইন ইন হচ্ছে…', noAccount: 'অ্যাকাউন্ট নেই?', createAccount: 'অ্যাকাউন্ট তৈরি করুন', security: 'ডেটা এনক্রিপ্টেড।', errors: { required: 'নম্বর ও পাসওয়ার্ড লিখুন।', invalid: 'ভুল নম্বর বা পাসওয়ার্ড।' } },
    register: { title: 'অ্যাকাউন্ট তৈরি করুন', subtitle: 'বহুভাষিক সহকারীতে যোগ দিন', step1: 'অ্যাকাউন্ট', step2: 'পছন্দ', name: 'পূর্ণ নাম', namePlaceholder: 'পূর্ণ নাম লিখুন', mobile: 'মোবাইল নম্বর', mobilePlaceholder: 'নম্বর লিখুন', password: 'পাসওয়ার্ড', passwordPlaceholder: 'পাসওয়ার্ড তৈরি করুন', language: 'পছন্দের ভাষা', languageHint: 'AI এই ভাষায় উত্তর দেবে', age: 'বয়স', agePlaceholder: 'বয়স', gender: 'লিঙ্গ', genderOptions: { unspecified: 'বলতে চাই না', male: 'পুরুষ', female: 'মহিলা', other: 'অন্যান্য' }, optional: '(ঐচ্ছিক)', next: 'চালিয়ে যান →', back: '← পিছনে', submit: 'অ্যাকাউন্ট তৈরি করুন 🎉', creating: 'তৈরি হচ্ছে…', alreadyHave: 'ইতিমধ্যে অ্যাকাউন্ট আছে?', signIn: 'সাইন ইন করুন', security: 'ডেটা নিরাপদ।', errors: { name: 'নাম লিখুন।', mobile: 'নম্বর লিখুন।', mobileShort: 'সঠিক নম্বর লিখুন।', password: 'পাসওয়ার্ড তৈরি করুন।', passwordShort: 'কমপক্ষে ৬ অক্ষর।', language: 'ভাষা নির্বাচন করুন।', mobileExists: 'নম্বর ইতিমধ্যে নিবন্ধিত।' } },
    chat: { welcome: 'হ্যালো', welcomeMessage: 'আমি AI স্বাস্থ্য সহকারী। আজ কেমন অনুভব করছেন? ভাষায় টাইপ করুন বা কথা বলুন।', placeholder: 'লক্ষণ টাইপ করুন বা মাইক্রোফোন ব্যবহার করুন…', send: 'পাঠান', loadingHistory: 'কথোপকথন লোড হচ্ছে…', historyError: 'চ্যাট ইতিহাস লোড করা যায়নি।', sendError: 'AI ডাক্তারের সাথে যোগাযোগ ব্যর্থ।', voiceStart: 'ভয়েস শুরু করুন', voiceStop: 'রেকর্ডিং বন্ধ করুন', voiceListening: '🎤 শুনছে…', voiceUnsupported: 'ভয়েস ইনপুট সমর্থিত নয়।', suggestions: ['মাথাব্যথা আছে', 'কাশি ও গলা ব্যথা', 'ঘুম হচ্ছে না', 'ক্লান্ত অনুভব করছি'], followupLabel: '💡 পরামর্শকৃত প্রশ্ন:' },
    emergency: { title: 'জরুরি সতর্কতা', message: 'লক্ষণগুলি গুরুতর অবস্থার ইঙ্গিত দিতে পারে। তাৎক্ষণিক চিকিৎসা নিন।', call: '📞 ১০৮ কল করুন', dismiss: 'বন্ধ করুন' },
    profile: { title: 'ব্যক্তিগত তথ্য', name: 'পূর্ণ নাম', mobile: 'মোবাইল নম্বর', mobileNote: 'পরিবর্তন করা যাবে না', age: 'বয়স', gender: 'লিঙ্গ', language: 'AI উত্তর ভাষা', languageHint: 'AI পরবর্তী বার্তা থেকে এই ভাষায় উত্তর দেবে।', save: '💾 সংরক্ষণ করুন', saving: 'সংরক্ষণ হচ্ছে…', success: 'প্রোফাইল আপডেট হয়েছে! ✓', loading: 'প্রোফাইল লোড হচ্ছে…', genderOptions: { unspecified: 'বলতে চাই না', male: 'পুরুষ', female: 'মহিলা', other: 'অন্যান্য' }, safety: { title: '🛡️ AI নিরাপত্তা', points: ['শুধুমাত্র নির্দেশনা প্রদান করে।', 'ওষুধ লেখে না।', 'গুরুতর লক্ষণে ডাক্তার দেখান।', 'কথোপকথন এনক্রিপ্টেড।'] }, errors: { name: 'নাম খালি থাকতে পারবে না।', load: 'প্রোফাইল লোড ব্যর্থ।', save: 'প্রোফাইল সংরক্ষণ ব্যর্থ।' } },
    common: { optional: 'ঐচ্ছিক', loading: 'লোড হচ্ছে…', error: 'কিছু একটা ভুল হয়েছে।', selectLanguage: 'ভাষা নির্বাচন করুন' },
  },

  // ============================================================
  // GUJARATI
  // ============================================================
  gu: {
    appName: 'AI ડૉક્ટર', appTagline: 'તમારો બહુભાષી આરોગ્ય સહાયક',
    splash: { loading: 'આરોગ્ય સહાયક લોડ થઈ રહ્યો છે…', pills: ['10 ભાષાઓ', 'વૉઇસ ઇનપુટ', 'AI સંચાલિત'], disclaimer: 'આરોગ્ય માર્ગદર્શન · તબીબી સલાહ નહીં' },
    nav: { chat: 'ચેટ', profile: 'પ્રોફાઇલ', settings: 'સેટિંગ્સ', logout: 'લૉગઆઉટ', wellness: 'આરોગ્ય સહાયક' },
    login: { title: 'પુનઃ સ્વાગત', subtitle: 'આરોગ્ય યાત્રા ચાલુ રાખવા સાઇન ઇન કરો', mobile: 'મોબાઇલ નંબર', mobilePlaceholder: 'મોબાઇલ નંબર દાખલ કરો', password: 'પાસવર્ડ', passwordPlaceholder: 'પાસવર્ડ દાખલ કરો', submit: 'સાઇન ઇન કરો →', signing: 'સાઇન ઇન થઈ રહ્યું છે…', noAccount: 'ખાતું નથી?', createAccount: 'ખાતું બનાવો', security: 'ડેટા સુરક્ષિત છે.', errors: { required: 'નંબર અને પાસવર્ડ દાખલ કરો.', invalid: 'ખોટો નંબર અથવા પાસવર્ડ.' } },
    register: { title: 'ખાતું બનાવો', subtitle: 'બહુભાષી સહાયક સાથે જોડાઓ', step1: 'ખાતું', step2: 'પ્રાધાન્ય', name: 'પૂરું નામ', namePlaceholder: 'પૂરું નામ દાખલ કરો', mobile: 'મોબાઇલ નંબર', mobilePlaceholder: 'નંબર દાખલ કરો', password: 'પાસવર્ડ', passwordPlaceholder: 'પાસવર્ડ બનાવો', language: 'પ્રિય ભાષા', languageHint: 'AI આ ભાષામાં જવાબ આપશે', age: 'ઉંમર', agePlaceholder: 'ઉંમર', gender: 'લિંગ', genderOptions: { unspecified: 'કહેવું નથી', male: 'પુરુષ', female: 'સ્ત્રી', other: 'અન્ય' }, optional: '(વૈકલ્પિક)', next: 'આગળ →', back: '← પાછળ', submit: 'ખાતું બનાવો 🎉', creating: 'બનાવી રહ્યા…', alreadyHave: 'ખાતું છે?', signIn: 'સાઇન ઇન', security: 'ડેટા સુરક્ષિત.', errors: { name: 'નામ દાખલ કરો.', mobile: 'નંબર દાખલ કરો.', mobileShort: 'સાચો નંબર દાખલ કરો.', password: 'પાસવર્ડ બનાવો.', passwordShort: 'ઓછામાં ઓછા 6 અક્ષર.', language: 'ભાષા પસંદ કરો.', mobileExists: 'નંબર પહેલેથી નોંધાઈ ગયો.' } },
    chat: { welcome: 'નમસ્તે', welcomeMessage: 'હું AI આરોગ્ય સહાયક છું. આજે કેવું અનુભવો છો? ભાષામાં ટાઇપ કરો અથવા બોલો.', placeholder: 'લક્ષણો ટાઇપ કરો અથવા માઇક્રોફોન વાપરો…', send: 'મોકલો', loadingHistory: 'વાતચીત લોડ…', historyError: 'ઇતિહાસ લોડ ન થઈ.', sendError: 'AI ડૉક્ટર સુધી ન પહોંચ્યા.', voiceStart: 'વૉઇસ શરૂ', voiceStop: 'રેકૉર્ડ બંધ', voiceListening: '🎤 સાંભળી રહ્યા…', voiceUnsupported: 'વૉઇસ ઇનપુટ સપોર્ટ નથી.', suggestions: ['માથું દુ:ખે', 'ઉધરસ ને ગળું', 'ઊંઘ ન આવે', 'થાક ને નબળાઈ'], followupLabel: '💡 સૂચવેલ પ્રશ્નો:' },
    emergency: { title: 'કટોકટી ચેતવણી', message: 'ગંભીર સ્થિતિ હોઈ શકે. ઉઠ બેઠ ડૉક્ટરને મળો.', call: '📞 108 પર કૉલ', dismiss: 'બંધ' },
    profile: { title: 'વ્યક્તિગત માહિતી', name: 'પૂરું નામ', mobile: 'મોબાઇલ', mobileNote: 'બદલી ન શકાય', age: 'ઉંમર', gender: 'લિંગ', language: 'AI ભાષા', languageHint: 'AI આ ભાષામાં જવાબ આપશે.', save: '💾 સાચવો', saving: 'સાચવી રહ્યા…', success: 'અપડેટ! ✓', loading: 'લોડ…', genderOptions: { unspecified: 'કહેવું નથી', male: 'પુરુષ', female: 'સ્ત્રી', other: 'અન્ય' }, safety: { title: '🛡️ AI સુરક્ષા', points: ['ફક્ત આરોગ્ય માર્ગ.', 'દવા સૂચવતા નથી.', 'ગંભીર ± ડૉક્ટર.', 'ડેટા સુરક્ષિત.'] }, errors: { name: 'નામ ખાલી ન.', load: 'લોડ ન.', save: 'સેવ ન.' } },
    common: { optional: 'વૈ.', loading: 'લોડ…', error: 'ભૂલ.', selectLanguage: 'ભાષા' },
  },

  // ============================================================
  // MALAYALAM
  // ============================================================
  ml: {
    appName: 'AI ഡോക്ടർ', appTagline: 'നിങ്ങളുടെ ബഹുഭാഷാ ആരോഗ്യ സഹായി',
    splash: { loading: 'ആരോഗ്യ സഹായി ലോഡ് ചെയ്യുന്നു…', pills: ['10 ഭാഷകൾ', 'വോയ്‌സ് ഇൻപുട്ട്', 'AI ഒരുക്കിയത്'], disclaimer: 'ആരോഗ്യ നിർദ്ദേശം · വൈദ്യ ഉപദേശം അല്ല' },
    nav: { chat: 'ചാറ്റ്', profile: 'പ്രൊഫൈൽ', settings: 'ക്രമീകരണം', logout: 'ലോഗ്ഔട്ട്', wellness: 'ആരോഗ്യ സഹായി' },
    login: { title: 'തിരികെ സ്വാഗതം', subtitle: 'ആരോഗ്യ യാത്ര തുടരാൻ സൈൻ ഇൻ ചെയ്യൂ', mobile: 'മൊബൈൽ നമ്പർ', mobilePlaceholder: 'നമ്പർ നൽകൂ', password: 'പാസ്‌വേഡ്', passwordPlaceholder: 'പാസ്‌വേഡ് നൽകൂ', submit: 'സൈൻ ഇൻ →', signing: 'സൈൻ ഇൻ ചെയ്യുന്നു…', noAccount: 'അക്കൗണ്ട് ഇല്ലേ?', createAccount: 'അക്കൗണ്ട് ഉണ്ടാക്കൂ', security: 'ഡേറ്റ എൻക്രിപ്‌റ്റ്.', errors: { required: 'നമ്പറും പാസ്‌വേഡും നൽകൂ.', invalid: 'തെറ്റായ നമ്പർ അല്ലെങ്കിൽ പാസ്‌വേഡ്.' } },
    register: { title: 'അക്കൗണ്ട് ഉണ്ടാക്കൂ', subtitle: 'ആരോഗ്യ സഹായിയോടൊപ്പം ചേരൂ', step1: 'അക്കൗണ്ട്', step2: 'മുൻഗണനകൾ', name: 'പൂർണ്ണ പേര്', namePlaceholder: 'പേര് നൽകൂ', mobile: 'മൊബൈൽ', mobilePlaceholder: 'നമ്പർ നൽകൂ', password: 'പാസ്‌വേഡ്', passwordPlaceholder: 'പാസ്‌വേഡ് ഉണ്ടാക്കൂ', language: 'ഇഷ്ടഭാഷ', languageHint: 'AI ഈ ഭാഷയിൽ മറുപടി തരും', age: 'പ്രായം', agePlaceholder: 'പ്രായം', gender: 'ലിംഗം', genderOptions: { unspecified: 'പറയേണ്ടതില്ല', male: 'പുരുഷൻ', female: 'സ്ത്രീ', other: 'മറ്റ്' }, optional: '(ഐച്ഛികം)', next: 'തുടരൂ →', back: '← പിറകോട്ട്', submit: 'അക്കൗണ്ട് ഉണ്ടാക്കൂ 🎉', creating: 'ഉണ്ടാക്കുന്നു…', alreadyHave: 'അക്കൗണ്ട് ഉണ്ടോ?', signIn: 'സൈൻ ഇൻ', security: 'ഡേറ്റ സുരക്ഷിതം.', errors: { name: 'പേര് നൽകൂ.', mobile: 'നമ്പർ നൽകൂ.', mobileShort: 'ശരിയായ നമ്പർ.', password: 'പാസ്‌വേഡ് നൽകൂ.', passwordShort: 'കുറഞ്ഞത് 6 അക്ഷരം.', language: 'ഭാഷ തിരഞ്ഞെടുക്കൂ.', mobileExists: 'നമ്പർ രജിസ്‌റ്റർ ചെയ്തിരിക്കുന്നു.' } },
    chat: { welcome: 'ഹലോ', welcomeMessage: 'ഞാൻ AI ആരോഗ്യ സഹായിയാണ്. ഇന്ന് എങ്ങനെ? ഭാഷയിൽ ടൈപ്പ് ചെയ്യൂ അല്ലെങ്കിൽ സംസാരിക്കൂ.', placeholder: 'ലക്ഷണങ്ങൾ ടൈപ്പ് ചെയ്യൂ അല്ലെങ്കിൽ മൈക്ക് ഉപയോഗിക്കൂ…', send: 'അയക്കൂ', loadingHistory: 'സംഭാഷണങ്ങൾ ലോഡ്…', historyError: 'ലോഡ് ചെയ്യാനായില്ല.', sendError: 'ബന്ധപ്പെടാനായില്ല.', voiceStart: 'വോയ്‌സ് ആരംഭിക്കൂ', voiceStop: 'നിർത്തൂ', voiceListening: '🎤 കേൾക്കുന്നു…', voiceUnsupported: 'വോയ്‌സ് പിന്തുണ ഇല്ല.', suggestions: ['തലവേദന', 'ചുമ, ഗലദേശനോവ്', 'ഉറക്കം ഇല്ല', 'ക്ഷീണം'], followupLabel: '💡 ചോദ്യങ്ങൾ:' },
    emergency: { title: 'അടിയന്തര മുന്നറിയിപ്പ്', message: 'ഗുരുതരമായ അവസ്ഥ. ഉടൻ ചികിത്സ തേടൂ.', call: '📞 108 വിളിക്കൂ', dismiss: 'അടക്കൂ' },
    profile: { title: 'വ്യക്തിഗത വിവരം', name: 'പൂർണ്ണ പേര്', mobile: 'മൊബൈൽ', mobileNote: 'മാറ്റാൻ കഴിയില്ല', age: 'പ്രായം', gender: 'ലിംഗം', language: 'AI ഭാഷ', languageHint: 'AI ഈ ഭാഷയിൽ മറുപടി തരും.', save: '💾 സേവ്', saving: 'സേവ്…', success: 'അപ്‌ഡേറ്റ് ആയി! ✓', loading: 'ലോഡ്…', genderOptions: { unspecified: 'പറയേണ്ടതില്ല', male: 'പുരുഷൻ', female: 'സ്ത്രീ', other: 'മറ്റ്' }, safety: { title: '🛡️ AI സുരക്ഷ', points: ['ആരോഗ്യ നിർദ്ദേശം മാത്രം.', 'മരുന്ന് നിർദ്ദേശിക്കില്ല.', 'ഗുരുതര ലക്ഷണം — ഡോക്ടർ.', 'സംഭാഷണം എൻക്രിപ്‌റ്റ്.'] }, errors: { name: 'പേര് ഒഴിഞ്ഞ് ഇടരുത്.', load: 'ലോഡ് ആയില്ല.', save: 'സേവ് ആയില്ല.' } },
    common: { optional: 'ഐച്ഛ.', loading: 'ലോഡ്…', error: 'പ്രശ്‌നം.', selectLanguage: 'ഭാഷ' },
  },

  // ============================================================
  // PUNJABI
  // ============================================================
  pa: {
    appName: 'AI ਡਾਕਟਰ', appTagline: 'ਤੁਹਾਡਾ ਬਹੁਭਾਸ਼ੀ ਸਿਹਤ ਸਹਾਇਕ',
    splash: { loading: 'ਸਿਹਤ ਸਹਾਇਕ ਲੋਡ ਹੋ ਰਿਹਾ ਹੈ…', pills: ['10 ਭਾਸ਼ਾਵਾਂ', 'ਆਵਾਜ਼ ਇਨਪੁੱਟ', 'AI ਸੰਚਾਲਿਤ'], disclaimer: 'ਸਿਹਤ ਮਾਰਗਦਰਸ਼ਨ · ਡਾਕਟਰੀ ਸਲਾਹ ਨਹੀਂ' },
    nav: { chat: 'ਚੈਟ', profile: 'ਪ੍ਰੋਫਾਈਲ', settings: 'ਸੈਟਿੰਗਜ਼', logout: 'ਲੌਗਆਉਟ', wellness: 'ਸਿਹਤ ਸਹਾਇਕ' },
    login: { title: 'ਵਾਪਸ ਸੁਆਗਤ', subtitle: 'ਸਿਹਤ ਯਾਤਰਾ ਜਾਰੀ ਰੱਖਣ ਲਈ ਸਾਈਨ ਇਨ ਕਰੋ', mobile: 'ਮੋਬਾਈਲ ਨੰਬਰ', mobilePlaceholder: 'ਨੰਬਰ ਦਰਜ ਕਰੋ', password: 'ਪਾਸਵਰਡ', passwordPlaceholder: 'ਪਾਸਵਰਡ ਦਰਜ ਕਰੋ', submit: 'ਸਾਈਨ ਇਨ ਕਰੋ →', signing: 'ਹੋ ਰਿਹਾ ਹੈ…', noAccount: 'ਖਾਤਾ ਨਹੀਂ?', createAccount: 'ਖਾਤਾ ਬਣਾਓ', security: 'ਡੇਟਾ ਸੁਰੱਖਿਅਤ ਹੈ।', errors: { required: 'ਨੰਬਰ ਅਤੇ ਪਾਸਵਰਡ ਦਰਜ ਕਰੋ।', invalid: 'ਗਲਤ ਨੰਬਰ ਜਾਂ ਪਾਸਵਰਡ।' } },
    register: { title: 'ਖਾਤਾ ਬਣਾਓ', subtitle: 'ਸਿਹਤ ਸਹਾਇਕ ਨਾਲ ਜੁੜੋ', step1: 'ਖਾਤਾ', step2: 'ਤਰਜੀਹਾਂ', name: 'ਪੂਰਾ ਨਾਮ', namePlaceholder: 'ਨਾਮ ਦਰਜ ਕਰੋ', mobile: 'ਮੋਬਾਈਲ ਨੰਬਰ', mobilePlaceholder: 'ਨੰਬਰ ਦਰਜ ਕਰੋ', password: 'ਪਾਸਵਰਡ', passwordPlaceholder: 'ਪਾਸਵਰਡ ਬਣਾਓ', language: 'ਪਸੰਦੀਦਾ ਭਾਸ਼ਾ', languageHint: 'AI ਇਸ ਭਾਸ਼ਾ ਵਿੱਚ ਜਵਾਬ ਦੇਵੇਗਾ', age: 'ਉਮਰ', agePlaceholder: 'ਉਮਰ', gender: 'ਲਿੰਗ', genderOptions: { unspecified: 'ਦੱਸਣਾ ਨਹੀਂ', male: 'ਪੁਰਸ਼', female: 'ਮਹਿਲਾ', other: 'ਹੋਰ' }, optional: '(ਵਿਕਲਪਿਕ)', next: 'ਅੱਗੇ →', back: '← ਵਾਪਸ', submit: 'ਖਾਤਾ ਬਣਾਓ 🎉', creating: 'ਬਣ ਰਿਹਾ ਹੈ…', alreadyHave: 'ਖਾਤਾ ਹੈ?', signIn: 'ਸਾਈਨ ਇਨ', security: 'ਡੇਟਾ ਸੁਰੱਖਿਅਤ।', errors: { name: 'ਨਾਮ ਦਰਜ ਕਰੋ।', mobile: 'ਨੰਬਰ ਦਰਜ ਕਰੋ।', mobileShort: 'ਸਹੀ ਨੰਬਰ ਦਰਜ ਕਰੋ।', password: 'ਪਾਸਵਰਡ ਬਣਾਓ।', passwordShort: 'ਘੱਟੋ-ਘੱਟ 6 ਅੱਖਰ।', language: 'ਭਾਸ਼ਾ ਚੁਣੋ।', mobileExists: 'ਨੰਬਰ ਪਹਿਲਾਂ ਤੋਂ ਰਜਿਸਟਰਡ।' } },
    chat: { welcome: 'ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ', welcomeMessage: 'ਮੈਂ AI ਸਿਹਤ ਸਹਾਇਕ ਹਾਂ। ਅੱਜ ਕਿਵੇਂ ਮਹਿਸੂਸ ਕਰ ਰਹੇ? ਭਾਸ਼ਾ ਵਿੱਚ ਟਾਈਪ ਕਰੋ ਜਾਂ ਬੋਲੋ।', placeholder: 'ਲੱਛਣ ਟਾਈਪ ਕਰੋ ਜਾਂ ਮਾਈਕ੍ਰੋਫ਼ੋਨ ਵਰਤੋ…', send: 'ਭੇਜੋ', loadingHistory: 'ਗੱਲਬਾਤ ਲੋਡ…', historyError: 'ਲੋਡ ਨਹੀਂ ਹੋ ਸਕਿਆ।', sendError: 'AI ਡਾਕਟਰ ਨਾਲ ਸੰਪਰਕ ਨਹੀਂ।', voiceStart: 'ਆਵਾਜ਼ ਸ਼ੁਰੂ', voiceStop: 'ਬੰਦ ਕਰੋ', voiceListening: '🎤 ਸੁਣ ਰਿਹਾ ਹੈ…', voiceUnsupported: 'ਆਵਾਜ਼ ਸਮਰਥਿਤ ਨਹੀਂ।', suggestions: ['ਸਿਰਦਰਦ', 'ਖੰਘ ਤੇ ਗਲੇ ਦਰਦ', 'ਨੀਂਦ ਨਹੀਂ', 'ਥਕਾਵਟ'], followupLabel: '💡 ਸੁਝਾਅ:' },
    emergency: { title: 'ਐਮਰਜੈਂਸੀ', message: 'ਗੰਭੀਰ ਸਥਿਤੀ। ਤੁਰੰਤ ਡਾਕਟਰ ਕੋਲ ਜਾਓ।', call: '📞 108 ਕਾਲ', dismiss: 'ਬੰਦ ਕਰੋ' },
    profile: { title: 'ਨਿੱਜੀ ਜਾਣਕਾਰੀ', name: 'ਪੂਰਾ ਨਾਮ', mobile: 'ਮੋਬਾਈਲ', mobileNote: 'ਬਦਲਿਆ ਨਹੀਂ ਜਾ ਸਕਦਾ', age: 'ਉਮਰ', gender: 'ਲਿੰਗ', language: 'AI ਭਾਸ਼ਾ', languageHint: 'AI ਇਸ ਭਾਸ਼ਾ ਵਿੱਚ ਜਵਾਬ ਦੇਵੇਗਾ।', save: '💾 ਸੁਰੱਖਿਅਤ ਕਰੋ', saving: 'ਸੁਰੱਖਿਅਤ…', success: 'ਅਪਡੇਟ ਹੋਈ! ✓', loading: 'ਲੋਡ…', genderOptions: { unspecified: 'ਦੱਸਣਾ ਨਹੀਂ', male: 'ਪੁਰਸ਼', female: 'ਮਹਿਲਾ', other: 'ਹੋਰ' }, safety: { title: '🛡️ AI ਸੁਰੱਖਿਆ', points: ['ਸਿਰਫ਼ ਸਿਹਤ ਮਾਰਗ.', 'ਦਵਾਈ ਨਹੀਂ.', 'ਗੰਭੀਰ ± ਡਾਕਟਰ.', 'ਡੇਟਾ ਸੁਰੱਖਿਅਤ.'] }, errors: { name: 'ਨਾਮ ਖਾਲੀ ਨਹੀਂ।', load: 'ਲੋਡ ਨਹੀਂ।', save: 'ਸੇਵ ਨਹੀਂ।' } },
    common: { optional: 'ਵਿਕਲਪਿਕ', loading: 'ਲੋਡ…', error: 'ਭੁੱਲ।', selectLanguage: 'ਭਾਸ਼ਾ ਚੁਣੋ' },
  },

};

/**
 * Get translation for a given language, falling back to English
 * @param {string} lang - language code (en, hi, mr, ...)
 * @returns {object} - full translation dictionary for that language
 */
export function getT(lang) {
  return translations[lang] || translations.en;
}

export default translations;
