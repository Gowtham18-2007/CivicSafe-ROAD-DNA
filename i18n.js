/**
 * CivicSafe Internationalization (i18n) Engine
 * Supports: English (en), Tamil (ta), Hindi (hi), Spanish (es), German (de), Japanese (ja)
 */

const CIVIC_LANGUAGES = [
  { code: 'en', name: 'English', native: 'English' },
  { code: 'ta', name: 'Tamil', native: 'தமிழ்' },
  { code: 'hi', name: 'Hindi', native: 'हिन्दी' },
  { code: 'es', name: 'Spanish', native: 'Español' },
  { code: 'de', name: 'German', native: 'Deutsch' },
  { code: 'ja', name: 'Japanese', native: '日本語' }
];

const CIVIC_DICTIONARY = {
  // Navigation & Header
  "Home": {
    ta: "முகப்பு",
    hi: "होम",
    es: "Inicio",
    de: "Startseite",
    ja: "ホーム"
  },
  "Report a Problem": {
    ta: "புகார் அளிக்கவும்",
    hi: "समस्या दर्ज करें",
    es: "Reportar Problema",
    de: "Problem melden",
    ja: "問題を報告"
  },
  "My Reports": {
    ta: "எனது புகார்கள்",
    hi: "मेरी रिपोर्ट्स",
    es: "Mis Reportes",
    de: "Meine Berichte",
    ja: "私の報告"
  },
  "User Profile": {
    ta: "பயனர் சுயவிவரம்",
    hi: "उपयोगकर्ता प्रोफ़ाइल",
    es: "Perfil de Usuario",
    de: "Benutzerprofil",
    ja: "プロフィール"
  },
  "Authority Dashboard": {
    ta: "அதிகாரிகள் கட்டுப்பாட்டகம்",
    hi: "अधिकारी डैशबोर्ड",
    es: "Panel de Autoridad",
    de: "Behörden-Dashboard",
    ja: "当局ダッシュボード"
  },
  "Assigned Reports": {
    ta: "ஒதுக்கப்பட்ட புகார்கள்",
    hi: "आवंटित रिपोर्ट्स",
    es: "Reportes Asignados",
    de: "Zugewiesene Berichte",
    ja: "割り当てられた報告"
  },
  "Inspection Archive": {
    ta: "ஆய்வுக் காப்பகம்",
    hi: "निरीक्षण संग्रह",
    es: "Archivo de Inspecciones",
    de: "Prüfungsarchiv",
    ja: "検査アーカイブ"
  },
  "Dashboard": {
    ta: "கட்டுப்பாட்டகம்",
    hi: "डैशबोर्ड",
    es: "Tablero",
    de: "Übersicht",
    ja: "ダッシュボード"
  },
  "Authorities": {
    ta: "அதிகாரிகள்",
    hi: "अधिकारीगण",
    es: "Autoridades",
    de: "Behörden",
    ja: "管轄機関"
  },
  "Reports": {
    ta: "புகார்கள்",
    hi: "रिपोर्ट्स",
    es: "Reportes",
    de: "Berichte",
    ja: "報告一覧"
  },
  "Assignments": {
    ta: "ஒதுக்கீடுகள்",
    hi: "असाइनमेंट",
    es: "Asignaciones",
    de: "Zuweisungen",
    ja: "割り当て"
  },
  "Admin Console": {
    ta: "நிர்வாகி தளம்",
    hi: "व्यवस्थापक कंसोल",
    es: "Consola de Administrador",
    de: "Admin-Konsole",
    ja: "管理者コンソール"
  },
  "CivicSafe": {
    ta: "சிவிக்சேஃப்",
    hi: "सिविकसेफ",
    es: "CivicSafe",
    de: "CivicSafe",
    ja: "CivicSafe"
  },
  "Road Safety Portal": {
    ta: "சாலை பாதுகாப்பு தளம்",
    hi: "सड़क सुरक्षा पोर्टल",
    es: "Portal de Seguridad Vial",
    de: "Portal für Verkehrssicherheit",
    ja: "交通安全ポータル"
  },

  // Login Screen
  "CivicSafe Portal": {
    ta: "சிவிக்சேஃப் தளம்",
    hi: "सिविकसेफ पोर्टल",
    es: "Portal CivicSafe",
    de: "CivicSafe Portal",
    ja: "CivicSafe ポータル"
  },
  "National Civic Safety Grid": {
    ta: "தேசிய குடிமக்கள் பாதுகாப்பு நெட்வொர்க்",
    hi: "राष्ट्रीय नागरिक सुरक्षा ग्रिड",
    es: "Red Nacional de Seguridad Ciudadana",
    de: "Nationales Bürgersicherheitsnetz",
    ja: "国家市民安全ネットワーク"
  },
  "Road Infrastructure & AI Incident Management System": {
    ta: "சாலை உள்கட்டமைப்பு மற்றும் AI சம்பவ மேலாண்மை அமைப்பு",
    hi: "सड़क बुनियादी ढांचा और AI घटना प्रबंधन प्रणाली",
    es: "Infraestructura Vial y Sistema de Incidentes con IA",
    de: "Straßeninfrastruktur & KI-Vorfallmanagementsystem",
    ja: "道路インフラ＆AI事故管理システム"
  },
  "Citizen": {
    ta: "குடிமகன்",
    hi: "नागरिक",
    es: "Ciudadano",
    de: "Bürger",
    ja: "市民"
  },
  "Authority": {
    ta: "அதிகாரி",
    hi: "अधिकारी",
    es: "Autoridad",
    de: "Behörde",
    ja: "公的機関"
  },
  "Admin": {
    ta: "நிர்வாகி",
    hi: "व्यवस्थापक",
    es: "Administrador",
    de: "Admin",
    ja: "管理者"
  },
  "Enter Phone Number": {
    ta: "தொலைபேசி எண்ணை உள்ளிடவும்",
    hi: "फ़ोन नंबर दर्ज करें",
    es: "Ingrese Número de Teléfono",
    de: "Telefonnummer eingeben",
    ja: "電話番号を入力"
  },
  "Enter Phone Number or Email": {
    ta: "தொலைபேசி எண் அல்லது மின்னஞ்சலை உள்ளிடவும்",
    hi: "फ़ोन नंबर या ईमेल दर्ज करें",
    es: "Ingrese Teléfono o Correo Electrónico",
    de: "Telefonnummer oder E-Mail eingeben",
    ja: "電話番号またはメールアドレスを入力"
  },
  "Send OTP": {
    ta: "OTP அனுப்பவும்",
    hi: "ओटीपी भेजें",
    es: "Enviar OTP",
    de: "OTP senden",
    ja: "OTPを送信"
  },
  "Or continue with": {
    ta: "அல்லது இதன் மூலம் தொடரவும்",
    hi: "या इसके साथ जारी रखें",
    es: "O continuar con",
    de: "Oder weiter mit",
    ja: "または次で続行"
  },
  "Sign in with Google / Gmail": {
    ta: "கூகிள் / ஜிமெயில் மூலம் உள்நுழைக",
    hi: "गूगल / जीमेल से साइन इन करें",
    es: "Iniciar sesión con Google / Gmail",
    de: "Mit Google / Gmail anmelden",
    ja: "Google / Gmailでログイン"
  },
  "Login with Government ID": {
    ta: "அரசு அடையாள அட்டை மூலம் உள்நுழைக",
    hi: "सरकारी पहचान पत्र से लॉगिन करें",
    es: "Iniciar sesión con Identificación Gubernamental",
    de: "Mit Regierungs-ID anmelden",
    ja: "政府発行IDでログイン"
  },
  "Government ID Login": {
    ta: "அரசு அடையாள அட்டை உள்நுழைவு",
    hi: "सरकारी पहचान पत्र लॉगिन",
    es: "Inicio de sesión con ID Gubernamental",
    de: "Regierungs-ID Anmeldung",
    ja: "政府IDログイン"
  },
  "Your Gov ID": {
    ta: "உங்கள் அரசு அடையாள எண்",
    hi: "आपकी सरकारी आईडी",
    es: "Su ID Gubernamental",
    de: "Ihre Regierungs-ID",
    ja: "政府ID"
  },
  "Security PIN": {
    ta: "பாதுகாப்பு பின் (PIN)",
    hi: "सुरक्षा पिन (PIN)",
    es: "PIN de Seguridad",
    de: "Sicherheits-PIN",
    ja: "セキュリティPIN"
  },
  "Verify & Enter Portal": {
    ta: "சரிபார்த்து தளத்திற்குள் நுழைக",
    hi: "सत्यापित करें और पोर्टल में प्रवेश करें",
    es: "Verificar e Ingresar al Portal",
    de: "Verifizieren & Portal betreten",
    ja: "確認してポータルに入る"
  },
  "Select Language": {
    ta: "மொழியைத் தேர்ந்தெடுக்கவும்",
    hi: "भाषा चुनें",
    es: "Seleccionar Idioma",
    de: "Sprache auswählen",
    ja: "言語を選択"
  },
  "Two-Factor Authentication": {
    ta: "இரு காரணி அங்கீகாரம்",
    hi: "दो-चरणीय प्रमाणीकरण",
    es: "Autenticación de Dos Factores",
    de: "Zwei-Faktor-Authentifizierung",
    ja: "二要素認証"
  },
  "Verify Identity • CivicSafe": {
    ta: "அடையாளத்தை சரிபார்க்கவும் • சிவிக்சேஃப்",
    hi: "पहचान सत्यापित करें • सिविकसेफ",
    es: "Verificar Identidad • CivicSafe",
    de: "Identität verifizieren • CivicSafe",
    ja: "本人確認 • CivicSafe"
  },
  "Enter the 6-digit verification code to access the civic portal": {
    ta: "தளத்தை அணுக 6 இலக்க சரிபார்ப்புக் குறியீட்டை உள்ளிடவும்",
    hi: "पोर्टल में प्रवेश के लिए 6 अंकों का सत्यापन कोड दर्ज करें",
    es: "Ingrese el código de verificación de 6 dígitos para acceder al portal",
    de: "Geben Sie den 6-stelligen Bestätigungscode ein, um auf das Portal zuzugreifen",
    ja: "ポータルにアクセスするために6桁の確認コードを入力してください"
  },
  "Enter 6-digit OTP": {
    ta: "6 இலக்க OTP-ஐ உள்ளிடவும்",
    hi: "6 अंकों का ओटीपी दर्ज करें",
    es: "Ingrese OTP de 6 dígitos",
    de: "6-stelligen OTP eingeben",
    ja: "6桁のOTPを入力"
  },
  "Verify OTP": {
    ta: "OTP-ஐ சரிபார்க்கவும்",
    hi: "ओटीपी सत्यापित करें",
    es: "Verificar OTP",
    de: "OTP verifizieren",
    ja: "OTPを確認"
  },
  "Resend OTP": {
    ta: "மீண்டும் OTP அனுப்பவும்",
    hi: "ओटीपी पुनः भेजें",
    es: "Reenviar OTP",
    de: "OTP erneut senden",
    ja: "OTPを再送信"
  },
  "Change Phone Number": {
    ta: "தொலைபேசி எண்ணை மாற்றவும்",
    hi: "फ़ोन नंबर बदलें",
    es: "Cambiar número de teléfono",
    de: "Telefonnummer ändern",
    ja: "電話番号を変更"
  },
  "Change Phone Number or Email": {
    ta: "தொலைபேசி எண் அல்லது மின்னஞ்சலை மாற்றவும்",
    hi: "फ़ोन नंबर या ईमेल बदलें",
    es: "Cambiar número de teléfono o correo",
    de: "Telefonnummer oder E-Mail ändern",
    ja: "電話番号またはメールを変更"
  },

  // Home Page
  "Welcome back, Anand!": {
    ta: "மீண்டும் வருக, ஆனந்த்!",
    hi: "वापसी पर स्वागत है, आनंद!",
    es: "¡Bienvenido de nuevo, Anand!",
    de: "Willkommen zurück, Anand!",
    ja: "おかえりなさい、アナンドさん！"
  },
  "Report road hazards, potholes, or safety issues in seconds — our AI diagnostic scanner routes incidents directly to municipal repair crews.": {
    ta: "சாலை ஆபத்துகள், குழிகள் அல்லது பாதுகாப்பு பிரச்சனைகளை நொடிகளில் புகாரளிக்கவும் — எங்கள் AI ஸ்கேனர் இதனை நகராட்சி பழுதுபார்ப்புக் குழுவுக்கு உடனடியாக அனுப்புகிறது.",
    hi: "सड़क के गड्ढों, खतरों या सुरक्षा मुद्दों की कुछ ही सेकंड में रिपोर्ट करें — हमारा AI स्कैनर सीधे मरम्मत टीम को भेजता है।",
    es: "Reporte baches, peligros o problemas viales en segundos: nuestro escáner de IA envía los incidentes directamente al equipo de reparación.",
    de: "Melden Sie Schlaglöcher und Straßengefahren in Sekundenschnelle – unser KI-Scanner leitet Vorfälle direkt an Reparaturteams weiter.",
    ja: "道路の危険、ポットホールなどを数秒で報告できます。AIスキャナーが直接修理チームに伝達します。"
  },
  "Verified Resident": {
    ta: "சரிபார்க்கப்பட்ட குடியிருப்பாளர்",
    hi: "सत्यापित निवासी",
    es: "Residente Verificado",
    de: "Verifizierter Einwohner",
    ja: "認証済み住民"
  },
  "Takes less than 2 minutes": {
    ta: "2 நிமிடங்களுக்கும் குறைவாகவே ஆகும்",
    hi: "2 मिनट से भी कम समय लगता है",
    es: "Toma menos de 2 minutos",
    de: "Dauert weniger als 2 Minuten",
    ja: "2分未満で完了"
  },
  "Take a photo, describe what you see, or record a voice note. We'll do the rest.": {
    ta: "புகைப்படம் எடுக்கவும், நீங்கள் காண்பதை விவரிக்கவும், அல்லது குரல் குறிப்பை பதிவு செய்யவும். மீதியை நாங்கள் செய்கிறோம்.",
    hi: "एक फ़ोटो लें, विवरण दें या वॉयस नोट रिकॉर्ड करें। बाकी काम हम करेंगे।",
    es: "Tome una foto, describa lo que ve o grabe una nota de voz. Nosotros hacemos el resto.",
    de: "Machen Sie ein Foto, beschreiben Sie das Problem oder nehmen Sie eine Sprachnotiz auf.",
    ja: "写真を撮るか、状況を説明するか、音声メモを録音してください。あとはお任せください。"
  },
  "Start Report": {
    ta: "புகாரைத் தொடங்கவும்",
    hi: "रिपोर्ट शुरू करें",
    es: "Comenzar Reporte",
    de: "Bericht starten",
    ja: "報告を開始"
  },
  "Camera": {
    ta: "கேமரா",
    hi: "कैमरा",
    es: "Cámara",
    de: "Kamera",
    ja: "カメラ"
  },
  "Voice Note": {
    ta: "குரல் குறிப்பு",
    hi: "वॉयस नोट",
    es: "Nota de Voz",
    de: "Sprachnotiz",
    ja: "音声メモ"
  },
  "Quick Description": {
    ta: "விரைவான விளக்கம்",
    hi: "त्वरित विवरण",
    es: "Descripción Rápida",
    de: "Kurzbeschreibung",
    ja: "簡単な説明"
  },

  // Report a Problem Screen (report.html)
  "Back to Dashboard": {
    ta: "கட்டுப்பாட்டகத்திற்குத் திரும்புக",
    hi: "डैशबोर्ड पर वापस जाएं",
    es: "Volver al Tablero",
    de: "Zurück zum Dashboard",
    ja: "ダッシュボードに戻る"
  },
  "Report a Road Problem": {
    ta: "சாலை சிக்கலைப் புகாரளிக்கவும்",
    hi: "सड़क की समस्या की रिपोर्ट करें",
    es: "Reportar un Problema Vial",
    de: "Ein Straßenproblem melden",
    ja: "道路の問題を報告する"
  },
  "Submit accurate details so road maintenance crews can inspect and resolve the issue quickly.": {
    ta: "சாலைப் பழுது குழுவினர் விரைவாக ஆய்வு செய்து சரிசெய்ய துல்லியமான விவரங்களை சமர்ப்பிக்கவும்.",
    hi: "सटीक विवरण जमा करें ताकि रखरखाव टीम समस्या की जांच और समाधान जल्दी कर सके।",
    es: "Envíe detalles precisos para que el equipo vial pueda inspeccionar y resolver el problema rápidamente.",
    de: "Geben Sie genaue Details an, damit die Wartungsteams das Problem schnell beheben können.",
    ja: "道路補修クルーが迅速に検査・対応できるよう、正確な詳細を送信してください。"
  },
  "Live Intake Channel": {
    ta: "நேரடிப் பதிவு தளம்",
    hi: "लाइव रिपोर्टिंग चैनल",
    es: "Canal de Recepción en Vivo",
    de: "Live-Eingangskanal",
    ja: "ライブ受付チャンネル"
  },
  "Select Problem Type": {
    ta: "சிக்கல் வகையைத் தேர்ந்தெடுக்கவும்",
    hi: "समस्या का प्रकार चुनें",
    es: "Seleccione el Tipo de Problema",
    de: "Problemtyp auswählen",
    ja: "問題の種類を選択"
  },
  "Choose the issue that best describes the road condition": {
    ta: "சாலையின் நிலையைச் சிறப்பாக விவரிக்கும் சிக்கலைத் தேர்ந்தெடுக்கவும்",
    hi: "वह विकल्प चुनें जो सड़क की स्थिति का सबसे अच्छा वर्णन करता है",
    es: "Elija el problema que mejor describa el estado de la vía",
    de: "Wählen Sie das Problem, das den Straßenzustand am besten beschreibt",
    ja: "道路の状態を最もよく表す問題を選択してください"
  },
  "Required": {
    ta: "கட்டாயம்",
    hi: "आवश्यक",
    es: "Requerido",
    de: "Erforderlich",
    ja: "必須"
  },
  "HIGH PRIORITY": {
    ta: "அதி முக்கியத்துவம்",
    hi: "उच्च प्राथमिकता",
    es: "ALTA PRIORIDAD",
    de: "HOHE PRIORITÄT",
    ja: "高優先度"
  },
  "MEDIUM PRIORITY": {
    ta: "நடுத்தர முக்கியத்துவம்",
    hi: "मध्यम प्राथमिकता",
    es: "PRIORIDAD MEDIA",
    de: "MITTLERE PRIORITÄT",
    ja: "中優先度"
  },
  "LOW PRIORITY": {
    ta: "குறைந்த முக்கியத்துவம்",
    hi: "निम्न प्राथमिकता",
    es: "BAJA PRIORIDAD",
    de: "NIEDRIGE PRIORITÄT",
    ja: "低優先度"
  },
  "Pothole": {
    ta: "சாலைக் குழி",
    hi: "सड़क का गड्ढा",
    es: "Bache",
    de: "Schlagloch",
    ja: "ポットホール（穴）"
  },
  "Road surface hole": {
    ta: "சாலை மேற்பரப்பில் உள்ள குழி",
    hi: "सड़क की सतह में गड्ढा",
    es: "Agujero en la superficie de la vía",
    de: "Loch in der Fahrbahnoberfläche",
    ja: "路面のへこみ・穴"
  },
  "Road Crack": {
    ta: "சாலை விரிசல்",
    hi: "सड़क की दरार",
    es: "Grieta en la Vía",
    de: "Straßenriss",
    ja: "道路のひび割れ"
  },
  "Surface fractures": {
    ta: "மேற்பரப்பு விரிசல்கள்",
    hi: "सतह पर दरारें",
    es: "Fracturas en el asfalto",
    de: "Oberflächenrisse",
    ja: "路面の亀裂"
  },
  "Waterlogging": {
    ta: "தண்ணீர் தேங்குதல்",
    hi: "जलभराव",
    es: "Inundación / Encharcamiento",
    de: "Staunässe / Überflutung",
    ja: "冠水・水たまり"
  },
  "Flooding / drainage": {
    ta: "வெள்ளம் / வடிகால் அடைப்பு",
    hi: "बाढ़ / जल निकासी समस्या",
    es: "Problemas de drenaje",
    de: "Entwässerungsproblem",
    ja: "排水不良・冠水"
  },
  "Damaged Road": {
    ta: "சேதமடைந்த சாலை",
    hi: "टूटी सड़क",
    es: "Carretera Dañada",
    de: "Beschädigte Straße",
    ja: "破損した道路"
  },
  "Structural damage": {
    ta: "கட்டமைப்புச் சேதம்",
    hi: "संरचनात्मक क्षति",
    es: "Daño estructural",
    de: "Struktureller Schaden",
    ja: "構造的損傷"
  },
  "Faded Marking": {
    ta: "மங்கிய சாலைக் கோடுகள்",
    hi: "धुंधले लेन निशान",
    es: "Señalización Borrosa",
    de: "Verblasste Markierung",
    ja: "消えかかった白線"
  },
  "Lane line visibility": {
    ta: "பாதைக் கோடுகள் தெரியாமை",
    hi: "लेन लाइन दिखाई नहीं दे रही",
    es: "Visibilidad de líneas de carril",
    de: "Fahrbahnstreifen unsichtbar",
    ja: "車線区画線の視認性低下"
  },
  "Damaged Sign": {
    ta: "சேதமடைந்த பலகை",
    hi: "टूटा हुआ साइन बोर्ड",
    es: "Señal de Tránsito Dañada",
    de: "Beschädigtes Schild",
    ja: "標識の破損"
  },
  "Missing signage": {
    ta: "காணாமல் போன பலகைகள்",
    hi: "गायब या टूटा हुआ संकेत",
    es: "Señales faltantes",
    de: "Fehlende Beschilderung",
    ja: "標識の紛失または欠落"
  },
  "Street Lighting": {
    ta: "தெரு விளக்கு",
    hi: "स्ट्रीट लाइट",
    es: "Alumbrado Público",
    de: "Straßenbeleuchtung",
    ja: "街灯の不点灯"
  },
  "Dim / broken lights": {
    ta: "மங்கலான / பழுதடைந்த விளக்குகள்",
    hi: "मंद या टूटी हुई लाइटें",
    es: "Luces rotas o apagadas",
    de: "Defekte Beleuchtung",
    ja: "薄暗い・故障した街灯"
  },
  "Traffic Problem": {
    ta: "போக்குவரத்து பிரச்சனை",
    hi: "यातायात समस्या",
    es: "Problema de Tráfico",
    de: "Verkehrsproblem",
    ja: "交通・信号の問題"
  },
  "Signal / congestion": {
    ta: "சிக்னல் / நெரிசல்",
    hi: "सिग्नल / भारी जाम",
    es: "Semáforos / congestión",
    de: "Signalanlage / Stau",
    ja: "信号故障・渋滞"
  },
  "Other Hazard": {
    ta: "பிற ஆபத்துகள்",
    hi: "अन्य खतरा",
    es: "Otro Peligro",
    de: "Sonstige Gefahr",
    ja: "その他の危険"
  },
  "Unlisted issue": {
    ta: "பட்டியலிடப்படாத பிரச்சனை",
    hi: "असूचीबद्ध समस्या",
    es: "Problema no listado",
    de: "Nicht aufgeführtes Problem",
    ja: "リストにない問題"
  },

  // Steps in Report Form
  "Add Evidence & Description": {
    ta: "சான்றுகள் மற்றும் விளக்கம் சேர்க்கவும்",
    hi: "साक्ष्य और विवरण जोड़ें",
    es: "Agregar Evidencia y Descripción",
    de: "Beweise & Beschreibung hinzufügen",
    ja: "証拠写真と説明を追加"
  },
  "Provide image, voice note, or written description (use one or more):": {
    ta: "புகைப்படம், குரல் குறிப்பு அல்லது எழுதப்பட்ட விளக்கம் வழங்கவும் (ஒன்று அல்லது அதற்கு மேற்பட்டவை):",
    hi: "फ़ोटो, वॉयस नोट या लिखित विवरण दें (एक या अधिक):",
    es: "Proporcione imagen, nota de voz o descripción escrita (uno o más):",
    de: "Fügen Sie Foto, Sprachnotiz oder Beschreibung hinzu:",
    ja: "写真、音声メモ、または文章での説明を提供してください（1つ以上）："
  },
  "A) Road Image": {
    ta: "A) சாலைப் புகைப்படம்",
    hi: "A) सड़क की तस्वीर",
    es: "A) Imagen de la Vía",
    de: "A) Straßenfoto",
    ja: "A) 道路の写真"
  },
  "B) Voice Note": {
    ta: "B) குரல் குறிப்பு",
    hi: "B) वॉयस नोट",
    es: "B) Nota de Voz",
    de: "B) Sprachnotiz",
    ja: "B) 音声メモ"
  },
  "C) Description": {
    ta: "C) விளக்கம்",
    hi: "C) विवरण",
    es: "C) Descripción",
    de: "C) Beschreibung",
    ja: "C) 説明"
  },
  "Remove": {
    ta: "நீக்கு",
    hi: "हटाएं",
    es: "Eliminar",
    de: "Entfernen",
    ja: "削除"
  },
  "Replace": {
    ta: "மாற்று",
    hi: "बदलें",
    es: "Reemplazar",
    de: "Ersetzen",
    ja: "変更"
  },
  "Listen": {
    ta: "கேளுங்கள்",
    hi: "सुनें",
    es: "Escuchar",
    de: "Anhören",
    ja: "再生"
  },
  "Confirm Location": {
    ta: "இருப்பிடத்தை உறுதிப்படுத்தவும்",
    hi: "स्थान की पुष्टि करें",
    es: "Confirmar Ubicación",
    de: "Standort bestätigen",
    ja: "位置情報を確認"
  },
  "Accurate GPS coordinates help crews reach the spot without delays": {
    ta: "துல்லியமான ஜிபிஎஸ் ஆயத்தொலைவுகள் குழுவினர் தாமதமின்றி இடத்தை அடைய உதவுகிறது",
    hi: "सटीक जीपीएस समन्वय टीम को बिना देरी मौके पर पहुंचने में मदद करते हैं",
    es: "Las coordenadas GPS exactas ayudan a los equipos a llegar sin demoras",
    de: "Genaue GPS-Koordinaten helfen Reparaturteams, den Ort zügig zu erreichen",
    ja: "正確なGPS座標により、作業員が遅滞なく現場に到着できます"
  },
  "Use Current Location": {
    ta: "தற்போதைய இருப்பிடத்தைப் பயன்படுத்து",
    hi: "वर्तमान स्थान का उपयोग करें",
    es: "Usar Ubicación Actual",
    de: "Aktuellen Standort verwenden",
    ja: "現在地を使用"
  },
  "Report Summary": {
    ta: "புகார் சுருக்கம்",
    hi: "रिपोर्ट का सारांश",
    es: "Resumen del Reporte",
    de: "Zusammenfassung des Berichts",
    ja: "報告の概要"
  },
  "Review the assembled incident dossier before final submission": {
    ta: "இறுதி சமர்ப்பிப்புக்கு முன் சம்பவ விவரங்களைச் சரிபார்க்கவும்",
    hi: "अंतिम सबमिशन से पहले पूरी जानकारी की समीक्षा करें",
    es: "Revise el expediente del incidente antes del envío final",
    de: "Überprüfen Sie die Vorfalldaten vor dem Absenden",
    ja: "最終送信前に収集された報告内容を確認してください"
  },
  "Problem Classification": {
    ta: "பிரச்சனை வகைப்பாடு",
    hi: "समस्या का वर्गीकरण",
    es: "Clasificación del Problema",
    de: "Problemklassifizierung",
    ja: "問題の分類"
  },
  "Timestamp": {
    ta: "நேர முத்திரை",
    hi: "समय टिकट",
    es: "Marca de Tiempo",
    de: "Zeitstempel",
    ja: "タイムスタンプ"
  },
  "Evidence Dossier": {
    ta: "சான்று ஆவணம்",
    hi: "साक्ष्य फ़ाइल",
    es: "Expediente de Evidencia",
    de: "Beweisakte",
    ja: "証拠ファイル"
  },
  "Assigned Geographic Dispatch": {
    ta: "ஒதுக்கப்பட்ட புவியியல் பகுதி",
    hi: "निर्दिष्ट भौगोलिक प्रेषण",
    es: "Despacho Geográfico Asignado",
    de: "Zugewiesener Einsatzbereich",
    ja: "割り当てられた対応エリア"
  },
  "Submit Report": {
    ta: "புகாரைச் சமர்ப்பிக்கவும்",
    hi: "रिपोर्ट सबमिट करें",
    es: "Enviar Reporte",
    de: "Bericht einreichen",
    ja: "報告を提出する"
  },
  "Routing to AI Road Analysis...": {
    ta: "AI சாலை ஆய்வுக்கு அனுப்பப்படுகிறது...",
    hi: "AI सड़क विश्लेषण के लिए भेजा जा रहा है...",
    es: "Enrutando al Análisis Vial con IA...",
    de: "Weiterleitung zur KI-Straßenanalyse...",
    ja: "AI道路解析へルーティング中..."
  },
  "Encrypted civic submission. Your contact info is kept strictly confidential.": {
    ta: "மறைகுறியாக்கப்பட்ட குடிமக்கள் சமர்ப்பிப்பு. உங்கள் தொடர்புத் தகவல் பாதுகாப்பாக வைக்கப்படும்.",
    hi: "एन्क्रिप्टेड नागरिक सबमिशन। आपकी संपर्क जानकारी पूरी तरह गोपनीय रखी जाती है।",
    es: "Envío cívico cifrado. Su información de contacto se mantiene estrictamente confidencial.",
    de: "Verschlüsselte Einreichung. Ihre Kontaktdaten werden vertraulich behandelt.",
    ja: "暗号化された市民提出。連絡先情報は機密として厳重に保持されます。"
  },

  "Pothole selected": {
    ta: "பள்ளம் தேர்ந்தெடுக்கப்பட்டது",
    hi: "गड्ढा चुना गया",
    es: "Bache seleccionado",
    de: "Schlagloch ausgewählt",
    ja: "ポットホールが選択されました",
  },
  "Road Crack selected": {
    ta: "சாலை விரிசல் தேர்ந்தெடுக்கப்பட்டது",
    hi: "सड़क दरार चुनी गई",
    es: "Grieta vial seleccionada",
    de: "Straßenriss ausgewählt",
    ja: "道路の亀裂が選択されました",
  },
  "Waterlogging selected": {
    ta: "நீர் தேக்கம் தேர்ந்தெடுக்கப்பட்டது",
    hi: "जलभराव चुना गया",
    es: "Anegamiento seleccionado",
    de: "Überflutung ausgewählt",
    ja: "冠水が選択されました",
  },
  "Damaged Road selected": {
    ta: "சேதமடைந்த சாலை தேர்ந்தெடுக்கப்பட்டது",
    hi: "क्षतिग्रस्त सड़क चुनी गई",
    es: "Vía dañada seleccionada",
    de: "Beschädigte Straße ausgewählt",
    ja: "損傷道路が選択されました",
  },
  "Faded Marking selected": {
    ta: "மங்கிய குறியீடு தேர்ந்தெடுக்கப்பட்டது",
    hi: "धुंधला निशान चुना गया",
    es: "Marcación borrosa seleccionada",
    de: "Verblasste Markierung ausgewählt",
    ja: "消えかけた標示が選択されました",
  },
  "Damaged Sign selected": {
    ta: "சேதமடைந்த பலகை தேர்ந்தெடுக்கப்பட்டது",
    hi: "क्षतिग्रस्त बोर्ड चुना गया",
    es: "Señal dañada seleccionada",
    de: "Beschädigtes Schild ausgewählt",
    ja: "損傷標識が選択されました",
  },
  "Street Lighting selected": {
    ta: "தெரு விளக்கு தேர்ந்தெடுக்கப்பட்டது",
    hi: "स्ट्रीट लाइट चुनी गई",
    es: "Alumbrado público seleccionado",
    de: "Straßenbeleuchtung ausgewählt",
    ja: "街路灯が選択されました",
  },
  "Traffic Problem selected": {
    ta: "போக்குவரத்து சிக்கல் தேர்ந்தெடுக்கப்பட்டது",
    hi: "यातायात समस्या चुनी गई",
    es: "Problema de tráfico seleccionado",
    de: "Verkehrsproblem ausgewählt",
    ja: "交通問題が選択されました",
  },
  "Other Hazard selected": {
    ta: "மற்ற ஆபத்து தேர்ந்தெடுக்கப்பட்டது",
    hi: "अन्य खतरा चुना गया",
    es: "Otro peligro seleccionado",
    de: "Andere Gefahr ausgewählt",
    ja: "その他の危険が選択されました",
  },
  "selected": {
    ta: "தேர்ந்தெடுக்கப்பட்டது",
    hi: "चुना गया",
    es: "seleccionado",
    de: "ausgewählt",
    ja: "選択済み",
  },
  "Pothole Hazard": {
    ta: "பள்ளம் ஆபத்து",
    hi: "गड्ढे का खतरा",
    es: "Peligro de Bache",
    de: "Schlaglochgefahr",
    ja: "ポットホールの危険",
  },
  "Road Crack Hazard": {
    ta: "சாலை விரிசல் ஆபத்து",
    hi: "सड़क दरार का खतरा",
    es: "Peligro de Grieta",
    de: "Straßenrissgefahr",
    ja: "亀裂の危険",
  },
  "Waterlogging Hazard": {
    ta: "நீர் தேக்க ஆபத்து",
    hi: "जलभराव का खतरा",
    es: "Peligro de Anegamiento",
    de: "Überflutungsgefahr",
    ja: "冠水の危険",
  },
  "Damaged Road Hazard": {
    ta: "சேதமடைந்த சாலை ஆபத்து",
    hi: "क्षतिग्रस्त सड़क का खतरा",
    es: "Peligro de Vía Dañada",
    de: "Gefahr beschädigter Straße",
    ja: "道路損傷の危険",
  },
  "Faded Marking Hazard": {
    ta: "மங்கிய குறியீடு ஆபத்து",
    hi: "धुंधले निशान का खतरा",
    es: "Peligro de Señalización Borrosa",
    de: "Gefahr verblasster Markierung",
    ja: "消えた標示の危険",
  },
  "Damaged Sign Hazard": {
    ta: "சேதமடைந்த பலகை ஆபத்து",
    hi: "क्षतिग्रस्त बोर्ड का खतरा",
    es: "Peligro de Señal Dañada",
    de: "Gefahr beschädigten Schilds",
    ja: "標識損傷の危険",
  },
  "Street Lighting Hazard": {
    ta: "தெரு விளக்கு ஆபத்து",
    hi: "स्ट्रीट लाइट का खतरा",
    es: "Peligro de Falta de Alumbrado",
    de: "Beleuchtungsgefahr",
    ja: "街灯故障の危険",
  },
  "Traffic Problem Hazard": {
    ta: "போக்குவரத்து சிக்கல் ஆபத்து",
    hi: "यातायात समस्या का खतरा",
    es: "Peligro de Tráfico",
    de: "Verkehrsgefahr",
    ja: "交通障害の危険",
  },
  "Other Hazard Hazard": {
    ta: "மற்ற ஆபத்து",
    hi: "अन्य सड़क खतरा",
    es: "Otro Peligro",
    de: "Sonstige Gefahr",
    ja: "その他の危険",
  },
  "Incident Successfully Logged • Ticket #CIV-80942": {
    ta: "சம்பவம் வெற்றிகரமாக பதிவு செய்யப்பட்டது • டோக்கன் #CIV-80942",
    hi: "घटना सफलतापूर्वक दर्ज की गई • टिकट #CIV-80942",
    es: "Incidente Registrado con Éxito • Ticket #CIV-80942",
    de: "Vorfall erfolgreich erfasst • Ticket #CIV-80942",
    ja: "インシデント登録完了 • チケット #CIV-80942",
  },
  "Neural AI pipeline initiated. Forwarding to automated diagnostic scanner...": {
    ta: "நரம்பியல் AI பகுப்பாய்வு தொடங்கப்பட்டது. தானியங்கி கண்டறிதல் ஸ்கேனருக்கு அனுப்பப்படுகிறது...",
    hi: "न्यूरल AI पाइपलाइन शुरू। स्वचालित निदान स्कैनर को अग्रेषित किया जा रहा है...",
    es: "Canal neuronal de IA iniciado. Reenviando al escáner de diagnóstico automatizado...",
    de: "Neuronale KI-Pipeline initiiert. Weiterleitung an automatisierten Diagnosescanner...",
    ja: "ニューラルAIパイプライン開始。自動診断スキャナーへ転送中...",
  },
  "View AI Analysis": {
    ta: "AI பகுப்பாய்வைக் காண்க",
    hi: "AI विश्लेषण देखें",
    es: "Ver Análisis de IA",
    de: "KI-Analyse anzeigen",
    ja: "AI分析を表示",
  },
  "Analyzing severity & road hazard telemetry data for dispatch queue assignment.": {
    ta: "பணி ஒதுக்கீட்டிற்காக சாலை ஆபத்து மற்றும் தீவிரத் தரவு பகுப்பாய்வு செய்யப்படுகிறது.",
    hi: "कार्य आवंटन के लिए सड़क खतरे और गंभीरता डेटा का विश्लेषण किया जा रहा है।",
    es: "Analizando gravedad y telemetría de peligros para asignación de cuadrilla.",
    de: "Schweregrad und Gefahrentelemetrie für Einsatzplanung werden analysiert.",
    ja: "出動割り当てのため、危険度と遠隔測定データを分析しています。",
  },
  "1 Attached": {
    ta: "1 இணைக்கப்பட்டது",
    hi: "1 संलग्न",
    es: "1 Adjunto",
    de: "1 Angehängt",
    ja: "1件添付済み",
  },
  "0:18 Recorded": {
    ta: "0:18 பதிவு செய்யப்பட்டது",
    hi: "0:18 रिकॉर्ड किया गया",
    es: "0:18 Grabado",
    de: "0:18 Aufgenommen",
    ja: "0:18 録音済み",
  },
  "Voice memo attached": {
    ta: "குரல் குறிப்பு இணைக்கப்பட்டுள்ளது",
    hi: "वॉयस मेमो संलग्न है",
    es: "Nota de voz adjunta",
    de: "Sprachmemo angehängt",
    ja: "音声メモ添付済み",
  },
  "Tap to re-record (up to 60s)": {
    ta: "மீண்டும் பதிவு செய்ய தட்டவும் (60 வினாடி வரை)",
    hi: "पुनः रिकॉर्ड करने के लिए टैप करें (60s तक)",
    es: "Toque para volver a grabar (hasta 60s)",
    de: "Tippen zum erneuten Aufnehmen (bis 60s)",
    ja: "再録音するにはタップ（最大60秒）",
  },
  "JPG, PNG up to 10MB • Geo-tagged": {
    ta: "JPG, PNG 10MB வரை • ஜியோ-குறியிடப்பட்டது",
    hi: "JPG, PNG 10MB तक • जियो-टैग्ड",
    es: "JPG, PNG hasta 10MB • Geo-etiquetado",
    de: "JPG, PNG bis 10MB • Geo-getaggt",
    ja: "JPG、PNG最大10MB • 位置情報付き",
  },
  "Include nearby mile marker or landmark": {
    ta: "அருகிலுள்ள மைல்கல் அல்லது அடையாளக்குறியை சேர்க்கவும்",
    hi: "पास का मील का पत्थर या लैंडमार्क शामिल करें",
    es: "Incluya punto de referencia o hito cercano",
    de: "Fügen Sie markante Punkte oder Meilensteine hinzu",
    ja: "近くの目印やマイル標を含めてください",
  },
  "Enter street name or landmark...": {
    ta: "தெரு பெயர் அல்லது அடையாளக்குறியை உள்ளிடவும்...",
    hi: "सड़क का नाम या लैंडमार्क दर्ज करें...",
    es: "Ingrese nombre de la calle o punto de referencia...",
    de: "Straßennamen oder Orientierungspunkt eingeben...",
    ja: "通り名または目印を入力してください...",
  },
  "Near 42nd cross, Sample Road, North District": {
    ta: "42வது குறுக்குத் தெரு அருகில், மாதிரி சாலை, வடக்கு மண்டலம்",
    hi: "42वीं क्रॉस के पास, मॉडल रोड, उत्तरी जिला",
    es: "Cerca del cruce 42, Carretera Modelo, Distrito Norte",
    de: "Nahe 42. Kreuzung, Musterstraße, Nordbezirk",
    ja: "第42交差点付近、サンプル通り、北部地区",
  },
  "GPS Verified": {
    ta: "ஜிபிஎஸ் சரிபார்க்கப்பட்டது",
    hi: "जीपीएस सत्यापित",
    es: "GPS Verificado",
    de: "GPS Verifiziert",
    ja: "GPS確認済み",
  },
  "Accuracy: ± 2.4 meters": {
    ta: "துல்லியம்: ± 2.4 மீட்டர்கள்",
    hi: "सटीकता: ± 2.4 मीटर",
    es: "Precisión: ± 2.4 metros",
    de: "Genauigkeit: ± 2,4 Meter",
    ja: "精度: ± 2.4メートル",
  },
  "Auto-calibrated via Mobile Cell Tower": {
    ta: "மொபைல் டவர் மூலம் தானாக அளவீடு செய்யப்பட்டது",
    hi: "मोबाइल सेल टॉवर के माध्यम से स्वतः कैलिब्रेटेड",
    es: "Calibrado automáticamente por antena celular",
    de: "Automatisch über Funkturm kalibriert",
    ja: "携帯基地局を介して自動補正",
  },
  "Road Sector: 42-ND Corridor": {
    ta: "சாலைப் பிரிவு: 42-வது வழித்தடம்",
    hi: "सड़क खंड: 42 वां कॉरिडोर",
    es: "Sector Vial: Corredor 42",
    de: "Straßensektor: 42. Korridor",
    ja: "道路セクター: 第42回廊",
  },
  "Ready": {
    ta: "தயார்",
    hi: "तैयार",
    es: "Listo",
    de: "Bereit",
    ja: "準備完了",
  },
  "Today, 11:20 AM": {
    ta: "இன்று, மு.ப 11:20",
    hi: "आज, 11:20 AM",
    es: "Hoy, 11:20 AM",
    de: "Heute, 11:20 Uhr",
    ja: "本日 11:20",
  },
  "1 Photograph (Geo-tagged)": {
    ta: "1 புகைப்படம் (ஜியோ-குறியிடப்பட்டது)",
    hi: "1 फ़ोटो (जियो-टैग्ड)",
    es: "1 Fotografía (Geo-etiquetada)",
    de: "1 Foto (Geo-getaggt)",
    ja: "1枚の写真（位置情報付き）",
  },
  "Voice Note (0:18s)": {
    ta: "குரல் குறிப்பு (0:18வி)",
    hi: "वॉयस नोट (0:18s)",
    es: "Nota de Voz (0:18s)",
    de: "Sprachnotiz (0:18s)",
    ja: "音声メモ (18秒)",
  },
  "Language / மொழி": {
    ta: "மொழி (Language)",
    hi: "भाषा (Language)",
    es: "Idioma (Language)",
    de: "Sprache (Language)",
    ja: "言語 (Language)",
  },
  "Language": {
    ta: "மொழி",
    hi: "भाषा",
    es: "Idioma",
    de: "Sprache",
    ja: "言語",
  },

  // Authority & Admin & AI
  "Attach Incident Photo": {
    ta: "சம்பவ புகைப்படத்தை இணைக்கவும்",
    hi: "घटना की तस्वीर संलग्न करें",
    es: "Adjuntar Foto del Incidente",
    de: "Vorfallfoto anhängen",
    ja: "現場写真を添付"
  },
  "Upload Photo": {
    ta: "புகைப்படம் பதிவேற்றவும்",
    hi: "फ़ोटो अपलोड करें",
    es: "Subir Foto",
    de: "Foto hochladen",
    ja: "写真をアップロード"
  },
  "No Photo Uploaded": {
    ta: "புகைப்படம் எதுவும் பதிவேற்றப்படவில்லை",
    hi: "कोई तस्वीर अपलोड नहीं की गई",
    es: "No se ha subido ninguna foto",
    de: "Kein Foto hochgeladen",
    ja: "写真がアップロードされていません"
  },
  "Attach an incident photo to calculate the road score, traffic risk, and citizen report output.": {
    ta: "சாலை மதிப்பீடு, போக்குவரத்து ஆபத்து மற்றும் குடிமக்கள் புகார் விவரங்களைக் கணக்கிட ஒரு புகைப்படத்தை இணைக்கவும்.",
    hi: "सड़क स्कोर, यातायात जोखिम और नागरिक रिपोर्ट परिणाम प्राप्त करने के लिए तस्वीर संलग्न करें।",
    es: "Adjunte una foto del incidente para calcular la puntuación vial, el riesgo de tráfico y los detalles del reporte.",
    de: "Fügen Sie ein Vorfallfoto bei, um Straßenscore, Verkehrsrisiko und Bürgerberichtsdetails zu berechnen.",
    ja: "道路スコア、交通リスク、市民レポート出力を計算するために現場写真を添付してください。"
  },
  "What the citizen said": {
    ta: "குடிமகன் கூறியது",
    hi: "नागरिक ने क्या कहा",
    es: "Lo que dijo el ciudadano",
    de: "Aussage des Bürgers",
    ja: "市民のコメント"
  },
  "Voice note verified (18 sec)": {
    ta: "குரல் குறிப்பு சரிபார்க்கப்பட்டது (18 நொடி)",
    hi: "वॉयस नोट सत्यापित (18 सेकंड)",
    es: "Nota de voz verificada (18 seg)",
    de: "Sprachnotiz verifiziert (18 Sek.)",
    ja: "音声メモ確認済み（18秒）"
  },
  "Road Score": {
    ta: "சாலை மதிப்பீடு",
    hi: "सड़क स्कोर",
    es: "Puntuación de Carretera",
    de: "Straßenzustandswert",
    ja: "道路スコア"
  },
  "Risk": {
    ta: "ஆபத்து நிலை",
    hi: "जोखिम",
    es: "Riesgo",
    de: "Risiko",
    ja: "リスク"
  },
  "High": {
    ta: "அதிகம்",
    hi: "उच्च",
    es: "Alto",
    de: "Hoch",
    ja: "高"
  },
  "Medium": {
    ta: "நடுத்தரம்",
    hi: "मध्यम",
    es: "Medio",
    de: "Mittel",
    ja: "中"
  },
  "Low": {
    ta: "குறைவு",
    hi: "कम",
    es: "Bajo",
    de: "Niedrig",
    ja: "低"
  },
  "Urgency": {
    ta: "அவசரம்",
    hi: "तात्कालिकता",
    es: "Urgencia",
    de: "Dringlichkeit",
    ja: "緊急度"
  },
  "Your Decision": {
    ta: "உங்கள் முடிவு",
    hi: "आपका निर्णय",
    es: "Su Decisión",
    de: "Ihre Entscheidung",
    ja: "判断・決定"
  },
  "Visit the site, then confirm or reject this complaint": {
    ta: "தளத்தைப் பார்வையிட்டு, பின்னர் இந்த புகாரை உறுதிப்படுத்தவும் அல்லது நிராகரிக்கவும்",
    hi: "साइट का दौरा करें, फिर इस शिकायत की पुष्टि या अस्वीकार करें",
    es: "Visite el lugar y luego confirme o rechace esta queja",
    de: "Besichtigen Sie den Ort, um die Beschwerde zu bestätigen oder abzulehnen",
    ja: "現場を確認の上、この報告を承認または却下してください"
  },
  "Confirm — Road needs repair": {
    ta: "உறுதிப்படுத்து — சாலை பழுதுபார்க்கப்பட வேண்டும்",
    hi: "पुष्टि करें — सड़क की मरम्मत की आवश्यकता है",
    es: "Confirmar — La vía necesita reparación",
    de: "Bestätigen – Straße reparaturbedürftig",
    ja: "確認 — 道路修繕が必要"
  },
  "Reject": {
    ta: "நிராகரி",
    hi: "अस्वीकार करें",
    es: "Rechazar",
    de: "Ablehnen",
    ja: "却下"
  },
  "Where is this complaint now?": {
    ta: "இந்த புகார் இப்போது எந்த நிலையில் உள்ளது?",
    hi: "यह शिकायत अब किस चरण में है?",
    es: "¿Dónde está esta queja ahora?",
    de: "Wo befindet sich diese Beschwerde aktuell?",
    ja: "この報告の現在のステータス"
  },

  // AI Diagnostics Page
  "AI Diagnostics": {
    ta: "AI கண்டறிதல்",
    hi: "AI निदान",
    es: "Diagnóstico con IA",
    de: "KI-Diagnose",
    ja: "AI診断"
  },
  "What Our AI Found": {
    ta: "எங்கள் AI கண்டறிந்தவை",
    hi: "हमारे AI ने क्या पाया",
    es: "Lo que encontró nuestra IA",
    de: "Was unsere KI ermittelt hat",
    ja: "AIによる検出結果"
  },
  "Pothole Detected": {
    ta: "சாலைக்குழி கண்டறியப்பட்டது",
    hi: "गड्ढा पाया गया",
    es: "Bache Detectado",
    de: "Schlagloch erkannt",
    ja: "ポットホールを検出"
  },
  "Confidence": {
    ta: "நம்பகத்தன்மை",
    hi: "सटीकता / विश्वास",
    es: "Confianza",
    de: "Konfidenz",
    ja: "信頼度"
  },
  "Surface Type": {
    ta: "மேற்பரப்பு வகை",
    hi: "सतह का प्रकार",
    es: "Tipo de Superficie",
    de: "Oberflächentyp",
    ja: "路面タイプ"
  },
  "Affected Lane": {
    ta: "பாதிக்கப்பட்ட பாதை",
    hi: "प्रभावित लेन",
    es: "Carril Afectado",
    de: "Betroffene Spur",
    ja: "影響を受けた車線"
  },
  "Continue to Road Record": {
    ta: "சாலைப் பதிவுக்குச் செல்லவும்",
    hi: "सड़क रिकॉर्ड पर जारी रखें",
    es: "Continuar al Registro Vial",
    de: "Weiter zum Straßendatensatz",
    ja: "道路記録へ進む"
  },
  "Continue to Authority": {
    ta: "அதிகாரிகள் பக்கத்திற்குச் செல்லவும்",
    hi: "अधिकारी पृष्ठ पर जारी रखें",
    es: "Continuar a la Autoridad",
    de: "Weiter zur Behörde",
    ja: "当局ポータルへ進む"
  },

  // Footer & Common Info
  "Quick Links": {
    ta: "விரைவு இணைப்புகள்",
    hi: "त्वरित लिंक्स",
    es: "Enlaces Rápidos",
    de: "Schnelllinks",
    ja: "クイックリンク"
  },
  "Citizen Dashboard": {
    ta: "குடிமக்கள் கட்டுப்பாட்டகம்",
    hi: "नागरिक डैशबोर्ड",
    es: "Panel Ciudadano",
    de: "Bürger-Dashboard",
    ja: "市民ダッシュボード"
  },
  "Helplines": {
    ta: "உதவி எண்கள்",
    hi: "हेल्पलाइन नंबर",
    es: "Líneas de Ayuda",
    de: "Notrufnummern",
    ja: "ヘルプライン"
  },
  "Road Dept:": {
    ta: "சாலைத் துறை:",
    hi: "सड़क विभाग:",
    es: "Depto. Vial:",
    de: "Straßenbauamt:",
    ja: "道路局:"
  },
  "Traffic Police:": {
    ta: "போக்குவரத்து காவல்துறை:",
    hi: "ट्रैफिक पुलिस:",
    es: "Policía de Tránsito:",
    de: "Verkehrspolizei:",
    ja: "交通警察:"
  },
  "Transport Dept:": {
    ta: "போக்குவரத்துத் துறை:",
    hi: "परिवहन विभाग:",
    es: "Depto. de Transporte:",
    de: "Verkehrsamt:",
    ja: "運輸局:"
  },
  "System Operational — All services normal": {
    ta: "அமைப்பு இயங்குகிறது — அனைத்து சேவைகளும் வழக்கம் போல் உள்ளன",
    hi: "सिस्टम चालू है — सभी सेवाएं सामान्य हैं",
    es: "Sistema Operativo: todos los servicios normales",
    de: "System betriebsbereit – Alle Dienste normal",
    ja: "システム稼働中 — 全サービス正常"
  },
  "Official Municipal Infrastructure System": {
    ta: "அதிகாரப்பூர்வ நகராட்சி உள்கட்டமைப்பு அமைப்பு",
    hi: "आधिकारिक नगरपालिका बुनियादी ढांचा प्रणाली",
    es: "Sistema Oficial de Infraestructura Municipal",
    de: "Offizielles kommunales Infrastruktursystem",
    ja: "公式自治体インフラ管理システム"
  },

  // Expanded Multi-Page & Dynamic UI Translations
  "Login & Verification": {
    ta: "உள்நுழைவு மற்றும் சரிபார்ப்பு",
    hi: "लॉगिन और सत्यापन",
    es: "Inicio de Sesión y Verificación",
    de: "Anmeldung & Verifizierung",
    ja: "ログインと認証"
  },
  "Official Portal Login": {
    ta: "அதிகாரப்பூர்வ தளம் உள்நுழைவு",
    hi: "आधिकारिक पोर्टल लॉगिन",
    es: "Inicio de Sesión Oficial del Portal",
    de: "Offizielle Portal-Anmeldung",
    ja: "公式ポータルログイン"
  },
  "Municipal Verified Portal": {
    ta: "நகராட்சி சரிபார்க்கப்பட்ட தளம்",
    hi: "नगरपालिका सत्यापित पोर्टल",
    es: "Portal Municipal Verificado",
    de: "Kommunal verifiziertes Portal",
    ja: "自治体認証ポータル"
  },
  "Intelligent Road Safety, AI Incident Reporting & City Infrastructure Grid": {
    ta: "அறிவார்ந்த சாலை பாதுகாப்பு, AI சம்பவப் புகார் மற்றும் நகர உள்கட்டமைப்பு கட்டமைப்பு",
    hi: "बुद्धिमान सड़क सुरक्षा, AI घटना रिपोर्टिंग और शहर बुनियादी ढांचा ग्रिड",
    es: "Seguridad Vial Inteligente, Reporte de Incidentes con IA y Red de Infraestructura Urbana",
    de: "Intelligente Verkehrssicherheit, KI-Vorfallmeldung & Städtisches Infrastrukturnetz",
    ja: "インテリジェント交通安全・AI事故報告・都市インフラグリッド"
  },
  "Sign in to your account": {
    ta: "உங்கள் கணக்கில் உள்நுழைக",
    hi: "अपने खाते में साइन इन करें",
    es: "Inicie sesión en su cuenta",
    de: "Melden Sie sich bei Ihrem Konto an",
    ja: "アカウントにサインイン"
  },
  "Select your portal role and enter your phone or email to continue.": {
    ta: "தொடர உங்கள் பங்கைத் தேர்ந்தெடுத்து தொலைபேசி எண் அல்லது மின்னஞ்சலை உள்ளிடவும்.",
    hi: "जारी रखने के लिए अपनी पोर्टल भूमिका चुनें और अपना फ़ोन या ईमेल दर्ज करें।",
    es: "Seleccione su rol en el portal e ingrese su teléfono o correo para continuar.",
    de: "Wählen Sie Ihre Portalrolle und geben Sie Telefonnummer oder E-Mail ein.",
    ja: "ポータルの役割を選択し、電話番号またはメールを入力して続行してください。"
  },
  "Select your portal role and enter your phone number to continue.": {
    ta: "உங்கள் போர்டல் பங்கைத் தேர்ந்தெடுத்து தொடர உங்கள் தொலைபேசி எண்ணை உள்ளிடவும்.",
    hi: "अपनी पोर्टल भूमिका चुनें और आगे बढ़ने के लिए अपना फ़ोन नंबर दर्ज करें।",
    es: "Seleccione su rol en el portal e ingrese su número de teléfono para continuar.",
    de: "Wählen Sie Ihre Portalrolle und geben Sie Ihre Telefonnummer ein.",
    ja: "ポータルの役割を選択し、電話番号を入力して続行してください。"
  },
  "Enter your mobile number": {
    ta: "உங்கள் கைபேசி எண்ணை உள்ளிடவும்",
    hi: "अपना मोबाइल नंबर दर्ज करें",
    es: "Ingrese su número móvil",
    de: "Handynummer eingeben",
    ja: "携帯番号を入力"
  },
  "Please enter a valid 10-digit phone number": {
    ta: "சரியான 10 இலக்க தொலைபேசி எண்ணை உள்ளிடவும்",
    hi: "कृपया एक मान्य 10-अंकीय फ़ोन नंबर दर्ज करें",
    es: "Por favor ingrese un número de teléfono válido de 10 dígitos",
    de: "Bitte geben Sie eine gültige 10-stellige Telefonnummer ein",
    ja: "有効な10桁の電話番号を入力してください"
  },
  "Enter your mobile number or email": {
    ta: "உங்கள் கைபேசி எண் அல்லது மின்னஞ்சலை உள்ளிடவும்",
    hi: "अपना मोबाइल नंबर या ईमेल दर्ज करें",
    es: "Ingrese su número móvil o correo electrónico",
    de: "Handynummer oder E-Mail-Adresse eingeben",
    ja: "携帯番号またはメールアドレスを入力"
  },
  "Please enter a valid phone number or email address": {
    ta: "சரியான தொலைபேசி எண் அல்லது மின்னஞ்சல் முகவரியை உள்ளிடவும்",
    hi: "कृपया एक मान्य फ़ोन नंबर या ईमेल पता दर्ज करें",
    es: "Por favor ingrese un número de teléfono o correo válido",
    de: "Bitte geben Sie eine gültige Telefonnummer oder E-Mail-Adresse ein",
    ja: "有効な電話番号またはメールアドレスを入力してください"
  },
  "Sign in or Register with Email & Password": {
    ta: "மின்னஞ்சல் & கடவுச்சொல் மூலம் உள்நுழைக அல்லது பதிவு செய்க",
    hi: "ईमेल और पासवर्ड से साइन इन या रजिस्टर करें",
    es: "Iniciar sesión o registrarse con correo y contraseña",
    de: "Mit E-Mail & Passwort anmelden oder registrieren",
    ja: "メールとパスワードでサインイン／登録"
  },
  "Supabase Account Sign In": {
    ta: "கணக்கு உள்நுழைவு",
    hi: "खाता साइन इन",
    es: "Iniciar Sesión con Cuenta",
    de: "Konto-Anmeldung",
    ja: "アカウントサインイン"
  },
  "Create Supabase Account": {
    ta: "புதிய கணக்கை உருவாக்கவும்",
    hi: "नया खाता बनाएं",
    es: "Crear Cuenta",
    de: "Konto erstellen",
    ja: "アカウントを作成"
  },
  "Create new account": {
    ta: "புதிய கணக்கை உருவாக்கு",
    hi: "नया खाता बनाएं",
    es: "Crear nueva cuenta",
    de: "Neues Konto erstellen",
    ja: "新規アカウント作成"
  },
  "Already have an account?": {
    ta: "ஏற்கனவே கணக்கு உள்ளதா?",
    hi: "क्या पहले से खाता है?",
    es: "¿Ya tiene una cuenta?",
    de: "Bereits ein Konto?",
    ja: "すでにアカウントをお持ちですか？"
  },
  "Create Account": {
    ta: "கணக்கை உருவாக்கவும்",
    hi: "खाता बनाएं",
    es: "Crear Cuenta",
    de: "Konto erstellen",
    ja: "アカウント作成"
  },
  "Full Name": {
    ta: "முழுப் பெயர்",
    hi: "पूरा नाम",
    es: "Nombre Completo",
    de: "Vollständiger Name",
    ja: "氏名"
  },
  "Your full name": {
    ta: "உங்கள் முழுப் பெயர்",
    hi: "आपका पूरा नाम",
    es: "Su nombre completo",
    de: "Ihr vollständiger Name",
    ja: "お名前"
  },
  "Email": {
    ta: "மின்னஞ்சல்",
    hi: "ईमेल",
    es: "Correo",
    de: "E-Mail",
    ja: "メール"
  },
  "Password": {
    ta: "கடவுச்சொல்",
    hi: "पासवर्ड",
    es: "Contraseña",
    de: "Passwort",
    ja: "パスワード"
  },
  "Minimum 6 characters": {
    ta: "குறைந்தது 6 எழுத்துகள்",
    hi: "न्यूनतम 6 अक्षर",
    es: "Mínimo 6 caracteres",
    de: "Mindestens 6 Zeichen",
    ja: "6文字以上"
  },
  "Sign In": {
    ta: "உள்நுழைக",
    hi: "साइन इन करें",
    es: "Iniciar Sesión",
    de: "Anmelden",
    ja: "サインイン"
  },
  "Sign Out": {
    ta: "வெளியேறு",
    hi: "साइन आउट",
    es: "Cerrar Sesión",
    de: "Abmelden",
    ja: "サインアウト"
  },
  "Enter your 6-digit PIN": {
    ta: "உங்கள் 6 இலக்க பின் (PIN) எண்ணை உள்ளிடவும்",
    hi: "अपना 6 अंकों का पिन दर्ज करें",
    es: "Ingrese su PIN de 6 dígitos",
    de: "6-stellige PIN eingeben",
    ja: "6桁のPINを入力"
  },
  "Your credentials are verified securely. Never share your PIN.": {
    ta: "உங்கள் விவரங்கள் பாதுகாப்பாக சரிபார்க்கப்படுகின்றன. உங்கள் PIN-ஐ யாருடனும் பகிர வேண்டாம்.",
    hi: "आपके विवरण सुरक्षित रूप से सत्यापित किए जाते हैं। अपना पिन कभी साझा न करें।",
    es: "Sus credenciales se verifican de forma segura. Nunca comparta su PIN.",
    de: "Ihre Zugangsdaten werden sicher geprüft. Teilen Sie Ihre PIN niemals.",
    ja: "認証情報は安全に確認されます。PINは絶対に共有しないでください。"
  },
  "OTP Sent Successfully!": {
    ta: "OTP வெற்றிகரமாக அனுப்பப்பட்டது!",
    hi: "ओटीपी सफलतापूर्वक भेजा गया!",
    es: "¡OTP enviado con éxito!",
    de: "OTP erfolgreich gesendet!",
    ja: "OTPが送信されました！"
  },
  "Demo OTP simulated:": {
    ta: "மாதிரி OTP குறியீடு:",
    hi: "डेमो ओटीपी:",
    es: "OTP de demostración:",
    de: "Demo-OTP:",
    ja: "デモOTP:"
  },
  "Invalid OTP. Please check and try again.": {
    ta: "தவறான OTP. தயவுசெய்து சரிபார்த்து மீண்டும் முயற்சிக்கவும்.",
    hi: "अमान्य ओटीपी। कृपया जांचें और पुनः प्रयास करें।",
    es: "OTP inválido. Verifique e intente nuevamente.",
    de: "Ungültiges OTP. Bitte prüfen und erneut versuchen.",
    ja: "無効なOTPです。確認して再試行してください。"
  },
  "Resend available in": {
    ta: "மீண்டும் அனுப்ப காத்திருக்கவும்:",
    hi: "पुनः भेजने का समय:",
    es: "Reenvío disponible en",
    de: "Erneut senden in",
    ja: "再送信可能まで"
  },
  "Account verified successfully": {
    ta: "கணக்கு வெற்றிகரமாக சரிபார்க்கப்பட்டது",
    hi: "खाता सफलतापूर्वक सत्यापित हो गया",
    es: "Cuenta verificada con éxito",
    de: "Konto erfolgreich verifiziert",
    ja: "アカウントの認証が完了しました"
  },
  "Your credentials have been validated. You can now proceed to report road conditions.": {
    ta: "உங்கள் அடையாளம் உறுதிப்படுத்தப்பட்டது. இப்போது சாலைப் பிரச்சனைகளைப் புகாரளிக்கலாம்.",
    hi: "आपके विवरण सत्यापित हो गए हैं। अब आप सड़क की स्थिति की रिपोर्ट कर सकते हैं।",
    es: "Sus credenciales han sido validadas. Ahora puede reportar problemas viales.",
    de: "Ihre Daten wurden bestätigt. Sie können nun Straßenschäden melden.",
    ja: "認証が完了しました。道路状況の報告に進めます。"
  },
  "Continue": {
    ta: "தொடரவும்",
    hi: "जारी रखें",
    es: "Continuar",
    de: "Weiter",
    ja: "続行"
  },
  "Secure": {
    ta: "பாதுகாப்பானது",
    hi: "सुरक्षित",
    es: "Seguro",
    de: "Sicher",
    ja: "安全"
  },
  "ROAD DNA": {
    ta: "ரோடு DNA",
    hi: "रोड डीएनए",
    es: "ROAD DNA",
    de: "ROAD DNA",
    ja: "ROAD DNA"
  },
  "v2.4 Live": {
    ta: "v2.4 நேரலை",
    hi: "v2.4 लाइव",
    es: "v2.4 En Vivo",
    de: "v2.4 Live",
    ja: "v2.4 ライブ"
  },
  "🚦 Safe Navigation": {
    ta: "🚦 பாதுகாப்பான பயணம்",
    hi: "🚦 सुरक्षित नेविगेशन",
    es: "🚦 Navegación Segura",
    de: "🚦 Sichere Navigation",
    ja: "🚦 安全ナビゲーション"
  },
  "🛡️ Multi-Role Portal": {
    ta: "🛡️ பல-பங்கு தளம்",
    hi: "🛡️ बहु-भूमिका पोर्टल",
    es: "🛡️ Portal Multirrol",
    de: "🛡️ Mehrrollen-Portal",
    ja: "🛡️ マルチロールポータル"
  },
  "🤖 AI Pothole Detection": {
    ta: "🤖 AI குழி கண்டறிதல்",
    hi: "🤖 AI गड्ढा पहचान",
    es: "🤖 Detección de Baches con IA",
    de: "🤖 KI-Schlaglocherkennung",
    ja: "🤖 AIポットホール検出"
  },
  "Verification Email Sent!": {
    ta: "சரிபார்ப்பு மின்னஞ்சல் அனுப்பப்பட்டது!",
    hi: "सत्यापन ईमेल भेजा गया!",
    es: "¡Correo de verificación enviado!",
    de: "Bestätigungs-E-Mail gesendet!",
    ja: "確認メールを送信しました！"
  },
  "SMS OTP Sent!": {
    ta: "SMS OTP அனுப்பப்பட்டது!",
    hi: "SMS ओटीपी भेजा गया!",
    es: "¡OTP por SMS enviado!",
    de: "SMS-OTP gesendet!",
    ja: "SMS OTPを送信しました！"
  },
  "SMS Not Sent — Demo Phone OTP Active": {
    ta: "SMS அனுப்பப்படவில்லை — மாதிரி தொலைபேசி OTP செயலில்",
    hi: "SMS नहीं भेजा गया — डेमो फ़ोन ओटीपी सक्रिय",
    es: "SMS no enviado — OTP de demostración activo",
    de: "SMS nicht gesendet – Demo-Telefon-OTP aktiv",
    ja: "SMS未送信 — デモ電話OTPが有効"
  },
  "Email OTP Preview Mode": {
    ta: "மின்னஞ்சல் OTP முன்னோட்ட நிலை",
    hi: "ईमेल ओटीपी पूर्वावलोकन मोड",
    es: "Modo de vista previa de OTP por correo",
    de: "E-Mail-OTP-Vorschaumodus",
    ja: "メールOTPプレビューモード"
  },
  "Demo Phone OTP": {
    ta: "மாதிரி தொலைபேசி OTP",
    hi: "डेमो फ़ोन ओटीपी",
    es: "OTP de teléfono de demostración",
    de: "Demo-Telefon-OTP",
    ja: "デモ電話OTP"
  },
  "New Demo OTP Generated": {
    ta: "புதிய மாதிரி OTP உருவாக்கப்பட்டது",
    hi: "नया डेमो ओटीपी बनाया गया",
    es: "Nuevo OTP de demostración generado",
    de: "Neues Demo-OTP erstellt",
    ja: "新しいデモOTPを生成しました"
  },
  "Google OAuth is not enabled yet in Supabase.": {
    ta: "Supabase-இல் Google OAuth இன்னும் இயக்கப்படவில்லை.",
    hi: "Supabase में Google OAuth अभी सक्षम नहीं है।",
    es: "Google OAuth aún no está habilitado en Supabase.",
    de: "Google OAuth ist in Supabase noch nicht aktiviert.",
    ja: "SupabaseでGoogle OAuthはまだ有効になっていません。"
  },
  "4 simple steps — from your phone to a fixed road": {
    ta: "4 எளிய படிகள் — உங்கள் தொலைபேசியிலிருந்து சரிசெய்யப்பட்ட சாலை வரை",
    hi: "4 आसान चरण — आपके फ़ोन से ठीक सड़क तक",
    es: "4 pasos simples: desde su teléfono hasta una vía reparada",
    de: "4 einfache Schritte – von Ihrem Handy bis zur reparierten Straße",
    ja: "4つの簡単ステップ — スマホから道路修繕完了まで"
  },
  "How Does This Work?": {
    ta: "இது எப்படி வேலை செய்கிறது?",
    hi: "यह कैसे काम करता है?",
    es: "¿Cómo Funciona Esto?",
    de: "Wie funktioniert das?",
    ja: "仕組みについて"
  },
  "Simple Process": {
    ta: "எளிய செயல்முறை",
    hi: "सरल प्रक्रिया",
    es: "Proceso Simple",
    de: "Einfacher Ablauf",
    ja: "シンプル手順"
  },
  "You Report": {
    ta: "நீங்கள் புகாரளிக்கிறீர்கள்",
    hi: "आप रिपोर्ट करते हैं",
    es: "Usted Reporta",
    de: "Sie melden",
    ja: "報告する"
  },
  "AI Check": {
    ta: "AI சரிபார்ப்பு",
    hi: "AI जांच",
    es: "Revisión con IA",
    de: "KI-Prüfung",
    ja: "AIチェック"
  },
  "We Forward It": {
    ta: "நாங்கள் அனுப்புகிறோம்",
    hi: "हम आगे भेजते हैं",
    es: "Lo Enviamos",
    de: "Wir leiten weiter",
    ja: "担当部署へ転送"
  },
  "Track & Get Updated": {
    ta: "கண்காணித்து தகவல் பெறுக",
    hi: "ट्रैक करें और अपडेट पाएं",
    es: "Rastree y Reciba Actualizaciones",
    de: "Verfolgen & Updates erhalten",
    ja: "追跡と最新情報"
  },
  "Your photo, description, and location": {
    ta: "உங்கள் புகைப்படம், விளக்கம் மற்றும் இடம்",
    hi: "आपकी फ़ोटो, विवरण और स्थान",
    es: "Su foto, descripción y ubicación",
    de: "Ihr Foto, Beschreibung und Standort",
    ja: "写真、説明、位置情報"
  },
  "Automatic analysis of your photo and description": {
    ta: "உங்கள் புகைப்படம் மற்றும் விளக்கத்தின் தானியங்கி பகுப்பாய்வு",
    hi: "आपकी फ़ोटो और विवरण का स्वचालित विश्लेषण",
    es: "Análisis automático de su foto y descripción",
    de: "Automatische Analyse Ihres Fotos und Ihrer Beschreibung",
    ja: "写真と説明の自動分析"
  },
  "Your complaint is sent to the correct department — Road, Traffic, or Transport.": {
    ta: "உங்கள் புகார் சரியான துறைக்கு (சாலை, போக்குவரத்து) அனுப்பப்படுகிறது.",
    hi: "आपकी शिकायत सही विभाग (सड़क, ट्रैफिक या परिवहन) को भेजी जाती है।",
    es: "Su queja se envía al departamento correcto: Vías, Tránsito o Transporte.",
    de: "Ihre Beschwerde geht an die richtige Behörde – Straßen-, Verkehrs- oder Transportamt.",
    ja: "苦情は道路・交通・運輸などの適切な担当部署へ送信されます。"
  },
  "Receive SMS updates at every stage until your road is fixed.": {
    ta: "உங்கள் சாலை சரிசெய்யப்படும் வரை ஒவ்வொரு நிலையிலும் SMS அறிவிப்புகளைப் பெறுவீர்கள்.",
    hi: "सड़क ठीक होने तक हर चरण पर SMS अपडेट प्राप्त करें।",
    es: "Reciba actualizaciones por SMS en cada etapa hasta reparar su vía.",
    de: "Erhalten Sie SMS-Updates bis zur Reparatur Ihrer Straße.",
    ja: "修繕完了まで各段階でSMS通知が届きます。"
  },
  "Reports I've Filed": {
    ta: "நான் அளித்த புகார்கள்",
    hi: "मेरी दर्ज की गई रिपोर्ट्स",
    es: "Reportes que he enviado",
    de: "Meine gemeldeten Vorfälle",
    ja: "提出した報告"
  },
  "Problems Fixed": {
    ta: "சரிசெய்யப்பட்ட பிரச்சனைகள்",
    hi: "ठीक की गई समस्याएं",
    es: "Problemas Resueltos",
    de: "Gelöste Probleme",
    ja: "解決済み件数"
  },
  "Avg. Fix Time": {
    ta: "சராசரி தீர்வு நேரம்",
    hi: "औसत समाधान समय",
    es: "Tiempo Promedio de Reparación",
    de: "Ø Reparaturzeit",
    ja: "平均対応時間"
  },
  "3 Reports": {
    ta: "3 புகார்கள்",
    hi: "3 रिपोर्ट्स",
    es: "3 Reportes",
    de: "3 Berichte",
    ja: "3件の報告"
  },
  "1 Resolved": {
    ta: "1 தீர்க்கப்பட்டது",
    hi: "1 हल किया गया",
    es: "1 Resuelto",
    de: "1 Gelöst",
    ja: "1件解決"
  },
  "< 48 Hours": {
    ta: "< 48 மணி நேரம்",
    hi: "< 48 घंटे",
    es: "< 48 Horas",
    de: "< 48 Stunden",
    ja: "48時間未満"
  },
  "Report": {
    ta: "புகார்",
    hi: "रिपोर्ट",
    es: "Reporte",
    de: "Bericht",
    ja: "報告"
  },
  "Resolved": {
    ta: "தீர்க்கப்பட்டது",
    hi: "हल हो गया",
    es: "Resuelto",
    de: "Gelöst",
    ja: "解決済み"
  },
  "Hours": {
    ta: "மணி நேரம்",
    hi: "घंटे",
    es: "Horas",
    de: "Stunden",
    ja: "時間"
  },
  "Days": {
    ta: "நாட்கள்",
    hi: "दिन",
    es: "Días",
    de: "Tage",
    ja: "日"
  },
  "Quick Actions": {
    ta: "விரைவு செயல்கள்",
    hi: "त्वरित कार्य",
    es: "Acciones Rápidas",
    de: "Schnellaktionen",
    ja: "クイックアクション"
  },
  "Quick Navigation": {
    ta: "விரைவு வழிசெலுத்தல்",
    hi: "त्वरित नेविगेशन",
    es: "Navegación Rápida",
    de: "Schnellnavigation",
    ja: "クイックナビ"
  },
  "All 10 Screens": {
    ta: "அனைத்து 10 திரைகள்",
    hi: "सभी 10 स्क्रीन",
    es: "Las 10 Pantallas",
    de: "Alle 10 Ansichten",
    ja: "全10画面"
  },
  "1-Click Jump": {
    ta: "1-கிளிக் தாவுதல்",
    hi: "1-क्लिक जंप",
    es: "Salto en 1 Clic",
    de: "1-Klick-Sprung",
    ja: "ワンクリック移動"
  },
  "Active Persona": {
    ta: "செயலில் உள்ள பங்கு",
    hi: "सक्रिय भूमिका",
    es: "Perfil Activo",
    de: "Aktive Rolle",
    ja: "現在のロール"
  },
  "Citizen (Anand)": {
    ta: "குடிமகன் (ஆனந்த்)",
    hi: "नागरिक (आनंद)",
    es: "Ciudadano (Anand)",
    de: "Bürger (Anand)",
    ja: "市民 (アナンド)"
  },
  "Authority (Miller)": {
    ta: "அதிகாரி (மில்லர்)",
    hi: "अधिकारी (मिलर)",
    es: "Autoridad (Miller)",
    de: "Behörde (Miller)",
    ja: "担当者 (ミラー)"
  },
  "Citizen Home": {
    ta: "குடிமக்கள் முகப்பு",
    hi: "नागरिक होम",
    es: "Inicio Ciudadano",
    de: "Bürger-Startseite",
    ja: "市民ホーム"
  },
  "Citizen My Reports": {
    ta: "குடிமகன் புகார்கள்",
    hi: "नागरिक मेरी रिपोर्ट्स",
    es: "Mis Reportes Ciudadanos",
    de: "Meine Bürgerberichte",
    ja: "市民のマイレポート"
  },
  "Maintenance & Audit": {
    ta: "பராமரிப்பு & தணிக்கை",
    hi: "रखरखाव और ऑडिट",
    es: "Mantenimiento y Auditoría",
    de: "Wartung & Prüfung",
    ja: "保守と監査"
  },
  "My Profile": {
    ta: "எனது சுயவிவரம்",
    hi: "मेरी प्रोफ़ाइल",
    es: "Mi Perfil",
    de: "Mein Profil",
    ja: "マイプロフィール"
  },
  "Master SPA:": {
    ta: "முதன்மை தளம்:",
    hi: "मुख्य पोर्टल:",
    es: "Portal Principal:",
    de: "Hauptportal:",
    ja: "メインSPA:"
  },
  "Nav": {
    ta: "பட்டியல்",
    hi: "मेनू",
    es: "Menú",
    de: "Menü",
    ja: "ナビ"
  },
  "Citizen Portals": {
    ta: "குடிமக்கள் தளங்கள்",
    hi: "नागरिक पोर्टल",
    es: "Portales Ciudadanos",
    de: "Bürgerportale",
    ja: "市民ポータル"
  },
  "Portals": {
    ta: "தளங்கள்",
    hi: "पोर्टल",
    es: "Portales",
    de: "Portale",
    ja: "ポータル"
  },
  "Helpline": {
    ta: "உதவி எண்",
    hi: "हेल्पलाइन",
    es: "Línea de Ayuda",
    de: "Notruf",
    ja: "ヘルプライン"
  },
  "Ward 24 • East Zone": {
    ta: "வார்டு 24 • கிழக்கு மண்டலம்",
    hi: "वार्ड 24 • पूर्वी क्षेत्र",
    es: "Distrito 24 • Zona Este",
    de: "Bezirk 24 • Ostzone",
    ja: "第24区 • 東ゾーン"
  },
  "Ward 24": {
    ta: "வார்டு 24",
    hi: "वार्ड 24",
    es: "Distrito 24",
    de: "Bezirk 24",
    ja: "第24区"
  },
  "My Recent Reports": {
    ta: "எனது சமீபத்திய புகார்கள்",
    hi: "मेरी हाल की रिपोर्ट्स",
    es: "Mis Reportes Recientes",
    de: "Meine aktuellen Berichte",
    ja: "最近の報告"
  },
  "View all": {
    ta: "அனைத்தையும் காண்க",
    hi: "सभी देखें",
    es: "Ver todo",
    de: "Alle ansehen",
    ja: "すべて表示"
  },
  "Spot a New Problem?": {
    ta: "புதிய பிரச்சனையைக் கண்டீர்களா?",
    hi: "नई समस्या देखी?",
    es: "¿Detectó un nuevo problema?",
    de: "Neues Problem entdeckt?",
    ja: "新しい問題を発見しましたか？"
  },
  "Submit a new complaint in under 2 minutes.": {
    ta: "2 நிமிடங்களுக்குள் புதிய புகாரைச் சமர்ப்பிக்கவும்.",
    hi: "2 मिनट से कम समय में नई शिकायत दर्ज करें।",
    es: "Envíe una nueva queja en menos de 2 minutos.",
    de: "Reichen Sie in unter 2 Minuten eine neue Meldung ein.",
    ja: "2分以内に新しい報告を提出できます。"
  },
  "Report Now": {
    ta: "இப்போது புகாரளிக்கவும்",
    hi: "अभी रिपोर्ट करें",
    es: "Reportar Ahora",
    de: "Jetzt melden",
    ja: "今すぐ報告"
  },
  "See a road issue? Open the portal and tap": {
    ta: "சாலைப் பிரச்சனையைக் கண்டீர்களா? தளத்தைத் திறந்து தட்டவும்",
    hi: "सड़क की समस्या दिखी? पोर्टल खोलें और टैप करें",
    es: "¿Ve un problema vial? Abra el portal y toque",
    de: "Straßenproblem gesehen? Öffnen Sie das Portal und tippen Sie auf",
    ja: "道路の問題を見つけたらポータルを開いてタップ"
  },
  "See live status updates": {
    ta: "நேரலை நிலை புதுப்பிப்புகளைக் காண்க",
    hi: "लाइव स्थिति अपडेट देखें",
    es: "Ver actualizaciones de estado en vivo",
    de: "Live-Statusupdates ansehen",
    ja: "ライブステータス更新を見る"
  },
  "View your civic overview": {
    ta: "உங்கள் குடிமக்கள் சுருக்கத்தைக் காண்க",
    hi: "अपना नागरिक अवलोकन देखें",
    es: "Ver su resumen ciudadano",
    de: "Bürgerübersicht ansehen",
    ja: "市民概要を見る"
  },
  "Who Handles Your Complaint?": {
    ta: "உங்கள் புகாரை யார் கையாளுகிறார்கள்?",
    hi: "आपकी शिकायत कौन संभालता है?",
    es: "¿Quién atiende su queja?",
    de: "Wer bearbeitet Ihre Meldung?",
    ja: "担当部署について"
  },
  "Which Department Handles Your Complaint?": {
    ta: "உங்கள் புகாரை எந்தத் துறை கையாளுகிறது?",
    hi: "कौन सा विभाग आपकी शिकायत संभालता है?",
    es: "¿Qué departamento atiende su queja?",
    de: "Welche Abteilung bearbeitet Ihre Beschwerde?",
    ja: "どの部署が対応しますか？"
  },
  "Reports are auto-routed based on the problem type": {
    ta: "பிரச்சனை வகையின் அடிப்படையில் புகார்கள் தானாகவே அனுப்பப்படுகின்றன",
    hi: "समस्या के प्रकार के आधार पर रिपोर्ट स्वचालित रूप से भेजी जाती हैं",
    es: "Los reportes se redirigen automáticamente según el tipo de problema",
    de: "Meldungen werden je nach Problemtyp automatisch weitergeleitet",
    ja: "問題の種類に応じて報告は自動的に振り分けられます"
  },
  "3 Departments": {
    ta: "3 துறைகள்",
    hi: "3 विभाग",
    es: "3 Departamentos",
    de: "3 Abteilungen",
    ja: "3つの部署"
  },
  "Our AI reads your report and forwards it to the correct department — no manual selection needed.": {
    ta: "எங்கள் AI உங்கள் புகாரைப் படித்து சரியான துறைக்கு அனுப்புகிறது — கைமுறையாகத் தேர்ந்தெடுக்கத் தேவையில்லை.",
    hi: "हमारा AI आपकी रिपोर्ट पढ़कर सही विभाग को भेजता है — मैन्युअल चयन की आवश्यकता नहीं है।",
    es: "Nuestra IA lee su reporte y lo envía al departamento correcto sin selección manual.",
    de: "Unsere KI liest Ihre Meldung und leitet sie automatisch an die richtige Stelle weiter.",
    ja: "AIが報告内容を読み取り適切な部署へ自動転送するため、手動選択は不要です。"
  },
  "When you submit a report, our AI reads your problem type and sends it to the correct department automatically — no manual selection needed.": {
    ta: "நீங்கள் புகார் அளிக்கும்போது, எங்கள் AI பிரச்சனை வகையைப் படித்து சரியான துறைக்குத் தானாக அனுப்புகிறது.",
    hi: "जब आप रिपोर्ट दर्ज करते हैं, तो हमारा AI समस्या पढ़कर स्वचालित रूप से सही विभाग को भेज देता है।",
    es: "Al enviar un reporte, nuestra IA identifica el problema y lo envía automáticamente al departamento correcto.",
    de: "Wenn Sie eine Meldung absenden, erkennt unsere KI den Problemtyp und sendet sie automatisch weiter.",
    ja: "報告を送信すると、AIが問題を判定して自動的に担当部署へ送信します。"
  },
  "Handles These Problems": {
    ta: "கையாளும் பிரச்சனைகள்",
    hi: "इन समस्याओं को संभालता है",
    es: "Atiende estos problemas",
    de: "Bearbeitet diese Probleme",
    ja: "対応する問題"
  },
  "Road Maintenance Department": {
    ta: "சாலைப் பராமரிப்புத் துறை",
    hi: "सड़क रखरखाव विभाग",
    es: "Departamento de Mantenimiento Vial",
    de: "Straßenunterhaltungsamt",
    ja: "道路維持管理課"
  },
  "Road Maintenance Dept.": {
    ta: "சாலைப் பராமரிப்புத் துறை",
    hi: "सड़क रखरखाव विभाग",
    es: "Depto. de Mantenimiento Vial",
    de: "Straßenbauamt",
    ja: "道路維持課"
  },
  "Traffic Management Department": {
    ta: "போக்குவரத்து மேலாண்மைத் துறை",
    hi: "यातायात प्रबंधन विभाग",
    es: "Departamento de Gestión de Tránsito",
    de: "Verkehrsmanagementamt",
    ja: "交通管理課"
  },
  "Transportation Department": {
    ta: "போக்குவரத்துத் துறை",
    hi: "परिवहन विभाग",
    es: "Departamento de Transporte",
    de: "Verkehrsministerium / Nahverkehr",
    ja: "運輸局"
  },
  "Transportation Dept.": {
    ta: "போக்குவரத்துத் துறை",
    hi: "परिवहन विभाग",
    es: "Depto. de Transporte",
    de: "Nahverkehrsamt",
    ja: "運輸課"
  },
  "Potholes": {
    ta: "சாலைக் குழிகள்",
    hi: "गड्ढे",
    es: "Baches",
    de: "Schlaglöcher",
    ja: "ポットホール"
  },
  "Road Cracks": {
    ta: "சாலை விரிசல்கள்",
    hi: "सड़क की दरारें",
    es: "Grietas en la vía",
    de: "Straßenrisse",
    ja: "路面のひび割れ"
  },
  "Damaged Road Edge": {
    ta: "சேதமடைந்த சாலை ஓரம்",
    hi: "क्षतिग्रस्त सड़क का किनारा",
    es: "Borde de vía dañado",
    de: "Beschädigter Straßenrand",
    ja: "路肩の損傷"
  },
  "Damaged Guardrail": {
    ta: "சேதமடைந்த தடுப்புச் சுவர்",
    hi: "क्षतिग्रस्त रेलिंग",
    es: "Barandilla dañada",
    de: "Beschädigte Leitplanke",
    ja: "ガードレールの損傷"
  },
  "Signal Failure": {
    ta: "சிக்னல் கோளாறு",
    hi: "सिग्नल की खराबी",
    es: "Falla de semáforo",
    de: "Ampelausfall",
    ja: "信号機の故障"
  },
  "Congestion": {
    ta: "போக்குவரத்து நெரிசல்",
    hi: "यातायात जाम",
    es: "Congestión",
    de: "Stau",
    ja: "渋滞"
  },
  "Illegal Parking": {
    ta: "சட்டவிரோத வாகன நிறுத்தம்",
    hi: "अवैध पार्किंग",
    es: "Estacionamiento ilegal",
    de: "Falschparken",
    ja: "違法駐車"
  },
  "Accident Spot": {
    ta: "விபத்துப் பகுதி",
    hi: "दुर्घटना स्थल",
    es: "Zona de accidentes",
    de: "Unfallschwerpunkt",
    ja: "事故多発地点"
  },
  "Bus Stop Damage": {
    ta: "பேருந்து நிறுத்த சேதம்",
    hi: "बस स्टॉप की क्षति",
    es: "Daño en parada de autobús",
    de: "Haltestellenschaden",
    ja: "バス停の損傷"
  },
  "Bus Route Issues": {
    ta: "பேருந்து வழித்தட பிரச்சனைகள்",
    hi: "बस मार्ग की समस्याएं",
    es: "Problemas de ruta de autobús",
    de: "Buslinienprobleme",
    ja: "バス路線の問題"
  },
  "Auto Stand": {
    ta: "ஆட்டோ நிறுத்தம்",
    hi: "ऑटो स्टैंड",
    es: "Parada de auto-taxi",
    de: "Autorikscha-Stand",
    ja: "オート乗り場"
  },
  "Accessibility": {
    ta: "அணுகல்தன்மை",
    hi: "सुगम्यता",
    es: "Accesibilidad",
    de: "Barrierefreiheit",
    ja: "バリアフリー"
  },
  "Streetlights": {
    ta: "தெருவிளக்குகள்",
    hi: "स्ट्रीट लाइट्स",
    es: "Alumbrado público",
    de: "Straßenbeleuchtung",
    ja: "街灯"
  },
  "Waterlogging & Subsidence": {
    ta: "நீர் தேக்கம் & சாலைத் தாழ்வு",
    hi: "जलभराव और सड़क धंसना",
    es: "Inundación y hundimiento",
    de: "Staunässe & Absenkung",
    ja: "冠水と路面陥没"
  },
  "Waterlogging & Road Subsidence": {
    ta: "நீர் தேக்கம் மற்றும் சாலைத் தாழ்வு",
    hi: "जलभराव और सड़क धंसना",
    es: "Inundación y hundimiento vial",
    de: "Staunässe & Fahrbahnabsenkung",
    ja: "冠水および路面陥没"
  },
  "Traffic Overview — Coimbatore": {
    ta: "போக்குவரத்து நிலவரம் — கோயம்புத்தூர்",
    hi: "यातायात अवलोकन — कोयंबटूर",
    es: "Resumen de Tránsito — Coimbatore",
    de: "Verkehrsübersicht – Coimbatore",
    ja: "交通概要 — コインバトール"
  },
  "Today's Traffic — Hourly": {
    ta: "இன்றைய போக்குவரத்து — மணிநேரப்படி",
    hi: "आज का यातायात — प्रति घंटा",
    es: "Tránsito de hoy — Por hora",
    de: "Heutiger Verkehr – Stündlich",
    ja: "本日の交通状況 — 時間別"
  },
  "Peak: 9AM & 5PM": {
    ta: "உச்ச நேரம்: காலை 9 & மாலை 5",
    hi: "पीक समय: सुबह 9 और शाम 5",
    es: "Hora pico: 9 AM y 5 PM",
    de: "Stoßzeit: 9 & 17 Uhr",
    ja: "ピーク: 午前9時・午後5時"
  },
  "Low Traffic": {
    ta: "குறைந்த போக்குவரத்து",
    hi: "कम यातायात",
    es: "Tránsito bajo",
    de: "Wenig Verkehr",
    ja: "交通量少"
  },
  "Moderate": {
    ta: "மிதமானது",
    hi: "मध्यम",
    es: "Moderado",
    de: "Mäßig",
    ja: "普通"
  },
  "High Traffic": {
    ta: "அதிக போக்குவரத்து",
    hi: "अधिक यातायात",
    es: "Tránsito alto",
    de: "Hohes Verkehrsaufkommen",
    ja: "交通量多"
  },
  "Congested": {
    ta: "நெரிசலானது",
    hi: "जाम",
    es: "Congestionado",
    de: "Überlastet",
    ja: "混雑"
  },
  "Frequently Asked Questions": {
    ta: "அடிக்கடி கேட்கப்படும் கேள்விகள்",
    hi: "अक्सर पूछे जाने वाले प्रश्न",
    es: "Preguntas Frecuentes",
    de: "Häufig gestellte Fragen",
    ja: "よくある質問"
  },
  "Quick answers for citizens using this portal": {
    ta: "இந்தத் தளத்தைப் பயன்படுத்தும் குடிமக்களுக்கான விரைவான பதில்கள்",
    hi: "इस पोर्टल का उपयोग करने वाले नागरिकों के लिए त्वरित उत्तर",
    es: "Respuestas rápidas para los ciudadanos que usan este portal",
    de: "Schnelle Antworten für Bürgerinnen und Bürger",
    ja: "市民の皆様向けのよくある質問と回答"
  },
  "How long does a repair usually take?": {
    ta: "பழுதுபார்க்க வழக்கமாக எவ்வளவு நேரம் ஆகும்?",
    hi: "मरम्मत में आमतौर पर कितना समय लगता है?",
    es: "¿Cuánto tiempo suele tardar una reparación?",
    de: "Wie lange dauert eine Reparatur normalerweise?",
    ja: "修繕には通常どのくらいかかりますか？"
  },
  "Who can report a road problem?": {
    ta: "சாலைப் பிரச்சனையை யார் புகாரளிக்கலாம்?",
    hi: "सड़क की समस्या की रिपोर्ट कौन कर सकता है?",
    es: "¿Quién puede reportar un problema vial?",
    de: "Wer kann ein Straßenproblem melden?",
    ja: "誰が道路の問題を報告できますか？"
  },
  "Will I receive updates on my complaint?": {
    ta: "எனது புகார் குறித்த தகவல்கள் எனக்குக் கிடைக்குமா?",
    hi: "क्या मुझे अपनी शिकायत पर अपडेट मिलेंगे?",
    es: "¿Recibiré actualizaciones sobre mi queja?",
    de: "Erhalte ich Updates zu meiner Beschwerde?",
    ja: "報告の進捗通知は受け取れますか？"
  },
  "What if my report is rejected or marked as false?": {
    ta: "எனது புகார் நிராகரிக்கப்பட்டால் அல்லது தவறானது எனக் குறிக்கப்பட்டால் என்ன ஆகும்?",
    hi: "यदि मेरी रिपोर्ट अस्वीकार या गलत चिह्नित हो जाए तो क्या होगा?",
    es: "¿Qué pasa si mi reporte es rechazado o marcado como falso?",
    de: "Was passiert, wenn meine Meldung abgelehnt oder als falsch markiert wird?",
    ja: "報告が却下または虚偽と判定された場合はどうなりますか？"
  },
  "Most reports are reviewed within 24 hours. Emergency issues (signal failures, accident risks) are handled within 2 hours. Standard road repairs typically take 3–7 working days.": {
    ta: "பெரும்பாலான புகார்கள் 24 மணி நேரத்திற்குள் பரிசீலிக்கப்படுகின்றன. அவசரப் பிரச்சனைகள் 2 மணி நேரத்திலும், சாதாரண சாலைப் பணிகள் 3–7 வேலை நாட்களிலும் சரிசெய்யப்படும்.",
    hi: "अधिकांश रिपोर्ट 24 घंटे के भीतर समीक्षा की जाती हैं। आपातकालीन समस्याएं 2 घंटे में और सामान्य मरम्मत 3–7 कार्य दिवसों में होती है।",
    es: "La mayoría de reportes se revisan en 24 horas. Las emergencias se atienden en 2 horas y las reparaciones estándar toman 3–7 días hábiles.",
    de: "Die meisten Meldungen werden innerhalb von 24 Stunden geprüft. Notfälle innerhalb von 2 Stunden, reguläre Reparaturen dauern 3–7 Werktage.",
    ja: "ほとんどの報告は24時間以内に確認されます。緊急案件は2時間以内、通常修繕は3〜7営業日で対応します。"
  },
  "Any registered citizen of Coimbatore can report a problem. Log in with your mobile number and OTP — registration takes under 30 seconds.": {
    ta: "பதிவுசெய்யப்பட்ட எந்தவொரு குடிமகனும் புகாரளிக்கலாம். உங்கள் கைபேசி எண் மற்றும் OTP மூலம் 30 நொடிகளுக்குள் உள்நுழையலாம்.",
    hi: "कोई भी पंजीकृत नागरिक समस्या की रिपोर्ट कर सकता है। अपने मोबाइल नंबर और ओटीपी से लॉगिन करें — पंजीकरण में 30 सेकंड से कम समय लगता है।",
    es: "Cualquier ciudadano registrado puede reportar un problema. Inicie sesión con su móvil y OTP en menos de 30 segundos.",
    de: "Jeder registrierte Bürger kann ein Problem melden. Die Anmeldung per Handynummer und OTP dauert unter 30 Sekunden.",
    ja: "登録された市民であれば誰でも報告できます。携帯番号とOTPで30秒以内に登録・ログイン可能です。"
  },
  "Yes. You will receive SMS and WhatsApp notifications at each stage — when received, when a team is dispatched, and when the issue is resolved. You can also check live status in": {
    ta: "ஆம். ஒவ்வொரு நிலையிலும் (பெறப்பட்டது, குழு அனுப்பப்பட்டது, தீர்க்கப்பட்டது) SMS மற்றும் WhatsApp அறிவிப்புகளைப் பெறுவீர்கள். நேரலை நிலையை இதில் பார்க்கலாம்:",
    hi: "हां। आपको हर चरण पर SMS और WhatsApp सूचना मिलेगी — प्राप्त होने पर, टीम भेजे जाने पर, और समाधान होने पर। लाइव स्थिति यहां देखें:",
    es: "Sí. Recibirá notificaciones por SMS y WhatsApp en cada etapa y podrá ver el estado en vivo en",
    de: "Ja. Sie erhalten SMS- und WhatsApp-Benachrichtigungen in jeder Phase. Den Live-Status finden Sie unter",
    ja: "はい。受付、作業班派遣、解決の各段階でSMSとWhatsApp通知が届きます。状況はこちらでも確認できます："
  },
  "If a report is unclear or a duplicate, the admin will notify you. You may resubmit with clearer evidence. Repeated false reports may result in a warning or account suspension as per civic portal policy.": {
    ta: "புகார் தெளிவற்றதாகவோ நகலாகவோ இருந்தால் நிர்வாகி உங்களுக்கு அறிவிப்பார். தெளிவான ஆதாரத்துடன் மீண்டும் சமர்ப்பிக்கலாம். தொடர்ந்து தவறான புகார்கள் அளித்தால் எச்சரிக்கை அல்லது கணக்கு முடக்கம் செய்யப்படலாம்.",
    hi: "यदि रिपोर्ट अस्पष्ट या डुप्लिकेट है, तो एडमिन आपको सूचित करेगा। आप स्पष्ट प्रमाण के साथ पुनः सबमिट कर सकते हैं। बार-बार गलत रिपोर्ट करने पर चेतावनी या खाता निलंबन हो सकता है।",
    es: "Si un reporte no es claro o está duplicado, el administrador le avisará. Los reportes falsos reiterados pueden conllevar una advertencia o suspensión.",
    de: "Bei unklaren oder doppelten Meldungen werden Sie benachrichtigt. Wiederholte Falschmeldungen können zu einer Verwarnung oder Sperrung führen.",
    ja: "内容が不明瞭または重複している場合は管理者が通知します。虚偽の報告を繰り返すと警告やアカウント停止の対象となります。"
  },
  "Keep safety your first priority": {
    ta: "பாதுகாப்புக்கு எப்போதும் முதலிடம் கொடுங்கள்",
    hi: "सुरक्षा को हमेशा अपनी पहली प्राथमिकता रखें",
    es: "Mantenga la seguridad como su primera prioridad",
    de: "Sicherheit hat immer oberste Priorität",
    ja: "常に安全を最優先にしてください"
  },
  "Always capture photos from a safe vantage point off the main carriageway. Never stop in active traffic lanes to file a report.": {
    ta: "எப்போதும் பிரதான சாலையிலிருந்து விலகி பாதுகாப்பான இடத்திலிருந்து புகைப்படம் எடுக்கவும். போக்குவரத்துப் பாதையில் நின்று புகாரளிக்க வேண்டாம்.",
    hi: "हमेशा मुख्य सड़क से दूर सुरक्षित स्थान से फ़ोटो लें। रिपोर्ट दर्ज करने के लिए चलते ट्रैफिक में न रुकें।",
    es: "Tome fotos siempre desde un punto seguro fuera de la calzada principal. Nunca se detenga en carriles activos.",
    de: "Machen Sie Fotos immer von einem sicheren Standort abseits der Fahrbahn. Halten Sie niemals im fließenden Verkehr an.",
    ja: "必ず車道から離れた安全な場所から撮影してください。走行車線に停車して報告しないでください。"
  },
  "Integrated Municipal Road Infrastructure & Citizen Reporting System.": {
    ta: "ஒருங்கிணைந்த நகராட்சி சாலை உள்கட்டமைப்பு மற்றும் குடிமக்கள் புகார் அமைப்பு.",
    hi: "एकीकृत नगरपालिका सड़क बुनियादी ढांचा और नागरिक रिपोर्टिंग प्रणाली।",
    es: "Sistema Integrado de Infraestructura Vial Municipal y Reporte Ciudadano.",
    de: "Integriertes kommunales Straßeninfrastruktur- und Bürgermeldesystem.",
    ja: "統合自治体道路インフラ＆市民報告システム。"
  },
  "System Operational - All services normal": {
    ta: "அமைப்பு இயங்குகிறது - அனைத்து சேவைகளும் வழக்கம் போல் உள்ளன",
    hi: "सिस्टम चालू है - सभी सेवाएं सामान्य हैं",
    es: "Sistema operativo: todos los servicios normales",
    de: "System betriebsbereit – Alle Dienste normal",
    ja: "システム稼働中 — 全サービス正常"
  },
  "© 2026 CivicSafe Portal - Coimbatore Municipal Corporation. All rights reserved.": {
    ta: "© 2026 சிவிக்சேஃப் தளம் - கோயம்புத்தூர் மாநகராட்சி. அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை.",
    hi: "© 2026 सिविकसेफ पोर्टल - कोयंबटूर नगर निगम। सर्वाधिकार सुरक्षित।",
    es: "© 2026 Portal CivicSafe - Corporación Municipal de Coimbatore. Todos los derechos reservados.",
    de: "© 2026 CivicSafe Portal – Stadtverwaltung Coimbatore. Alle Rechte vorbehalten.",
    ja: "© 2026 CivicSafe ポータル - コインバトール市役所. 無断転載禁止。"
  },
  "My Complaint Reports": {
    ta: "எனது புகார் அறிக்கைகள்",
    hi: "मेरी शिकायत रिपोर्ट्स",
    es: "Mis Reportes de Quejas",
    de: "Meine Beschwerdeberichte",
    ja: "私の苦情報告"
  },
  "My Reports — CivicSafe Portal": {
    ta: "எனது புகார்கள் — சிவிக்சேஃப் தளம்",
    hi: "मेरी रिपोर्ट्स — सिविकसेफ पोर्टल",
    es: "Mis Reportes — Portal CivicSafe",
    de: "Meine Berichte – CivicSafe Portal",
    ja: "マイレポート — CivicSafe ポータル"
  },
  "My Profile - CivicSafe Portal": {
    ta: "எனது சுயவிவரம் - சிவிக்சேஃப் தளம்",
    hi: "मेरी प्रोफ़ाइल - सिविकसेफ पोर्टल",
    es: "Mi Perfil - Portal CivicSafe",
    de: "Mein Profil – CivicSafe Portal",
    ja: "マイプロフィール - CivicSafe ポータル"
  },
  "Track the live status of every road issue you have reported to the authorities.": {
    ta: "அதிகாரிகளிடம் நீங்கள் புகாரளித்த ஒவ்வொரு சாலைப் பிரச்சனையின் நேரலை நிலையையும் கண்காணிக்கவும்.",
    hi: "अधिकारियों को रिपोर्ट की गई हर सड़क समस्या की लाइव स्थिति ट्रैक करें।",
    es: "Rastree el estado en vivo de cada problema vial que haya reportado.",
    de: "Verfolgen Sie den Live-Status jedes von Ihnen gemeldeten Straßenproblems.",
    ja: "当局へ報告したすべての道路問題のライブ状況を追跡できます。"
  },
  "Track My Reports": {
    ta: "எனது புகார்களைக் கண்காணிக்கவும்",
    hi: "मेरी रिपोर्ट्स ट्रैक करें",
    es: "Rastrear Mis Reportes",
    de: "Meine Berichte verfolgen",
    ja: "マイレポートを追跡"
  },
  "Total Reports": {
    ta: "மொத்த புகார்கள்",
    hi: "कुल रिपोर्ट्स",
    es: "Total de Reportes",
    de: "Berichte gesamt",
    ja: "総報告数"
  },
  "Total Reports Filed": {
    ta: "அளிக்கப்பட்ட மொத்த புகார்கள்",
    hi: "दर्ज कुल रिपोर्ट्स",
    es: "Total de Reportes Enviados",
    de: "Eingereichte Berichte gesamt",
    ja: "提出済み報告総数"
  },
  "In Progress": {
    ta: "செயல்பாட்டில் உள்ளது",
    hi: "प्रगति पर है",
    es: "En Progreso",
    de: "In Bearbeitung",
    ja: "対応中"
  },
  "Pending": {
    ta: "நிலுவையில்",
    hi: "लंबित",
    es: "Pendiente",
    de: "Ausstehend",
    ja: "保留中"
  },
  "All Reports": {
    ta: "அனைத்து புகார்கள்",
    hi: "सभी रिपोर्ट्स",
    es: "Todos los Reportes",
    de: "Alle Berichte",
    ja: "すべての報告"
  },
  "Filter:": {
    ta: "வடிகட்டு:",
    hi: "फ़िल्टर:",
    es: "Filtrar:",
    de: "Filter:",
    ja: "フィルター:"
  },
  "Newest first": {
    ta: "புதியவை முதலில்",
    hi: "नवीनतम पहले",
    es: "Más recientes primero",
    de: "Neueste zuerst",
    ja: "新しい順"
  },
  "Received": {
    ta: "பெறப்பட்டது",
    hi: "प्राप्त हुआ",
    es: "Recibido",
    de: "Eingegangen",
    ja: "受付済み"
  },
  "Received ✓": {
    ta: "பெறப்பட்டது ✓",
    hi: "प्राप्त ✓",
    es: "Recibido ✓",
    de: "Eingegangen ✓",
    ja: "受付済み ✓"
  },
  "Verified": {
    ta: "சரிபார்க்கப்பட்டது",
    hi: "सत्यापित",
    es: "Verificado",
    de: "Verifiziert",
    ja: "検証済み"
  },
  "Assigned": {
    ta: "ஒதுக்கப்பட்டது",
    hi: "आवंटित",
    es: "Asignado",
    de: "Zugewiesen",
    ja: "割り当て済み"
  },
  "Dispatched": {
    ta: "அனுப்பப்பட்டது",
    hi: "भेजा गया",
    es: "Despachado",
    de: "Entsendet",
    ja: "派遣済み"
  },
  "Fixed": {
    ta: "சரிசெய்யப்பட்டது",
    hi: "ठीक हो गया",
    es: "Reparado",
    de: "Behoben",
    ja: "修繕済み"
  },
  "Fixed ✓": {
    ta: "சரிசெய்யப்பட்டது ✓",
    hi: "ठीक ✓",
    es: "Reparado ✓",
    de: "Behoben ✓",
    ja: "修繕済み ✓"
  },
  "Fixed & Resolved": {
    ta: "சரிசெய்யப்பட்டு தீர்க்கப்பட்டது",
    hi: "ठीक होकर हल हो गया",
    es: "Reparado y Resuelto",
    de: "Behoben & Gelöst",
    ja: "修繕・解決済み"
  },
  "Closed": {
    ta: "மூடப்பட்டது",
    hi: "बंद",
    es: "Cerrado",
    de: "Geschlossen",
    ja: "完了"
  },
  "Completed": {
    ta: "நிறைவடைந்தது",
    hi: "पूर्ण",
    es: "Completado",
    de: "Abgeschlossen",
    ja: "完了"
  },
  "Complete": {
    ta: "நிறைவு",
    hi: "पूर्ण",
    es: "Completo",
    de: "Vollständig",
    ja: "完了"
  },
  "Active": {
    ta: "செயலில்",
    hi: "सक्रिय",
    es: "Activo",
    de: "Aktiv",
    ja: "有効"
  },
  "Live": {
    ta: "நேரலை",
    hi: "लाइव",
    es: "En Vivo",
    de: "Live",
    ja: "ライブ"
  },
  "Clear": {
    ta: "அழி",
    hi: "साफ़ करें",
    es: "Limpiar",
    de: "Löschen",
    ja: "クリア"
  },
  "Cancel": {
    ta: "ரத்து செய்",
    hi: "रद्द करें",
    es: "Cancelar",
    de: "Abbrechen",
    ja: "キャンセル"
  },
  "Done": {
    ta: "முடிந்தது",
    hi: "हो गया",
    es: "Hecho",
    de: "Fertig",
    ja: "完了"
  },
  "Next": {
    ta: "அடுத்து",
    hi: "अगला",
    es: "Siguiente",
    de: "Weiter",
    ja: "次へ"
  },
  "Go": {
    ta: "செல்",
    hi: "जाएं",
    es: "Ir",
    de: "Los",
    ja: "移動"
  },
  "Map": {
    ta: "வரைபடம்",
    hi: "मानचित्र",
    es: "Mapa",
    de: "Karte",
    ja: "地図"
  },
  "Satellite": {
    ta: "செயற்கைக்கோள்",
    hi: "उपग्रह",
    es: "Satélite",
    de: "Satellit",
    ja: "衛星写真"
  },
  "Report a Hazard": {
    ta: "ஆபத்தை புகாரளிக்கவும்",
    hi: "खतरे की रिपोर्ट करें",
    es: "Reportar un Peligro",
    de: "Gefahr melden",
    ja: "危険を報告"
  },
  "Upload Issue Photo": {
    ta: "பிரச்சனைப் புகைப்படத்தை பதிவேற்றவும்",
    hi: "समस्या की फ़ोटो अपलोड करें",
    es: "Subir Foto del Problema",
    de: "Problemfoto hochladen",
    ja: "問題の写真をアップロード"
  },
  "Click or drag & drop to attach road photo": {
    ta: "சாலைப் புகைப்படத்தை இணைக்க கிளிக் செய்யவும் அல்லது இழுத்து விடவும்",
    hi: "सड़क की फ़ोटो संलग्न करने के लिए क्लिक करें या खींचकर छोड़ें",
    es: "Haga clic o arrastre para adjuntar foto de la vía",
    de: "Klicken oder ziehen Sie ein Straßenfoto hierher",
    ja: "クリックまたはドラッグ＆ドロップで道路写真を添付"
  },
  "Click to upload photo": {
    ta: "புகைப்படத்தைப் பதிவேற்ற கிளிக் செய்யவும்",
    hi: "फ़ोटो अपलोड करने के लिए क्लिक करें",
    es: "Haga clic para subir foto",
    de: "Zum Hochladen klicken",
    ja: "クリックして写真をアップロード"
  },
  "or drag & drop image here": {
    ta: "அல்லது படத்தை இங்கே இழுத்து விடவும்",
    hi: "या छवि यहां खींचकर छोड़ें",
    es: "o arrastre la imagen aquí",
    de: "oder Bild hierher ziehen",
    ja: "または画像をここにドラッグ＆ドロップ"
  },
  "Select Image": {
    ta: "படத்தைத் தேர்ந்தெடுக்கவும்",
    hi: "छवि चुनें",
    es: "Seleccionar Imagen",
    de: "Bild auswählen",
    ja: "画像を選択"
  },
  "Replace Photo": {
    ta: "புகைப்படத்தை மாற்றவும்",
    hi: "फ़ोटो बदलें",
    es: "Reemplazar Foto",
    de: "Foto ersetzen",
    ja: "写真を差し替え"
  },
  "Tap to record (up to 60s)": {
    ta: "பதிவு செய்ய தட்டவும் (60 நொடி வரை)",
    hi: "रिकॉर्ड करने के लिए टैप करें (60 सेकंड तक)",
    es: "Toque para grabar (hasta 60 s)",
    de: "Zum Aufnehmen tippen (bis zu 60 Sek.)",
    ja: "タップして録音（最大60秒）"
  },
  "Tap to start recording": {
    ta: "பதிவைத் தொடங்க தட்டவும்",
    hi: "रिकॉर्डिंग शुरू करने के लिए टैप करें",
    es: "Toque para iniciar grabación",
    de: "Tippen zum Starten der Aufnahme",
    ja: "タップして録音開始"
  },
  "Up to 60 seconds": {
    ta: "60 வினாடிகள் வரை",
    hi: "60 सेकंड तक",
    es: "Hasta 60 segundos",
    de: "Bis zu 60 Sekunden",
    ja: "最大60秒"
  },
  "Type city, street, or landmark (e.g., Sathyamangalam, Bhavanisagar, Erode)...": {
    ta: "நகரம், தெரு அல்லது அடையாளத்தைத் தட்டச்சு செய்க (எ.கா. சத்தியமங்கலம், ஈரோடு)...",
    hi: "शहर, सड़क या लैंडमार्क लिखें (जैसे सत्यमंगलम, ईरोड)...",
    es: "Escriba ciudad, calle o punto de referencia...",
    de: "Stadt, Straße oder Orientierungspunkt eingeben...",
    ja: "市区町村、通り、目印を入力..."
  },
  "Describe landmark, severity, lane direction, or specific hazards (e.g., Deep pothole on northbound lane near bus stop)...": {
    ta: "அடையாளம், தீவிரம், பாதை திசை அல்லது ஆபத்துகளை விவரிக்கவும்...",
    hi: "लैंडमार्क, गंभीरता, लेन दिशा या खतरे का विवरण लिखें...",
    es: "Describa referencia, gravedad, carril o peligro específico...",
    de: "Orientierungspunkt, Schweregrad, Fahrspur oder Gefahr beschreiben...",
    ja: "目印、深刻度、車線方向、具体的な危険を説明してください..."
  },
  "Problem Type": {
    ta: "பிரச்சனை வகை",
    hi: "समस्या का प्रकार",
    es: "Tipo de Problema",
    de: "Problemtyp",
    ja: "問題の種類"
  },
  "Issue Type": {
    ta: "பிரச்சனை வகை",
    hi: "समस्या का प्रकार",
    es: "Tipo de Incidencia",
    de: "Vorfallstyp",
    ja: "問題種別"
  },
  "Urgency Level": {
    ta: "அவசர நிலை",
    hi: "तात्कालिकता स्तर",
    es: "Nivel de Urgencia",
    de: "Dringlichkeitsstufe",
    ja: "緊急度レベル"
  },
  "High Priority": {
    ta: "அதிக முன்னுரிமை",
    hi: "उच्च प्राथमिकता",
    es: "Alta Prioridad",
    de: "Hohe Priorität",
    ja: "高優先度"
  },
  "High Risk": {
    ta: "அதிக ஆபத்து",
    hi: "उच्च जोखिम",
    es: "Alto Riesgo",
    de: "Hohes Risiko",
    ja: "高リスク"
  },
  "High Risk (Level 3 Warning)": {
    ta: "அதிக ஆபத்து (நிலை 3 எச்சரிக்கை)",
    hi: "उच्च जोखिम (स्तर 3 चेतावनी)",
    es: "Alto Riesgo (Alerta Nivel 3)",
    de: "Hohes Risiko (Warnstufe 3)",
    ja: "高リスク（レベル3警告）"
  },
  "Your Report — AI Review": {
    ta: "உங்கள் புகார் — AI ஆய்வு",
    hi: "आपकी रिपोर्ट — AI समीक्षा",
    es: "Su Reporte — Revisión de IA",
    de: "Ihr Bericht – KI-Prüfung",
    ja: "あなたの報告 — AIレビュー"
  },
  "AI Analysis Completed": {
    ta: "AI பகுப்பாய்வு முடிந்தது",
    hi: "AI विश्लेषण पूर्ण हुआ",
    es: "Análisis de IA Completado",
    de: "KI-Analyse abgeschlossen",
    ja: "AI分析完了"
  },
  "Analysis Complete": {
    ta: "பகுப்பாய்வு முடிந்தது",
    hi: "विश्लेषण पूर्ण",
    es: "Análisis Completo",
    de: "Analyse abgeschlossen",
    ja: "分析完了"
  },
  "AI Verification Done": {
    ta: "AI சரிபார்ப்பு முடிந்தது",
    hi: "AI सत्यापन पूर्ण",
    es: "Verificación de IA Lista",
    de: "KI-Verifizierung abgeschlossen",
    ja: "AI検証完了"
  },
  "AI Verified": {
    ta: "AI சரிபார்த்தது",
    hi: "AI द्वारा सत्यापित",
    es: "Verificado por IA",
    de: "KI-geprüft",
    ja: "AI検証済み"
  },
  "Here's what our system found after reviewing your submission. Everything is reviewed by an authority before action is taken.": {
    ta: "உங்கள் புகாரை ஆய்வு செய்த பிறகு எங்கள் அமைப்பு கண்டறிந்தவை இங்கே. நடவடிக்கை எடுப்பதற்கு முன் அதிகாரி அனைத்தையும் சரிபார்ப்பார்.",
    hi: "आपकी रिपोर्ट की समीक्षा के बाद हमारे सिस्टम ने यह पाया है। कार्रवाई से पहले अधिकारी द्वारा सब कुछ जांचा जाता है।",
    es: "Esto es lo que encontró nuestro sistema tras revisar su envío. Un funcionario revisa todo antes de actuar.",
    de: "Das hat unser System nach Prüfung Ihrer Meldung festgestellt. Vor Maßnahmen prüft eine Behörde alles.",
    ja: "提出内容の解析結果です。実際の対応前に担当者がすべて確認します。"
  },
  "How sure is the AI?": {
    ta: "AI எவ்வளவு உறுதியாக உள்ளது?",
    hi: "AI कितना आश्वस्त है?",
    es: "¿Qué tan segura está la IA?",
    de: "Wie sicher ist die KI?",
    ja: "AIの確信度は？"
  },
  "Detected Problems": {
    ta: "கண்டறியப்பட்ட பிரச்சனைகள்",
    hi: "पहचानी गई समस्याएं",
    es: "Problemas Detectados",
    de: "Erkannte Probleme",
    ja: "検出された問題"
  },
  "Hazard Evaluation": {
    ta: "ஆபத்து மதிப்பீடு",
    hi: "खतरा मूल्यांकन",
    es: "Evaluación de Riesgos",
    de: "Gefahrenbewertung",
    ja: "危険度評価"
  },
  "What You Reported": {
    ta: "நீங்கள் புகாரளித்தது",
    hi: "आपने क्या रिपोर्ट किया",
    es: "Lo que usted reportó",
    de: "Was Sie gemeldet haben",
    ja: "報告内容"
  },
  "Where You Reported": {
    ta: "நீங்கள் புகாரளித்த இடம்",
    hi: "जहां आपने रिपोर्ट किया",
    es: "Dónde reportó",
    de: "Wo Sie gemeldet haben",
    ja: "報告場所"
  },
  "What Happens Next?": {
    ta: "அடுத்து என்ன நடக்கும்?",
    hi: "आगे क्या होगा?",
    es: "¿Qué sigue ahora?",
    de: "Was passiert als Nächstes?",
    ja: "今後の流れ"
  },
  "Thank you for reporting!": {
    ta: "புகாரளித்தமைக்கு நன்றி!",
    hi: "रिपोर्ट करने के लिए धन्यवाद!",
    es: "¡Gracias por reportar!",
    de: "Vielen Dank für Ihre Meldung!",
    ja: "ご報告ありがとうございます！"
  },
  "Your report was submitted successfully": {
    ta: "உங்கள் புகார் வெற்றிகரமாக சமர்ப்பிக்கப்பட்டது",
    hi: "आपकी रिपोर्ट सफलतापूर्वक सबमिट हो गई",
    es: "Su reporte se envió con éxito",
    de: "Ihr Bericht wurde erfolgreich übermittelt",
    ja: "報告が正常に送信されました"
  },
  "View AI Analysis Report": {
    ta: "AI பகுப்பாய்வு அறிக்கையைக் காண்க",
    hi: "AI विश्लेषण रिपोर्ट देखें",
    es: "Ver Reporte de Análisis IA",
    de: "KI-Analysebericht ansehen",
    ja: "AI分析レポートを見る"
  },
  "View My Reports": {
    ta: "எனது புகார்களைக் காண்க",
    hi: "मेरी रिपोर्ट्स देखें",
    es: "Ver Mis Reportes",
    de: "Meine Berichte ansehen",
    ja: "マイレポートを見る"
  },
  "Road DNA": {
    ta: "ரோடு DNA",
    hi: "रोड डीएनए",
    es: "ADN Vial",
    de: "Straßen-DNA",
    ja: "道路DNA"
  },
  "Road DNA Record": {
    ta: "ரோடு DNA பதிவு",
    hi: "रोड डीएनए रिकॉर्ड",
    es: "Registro de ADN Vial",
    de: "Straßen-DNA-Datensatz",
    ja: "道路DNAレコード"
  },
  "Road DNA Created": {
    ta: "ரோடு DNA உருவாக்கப்பட்டது",
    hi: "रोड डीएनए बनाया गया",
    es: "ADN Vial Creado",
    de: "Straßen-DNA erstellt",
    ja: "道路DNA作成済み"
  },
  "Road Health Score": {
    ta: "சாலை ஆரோக்கிய மதிப்பெண்",
    hi: "सड़क स्वास्थ्य स्कोर",
    es: "Puntuación de Salud Vial",
    de: "Straßenzustands-Score",
    ja: "道路健全性スコア"
  },
  "Road Condition": {
    ta: "சாலை நிலை",
    hi: "सड़क की स्थिति",
    es: "Estado de la Vía",
    de: "Straßenzustand",
    ja: "道路状態"
  },
  "Road Type": {
    ta: "சாலை வகை",
    hi: "सड़क का प्रकार",
    es: "Tipo de Vía",
    de: "Straßentyp",
    ja: "道路種別"
  },
  "Road History Timeline": {
    ta: "சாலை வரலாற்று காலவரிசை",
    hi: "सड़क इतिहास समयरेखा",
    es: "Historial de la Vía",
    de: "Straßenverlauf",
    ja: "道路履歴タイムライン"
  },
  "Basic Road Information": {
    ta: "அடிப்படை சாலைத் தகவல்",
    hi: "बुनियादी सड़क जानकारी",
    es: "Información Básica de la Vía",
    de: "Basis-Straßeninformationen",
    ja: "基本道路情報"
  },
  "Traffic Risk": {
    ta: "போக்குவரத்து ஆபத்து",
    hi: "यातायात जोखिम",
    es: "Riesgo de Tránsito",
    de: "Verkehrsrisiko",
    ja: "交通リスク"
  },
  "Traffic Condition": {
    ta: "போக்குவரத்து நிலை",
    hi: "यातायात की स्थिति",
    es: "Estado del Tránsito",
    de: "Verkehrsbedingungen",
    ja: "交通状況"
  },
  "Status": {
    ta: "நிலை",
    hi: "स्थिति",
    es: "Estado",
    de: "Status",
    ja: "ステータス"
  },
  "Location": {
    ta: "இடம்",
    hi: "स्थान",
    es: "Ubicación",
    de: "Standort",
    ja: "場所"
  },
  "Location Verified ✓": {
    ta: "இடம் சரிபார்க்கப்பட்டது ✓",
    hi: "स्थान सत्यापित ✓",
    es: "Ubicación Verificada ✓",
    de: "Standort bestätigt ✓",
    ja: "位置情報確認済み ✓"
  },
  "Before Fix": {
    ta: "சரிசெய்வதற்கு முன்",
    hi: "मरम्मत से पहले",
    es: "Antes de Reparar",
    de: "Vor der Reparatur",
    ja: "修繕前"
  },
  "After Fix": {
    ta: "சரிசெய்த பிறகு",
    hi: "मरम्मत के बाद",
    es: "Después de Reparar",
    de: "Nach der Reparatur",
    ja: "修繕後"
  },
  "After the road is repaired": {
    ta: "சாலை சரிசெய்யப்பட்ட பிறகு",
    hi: "सड़क की मरम्मत के बाद",
    es: "Después de reparar la vía",
    de: "Nachdem die Straße repariert wurde",
    ja: "道路修繕後"
  },
  "Give Feedback on Fix": {
    ta: "சீரமைப்பு குறித்து கருத்துத் தெரிவிக்கவும்",
    hi: "मरम्मत पर प्रतिक्रिया दें",
    es: "Dar opinión sobre la reparación",
    de: "Feedback zur Reparatur geben",
    ja: "修繕結果へのフィードバック"
  },
  "Rate the Repair": {
    ta: "சீரமைப்பை மதிப்பிடுங்கள்",
    hi: "मरम्मत को रेट करें",
    es: "Calificar la Reparación",
    de: "Reparatur bewerten",
    ja: "修繕を評価"
  },
  "Submit Feedback": {
    ta: "கருத்தைச் சமர்ப்பிக்கவும்",
    hi: "प्रतिक्रिया सबमिट करें",
    es: "Enviar Opinión",
    de: "Feedback absenden",
    ja: "フィードバックを送信"
  },
  "Save Changes": {
    ta: "மாற்றங்களைச் சேமிக்கவும்",
    hi: "बदलाव सहेजें",
    es: "Guardar Cambios",
    de: "Änderungen speichern",
    ja: "変更を保存"
  },
  "Edit Profile": {
    ta: "சுயவிவரத்தைத் திருத்து",
    hi: "प्रोफ़ाइल संपादित करें",
    es: "Editar Perfil",
    de: "Profil bearbeiten",
    ja: "プロフィールを編集"
  },
  "Edit Your Profile": {
    ta: "உங்கள் சுயவிவரத்தைத் திருத்தவும்",
    hi: "अपनी प्रोफ़ाइल संपादित करें",
    es: "Edite su Perfil",
    de: "Ihr Profil bearbeiten",
    ja: "プロフィール編集"
  },
  "Log Out": {
    ta: "வெளியேறு",
    hi: "लॉग आउट",
    es: "Cerrar Sesión",
    de: "Abmelden",
    ja: "ログアウト"
  },
  "Mobile Number": {
    ta: "கைபேசி எண்",
    hi: "मोबाइल नंबर",
    es: "Número Móvil",
    de: "Mobilnummer",
    ja: "携帯番号"
  },
  "Email Address": {
    ta: "மின்னஞ்சல் முகவரி",
    hi: "ईमेल पता",
    es: "Correo Electrónico",
    de: "E-Mail-Adresse",
    ja: "メールアドレス"
  },
  "Notification Preferences": {
    ta: "அறிவிப்பு விருப்பங்கள்",
    hi: "सूचना प्राथमिकताएं",
    es: "Preferencias de Notificación",
    de: "Benachrichtigungseinstellungen",
    ja: "通知設定"
  },
  "SMS Alerts": {
    ta: "SMS எச்சரிக்கைகள்",
    hi: "SMS अलर्ट",
    es: "Alertas SMS",
    de: "SMS-Benachrichtigungen",
    ja: "SMS通知"
  },
  "WhatsApp Updates": {
    ta: "WhatsApp புதுப்பிப்புகள்",
    hi: "WhatsApp अपडेट",
    es: "Actualizaciones por WhatsApp",
    de: "WhatsApp-Updates",
    ja: "WhatsApp通知"
  },
  "Email Summaries": {
    ta: "மின்னஞ்சல் சுருக்கங்கள்",
    hi: "ईमेल सारांश",
    es: "Resúmenes por Correo",
    de: "E-Mail-Zusammenfassungen",
    ja: "メールサマリー"
  },
  "Achievements": {
    ta: "சாதனைகள்",
    hi: "उपलब्धियां",
    es: "Logros",
    de: "Erfolge",
    ja: "実績"
  },
  "First Reporter": {
    ta: "முதல் புகார்தாரர்",
    hi: "प्रथम रिपोर्टर",
    es: "Primer Reportante",
    de: "Erstmelder",
    ja: "初報告者"
  },
  "Problem Solver": {
    ta: "பிரச்சனை தீர்ப்பவர்",
    hi: "समस्या समाधानकर्ता",
    es: "Solucionador",
    de: "Problemlöser",
    ja: "問題解決者"
  },
  "Verified Citizen": {
    ta: "சரிபார்க்கப்பட்ட குடிமகன்",
    hi: "सत्यापित नागरिक",
    es: "Ciudadano Verificado",
    de: "Verifizierter Bürger",
    ja: "認証済み市民"
  },
  "Authority Portal": {
    ta: "அதிகாரி தளம்",
    hi: "अधिकारी पोर्टल",
    es: "Portal de Autoridad",
    de: "Behördenportal",
    ja: "当局ポータル"
  },
  "Officer Dashboard": {
    ta: "அதிகாரி கட்டுப்பாட்டகம்",
    hi: "अधिकारी डैशबोर्ड",
    es: "Panel del Oficial",
    de: "Beamten-Dashboard",
    ja: "担当者ダッシュボード"
  },
  "Incoming Road Complaints": {
    ta: "வரும் சாலைப் புகார்கள்",
    hi: "आने वाली सड़क शिकायतें",
    es: "Quejas Viales Entrantes",
    de: "Eingehende Straßenmeldungen",
    ja: "受信した道路苦情"
  },
  "Complaint Queue": {
    ta: "புகார் வரிசை",
    hi: "शिकायत कतार",
    es: "Cola de Quejas",
    de: "Beschwerde-Warteschlange",
    ja: "苦情キュー"
  },
  "Mark Maintenance Completed": {
    ta: "பராமரிப்பு முடிந்தது எனக் குறிக்கவும்",
    hi: "रखरखाव पूर्ण चिह्नित करें",
    es: "Marcar Mantenimiento Completado",
    de: "Wartung als abgeschlossen markieren",
    ja: "保守完了として記録"
  },
  "Complete Reinspection": {
    ta: "மறுஆய்வை முடிக்கவும்",
    hi: "पुनः निरीक्षण पूरा करें",
    es: "Completar Reinspección",
    de: "Nachprüfung abschließen",
    ja: "再検査を完了"
  },
  "Mark as Fixed & Close Complaint": {
    ta: "சரிசெய்யப்பட்டது எனக் குறித்து புகாரை மூடவும்",
    hi: "ठीक चिह्नित करें और शिकायत बंद करें",
    es: "Marcar como Reparado y Cerrar Queja",
    de: "Als behoben markieren & Beschwerde schließen",
    ja: "修繕済みとして報告を完了"
  },
  "Admin Dashboard": {
    ta: "நிர்வாகி கட்டுப்பாட்டகம்",
    hi: "एडमिन डैशबोर्ड",
    es: "Panel de Administración",
    de: "Admin-Dashboard",
    ja: "管理者ダッシュボード"
  },
  "Central Management Console": {
    ta: "மத்திய மேலாண்மை தளம்",
    hi: "केंद्रीय प्रबंधन कंसोल",
    es: "Consola Central de Gestión",
    de: "Zentrale Verwaltungskonsole",
    ja: "中央管理コンソール"
  },
  "Connected Authorities": {
    ta: "இணைக்கப்பட்ட அதிகாரிகள்",
    hi: "जुड़े अधिकारी",
    es: "Autoridades Conectadas",
    de: "Verbundene Behörden",
    ja: "連携済み管轄機関"
  },
  "Connect New Authority": {
    ta: "புதிய அதிகாரியை இணைக்கவும்",
    hi: "नया अधिकारी जोड़ें",
    es: "Conectar Nueva Autoridad",
    de: "Neue Behörde verbinden",
    ja: "新しい管轄機関を連携"
  },
  "Approve & Forward": {
    ta: "அங்கீகரித்து அனுப்பவும்",
    hi: "स्वीकृत करें और आगे भेजें",
    es: "Aprobar y Reenviar",
    de: "Genehmigen & Weiterleiten",
    ja: "承認して転送"
  },
  "Keep & Forward": {
    ta: "வைத்திருந்து அனுப்பவும்",
    hi: "रखें और आगे भेजें",
    es: "Mantener y Reenviar",
    de: "Behalten & Weiterleiten",
    ja: "保持して転送"
  },
  "Delete Duplicate": {
    ta: "நகலை நீக்கவும்",
    hi: "डुप्लिकेट हटाएं",
    es: "Eliminar Duplicado",
    de: "Duplikat löschen",
    ja: "重複を削除"
  },
  "Delete Report": {
    ta: "புகாரை நீக்கவும்",
    hi: "रिपोर्ट हटाएं",
    es: "Eliminar Reporte",
    de: "Bericht löschen",
    ja: "報告を削除"
  },
  "Send Warning": {
    ta: "எச்சரிக்கை அனுப்பவும்",
    hi: "चेतावनी भेजें",
    es: "Enviar Advertencia",
    de: "Warnung senden",
    ja: "警告を送信"
  },
  "Block User": {
    ta: "பயனரைத் தடு",
    hi: "उपयोगकर्ता को ब्लॉक करें",
    es: "Bloquear Usuario",
    de: "Benutzer sperren",
    ja: "ユーザーをブロック"
  },
  "Unblock": {
    ta: "தடையை நீக்கு",
    hi: "अनब्लॉक करें",
    es: "Desbloquear",
    de: "Entsperren",
    ja: "ブロック解除"
  },
  "Report Moderation": {
    ta: "புகார் தணிக்கை",
    hi: "रिपोर्ट मॉडरेशन",
    es: "Moderación de Reportes",
    de: "Berichtsmoderation",
    ja: "報告モデレーション"
  },
  "Duplicate Report": {
    ta: "நகல் புகார்",
    hi: "डुप्लिकेट रिपोर्ट",
    es: "Reporte Duplicado",
    de: "Doppelter Bericht",
    ja: "重複報告"
  },
  "Flagged — Possible Spam": {
    ta: "குறியிடப்பட்டது — ஸ்பேம் இருக்கலாம்",
    hi: "चिह्नित — संभावित स्पैम",
    es: "Marcado — Posible Spam",
    de: "Markiert – Möglicher Spam",
    ja: "フラグ付き — スパムの可能性"
  },
  "False Location Data": {
    ta: "தவறான இடத் தகவல்",
    hi: "गलत स्थान डेटा",
    es: "Datos de Ubicación Falsos",
    de: "Falsche Standortdaten",
    ja: "虚偽の位置情報"
  },
  "Spam / False": {
    ta: "ஸ்பேம் / தவறானது",
    hi: "स्पैम / गलत",
    es: "Spam / Falso",
    de: "Spam / Falsch",
    ja: "スパム / 虚偽"
  },
  "All (48)": {
    ta: "அனைத்தும் (48)",
    hi: "सभी (48)",
    es: "Todos (48)",
    de: "Alle (48)",
    ja: "すべて (48)"
  },
  "1 Photo": {
    ta: "1 புகைப்படம்",
    hi: "1 फ़ोटो",
    es: "1 Foto",
    de: "1 Foto",
    ja: "写真1枚"
  },
  "3 Active": {
    ta: "3 செயலில்",
    hi: "3 सक्रिय",
    es: "3 Activos",
    de: "3 Aktiv",
    ja: "3件対応中"
  },
  "3 Flagged": {
    ta: "3 குறியிடப்பட்டவை",
    hi: "3 चिह्नित",
    es: "3 Marcados",
    de: "3 Markiert",
    ja: "3件フラグ付き"
  },
  "Not Assigned (6)": {
    ta: "ஒதுக்கப்படாதவை (6)",
    hi: "अनावंटित (6)",
    es: "Sin asignar (6)",
    de: "Nicht zugewiesen (6)",
    ja: "未割り当て (6)"
  },
  "Showing 3 of 48": {
    ta: "48-இல் 3 காட்டப்படுகிறது",
    hi: "48 में से 3 दिखाए जा रहे हैं",
    es: "Mostrando 3 de 48",
    de: "Zeige 3 von 48",
    ja: "48件中3件を表示"
  },
  "3 days ago": {
    ta: "3 நாட்களுக்கு முன்பு",
    hi: "3 दिन पहले",
    es: "Hace 3 días",
    de: "Vor 3 Tagen",
    ja: "3日前"
  },
  "Yesterday": {
    ta: "நேற்று",
    hi: "कल",
    es: "Ayer",
    de: "Gestern",
    ja: "昨日"
  },
  "Today": {
    ta: "இன்று",
    hi: "आज",
    es: "Hoy",
    de: "Heute",
    ja: "今日"
  },
  "NOW": {
    ta: "இப்போது",
    hi: "अभी",
    es: "AHORA",
    de: "JETZT",
    ja: "現在"
  },
  "Step 1": {
    ta: "படி 1",
    hi: "चरण 1",
    es: "Paso 1",
    de: "Schritt 1",
    ja: "ステップ1"
  },
  "Step 2": {
    ta: "படி 2",
    hi: "चरण 2",
    es: "Paso 2",
    de: "Schritt 2",
    ja: "ステップ2"
  },
  "Step 3": {
    ta: "படி 3",
    hi: "चरण 3",
    es: "Paso 3",
    de: "Schritt 3",
    ja: "ステップ3"
  },
  "Step 4": {
    ta: "படி 4",
    hi: "चरण 4",
    es: "Paso 4",
    de: "Schritt 4",
    ja: "ステップ4"
  },
  "Step 1 of 3": {
    ta: "3-இல் படி 1",
    hi: "3 में से चरण 1",
    es: "Paso 1 de 3",
    de: "Schritt 1 von 3",
    ja: "ステップ 1 / 3"
  },
  "Step 2 of 3": {
    ta: "3-இல் படி 2",
    hi: "3 में से चरण 2",
    es: "Paso 2 de 3",
    de: "Schritt 2 von 3",
    ja: "ステップ 2 / 3"
  },
  "Step 1 of 5 done": {
    ta: "5-இல் படி 1 முடிந்தது",
    hi: "5 में से चरण 1 पूर्ण",
    es: "Paso 1 de 5 completado",
    de: "Schritt 1 von 5 erledigt",
    ja: "5ステップ中1完了"
  },
  "Step 4 of 7": {
    ta: "7-இல் படி 4",
    hi: "7 में से चरण 4",
    es: "Paso 4 de 7",
    de: "Schritt 4 von 7",
    ja: "ステップ 4 / 7"
  },
  "✅ Step 1 — AI Verified": {
    ta: "✅ படி 1 — AI சரிபார்த்தது",
    hi: "✅ चरण 1 — AI सत्यापित",
    es: "✅ Paso 1 — Verificado por IA",
    de: "✅ Schritt 1 – KI-geprüft",
    ja: "✅ ステップ1 — AI確認済み"
  },
  "⏳ Step 2 — Road Record Check": {
    ta: "⏳ படி 2 — சாலை பதிவு சோதனை",
    hi: "⏳ चरण 2 — सड़क रिकॉर्ड जांच",
    es: "⏳ Paso 2 — Revisión de Registro Vial",
    de: "⏳ Schritt 2 – Straßenregister-Prüfung",
    ja: "⏳ ステップ2 — 道路記録確認"
  },
  "Step 3 — Safety Score": {
    ta: "படி 3 — பாதுகாப்பு மதிப்பெண்",
    hi: "चरण 3 — सुरक्षा स्कोर",
    es: "Paso 3 — Puntuación de Seguridad",
    de: "Schritt 3 – Sicherheitsscore",
    ja: "ステップ3 — 安全スコア"
  },
  "Step 4 — Traffic Impact": {
    ta: "படி 4 — போக்குவரத்து தாக்கம்",
    hi: "चरण 4 — यातायात प्रभाव",
    es: "Paso 4 — Impacto Vial",
    de: "Schritt 4 – Verkehrsauswirkung",
    ja: "ステップ4 — 交通影響"
  },
  "Step 5 — Authority Review": {
    ta: "படி 5 — அதிகாரி ஆய்வு",
    hi: "चरण 5 — अधिकारी समीक्षा",
    es: "Paso 5 — Revisión de Autoridad",
    de: "Schritt 5 – Behördenprüfung",
    ja: "ステップ5 — 当局確認"
  },
  "1. Problem Verified": {
    ta: "1. பிரச்சனை சரிபார்க்கப்பட்டது",
    hi: "1. समस्या सत्यापित",
    es: "1. Problema Verificado",
    de: "1. Problem bestätigt",
    ja: "1. 問題確認"
  },
  "2. Maint. Required": {
    ta: "2. பராமரிப்பு தேவை",
    hi: "2. रखरखाव आवश्यक",
    es: "2. Mantenimiento Req.",
    de: "2. Wartung erforderlich",
    ja: "2. 修繕必要"
  },
  "3. In Progress": {
    ta: "3. செயல்பாட்டில் உள்ளது",
    hi: "3. प्रगति पर",
    es: "3. En Progreso",
    de: "3. In Bearbeitung",
    ja: "3. 作業中"
  },
  "4. Maint. Completed": {
    ta: "4. பராமரிப்பு முடிந்தது",
    hi: "4. रखरखाव पूर्ण",
    es: "4. Mantenimiento Listo",
    de: "4. Wartung abgeschlossen",
    ja: "4. 修繕完了"
  },
  "5. Reinspection Req.": {
    ta: "5. மறுஆய்வு தேவை",
    hi: "5. पुनः निरीक्षण आवश्यक",
    es: "5. Reinspección Req.",
    de: "5. Nachprüfung erf.",
    ja: "5. 再検査必要"
  },
  "6. Road Status Sync": {
    ta: "6. சாலை நிலை ஒத்திசைவு",
    hi: "6. सड़क स्थिति सिंक",
    es: "6. Sincronización de Vía",
    de: "6. Straßenstatus-Sync",
    ja: "6. 道路状況同期"
  },
  "Back to AI Analysis": {
    ta: "AI பகுப்பாய்விற்குத் திரும்புக",
    hi: "AI विश्लेषण पर वापस जाएं",
    es: "Volver al Análisis de IA",
    de: "Zurück zur KI-Analyse",
    ja: "AI分析に戻る"
  },
  "Back to Authority Dashboard": {
    ta: "அதிகாரி கட்டுப்பாட்டகத்திற்குத் திரும்புக",
    hi: "अधिकारी डैशबोर्ड पर वापस जाएं",
    es: "Volver al Panel de Autoridad",
    de: "Zurück zum Behörden-Dashboard",
    ja: "当局ダッシュボードに戻る"
  },
  "Back to My Reports": {
    ta: "எனது புகார்களுக்குத் திரும்புக",
    hi: "मेरी रिपोर्ट्स पर वापस जाएं",
    es: "Volver a Mis Reportes",
    de: "Zurück zu Meinen Berichten",
    ja: "マイレポートに戻る"
  },
  "Proceed to Work Order": {
    ta: "பணி ஆணைக்குச் செல்லவும்",
    hi: "कार्य आदेश पर जाएं",
    es: "Ir a Orden de Trabajo",
    de: "Weiter zum Arbeitsauftrag",
    ja: "作業指示書へ進む"
  },
  "Proceed to Citizen Tracking (My Reports)": {
    ta: "குடிமக்கள் கண்காணிப்பிற்குச் செல்லவும்",
    hi: "नागरिक ट्रैकिंग पर जाएं",
    es: "Ir al Seguimiento Ciudadano",
    de: "Weiter zur Bürgerverfolgung",
    ja: "市民追跡ページへ進む"
  },
  "View in Maintenance Audit": {
    ta: "பராமரிப்பு தணிக்கையில் காண்க",
    hi: "रखरखाव ऑडिट में देखें",
    es: "Ver en Auditoría de Mantenimiento",
    de: "In Wartungsprüfung ansehen",
    ja: "保守監査で表示"
  },
  "View Public Card": {
    ta: "பொது அட்டையைக் காண்க",
    hi: "सार्वजनिक कार्ड देखें",
    es: "Ver Tarjeta Pública",
    de: "Öffentliche Karte ansehen",
    ja: "公開カードを見る"
  },
  "View Authority": {
    ta: "அதிகாரியைக் காண்க",
    hi: "अधिकारी देखें",
    es: "Ver Autoridad",
    de: "Behörde ansehen",
    ja: "当局を表示"
  },
  "Close Details": {
    ta: "விவரங்களை மூடு",
    hi: "विवरण बंद करें",
    es: "Cerrar Detalles",
    de: "Details schließen",
    ja: "詳細を閉じる"
  },
  "Report Details": {
    ta: "புகார் விவரங்கள்",
    hi: "रिपोर्ट विवरण",
    es: "Detalles del Reporte",
    de: "Berichtsdetails",
    ja: "報告の詳細"
  },
  "Report Description": {
    ta: "புகார் விளக்கம்",
    hi: "रिपोर्ट विवरण",
    es: "Descripción del Reporte",
    de: "Berichtsbeschreibung",
    ja: "報告の説明"
  },
  "Report Date": {
    ta: "புகார் தேதி",
    hi: "रिपोर्ट तिथि",
    es: "Fecha del Reporte",
    de: "Berichtsdatum",
    ja: "報告日"
  },
  "Report Title": {
    ta: "புகார் தலைப்பு",
    hi: "रिपोर्ट शीर्षक",
    es: "Título del Reporte",
    de: "Berichtstitel",
    ja: "報告タイトル"
  },
  "Report Progress": {
    ta: "புகார் முன்னேற்றம்",
    hi: "रिपोर्ट प्रगति",
    es: "Progreso del Reporte",
    de: "Berichtsfortschritt",
    ja: "報告の進捗"
  },
  "Report ID:": {
    ta: "புகார் எண்:",
    hi: "रिपोर्ट आईडी:",
    es: "ID de Reporte:",
    de: "Berichts-ID:",
    ja: "報告ID:"
  },
  "Reported by:": {
    ta: "புகாரளித்தவர்:",
    hi: "रिपोर्टकर्ता:",
    es: "Reportado por:",
    de: "Gemeldet von:",
    ja: "報告者:"
  },
  "Reported today at 11:20 AM": {
    ta: "இன்று காலை 11:20 மணிக்குப் புகாரளிக்கப்பட்டது",
    hi: "आज सुबह 11:20 बजे रिपोर्ट किया गया",
    es: "Reportado hoy a las 11:20 AM",
    de: "Heute um 11:20 Uhr gemeldet",
    ja: "本日 11:20 に報告"
  },
  "Submitted today at 11:20 AM": {
    ta: "இன்று காலை 11:20 மணிக்குச் சமர்ப்பிக்கப்பட்டது",
    hi: "आज सुबह 11:20 बजे सबमिट किया गया",
    es: "Enviado hoy a las 11:20 AM",
    de: "Heute um 11:20 Uhr eingereicht",
    ja: "本日 11:20 に提出"
  },
  "Submitted at": {
    ta: "சமர்ப்பிக்கப்பட்ட நேரம்",
    hi: "सबमिट समय",
    es: "Enviado a las",
    de: "Eingereicht um",
    ja: "提出日時"
  },
  "Submitted Photo": {
    ta: "சமர்ப்பித்த புகைப்படம்",
    hi: "सबमिट फ़ोटो",
    es: "Foto Enviada",
    de: "Eingereichtes Foto",
    ja: "提出された写真"
  },
  "Date Submitted": {
    ta: "சமர்ப்பித்த தேதி",
    hi: "सबमिट तिथि",
    es: "Fecha de Envío",
    de: "Einreichungsdatum",
    ja: "提出日"
  },
  "Date Resolved": {
    ta: "தீர்க்கப்பட்ட தேதி",
    hi: "समाधान तिथि",
    es: "Fecha de Resolución",
    de: "Lösungsdatum",
    ja: "解決日"
  },
  "Resolved & Closed": {
    ta: "தீர்க்கப்பட்டு மூடப்பட்டது",
    hi: "हल होकर बंद",
    es: "Resuelto y Cerrado",
    de: "Gelöst & Geschlossen",
    ja: "解決済み・完了"
  },
  "Resolved Reports": {
    ta: "தீர்க்கப்பட்ட புகார்கள்",
    hi: "हल की गई रिपोर्ट्स",
    es: "Reportes Resueltos",
    de: "Gelöste Berichte",
    ja: "解決済み報告"
  },
  "Resolution Status": {
    ta: "தீர்வு நிலை",
    hi: "समाधान स्थिति",
    es: "Estado de Resolución",
    de: "Lösungsstatus",
    ja: "解決ステータス"
  },
  "Response Time": {
    ta: "பதில் நேரம்",
    hi: "प्रतिक्रिया समय",
    es: "Tiempo de Respuesta",
    de: "Reaktionszeit",
    ja: "応答時間"
  },
  "Avg. Response Time": {
    ta: "சராசரி பதில் நேரம்",
    hi: "औसत प्रतिक्रिया समय",
    es: "Tiempo Promedio de Respuesta",
    de: "Ø Reaktionszeit",
    ja: "平均応答時間"
  },
  "Est. Fix Time": {
    ta: "மதிப்பிடப்பட்ட தீர்வு நேரம்",
    hi: "अनुमानित समाधान समय",
    es: "Tiempo Est. de Reparación",
    de: "Geschätzte Reparaturzeit",
    ja: "推定修繕時間"
  },
  "Total Time Taken": {
    ta: "எடுத்த மொத்த நேரம்",
    hi: "कुल लगा समय",
    es: "Tiempo Total",
    de: "Gesamtdauer",
    ja: "総所要時間"
  },
  "Within 2 hours": {
    ta: "2 மணி நேரத்திற்குள்",
    hi: "2 घंटे के भीतर",
    es: "En menos de 2 horas",
    de: "Innerhalb von 2 Std.",
    ja: "2時間以内"
  },
  "Within 2 hrs": {
    ta: "2 மணி நேரத்தில்",
    hi: "2 घंटे में",
    es: "En 2 h",
    de: "In 2 Std.",
    ja: "2時間以内"
  },
  "Within 48 hours": {
    ta: "48 மணி நேரத்திற்குள்",
    hi: "48 घंटे के भीतर",
    es: "En 48 horas",
    de: "Innerhalb von 48 Std.",
    ja: "48時間以内"
  },
  "Within 48 hrs": {
    ta: "48 மணி நேரத்தில்",
    hi: "48 घंटे में",
    es: "En 48 h",
    de: "In 48 Std.",
    ja: "48時間以内"
  },
  "Within 72 hours": {
    ta: "72 மணி நேரத்திற்குள்",
    hi: "72 घंटे के भीतर",
    es: "En 72 horas",
    de: "Innerhalb von 72 Std.",
    ja: "72時間以内"
  },
  "Within 72 hrs": {
    ta: "72 மணி நேரத்தில்",
    hi: "72 घंटे में",
    es: "En 72 h",
    de: "In 72 Std.",
    ja: "72時間以内"
  },
  "Current Status": {
    ta: "தற்போதைய நிலை",
    hi: "वर्तमान स्थिति",
    es: "Estado Actual",
    de: "Aktueller Status",
    ja: "現在の状況"
  },
  "Status Timeline": {
    ta: "நிலை காலவரிசை",
    hi: "स्थिति समयरेखा",
    es: "Cronología de Estado",
    de: "Status-Zeitachse",
    ja: "ステータス履歴"
  },
  "Complaint Received": {
    ta: "புகார் பெறப்பட்டது",
    hi: "शिकायत प्राप्त हुई",
    es: "Queja Recibida",
    de: "Beschwerde eingegangen",
    ja: "苦情受付"
  },
  "Officer Review": {
    ta: "அதிகாரி ஆய்வு",
    hi: "अधिकारी समीक्षा",
    es: "Revisión de Oficial",
    de: "Prüfung durch Beamten",
    ja: "担当者確認"
  },
  "Officer Reviewed": {
    ta: "அதிகாரி ஆய்வு செய்தார்",
    hi: "अधिकारी ने समीक्षा की",
    es: "Revisado por Oficial",
    de: "Vom Beamten geprüft",
    ja: "担当者確認済み"
  },
  "Officer Reviewing": {
    ta: "அதிகாரி ஆய்வு செய்கிறார்",
    hi: "अधिकारी समीक्षा कर रहे हैं",
    es: "Oficial Revisando",
    de: "Wird geprüft",
    ja: "担当者確認中"
  },
  "Under Review": {
    ta: "ஆய்வில் உள்ளது",
    hi: "समीक्षाधीन",
    es: "En Revisión",
    de: "In Prüfung",
    ja: "確認中"
  },
  "Under Verification": {
    ta: "சரிபார்ப்பில் உள்ளது",
    hi: "सत्यापन के अधीन",
    es: "En Verificación",
    de: "In Verifizierung",
    ja: "検証中"
  },
  "Team Dispatched": {
    ta: "குழு அனுப்பப்பட்டது",
    hi: "टीम भेजी गई",
    es: "Equipo Enviado",
    de: "Team entsandt",
    ja: "作業班派遣"
  },
  "Crew Dispatched": {
    ta: "பராமரிப்புக் குழு அனுப்பப்பட்டது",
    hi: "मरम्मत दल भेजा गया",
    es: "Cuadrilla Enviada",
    de: "Einsatzteam entsandt",
    ja: "作業班派遣済み"
  },
  "Repair crew sent": {
    ta: "பழுதுபார்ப்புக் குழு அனுப்பப்பட்டது",
    hi: "मरम्मत दल भेजा गया",
    es: "Equipo de reparación enviado",
    de: "Reparaturteam gesendet",
    ja: "修理班を派遣しました"
  },
  "Repair in progress": {
    ta: "பழுதுபார்ப்பு நடந்து வருகிறது",
    hi: "मरम्मत कार्य प्रगति पर है",
    es: "Reparación en curso",
    de: "Reparatur läuft",
    ja: "修繕作業中"
  },
  "Road Fixed": {
    ta: "சாலை சரிசெய்யப்பட்டது",
    hi: "सड़क ठीक हो गई",
    es: "Vía Reparada",
    de: "Straße repariert",
    ja: "道路修繕完了"
  },
  "Road Fixed & Closed": {
    ta: "சாலை சரிசெய்யப்பட்டு மூடப்பட்டது",
    hi: "सड़क ठीक और बंद",
    es: "Vía Reparada y Cerrada",
    de: "Straße repariert & abgeschlossen",
    ja: "修繕完了・クローズ"
  },
  "Your road has been fixed!": {
    ta: "உங்கள் சாலை சரிசெய்யப்பட்டது!",
    hi: "आपकी सड़क ठीक हो गई है!",
    es: "¡Su vía ha sido reparada!",
    de: "Ihre Straße wurde repariert!",
    ja: "道路の修繕が完了しました！"
  },
  "How is the road now?": {
    ta: "சாலை இப்போது எப்படி உள்ளது?",
    hi: "अब सड़क कैसी है?",
    es: "¿Cómo está la vía ahora?",
    de: "Wie ist die Straße jetzt?",
    ja: "現在の道路状況はどうですか？"
  },
  "Spot the Problem": {
    ta: "பிரச்சனையைக் கண்டறிக",
    hi: "समस्या पहचानें",
    es: "Detecte el Problema",
    de: "Problem erkennen",
    ja: "問題を特定"
  },
  "Describe It": {
    ta: "விவரிக்கவும்",
    hi: "विवरण दें",
    es: "Descríbalo",
    de: "Beschreiben",
    ja: "説明を入力"
  },
  "Submit a new road issue": {
    ta: "புதிய சாலைப் பிரச்சனையைச் சமர்ப்பிக்கவும்",
    hi: "नई सड़क समस्या दर्ज करें",
    es: "Enviar un nuevo problema vial",
    de: "Neues Straßenproblem melden",
    ja: "新しい道路問題を提出"
  },
  "Attached Photo Evidence": {
    ta: "இணைக்கப்பட்ட புகைப்பட ஆதாரம்",
    hi: "संलग्न फ़ोटो प्रमाण",
    es: "Evidencia Fotográfica Adjunta",
    de: "Angehängter Fotonachweis",
    ja: "添付された写真証拠"
  },
  "No photo attached": {
    ta: "புகைப்படம் இணைக்கப்படவில்லை",
    hi: "कोई फ़ोटो संलग्न नहीं",
    es: "Sin foto adjunta",
    de: "Kein Foto angehängt",
    ja: "写真未添付"
  },
  "No photo was submitted": {
    ta: "புகைப்படம் சமர்ப்பிக்கப்படவில்லை",
    hi: "कोई फ़ोटो सबमिट नहीं की गई",
    es: "No se envió foto",
    de: "Kein Foto eingereicht",
    ja: "写真は提出されませんでした"
  },
  "No voice note": {
    ta: "குரல் குறிப்பு இல்லை",
    hi: "कोई वॉयस नोट नहीं",
    es: "Sin nota de voz",
    de: "Keine Sprachnotiz",
    ja: "音声メモなし"
  },
  "No written description": {
    ta: "எழுத்து விளக்கம் இல்லை",
    hi: "कोई लिखित विवरण नहीं",
    es: "Sin descripción escrita",
    de: "Keine schriftliche Beschreibung",
    ja: "文字による説明なし"
  },
  "No Image": {
    ta: "படம் இல்லை",
    hi: "कोई छवि नहीं",
    es: "Sin Imagen",
    de: "Kein Bild",
    ja: "画像なし"
  },
  "Good": {
    ta: "நல்லது",
    hi: "अच्छा",
    es: "Bueno",
    de: "Gut",
    ja: "良好"
  },
  "Fair": {
    ta: "சுமாரானது",
    hi: "ठीक-ठाक",
    es: "Regular",
    de: "Befriedigend",
    ja: "普通"
  },
  "Poor": {
    ta: "மோசம்",
    hi: "खराब",
    es: "Malo",
    de: "Schlecht",
    ja: "不良"
  },
  "Critical": {
    ta: "ஆபத்தானது",
    hi: "गंभीर",
    es: "Crítico",
    de: "Kritisch",
    ja: "重大"
  },
  "Optimal": {
    ta: "சிறப்பானது",
    hi: "सर्वोत्तम",
    es: "Óptimo",
    de: "Optimal",
    ja: "最適"
  },
  "Improved": {
    ta: "மேம்பட்டுள்ளது",
    hi: "बेहतर हुआ",
    es: "Mejorado",
    de: "Verbessert",
    ja: "改善済み"
  },
  "Pending Assignment": {
    ta: "ஒதுக்கீடு நிலுவையில்",
    hi: "आवंटन लंबित",
    es: "Asignación Pendiente",
    de: "Zuweisung ausstehend",
    ja: "割り当て待ち"
  },
  "Not Assigned Yet": {
    ta: "இன்னும் ஒதுக்கப்படவில்லை",
    hi: "अभी आवंटित नहीं",
    es: "Aún sin asignar",
    de: "Noch nicht zugewiesen",
    ja: "未割り当て"
  },
  "Not yet assigned": {
    ta: "இன்னும் ஒதுக்கப்படவில்லை",
    hi: "अभी तक आवंटित नहीं",
    es: "Aún no asignado",
    de: "Noch nicht zugewiesen",
    ja: "まだ割り当てられていません"
  },
  "Not Recorded": {
    ta: "பதிவு செய்யப்படவில்லை",
    hi: "दर्ज नहीं",
    es: "No Registrado",
    de: "Nicht erfasst",
    ja: "未記録"
  },
  "Needs Assignment": {
    ta: "ஒதுக்கீடு தேவை",
    hi: "आवंटन आवश्यक",
    es: "Requiere Asignación",
    de: "Zuweisung erforderlich",
    ja: "割り当てが必要"
  },
  "Needs Attention": {
    ta: "கவனம் தேவை",
    hi: "ध्यान आवश्यक",
    es: "Requiere Atención",
    de: "Erfordert Aufmerksamkeit",
    ja: "要注意"
  },
  "Needs your review": {
    ta: "உங்கள் ஆய்வு தேவை",
    hi: "आपकी समीक्षा आवश्यक है",
    es: "Requiere su revisión",
    de: "Erfordert Ihre Prüfung",
    ja: "確認が必要です"
  },
  "Action Needed": {
    ta: "நடவடிக்கை தேவை",
    hi: "कार्रवाई आवश्यक",
    es: "Acción Requerida",
    de: "Aktion erforderlich",
    ja: "対応が必要"
  },
  "Queued": {
    ta: "வரிசையில் உள்ளது",
    hi: "कतार में",
    es: "En Cola",
    de: "In Warteschlange",
    ja: "待機中"
  },
  "Scheduled": {
    ta: "திட்டமிடப்பட்டது",
    hi: "निर्धारित",
    es: "Programado",
    de: "Geplant",
    ja: "予定済み"
  },
  "Managing": {
    ta: "நிர்வகிக்கப்படுகிறது",
    hi: "प्रबंधन",
    es: "Gestionando",
    de: "Verwaltet",
    ja: "管理中"
  },
  "Connected": {
    ta: "இணைக்கப்பட்டது",
    hi: "जुड़ा हुआ",
    es: "Conectado",
    de: "Verbunden",
    ja: "接続済み"
  },
  "Connect": {
    ta: "இணைக்கவும்",
    hi: "जोड़ें",
    es: "Conectar",
    de: "Verbinden",
    ja: "接続"
  },
  "+ Connect Authority": {
    ta: "+ அதிகாரியை இணைக்கவும்",
    hi: "+ अधिकारी जोड़ें",
    es: "+ Conectar Autoridad",
    de: "+ Behörde verbinden",
    ja: "+ 当局を連携"
  },
  "Need Help?": {
    ta: "உதவி தேவையா?",
    hi: "मदद चाहिए?",
    es: "¿Necesita ayuda?",
    de: "Brauchen Sie Hilfe?",
    ja: "ヘルプが必要ですか？"
  },
  "Emergency": {
    ta: "அவசர உதவி",
    hi: "आपातकालीन",
    es: "Emergencia",
    de: "Notfall",
    ja: "緊急"
  },
  "🕳️ Pothole": {
    ta: "🕳️ சாலைக் குழி",
    hi: "🕳️ गड्ढा",
    es: "🕳️ Bache",
    de: "🕳️ Schlagloch",
    ja: "🕳️ ポットホール"
  },
  "🕳️ Potholes": {
    ta: "🕳️ சாலைக் குழிகள்",
    hi: "🕳️ गड्ढे",
    es: "🕳️ Baches",
    de: "🕳️ Schlaglöcher",
    ja: "🕳️ ポットホール"
  },
  "🏗️ Road Cracks": {
    ta: "🏗️ சாலை விரிசல்கள்",
    hi: "🏗️ सड़क की दरारें",
    es: "🏗️ Grietas en la vía",
    de: "🏗️ Straßenrisse",
    ja: "🏗️ 路面のひび割れ"
  },
  "💧 Waterlogging": {
    ta: "💧 நீர் தேக்கம்",
    hi: "💧 जलभराव",
    es: "💧 Inundación",
    de: "💧 Staunässe",
    ja: "💧 冠水"
  },
  "💡 Broken Streetlight": {
    ta: "💡 உடைந்த தெருவிளக்கு",
    hi: "💡 टूटी स्ट्रीट लाइट",
    es: "💡 Farola dañada",
    de: "💡 Defekte Straßenlaterne",
    ja: "💡 街灯の故障"
  },
  "🚦 Signal Failure": {
    ta: "🚦 சிக்னல் கோளாறு",
    hi: "🚦 सिग्नल विफलता",
    es: "🚦 Falla de semáforo",
    de: "🚦 Ampelausfall",
    ja: "🚦 信号故障"
  },
  "🚧 Road Blockage": {
    ta: "🚧 சாலைத் தடை",
    hi: "🚧 सड़क अवरोध",
    es: "🚧 Bloqueo vial",
    de: "🚧 Straßensperrung",
    ja: "🚧 通行止め・障害"
  },
  "🚫 Illegal Parking": {
    ta: "🚫 சட்டவிரோத நிறுத்தம்",
    hi: "🚫 अवैध पार्किंग",
    es: "🚫 Estacionamiento ilegal",
    de: "🚫 Falschparken",
    ja: "🚫 違法駐車"
  },
  "🛑 Road Diversion": {
    ta: "🛑 சாலைத் திருப்பம்",
    hi: "🛑 सड़क मार्ग परिवर्तन",
    es: "🛑 Desvío vial",
    de: "🛑 Umleitung",
    ja: "🛑 迂回"
  },
  "🛡️ Damaged Guardrail": {
    ta: "🛡️ சேதமடைந்த தடுப்பு",
    hi: "🛡️ क्षतिग्रस्त रेलिंग",
    es: "🛡️ Barandilla dañada",
    de: "🛡️ Beschädigte Leitplanke",
    ja: "🛡️ ガードレール損傷"
  },
  "🏚️ Bus Stop Damage": {
    ta: "🏚️ பேருந்து நிறுத்த சேதம்",
    hi: "🏚️ बस स्टॉप क्षति",
    es: "🏚️ Daño en parada de bus",
    de: "🏚️ Haltestellenschaden",
    ja: "🏚️ バス停の損傷"
  },
  "🚌 Bus Route Issues": {
    ta: "🚌 பேருந்து வழித்தட சிக்கல்",
    hi: "🚌 बस मार्ग समस्या",
    es: "🚌 Problemas de ruta de bus",
    de: "🚌 Buslinienprobleme",
    ja: "🚌 バス路線の問題"
  },
  "🚕 Auto-stand Problem": {
    ta: "🚕 ஆட்டோ நிறுத்த சிக்கல்",
    hi: "🚕 ऑटो स्टैंड समस्या",
    es: "🚕 Problema en parada de taxi",
    de: "🚕 Taxistand-Problem",
    ja: "🚕 オート乗り場の問題"
  },
  "🚗 Traffic Congestion": {
    ta: "🚗 போக்குவரத்து நெரிசல்",
    hi: "🚗 यातायात भीड़",
    es: "🚗 Congestión vehicular",
    de: "🚗 Verkehrsstau",
    ja: "🚗 交通渋滞"
  },
  "⚠️ Accident Hotspot": {
    ta: "⚠️ விபத்துப் பகுதி",
    hi: "⚠️ दुर्घटना संभावित क्षेत्र",
    es: "⚠️ Punto crítico de accidentes",
    de: "⚠️ Unfallschwerpunkt",
    ja: "⚠️ 事故多発地点"
  },
  "♿ Accessibility Issue": {
    ta: "♿ அணுகல் பிரச்சனை",
    hi: "♿ सुगम्यता समस्या",
    es: "♿ Problema de accesibilidad",
    de: "♿ Barrierefreiheitsproblem",
    ja: "♿ バリアフリーの問題"
  },
  "🛤️ Rail Crossing Risk": {
    ta: "🛤️ ரயில்வே கேட் ஆபத்து",
    hi: "🛤️ रेल क्रॉसिंग जोखिम",
    es: "🛤️ Riesgo en cruce ferroviario",
    de: "🛤️ Bahnübergangsrisiko",
    ja: "🛤️ 踏切の危険"
  },
  "🔴 High Priority": {
    ta: "🔴 அதிக முன்னுரிமை",
    hi: "🔴 उच्च प्राथमिकता",
    es: "🔴 Alta Prioridad",
    de: "🔴 Hohe Priorität",
    ja: "🔴 高優先度"
  },
  "🔴 High Urgency": {
    ta: "🔴 மிக அவசரம்",
    hi: "🔴 अत्यधिक तात्कालिक",
    es: "🔴 Alta Urgencia",
    de: "🔴 Hohe Dringlichkeit",
    ja: "🔴 高い緊急性"
  },
  "🟡 Medium": {
    ta: "🟡 நடுத்தரம்",
    hi: "🟡 मध्यम",
    es: "🟡 Medio",
    de: "🟡 Mittel",
    ja: "🟡 中"
  },
  "Maintenance & Reinspection": {
    ta: "பராமரிப்பு & மறுஆய்வு",
    hi: "रखरखाव और पुनः निरीक्षण",
    es: "Mantenimiento y Reinspección",
    de: "Wartung & Nachprüfung",
    ja: "保守・再検査"
  },
  "Maintenance Active": {
    ta: "பராமரிப்பு செயலில்",
    hi: "रखरखाव सक्रिय",
    es: "Mantenimiento Activo",
    de: "Wartung aktiv",
    ja: "保守作業中"
  },
  "Maintenance Completed": {
    ta: "பராமரிப்பு முடிந்தது",
    hi: "रखरखाव पूर्ण",
    es: "Mantenimiento Completado",
    de: "Wartung abgeschlossen",
    ja: "保守完了"
  },
  "Maintenance Description / Work Log": {
    ta: "பராமரிப்பு விளக்கம் / பணிப் பதிவு",
    hi: "रखरखाव विवरण / कार्य लॉग",
    es: "Descripción de Mantenimiento / Bitácora",
    de: "Wartungsbeschreibung / Arbeitsprotokoll",
    ja: "保守内容／作業記録"
  },
  "Maintenance Status": {
    ta: "பராமரிப்பு நிலை",
    hi: "रखरखाव स्थिति",
    es: "Estado de Mantenimiento",
    de: "Wartungsstatus",
    ja: "保守ステータス"
  },
  "Maintenance Update": {
    ta: "பராமரிப்பு புதுப்பிப்பு",
    hi: "रखरखाव अपडेट",
    es: "Actualización de Mantenimiento",
    de: "Wartungsupdate",
    ja: "保守更新"
  },
  "Reinspection Required": {
    ta: "மறுஆய்வு தேவை",
    hi: "पुनः निरीक्षण आवश्यक",
    es: "Reinspección Requerida",
    de: "Nachprüfung erforderlich",
    ja: "再検査が必要"
  },
  "Reinspection Remarks": {
    ta: "மறுஆய்வுக் குறிப்புகள்",
    hi: "पुनः निरीक्षण टिप्पणी",
    es: "Observaciones de Reinspección",
    de: "Bemerkungen zur Nachprüfung",
    ja: "再検査コメント"
  },
  "Any comments about the repair? (Optional)": {
    ta: "சீரமைப்பு குறித்த கருத்துகள் ஏதேனும் உள்ளதா? (விருப்பம்)",
    hi: "मरम्मत के बारे में कोई टिप्पणी? (वैकल्पिक)",
    es: "¿Algún comentario sobre la reparación? (Opcional)",
    de: "Kommentare zur Reparatur? (Optional)",
    ja: "修繕に関するコメント（任意）"
  },
  "Detailed notes will display here.": {
    ta: "விரிவான குறிப்புகள் இங்கே காண்பிக்கப்படும்.",
    hi: "विस्तृत नोट्स यहां दिखाई देंगे।",
    es: "Las notas detalladas se mostrarán aquí.",
    de: "Detaillierte Notizen werden hier angezeigt.",
    ja: "詳細なメモがここに表示されます。"
  },
  "Latest Update from Authority": {
    ta: "அதிகாரியிடமிருந்து சமீபத்திய தகவல்",
    hi: "अधिकारी से नवीनतम अपडेट",
    es: "Última Actualización de la Autoridad",
    de: "Neuestes Behörden-Update",
    ja: "当局からの最新情報"
  },
  "Assigned Department": {
    ta: "ஒதுக்கப்பட்ட துறை",
    hi: "आवंटित विभाग",
    es: "Departamento Asignado",
    de: "Zugewiesene Abteilung",
    ja: "担当部署"
  },
  "Assigned to:": {
    ta: "ஒதுக்கப்பட்டது:",
    hi: "आवंटित:",
    es: "Asignado a:",
    de: "Zugewiesen an:",
    ja: "担当者:"
  },
  "Assigned to you": {
    ta: "உங்களுக்கு ஒதுக்கப்பட்டது",
    hi: "आपको आवंटित",
    es: "Asignado a usted",
    de: "Ihnen zugewiesen",
    ja: "あなたに割り当て"
  },
  "Handled By": {
    ta: "கையாள்பவர்",
    hi: "द्वारा संचालित",
    es: "Atendido por",
    de: "Bearbeitet von",
    ja: "対応担当"
  },
  "Hello Officer J. Miller — here are your assigned road complaints": {
    ta: "வணக்கம் அதிகாரி J. மில்லர் — உங்களுக்கு ஒதுக்கப்பட்ட சாலைப் புகார்கள் இங்கே",
    hi: "नमस्ते अधिकारी J. मिलर — आपकी आवंटित सड़क शिकायतें यहां हैं",
    es: "Hola Oficial J. Miller — aquí están sus quejas viales asignadas",
    de: "Hallo Beamter J. Miller – hier sind Ihre zugewiesenen Straßenmeldungen",
    ja: "J. ミラー担当者様 — 割り当てられた道路苦情一覧"
  },
  "Complaints assigned to you": {
    ta: "உங்களுக்கு ஒதுக்கப்பட்ட புகார்கள்",
    hi: "आपको आवंटित शिकायतें",
    es: "Quejas asignadas a usted",
    de: "Ihnen zugewiesene Beschwerden",
    ja: "割り当てられた苦情"
  },
  "Review complaints and assign them to the right repair team": {
    ta: "புகார்களை ஆய்வு செய்து சரியான பழுதுபார்ப்புக் குழுவிற்கு ஒதுக்கவும்",
    hi: "शिकायतों की समीक्षा करें और उन्हें सही मरम्मत टीम को सौंपें",
    es: "Revise las quejas y asígnelas al equipo de reparación adecuado",
    de: "Prüfen Sie Beschwerden und weisen Sie sie dem richtigen Team zu",
    ja: "報告を確認し、適切な修理チームへ割り当ててください"
  },
  "Review & remove false or spam complaints before they reach authorities": {
    ta: "அதிகாரிகளை அடையும் முன் தவறான அல்லது ஸ்பேம் புகார்களை நீக்கவும்",
    hi: "अधिकारियों तक पहुंचने से पहले गलत या स्पैम शिकायतों की समीक्षा करें और हटाएं",
    es: "Revise y elimine quejas falsas o spam antes de enviarlas a las autoridades",
    de: "Prüfen und entfernen Sie falsche oder Spam-Meldungen vor der Weiterleitung",
    ja: "当局に届く前に虚偽やスパムの報告を確認・削除します"
  },
  "Once the repair crew finishes, fill this form to officially close the complaint": {
    ta: "பழுதுபார்ப்புக் குழு முடித்ததும், புகாரை அதிகாரப்பூர்வமாக மூட இந்தப் படிவத்தை நிரப்பவும்",
    hi: "मरम्मत दल का काम पूरा होने पर शिकायत बंद करने के लिए यह फ़ॉर्म भरें",
    es: "Cuando la cuadrilla termine, complete este formulario para cerrar la queja",
    de: "Sobald das Team fertig ist, füllen Sie dieses Formular zum Abschluss aus",
    ja: "修理班の作業完了後、このフォームに記入して案件を完了してください"
  },
  "Every action you take here is automatically shown to the person who filed this complaint in real-time": {
    ta: "நீங்கள் இங்கே எடுக்கும் ஒவ்வொரு நடவடிக்கையும் புகாரளித்தவருக்கு உடனடியாகக் காட்டப்படும்",
    hi: "यहां की जाने वाली प्रत्येक कार्रवाई शिकायतकर्ता को वास्तविक समय में दिखाई देती है",
    es: "Cada acción que tome aquí se muestra en tiempo real al ciudadano que reportó",
    de: "Jede Maßnahme hier wird dem Melder automatisch in Echtzeit angezeigt",
    ja: "ここで行う操作はすべて報告者にリアルタイムで反映されます"
  },
  "Authority / Department Name": {
    ta: "அதிகாரி / துறை பெயர்",
    hi: "अधिकारी / विभाग का नाम",
    es: "Nombre de Autoridad / Departamento",
    de: "Name der Behörde / Abteilung",
    ja: "当局／部署名"
  },
  "Jurisdiction / Region": {
    ta: "எல்லை / மண்டலம்",
    hi: "अधिकार क्षेत्र / प्रदेश",
    es: "Jurisdicción / Región",
    de: "Zuständigkeit / Region",
    ja: "管轄／地域"
  },
  "Contact Email / Phone": {
    ta: "தொடர்பு மின்னஞ்சல் / தொலைபேசி",
    hi: "संपर्क ईमेल / फ़ोन",
    es: "Correo / Teléfono de Contacto",
    de: "Kontakt-E-Mail / Telefon",
    ja: "連絡先メール／電話"
  },
  "General Profile": {
    ta: "பொது சுயவிவரம்",
    hi: "सामान्य प्रोफ़ाइल",
    es: "Perfil General",
    de: "Allgemeines Profil",
    ja: "基本プロフィール"
  },
  "Member since September 2024": {
    ta: "செப்டம்பர் 2024 முதல் உறுப்பினர்",
    hi: "सितंबर 2024 से सदस्य",
    es: "Miembro desde septiembre de 2024",
    de: "Mitglied seit September 2024",
    ja: "2024年9月から利用"
  },
  "OTP-verified civic member": {
    ta: "OTP-சரிபார்க்கப்பட்ட குடிமகன் உறுப்பினர்",
    hi: "OTP-सत्यापित नागरिक सदस्य",
    es: "Miembro ciudadano verificado por OTP",
    de: "OTP-verifiziertes Mitglied",
    ja: "OTP認証済み市民メンバー"
  },
  "Filed your first road issue": {
    ta: "உங்கள் முதல் சாலைப் பிரச்சனையைப் புகாரளித்தீர்கள்",
    hi: "अपनी पहली सड़क समस्या दर्ज की",
    es: "Reportó su primer problema vial",
    de: "Erstes Straßenproblem gemeldet",
    ja: "最初の道路問題を報告しました"
  },
  "1 report resolved by crew": {
    ta: "1 புகார் குழுவால் தீர்க்கப்பட்டது",
    hi: "टीम द्वारा 1 रिपोर्ट हल हुई",
    es: "1 reporte resuelto por la cuadrilla",
    de: "1 Bericht vom Team gelöst",
    ja: "作業班により1件解決"
  },
  "Ends your current session securely. You can log back in anytime with OTP.": {
    ta: "உங்கள் தற்போதைய அமர்வைப் பாதுகாப்பாக முடிக்கும். எப்போது வேண்டுமானாலும் OTP மூலம் மீண்டும் உள்நுழையலாம்.",
    hi: "आपका वर्तमान सत्र सुरक्षित रूप से समाप्त करता है। आप कभी भी ओटीपी से पुनः लॉगिन कर सकते हैं।",
    es: "Cierra su sesión actual de forma segura. Puede volver a entrar cuando quiera con OTP.",
    de: "Beendet Ihre Sitzung sicher. Sie können sich jederzeit per OTP wieder anmelden.",
    ja: "現在のセッションを安全に終了します。いつでもOTPで再ログインできます。"
  },
  "Re-verification needed if number changes.": {
    ta: "எண் மாறினால் மறுசரிபார்ப்பு தேவைப்படும்.",
    hi: "नंबर बदलने पर पुनः सत्यापन आवश्यक होगा।",
    es: "Se requiere reverificación si cambia el número.",
    de: "Bei Nummernänderung erneute Verifizierung nötig.",
    ja: "番号変更時は再認証が必要です。"
  },
  "Weekly closure reports": {
    ta: "வாராந்திர தீர்வு அறிக்கைகள்",
    hi: "साप्ताहिक समापन रिपोर्ट",
    es: "Reportes semanales de cierre",
    de: "Wöchentliche Abschlussberichte",
    ja: "週次完了レポート"
  },
  "When status changes": {
    ta: "நிலை மாறும்போது",
    hi: "स्थिति बदलने पर",
    es: "Cuando cambia el estado",
    de: "Bei Statusänderung",
    ja: "ステータス変更時"
  },
  "Live Tracking ON": {
    ta: "நேரலை கண்காணிப்பு இயக்கத்தில்",
    hi: "लाइव ट्रैकिंग चालू",
    es: "Rastreo en Vivo ACTIVO",
    de: "Live-Verfolgung AN",
    ja: "ライブ追跡オン"
  },
  "Auto-routing is ON.": {
    ta: "தானியங்கி வழித்தடம் இயக்கத்தில் உள்ளது.",
    hi: "ऑटो-रूटिंग चालू है।",
    es: "El enrutamiento automático está ACTIVO.",
    de: "Automatisches Routing ist EIN.",
    ja: "自動ルーティングがオンです。"
  },
  "Auto-routing is enabled.": {
    ta: "தானியங்கி வழித்தடம் இயக்கப்பட்டுள்ளது.",
    hi: "ऑटो-रूटिंग सक्षम है।",
    es: "El enrutamiento automático está habilitado.",
    de: "Automatisches Routing ist aktiviert.",
    ja: "自動ルーティングが有効です。"
  },
  "Blocked / Warned Users": {
    ta: "தடுக்கப்பட்ட / எச்சரிக்கப்பட்ட பயனர்கள்",
    hi: "ब्लॉक / चेतावनी प्राप्त उपयोगकर्ता",
    es: "Usuarios Bloqueados / Advertidos",
    de: "Gesperrte / Verwarnte Benutzer",
    ja: "ブロック／警告済みユーザー"
  },
  "Administration": {
    ta: "நிர்வாகம்",
    hi: "प्रशासन",
    es: "Administración",
    de: "Verwaltung",
    ja: "管理"
  },
  "Admin Reviews": {
    ta: "நிர்வாகி ஆய்வுகள்",
    hi: "एडमिन समीक्षाएं",
    es: "Revisiones de Admin",
    de: "Admin-Prüfungen",
    ja: "管理者レビュー"
  },
  "Administrative Scope Notice": {
    ta: "நிர்வாக வரம்பு அறிவிப்பு",
    hi: "प्रशासनिक कार्यक्षेत्र सूचना",
    es: "Aviso de Alcance Administrativo",
    de: "Hinweis zum Verwaltungsbereich",
    ja: "管理権限に関する通知"
  },
  "Admin Scope: Master view across all municipal jurisdictions. Authorize connected authorities, route unassigned road reports, and monitor end-to-end civic resolution workflows. Field verification and maintenance actions are reserved for assigned authorities.": {
    ta: "நிர்வாக வரம்பு: அனைத்து நகராட்சி பகுதிகளுக்குமான முதன்மைப் பார்வை. இணைக்கப்பட்ட அதிகாரிகளை அங்கீகரித்து, ஒதுக்கப்படாத புகார்களை வழிநடத்தி, தீர்வு செயல்முறைகளைக் கண்காணிக்கவும்.",
    hi: "एडमिन कार्यक्षेत्र: सभी नगरपालिका क्षेत्रों का मास्टर व्यू। जुड़े अधिकारियों को अधिकृत करें और अनअसाइन रिपोर्ट्स को सही विभाग में भेजें।",
    es: "Alcance de Admin: vista maestra de todas las jurisdicciones municipales. Autorice entidades y asigne reportes.",
    de: "Admin-Bereich: Gesamtübersicht aller kommunalen Zuständigkeiten. Behörden autorisieren und Meldungen zuweisen.",
    ja: "管理者範囲：全自治体管轄のマスタービュー。連携当局の承認と未割り当て報告の振り分けを行います。"
  },
  "System Administration & Municipal Authority Routing Center": {
    ta: "அமைப்பு நிர்வாகம் மற்றும் நகராட்சி அதிகாரி வழிசெலுத்தல் மையம்",
    hi: "सिस्टम प्रशासन और नगरपालिका प्राधिकरण रूटिंग केंद्र",
    es: "Administración del Sistema y Centro de Enrutamiento Municipal",
    de: "Systemverwaltung & kommunale Behörden-Leitstelle",
    ja: "システム管理＆自治体当局ルーティングセンター"
  },
  "Authority Operations": {
    ta: "அதிகாரி செயல்பாடுகள்",
    hi: "अधिकारी संचालन",
    es: "Operaciones de Autoridad",
    de: "Behördenbetrieb",
    ja: "当局オペレーション"
  },
  "Authority connected successfully!": {
    ta: "அதிகாரி வெற்றிகரமாக இணைக்கப்பட்டார்!",
    hi: "अधिकारी सफलतापूर्वक जुड़ गया!",
    es: "¡Autoridad conectada con éxito!",
    de: "Behörde erfolgreich verbunden!",
    ja: "管轄機関を正常に連携しました！"
  },
  "Active Queue": {
    ta: "செயலில் உள்ள வரிசை",
    hi: "सक्रिय कतार",
    es: "Cola Activa",
    de: "Aktive Warteschlange",
    ja: "アクティブキュー"
  },
  "Active Record": {
    ta: "செயலில் உள்ள பதிவு",
    hi: "सक्रिय रिकॉर्ड",
    es: "Registro Activo",
    de: "Aktiver Datensatz",
    ja: "有効な記録"
  },
  "Active Snapshot": {
    ta: "தற்போதைய நிலை",
    hi: "सक्रिय स्नैपशॉट",
    es: "Instantánea Activa",
    de: "Aktueller Stand",
    ja: "現在のスナップショット"
  },
  "Asphalt Breakage": {
    ta: "தார் சாலை உடைப்பு",
    hi: "डामर टूटना",
    es: "Rotura de Asfalto",
    de: "Asphaltbruch",
    ja: "アスファルト破損"
  },
  "Asphalt breakage in right lane — high vehicle damage risk": {
    ta: "வலது பாதையில் தார் சாலை உடைப்பு — வாகனங்களுக்கு அதிக சேத ஆபத்து",
    hi: "दाईं लेन में डामर टूटा है — वाहन क्षति का उच्च जोखिम",
    es: "Rotura de asfalto en el carril derecho — alto riesgo para vehículos",
    de: "Asphaltschaden auf der rechten Spur – hohes Fahrzeugschadensrisiko",
    ja: "右車線のアスファルト破損 — 車両損傷のリスク高"
  },
  "Audit Verified": {
    ta: "தணிக்கை சரிபார்க்கப்பட்டது",
    hi: "ऑडिट सत्यापित",
    es: "Auditoría Verificada",
    de: "Prüfung bestätigt",
    ja: "監査検証済み"
  },
  "Authenticated civic engineering boards with dispatch authorizations": {
    ta: "பணி ஆணை அதிகாரம் பெற்ற நகராட்சி பொறியியல் வாரியங்கள்",
    hi: "डिस्पैच अधिकार वाले प्रमाणित नागरिक इंजीनियरिंग बोर्ड",
    es: "Juntas de ingeniería municipal autenticadas con autorización de despacho",
    de: "Authentifizierte kommunale Ingenieursstellen mit Einsatzbefugnis",
    ja: "派遣権限を持つ認証済み自治体土木委員会"
  },
  "Automated Severity Triaged": {
    ta: "தானியங்கி தீவிர வகைப்படுத்தல்",
    hi: "स्वचालित गंभीरता वर्गीकरण",
    es: "Severidad Clasificada Automáticamente",
    de: "Schweregrad automatisch eingestuft",
    ja: "自動深刻度トリアージ済み"
  },
  "Awaiting officer dispatch": {
    ta: "அதிகாரி அனுப்புதலுக்காகக் காத்திருக்கிறது",
    hi: "अधिकारी द्वारा डिस्पैच की प्रतीक्षा",
    es: "Esperando despacho del oficial",
    de: "Wartet auf Entsendung durch Beamten",
    ja: "担当者の手配待ち"
  },
  "Completion Date & Time": {
    ta: "முடிந்த தேதி & நேரம்",
    hi: "समापन तिथि और समय",
    es: "Fecha y Hora de Finalización",
    de: "Abschlussdatum & -zeit",
    ja: "完了日時"
  },
  "Computed composite score indicating real-time pavement condition": {
    ta: "தற்போதைய சாலை மேற்பரப்பு நிலையைக் காட்டும் கூட்டு மதிப்பெண்",
    hi: "वास्तविक समय में सड़क की स्थिति दिखाने वाला समग्र स्कोर",
    es: "Puntuación compuesta que indica el estado real del pavimento",
    de: "Berechneter Gesamtwert für den aktuellen Fahrbahnzustand",
    ja: "リアルタイムの路面状態を示す総合スコア"
  },
  "Confirmed by municipality on": {
    ta: "நகராட்சியால் உறுதிப்படுத்தப்பட்ட தேதி:",
    hi: "नगरपालिका द्वारा पुष्टि तिथि:",
    es: "Confirmado por el municipio el",
    de: "Von der Gemeinde bestätigt am",
    ja: "自治体確認日:"
  },
  "Confirmed by you (Officer J. Miller) — Today at 11:25 AM": {
    ta: "உங்களால் உறுதிப்படுத்தப்பட்டது (அதிகாரி J. மில்லர்) — இன்று காலை 11:25",
    hi: "आपके द्वारा पुष्टि (अधिकारी J. मिलर) — आज सुबह 11:25",
    es: "Confirmado por usted (Oficial J. Miller) — Hoy a las 11:25 AM",
    de: "Von Ihnen bestätigt (Beamter J. Miller) – Heute 11:25 Uhr",
    ja: "あなたが確認済み（J. ミラー担当者）— 本日 11:25"
  },
  "Contact your Ward Office — Mon to Sat, 9am–5pm": {
    ta: "உங்கள் வார்டு அலுவலகத்தைத் தொடர்பு கொள்ளவும் — திங்கள் முதல் சனி, காலை 9–மாலை 5",
    hi: "अपने वार्ड कार्यालय से संपर्क करें — सोम से शनि, सुबह 9–शाम 5",
    es: "Contacte a su oficina distrital — Lun a Sáb, 9am–5pm",
    de: "Kontaktieren Sie Ihr Bezirksamt – Mo bis Sa, 9–17 Uhr",
    ja: "地区事務所へ連絡 — 月〜土 9:00〜17:00"
  },
  "Control Room": {
    ta: "கட்டுப்பாட்டு அறை",
    hi: "कंट्रोल रूम",
    es: "Sala de Control",
    de: "Leitstelle",
    ja: "指令室"
  },
  "Crew #4 Dispatched": {
    ta: "குழு #4 அனுப்பப்பட்டது",
    hi: "दल #4 भेजा गया",
    es: "Cuadrilla #4 Enviada",
    de: "Team #4 entsandt",
    ja: "作業班#4を派遣済み"
  },
  "Current": {
    ta: "தற்போதைய",
    hi: "वर्तमान",
    es: "Actual",
    de: "Aktuell",
    ja: "現在"
  },
  "Currently handling": {
    ta: "தற்போது கையாளப்படுகிறது",
    hi: "वर्तमान में संभाला जा रहा है",
    es: "Atendiendo actualmente",
    de: "Derzeit in Bearbeitung",
    ja: "現在対応中"
  },
  "Currently monitoring": {
    ta: "தற்போது கண்காணிக்கப்படுகிறது",
    hi: "वर्तमान में निगरानी में",
    es: "Monitoreando actualmente",
    de: "Derzeit überwacht",
    ja: "現在監視中"
  },
  "DNA Hash Identifier": {
    ta: "DNA ஹாஷ் அடையாள எண்",
    hi: "डीएनए हैश पहचानकर्ता",
    es: "Identificador Hash de ADN",
    de: "DNA-Hash-Kennung",
    ja: "DNAハッシュ識別子"
  },
  "Digital road profile and structural assessment generated from incident reports and multi-modal analysis.": {
    ta: "புகார்கள் மற்றும் AI பகுப்பாய்விலிருந்து உருவாக்கப்பட்ட டிஜிட்டல் சாலை விவரம் மற்றும் கட்டமைப்பு மதிப்பீடு.",
    hi: "घटना रिपोर्ट और मल्टी-मोडल विश्लेषण से तैयार डिजिटल सड़क प्रोफ़ाइल और संरचनात्मक मूल्यांकन।",
    es: "Perfil vial digital y evaluación estructural generada a partir de reportes y análisis multimodal.",
    de: "Digitales Straßenprofil und Zustandsbewertung aus Meldungen und multimodaler Analyse.",
    ja: "報告とマルチモーダル分析から生成されたデジタル道路プロファイルおよび構造評価。"
  },
  "Digital road record generated and health score computed at 52/100. Record signed cryptographically.": {
    ta: "டிஜிட்டல் சாலைப் பதிவு உருவாக்கப்பட்டு ஆரோக்கிய மதிப்பெண் 52/100 எனக் கணக்கிடப்பட்டது.",
    hi: "डिजिटल सड़क रिकॉर्ड तैयार हुआ और स्वास्थ्य स्कोर 52/100 आंका गया।",
    es: "Registro vial digital generado con puntuación de salud de 52/100.",
    de: "Digitaler Straßendatensatz erstellt, Zustandsscore: 52/100.",
    ja: "デジタル道路記録を生成し、健全性スコアを52/100と算出しました。"
  },
  "Early signs of wear": {
    ta: "ஆரம்பகட்ட தேய்மான அறிகுறிகள்",
    hi: "घिसाव के शुरुआती संकेत",
    es: "Primeros signos de desgaste",
    de: "Erste Verschleißerscheinungen",
    ja: "初期の摩耗兆候"
  },
  "Field Crew Submission": {
    ta: "களப் பணிக் குழு சமர்ப்பிப்பு",
    hi: "फ़ील्ड दल सबमिशन",
    es: "Envío de Cuadrilla en Campo",
    de: "Meldung des Außendienstteams",
    ja: "現場作業班の提出"
  },
  "Field report photos": {
    ta: "கள அறிக்கை புகைப்படங்கள்",
    hi: "फ़ील्ड रिपोर्ट फ़ोटो",
    es: "Fotos de reporte de campo",
    de: "Einsatzbericht-Fotos",
    ja: "現場報告写真"
  },
  "Final result": {
    ta: "இறுதி முடிவு",
    hi: "अंतिम परिणाम",
    es: "Resultado final",
    de: "Endergebnis",
    ja: "最終結果"
  },
  "GPS Match": {
    ta: "GPS பொருத்தம்",
    hi: "GPS मिलान",
    es: "Coincidencia GPS",
    de: "GPS-Abgleich",
    ja: "GPS一致"
  },
  "Geo Location": {
    ta: "புவியியல் இடம்",
    hi: "भू-स्थान",
    es: "Geolocalización",
    de: "Geostandort",
    ja: "位置情報"
  },
  "Good (80-100)": {
    ta: "நல்லது (80-100)",
    hi: "अच्छा (80-100)",
    es: "Bueno (80-100)",
    de: "Gut (80-100)",
    ja: "良好 (80-100)"
  },
  "Needs attention (60-79)": {
    ta: "கவனம் தேவை (60-79)",
    hi: "ध्यान आवश्यक (60-79)",
    es: "Requiere atención (60-79)",
    de: "Aufmerksamkeit nötig (60-79)",
    ja: "要注意 (60-79)"
  },
  "Still poor (40-59)": {
    ta: "இன்னும் மோசம் (40-59)",
    hi: "अभी भी खराब (40-59)",
    es: "Aún deficiente (40-59)",
    de: "Noch schlecht (40-59)",
    ja: "依然不良 (40-59)"
  },
  "Still critical (below 40)": {
    ta: "இன்னும் ஆபத்தானது (40-க்குக் கீழ்)",
    hi: "अभी भी गंभीर (40 से कम)",
    es: "Aún crítico (menos de 40)",
    de: "Noch kritisch (unter 40)",
    ja: "依然重大 (40未満)"
  },
  "Hazardous to vehicles": {
    ta: "வாகனங்களுக்கு ஆபத்தானது",
    hi: "वाहनों के लिए खतरनाक",
    es: "Peligroso para vehículos",
    de: "Gefährlich für Fahrzeuge",
    ja: "車両にとって危険"
  },
  "Head Officer": {
    ta: "தலைமை அதிகாரி",
    hi: "मुख्य अधिकारी",
    es: "Oficial Jefe",
    de: "Leitender Beamter",
    ja: "主任担当者"
  },
  "Health Score": {
    ta: "ஆரோக்கிய மதிப்பெண்",
    hi: "स्वास्थ्य स्कोर",
    es: "Puntuación de Salud",
    de: "Zustandsscore",
    ja: "健全性スコア"
  },
  "High match with pothole patterns from 10,000+ road images in our database.": {
    ta: "எங்கள் தரவுத்தளத்தில் உள்ள 10,000+ சாலைப் படங்களுடன் அதிக பொருத்தம்.",
    hi: "हमारे डेटाबेस की 10,000+ सड़क छवियों के गड्ढा पैटर्न से उच्च मिलान।",
    es: "Alta coincidencia con patrones de baches en más de 10,000 imágenes viales.",
    de: "Hohe Übereinstimmung mit Schlaglochmustern aus über 10.000 Straßenbildern.",
    ja: "データベース内の1万枚以上の道路画像パターンと高い一致を示しました。"
  },
  "High — Level 3": {
    ta: "அதிகம் — நிலை 3",
    hi: "उच्च — स्तर 3",
    es: "Alto — Nivel 3",
    de: "Hoch – Stufe 3",
    ja: "高 — レベル3"
  },
  "Identifiers": {
    ta: "அடையாள எண்கள்",
    hi: "पहचानकर्ता",
    es: "Identificadores",
    de: "Kennungen",
    ja: "識別子"
  },
  "Immediate repair recommended": {
    ta: "உடனடி பழுதுபார்ப்பு பரிந்துரைக்கப்படுகிறது",
    hi: "तत्काल मरम्मत की सिफारिश की जाती है",
    es: "Se recomienda reparación inmediata",
    de: "Sofortige Reparatur empfohlen",
    ja: "至急修繕を推奨"
  },
  "Initial Health Score": {
    ta: "ஆரம்ப ஆரோக்கிய மதிப்பெண்",
    hi: "प्रारंभिक स्वास्थ्य स्कोर",
    es: "Puntuación Inicial",
    de: "Anfangs-Score",
    ja: "初期健全性スコア"
  },
  "Inspected & Cleared": {
    ta: "ஆய்வு செய்யப்பட்டு அனுமதிக்கப்பட்டது",
    hi: "निरीक्षण और स्वीकृत",
    es: "Inspeccionado y Aprobado",
    de: "Geprüft & Freigegeben",
    ja: "検査完了・承認"
  },
  "Lifecycle Progress Pipeline": {
    ta: "செயல்முறை முன்னேற்ற வரிசை",
    hi: "जीवनचक्र प्रगति पाइपलाइन",
    es: "Flujo de Progreso del Ciclo",
    de: "Lebenszyklus-Fortschritt",
    ja: "対応ライフサイクル進捗"
  },
  "Lifecycle verification tracking from incident intake to field resolution": {
    ta: "புகார் பதிவு முதல் களத் தீர்வு வரையிலான சரிபார்ப்புக் கண்காணிப்பு",
    hi: "शिकायत दर्ज होने से लेकर समाधान तक की सत्यापन ट्रैकिंग",
    es: "Seguimiento de verificación desde el ingreso hasta la resolución en campo",
    de: "Lebenszyklus-Verifizierung von der Meldung bis zur Behebung vor Ort",
    ja: "報告受付から現場での解決までの検証追跡"
  },
  "Live Field Link Active": {
    ta: "நேரலை கள இணைப்பு செயலில்",
    hi: "लाइव फ़ील्ड लिंक सक्रिय",
    es: "Enlace de Campo en Vivo Activo",
    de: "Live-Feldverbindung aktiv",
    ja: "現場ライブリンク稼働中"
  },
  "Live Synced": {
    ta: "நேரலை ஒத்திசைக்கப்பட்டது",
    hi: "लाइव सिंक किया गया",
    es: "Sincronizado en Vivo",
    de: "Live synchronisiert",
    ja: "ライブ同期済み"
  },
  "Location Profile": {
    ta: "இட விவரம்",
    hi: "स्थान प्रोफ़ाइल",
    es: "Perfil de Ubicación",
    de: "Standortprofil",
    ja: "ロケーション情報"
  },
  "Matches road segment": {
    ta: "சாலைப் பகுதியுடன் பொருந்துகிறது",
    hi: "सड़क खंड से मेल खाता है",
    es: "Coincide con el tramo vial",
    de: "Stimmt mit Straßenabschnitt überein",
    ja: "道路区間と一致"
  },
  "Multi-Modal": {
    ta: "பல-முறை",
    hi: "मल्टी-मोडल",
    es: "Multimodal",
    de: "Multimodal",
    ja: "マルチモーダル"
  },
  "Neighbourhood / Ward": {
    ta: "பகுதி / வார்டு",
    hi: "मोहल्ला / वार्ड",
    es: "Barrio / Distrito",
    de: "Stadtteil / Bezirk",
    ja: "地域／区"
  },
  "New road score": {
    ta: "புதிய சாலை மதிப்பெண்",
    hi: "नया सड़क स्कोर",
    es: "Nueva puntuación vial",
    de: "Neuer Straßenscore",
    ja: "新しい道路スコア"
  },
  "Next Step: Report sent to connected authority for verification.": {
    ta: "அடுத்த படி: சரிபார்ப்பிற்காக இணைக்கப்பட்ட அதிகாரிக்கு புகார் அனுப்பப்பட்டது.",
    hi: "अगला चरण: सत्यापन के लिए जुड़े अधिकारी को रिपोर्ट भेजी गई।",
    es: "Siguiente paso: reporte enviado a la autoridad para verificación.",
    de: "Nächster Schritt: Meldung zur Prüfung an zuständige Behörde gesendet.",
    ja: "次のステップ：確認のため連携先の管轄機関へ報告を送信しました。"
  },
  "Optimal safety & surface": {
    ta: "சிறந்த பாதுகாப்பு & மேற்பரப்பு",
    hi: "सर्वोत्तम सुरक्षा और सतह",
    es: "Seguridad y superficie óptimas",
    de: "Optimale Sicherheit & Oberfläche",
    ja: "最適な安全性と路面状態"
  },
  "Pending Authority Sign-off": {
    ta: "அதிகாரி ஒப்புதல் நிலுவையில்",
    hi: "अधिकारी की स्वीकृति लंबित",
    es: "Pendiente de Firma de Autoridad",
    de: "Behördenfreigabe ausstehend",
    ja: "当局の最終承認待ち"
  },
  "Pending Field Officer Assignment": {
    ta: "கள அதிகாரி ஒதுக்கீடு நிலுவையில்",
    hi: "फ़ील्ड अधिकारी आवंटन लंबित",
    es: "Pendiente de Asignación de Oficial",
    de: "Zuweisung eines Außendienstbeamten ausstehend",
    ja: "現場担当者の割り当て待ち"
  },
  "Pending sync push": {
    ta: "ஒத்திசைவு நிலுவையில்",
    hi: "सिंक पुश लंबित",
    es: "Sincronización pendiente",
    de: "Sync ausstehend",
    ja: "同期待ち"
  },
  "Photo Uploaded • Analysed": {
    ta: "புகைப்படம் பதிவேற்றப்பட்டு • பகுப்பாய்வு செய்யப்பட்டது",
    hi: "फ़ोटो अपलोड • विश्लेषित",
    es: "Foto Subida • Analizada",
    de: "Foto hochgeladen • Analysiert",
    ja: "写真アップロード・解析済み"
  },
  "Post-Reinspection Audit Summary": {
    ta: "மறுஆய்வுக்குப் பிந்தைய தணிக்கை சுருக்கம்",
    hi: "पुनः निरीक्षण के बाद ऑडिट सारांश",
    es: "Resumen de Auditoría Post-Reinspección",
    de: "Zusammenfassung nach Nachprüfung",
    ja: "再検査後の監査サマリー"
  },
  "Potential risk profile for commuting public & vehicles": {
    ta: "பயணிகள் மற்றும் வாகனங்களுக்கான சாத்தியமான ஆபத்து நிலை",
    hi: "यात्रियों और वाहनों के लिए संभावित जोखिम प्रोफ़ाइल",
    es: "Perfil de riesgo potencial para ciudadanos y vehículos",
    de: "Risikoprofil für Pendler und Fahrzeuge",
    ja: "通行人および車両に対する潜在的リスク評価"
  },
  "Problem Reported": {
    ta: "புகாரளிக்கப்பட்ட பிரச்சனை",
    hi: "रिपोर्ट की गई समस्या",
    es: "Problema Reportado",
    de: "Gemeldetes Problem",
    ja: "報告された問題"
  },
  "Public Push": {
    ta: "பொது அறிவிப்பு",
    hi: "सार्वजनिक पुश",
    es: "Publicación Pública",
    de: "Öffentliche Aktualisierung",
    ja: "公開反映"
  },
  "Ready for Log": {
    ta: "பதிவுக்குத் தயார்",
    hi: "लॉग के लिए तैयार",
    es: "Listo para Registro",
    de: "Bereit für Protokoll",
    ja: "記録準備完了"
  },
  "Ready to close": {
    ta: "மூடுவதற்குத் தயார்",
    hi: "बंद करने के लिए तैयार",
    es: "Listo para cerrar",
    de: "Bereit zum Abschließen",
    ja: "完了可能"
  },
  "Recheck": {
    ta: "மறுசோதனை",
    hi: "पुनः जांच",
    es: "Revisión",
    de: "Erneut prüfen",
    ja: "再確認"
  },
  "Ref:": {
    ta: "குறிப்பு:",
    hi: "संदर्भ:",
    es: "Ref:",
    de: "Ref:",
    ja: "参照:"
  },
  "Repair": {
    ta: "பழுதுபார்ப்பு",
    hi: "मरम्मत",
    es: "Reparación",
    de: "Reparatur",
    ja: "修繕"
  },
  "Repair crew will be dispatched. The citizen will be notified.": {
    ta: "பழுதுபார்ப்புக் குழு அனுப்பப்படும். குடிமகனுக்கு அறிவிக்கப்படும்.",
    hi: "मरम्मत दल भेजा जाएगा। नागरिक को सूचित किया जाएगा।",
    es: "Se enviará a la cuadrilla de reparación. Se notificará al ciudadano.",
    de: "Reparaturteam wird entsandt. Der Bürger wird benachrichtigt.",
    ja: "修理班が派遣されます。市民へ通知されます。"
  },
  "Report Logged by Citizen": {
    ta: "குடிமகனால் புகார் பதிவு செய்யப்பட்டது",
    hi: "नागरिक द्वारा रिपोर्ट दर्ज",
    es: "Reporte Registrado por Ciudadano",
    de: "Meldung vom Bürger eingereicht",
    ja: "市民により報告が記録されました"
  },
  "Reports Assigned": {
    ta: "ஒதுக்கப்பட்ட புகார்கள்",
    hi: "आवंटित रिपोर्ट्स",
    es: "Reportes Asignados",
    de: "Zugewiesene Berichte",
    ja: "割り当て済み報告"
  },
  "Requires immediate restoration": {
    ta: "உடனடி சீரமைப்பு தேவை",
    hi: "तत्काल बहाली आवश्यक",
    es: "Requiere restauración inmediata",
    de: "Sofortige Instandsetzung erforderlich",
    ja: "早急な復旧が必要"
  },
  "Reviewing now": {
    ta: "இப்போது ஆய்வு செய்யப்படுகிறது",
    hi: "अभी समीक्षा हो रही है",
    es: "Revisando ahora",
    de: "Wird gerade geprüft",
    ja: "現在確認中"
  },
  "Right Lane": {
    ta: "வலது பாதை",
    hi: "दाईं लेन",
    es: "Carril Derecho",
    de: "Rechte Spur",
    ja: "右車線"
  },
  "Risk Level": {
    ta: "ஆபத்து நிலை",
    hi: "जोखिम स्तर",
    es: "Nivel de Riesgo",
    de: "Risikoniveau",
    ja: "リスクレベル"
  },
  "Road DNA Signature": {
    ta: "ரோடு DNA கையொப்பம்",
    hi: "रोड डीएनए हस्ताक्षर",
    es: "Firma de ADN Vial",
    de: "Straßen-DNA-Signatur",
    ja: "道路DNA署名"
  },
  "Road Defect": {
    ta: "சாலைக் குறைபாடு",
    hi: "सड़क दोष",
    es: "Defecto Vial",
    de: "Straßenschaden",
    ja: "道路欠陥"
  },
  "Road Health Improvement": {
    ta: "சாலை ஆரோக்கிய மேம்பாடு",
    hi: "सड़क स्वास्थ्य सुधार",
    es: "Mejora de Salud Vial",
    de: "Zustandsverbesserung",
    ja: "道路健全性の改善"
  },
  "Road ID": {
    ta: "சாலை எண்",
    hi: "सड़क आईडी",
    es: "ID de Vía",
    de: "Straßen-ID",
    ja: "道路ID"
  },
  "Road ID / Location": {
    ta: "சாலை எண் / இடம்",
    hi: "सड़क आईडी / स्थान",
    es: "ID de Vía / Ubicación",
    de: "Straßen-ID / Standort",
    ja: "道路ID／場所"
  },
  "Road ID:": {
    ta: "சாலை எண்:",
    hi: "सड़क आईडी:",
    es: "ID de Vía:",
    de: "Straßen-ID:",
    ja: "道路ID:"
  },
  "Road Maintenance": {
    ta: "சாலைப் பராமரிப்பு",
    hi: "सड़क रखरखाव",
    es: "Mantenimiento Vial",
    de: "Straßenunterhalt",
    ja: "道路保守"
  },
  "Road Problem": {
    ta: "சாலைப் பிரச்சனை",
    hi: "सड़क समस्या",
    es: "Problema Vial",
    de: "Straßenproblem",
    ja: "道路の問題"
  },
  "Road Record": {
    ta: "சாலைப் பதிவு",
    hi: "सड़क रिकॉर्ड",
    es: "Registro Vial",
    de: "Straßendatensatz",
    ja: "道路記録"
  },
  "Road condition has been updated after reinspection.": {
    ta: "மறுஆய்வுக்குப் பிறகு சாலை நிலை புதுப்பிக்கப்பட்டது.",
    hi: "पुनः निरीक्षण के बाद सड़क की स्थिति अपडेट कर दी गई है।",
    es: "El estado de la vía se actualizó tras la reinspección.",
    de: "Straßenzustand wurde nach Nachprüfung aktualisiert.",
    ja: "再検査後に道路状況が更新されました。"
  },
  "Score calculated from surface integrity, impact severity, and incident frequency.": {
    ta: "மேற்பரப்பு உறுதி, பாதிப்புத் தீவிரம் மற்றும் புகார்களின் எண்ணிக்கையிலிருந்து மதிப்பெண் கணக்கிடப்பட்டது.",
    hi: "सतह की मजबूती, प्रभाव गंभीरता और घटना आवृत्ति से स्कोर की गणना की गई।",
    es: "Puntuación calculada según integridad superficial, gravedad e incidencias.",
    de: "Wert berechnet aus Oberflächenzustand, Schweregrad und Vorfallhäufigkeit.",
    ja: "路面の健全性、影響度、発生頻度からスコアを算出しました。"
  },
  "Sent for Authority Verification": {
    ta: "அதிகாரி சரிபார்ப்பிற்கு அனுப்பப்பட்டது",
    hi: "अधिकारी सत्यापन के लिए भेजा गया",
    es: "Enviado a Verificación de Autoridad",
    de: "Zur Behördenprüfung gesendet",
    ja: "当局の検証へ送信済み"
  },
  "Severity Level:": {
    ta: "தீவிர நிலை:",
    hi: "गंभीरता स्तर:",
    es: "Nivel de Gravedad:",
    de: "Schweregrad:",
    ja: "深刻度:"
  },
  "Surface restored": {
    ta: "மேற்பரப்பு சீரமைக்கப்பட்டது",
    hi: "सतह बहाल हो गई",
    es: "Superficie restaurada",
    de: "Oberfläche wiederhergestellt",
    ja: "路面を復旧"
  },
  "System Telemetry & Incidents": {
    ta: "அமைப்பு டெலிமெட்ரி & சம்பவங்கள்",
    hi: "सिस्टम टेलीमेट्री और घटनाएं",
    es: "Telemetría del Sistema e Incidentes",
    de: "Systemtelemetrie & Vorfälle",
    ja: "システムテレメトリ＆事案"
  },
  "The citizen is watching this live": {
    ta: "குடிமகன் இதை நேரலையில் பார்க்கிறார்",
    hi: "नागरिक इसे लाइव देख रहे हैं",
    es: "El ciudadano está viendo esto en vivo",
    de: "Der Bürger verfolgt dies live",
    ja: "市民がこの状況をリアルタイムで閲覧中"
  },
  "The citizen will automatically receive a notification that their complaint is resolved": {
    ta: "புகார் தீர்க்கப்பட்டது எனக் குடிமகனுக்கு தானாகவே அறிவிப்பு செல்லும்",
    hi: "नागरिक को स्वतः सूचना मिलेगी कि उनकी शिकायत हल हो गई है",
    es: "El ciudadano recibirá automáticamente la notificación de resolución",
    de: "Der Bürger erhält automatisch eine Benachrichtigung über den Abschluss",
    ja: "市民に解決完了の通知が自動的に送信されます"
  },
  "The updated status is now available in the user's My Reports section.": {
    ta: "புதுப்பிக்கப்பட்ட நிலை இப்போது பயனரின் 'எனது புகார்கள்' பகுதியில் கிடைக்கிறது.",
    hi: "अपडेट की गई स्थिति अब उपयोगकर्ता के 'मेरी रिपोर्ट्स' अनुभाग में उपलब्ध है।",
    es: "El estado actualizado ya está disponible en Mis Reportes del usuario.",
    de: "Der aktualisierte Status ist nun unter Meine Berichte sichtbar.",
    ja: "更新された状況はユーザーのマイレポート画面に反映されています。"
  },
  "Track repair execution, log completion records, and conduct official post-repair reinspection.": {
    ta: "பழுதுபார்ப்பு பணிகளைக் கண்காணித்து, பணி நிறைவுப் பதிவுகளை இட்டு, மறுஆய்வு செய்க.",
    hi: "मरम्मत कार्य ट्रैक करें, पूर्ण रिकॉर्ड दर्ज करें और आधिकारिक पुनः निरीक्षण करें।",
    es: "Rastree la ejecución de reparaciones, registre avances y realice la reinspección oficial.",
    de: "Verfolgen Sie Reparaturen, dokumentieren Sie Abschlüsse und führen Sie Nachprüfungen durch.",
    ja: "修繕作業を追跡し、完了記録を残して公式の再検査を実施します。"
  },
  "Traffic Management": {
    ta: "போக்குவரத்து மேலாண்மை",
    hi: "यातायात प्रबंधन",
    es: "Gestión de Tránsito",
    de: "Verkehrsmanagement",
    ja: "交通管理"
  },
  "Traffic Risk:": {
    ta: "போக்குவரத்து ஆபத்து:",
    hi: "यातायात जोखिम:",
    es: "Riesgo Vial:",
    de: "Verkehrsrisiko:",
    ja: "交通リスク:"
  },
  "Typical Journey of Your Report": {
    ta: "உங்கள் புகாரின் வழக்கமான பயணம்",
    hi: "आपकी रिपोर्ट की सामान्य यात्रा",
    es: "Recorrido Típico de su Reporte",
    de: "Typischer Ablauf Ihrer Meldung",
    ja: "報告の一般的な流れ"
  },
  "Updated Health": {
    ta: "புதுப்பிக்கப்பட்ட ஆரோக்கியம்",
    hi: "अपडेटेड स्वास्थ्य",
    es: "Salud Actualizada",
    de: "Aktualisierter Zustand",
    ja: "更新された健全性"
  },
  "Updated Road Condition": {
    ta: "புதுப்பிக்கப்பட்ட சாலை நிலை",
    hi: "अपडेट की गई सड़क स्थिति",
    es: "Estado Vial Actualizado",
    de: "Aktualisierter Straßenzustand",
    ja: "更新後の道路状況"
  },
  "Updated Road Health Score": {
    ta: "புதுப்பிக்கப்பட்ட சாலை ஆரோக்கிய மதிப்பெண்",
    hi: "अपडेट किया गया सड़क स्वास्थ्य स्कोर",
    es: "Puntuación de Salud Actualizada",
    de: "Aktualisierter Straßenscore",
    ja: "更新後の道路健全性スコア"
  },
  "Upload a photo or write a short description. Our AI reads it and routes it correctly.": {
    ta: "புகைப்படத்தைப் பதிவேற்றவும் அல்லது சுருக்கமான விளக்கத்தை எழுதவும். எங்கள் AI சரியான துறைக்கு அனுப்பும்.",
    hi: "फ़ोटो अपलोड करें या संक्षिप्त विवरण लिखें। हमारा AI इसे पढ़कर सही विभाग में भेज देगा।",
    es: "Suba una foto o escriba una breve descripción. Nuestra IA lo leerá y lo enviará correctamente.",
    de: "Laden Sie ein Foto hoch oder schreiben Sie eine kurze Beschreibung. Unsere KI leitet es weiter.",
    ja: "写真をアップロードするか簡単な説明を入力してください。AIが判定して適切に振り分けます。"
  },
  "Validated by Neural Sensor": {
    ta: "AI சென்சார் மூலம் சரிபார்க்கப்பட்டது",
    hi: "न्यूरल सेंसर द्वारा सत्यापित",
    es: "Validado por Sensor Neuronal",
    de: "Durch Neural-Sensor validiert",
    ja: "ニューラルセンサーにより検証済み"
  },
  "Your Voice Note (18 sec)": {
    ta: "உங்கள் குரல் குறிப்பு (18 விநாடி)",
    hi: "आपका वॉयस नोट (18 सेकंड)",
    es: "Su Nota de Voz (18 seg)",
    de: "Ihre Sprachnotiz (18 Sek.)",
    ja: "あなたの音声メモ（18秒）"
  },
  "Your complaint helped improve the road condition for the entire community.": {
    ta: "உங்கள் புகார் முழு சமூகத்திற்கான சாலை நிலையை மேம்படுத்த உதவியது.",
    hi: "आपकी शिकायत ने पूरे समुदाय के लिए सड़क की स्थिति बेहतर बनाने में मदद की।",
    es: "Su reporte ayudó a mejorar las condiciones viales para toda la comunidad.",
    de: "Ihre Meldung hat geholfen, den Straßenzustand für alle zu verbessern.",
    ja: "あなたのご報告が地域全体の道路環境の改善に貢献しました。"
  },
  "Your photo and location have been analysed. Done!": {
    ta: "உங்கள் புகைப்படம் மற்றும் இடம் பகுப்பாய்வு செய்யப்பட்டுவிட்டன. முடிந்தது!",
    hi: "आपकी फ़ोटो और स्थान का विश्लेषण हो गया है। पूर्ण!",
    es: "Su foto y ubicación han sido analizadas. ¡Listo!",
    de: "Ihr Foto und Standort wurden analysiert. Fertig!",
    ja: "写真と位置情報の解析が完了しました！"
  },
  "Your report is automatically routed to the right team based on the problem type.": {
    ta: "பிரச்சனை வகையின் அடிப்படையில் உங்கள் புகார் சரியான குழுவிற்குத் தானாக அனுப்பப்படுகிறது.",
    hi: "समस्या के प्रकार के आधार पर आपकी रिपोर्ट स्वचालित रूप से सही टीम को भेजी जाती है।",
    es: "Su reporte se dirige automáticamente al equipo correcto según el tipo de problema.",
    de: "Ihre Meldung wird je nach Problemtyp automatisch an das richtige Team geleitet.",
    ja: "問題の種類に応じて報告は適切な作業班へ自動割り当てされます。"
  },
  "Your report's journey from submission to fix": {
    ta: "சமர்ப்பிப்பு முதல் தீர்வு வரையிலான உங்கள் புகாரின் பயணம்",
    hi: "सबमिशन से समाधान तक आपकी रिपोर्ट की यात्रा",
    es: "El recorrido de su reporte desde el envío hasta la reparación",
    de: "Der Weg Ihrer Meldung von der Einreichung bis zur Behebung",
    ja: "提出から修繕完了までの報告の進捗"
  },
  "We check if this road has had complaints before. Repeated issues get higher priority.": {
    ta: "இந்தச் சாலையில் முன்பு புகார்கள் உள்ளதா எனச் சரிபார்க்கிறோம். தொடர் பிரச்சனைகளுக்கு அதிக முன்னுரிமை வழங்கப்படும்.",
    hi: "हम जांचते हैं कि क्या इस सड़क पर पहले शिकायतें रही हैं। बार-बार होने वाली समस्याओं को उच्च प्राथमिकता मिलती है।",
    es: "Verificamos si esta vía tuvo quejas previas. Los problemas repetidos reciben mayor prioridad.",
    de: "Wir prüfen, ob es bereits Beschwerden zu dieser Straße gab. Wiederholte Fälle erhalten höhere Priorität.",
    ja: "過去に同様の報告があったか確認します。繰り返される問題には高い優先度が設定されます。"
  },
  "We estimate how much this problem is affecting traffic flow and delays.": {
    ta: "இந்தப் பிரச்சனை போக்குவரத்து ஓட்டத்தையும் தாமதத்தையும் எவ்வளவு பாதிக்கிறது என்பதை மதிப்பிடுகிறோம்.",
    hi: "हम अनुमान लगाते हैं कि यह समस्या यातायात प्रवाह और देरी को कितना प्रभावित कर रही है।",
    es: "Estimamos cuánto afecta este problema al flujo vehicular y los retrasos.",
    de: "Wir schätzen ein, wie stark dieses Problem den Verkehrsfluss beeinträchtigt.",
    ja: "この問題が交通流や渋滞遅延に与える影響を推定します。"
  },
  "A real officer reviews and assigns a repair crew. You'll get notified!": {
    ta: "ஒரு அதிகாரி ஆய்வு செய்து பழுதுபார்ப்புக் குழுவை ஒதுக்குவார். உங்களுக்கு அறிவிக்கப்படும்!",
    hi: "एक अधिकारी समीक्षा करके मरम्मत दल नियुक्त करता है। आपको सूचित किया जाएगा!",
    es: "Un oficial revisa y asigna una cuadrilla de reparación. ¡Le notificaremos!",
    de: "Ein Beamter prüft den Fall und weist ein Team zu. Sie erhalten eine Nachricht!",
    ja: "担当者が確認し修理班を割り当てます。進捗は通知されます！"
  },
  "A danger score is calculated based on traffic and road condition data.": {
    ta: "போக்குவரத்து மற்றும் சாலை நிலைத் தரவுகளின் அடிப்படையில் ஆபத்து மதிப்பெண் கணக்கிடப்படுகிறது.",
    hi: "यातायात और सड़क की स्थिति के डेटा के आधार पर खतरा स्कोर की गणना की जाती है।",
    es: "Se calcula una puntuación de peligro según el tránsito y el estado de la vía.",
    de: "Ein Gefahrenwert wird anhand von Verkehrs- und Straßenzustandsdaten berechnet.",
    ja: "交通量と路面状態データに基づき危険度スコアを算出します。"
  },
  "Office Update": { "ta": "அலுவலகப் புதுப்பிப்பு", "hi": "कार्यालय अपडेट", "es": "Actualización de Oficina", "de": "Büro-Update", "ja": "担当部署からの更新" },
  "Accuracy: ± 1.8 meters": { "ta": "துல்லியம்: ± 1.8 மீட்டர்", "hi": "सटीकता: ± 1.8 मीटर", "es": "Precisión: ± 1.8 metros", "de": "Genauigkeit: ± 1,8 Meter", "ja": "精度: ± 1.8m" },
  "7 high-traffic zones": { "ta": "7 அதிக போக்குவரத்து பகுதிகள்", "hi": "7 उच्च-यातायात क्षेत्र", "es": "7 zonas de alto tráfico", "de": "7 stark befahrene Zonen", "ja": "7つの高交通量エリア" },
  "14 active cases": { "ta": "14 செயலில் உள்ள வழக்குகள்", "hi": "14 सक्रिय मामले", "es": "14 casos activos", "de": "14 aktive Fälle", "ja": "14件の進行中案件" },
  "38 bus routes": { "ta": "38 பேருந்து வழித்தடங்கள்", "hi": "38 बस मार्ग", "es": "38 rutas de autobús", "de": "38 Buslinien", "ja": "38のバス路線" },
  "120+ stops": { "ta": "120+ நிறுத்தங்கள்", "hi": "120+ स्टॉप", "es": "120+ paradas", "de": "120+ Haltestellen", "ja": "120以上の停留所" },
  "21 Roads": { "ta": "21 சாலைகள்", "hi": "21 सड़कें", "es": "21 Vías", "de": "21 Straßen", "ja": "21路線" },
  "12 Roads": { "ta": "12 சாலைகள்", "hi": "12 सड़कें", "es": "12 Vías", "de": "12 Straßen", "ja": "12路線" },
  "7 Roads": { "ta": "7 சாலைகள்", "hi": "7 सड़कें", "es": "7 Vías", "de": "7 Straßen", "ja": "7路線" },
  "3 unresolved road complaints in a": { "ta": "தீர்க்கப்படாத 3 சாலைப் புகார்கள்", "hi": "अनसुलझी 3 सड़क शिकायतें", "es": "3 quejas viales sin resolver en", "de": "3 ungelöste Straßenmeldungen in", "ja": "未解決の道路苦情3件：" },
  "high-traffic zone": { "ta": "அதிக போக்குவரத்து மண்டலம்", "hi": "उच्च-यातायात क्षेत्र", "es": "zona de alto tráfico", "de": "stark befahrene Zone", "ja": "高交通量エリア" },
  "across Coimbatore": { "ta": "கோயம்புத்தூர் முழுவதும்", "hi": "पूरे कोयंबटूर में", "es": "en todo Coimbatore", "de": "in ganz Coimbatore", "ja": "コインバトール全域" },
  "in Coimbatore": { "ta": "கோயம்புத்தூரில்", "hi": "कोयंबटूर में", "es": "en Coimbatore", "de": "in Coimbatore", "ja": "コインバトールで" },
  "in your area": { "ta": "உங்கள் பகுதியில்", "hi": "आपके क्षेत्र में", "es": "en su zona", "de": "in Ihrer Umgebung", "ja": "あなたの地域で" },
  "Traffic Hotspot — Avinashi Road": { "ta": "போக்குவரத்து நெரிசல் பகுதி — அவிநாசி சாலை", "hi": "यातायात हॉटस्पॉट — अविनाशी रोड", "es": "Punto Crítico Vial — Avinashi Road", "de": "Verkehrsschwerpunkt – Avinashi Road", "ja": "交通集中地点 — アビナシ通り" },
  "Peak": { "ta": "உச்சம்", "hi": "पीक", "es": "Pico", "de": "Spitze", "ja": "ピーク" },
  "Office": { "ta": "அலுவலகம்", "hi": "कार्यालय", "es": "Oficina", "de": "Büro", "ja": "窓口" },
  "Awaiting Verification": { "ta": "சரிபார்ப்புக்காக காத்திருக்கிறது", "hi": "सत्यापन की प्रतीक्षा", "es": "Esperando verificación", "de": "Wartet auf Prüfung", "ja": "確認待ち" },
  "Receipt Sent": { "ta": "ரசீது அனுப்பப்பட்டது", "hi": "रसीद भेजी गई", "es": "Recibo enviado", "de": "Eingang bestätigt", "ja": "受領通知済み" },
  "Govt. Management:": { "ta": "அரசு நிர்வாகம்:", "hi": "सरकारी प्रबंधन:", "es": "Gestión Gubernamental:", "de": "Regierungsverwaltung:", "ja": "管轄行政:" },
  "Authority:": { "ta": "அதிகாரம்:", "hi": "प्राधिकरण:", "es": "Autoridad:", "de": "Behörde:", "ja": "担当当局:" },
  "Admin Note:": { "ta": "நிர்வாக குறிப்பு:", "hi": "प्रशासन नोट:", "es": "Nota del Admin:", "de": "Admin-Hinweis:", "ja": "管理者メモ:" },
  "Reporter:": { "ta": "புகார்தாரர்:", "hi": "रिपोर्टर:", "es": "Ciudadano:", "de": "Melder:", "ja": "報告者:" },
  "City/District:": { "ta": "நகரம்/மாவட்டம்:", "hi": "शहर/जिला:", "es": "Ciudad/Distrito:", "de": "Stadt/Bezirk:", "ja": "市区町村:" },
  "📞 1800-425-4242 (Toll Free)": { "ta": "📞 1800-425-4242 (கட்டணமில்லா அழைப்பு)", "hi": "📞 1800-425-4242 (टोल फ्री)", "es": "📞 1800-425-4242 (Línea Gratuita)", "de": "📞 1800-425-4242 (Gebührenfrei)", "ja": "📞 1800-425-4242 (通話無料)" }
};

const CIVIC_VALID_LANG_CODES = ['en', 'ta', 'hi', 'es', 'de', 'ja'];
const CIVIC_NON_LATIN_SCRIPT_RX = /[\u0B80-\u0BFF\u0900-\u097F\u3040-\u30FF\u4E00-\u9FFF]/;
const CIVIC_NON_LATIN_GLOBAL_RX = /[\u0B80-\u0BFF\u0900-\u097F\u3040-\u30FF\u4E00-\u9FFF]+/g;

window.getCivicLanguage = function() {
  try {
    const saved = String(localStorage.getItem('civic_lang') || 'en').trim().toLowerCase();
    return CIVIC_VALID_LANG_CODES.includes(saved) ? saved : 'en';
  } catch {
    return 'en';
  }
};

window.civicNormalizeMixedTextForEnglish = function(text) {
  const str = String(text || '');
  if (!str || !CIVIC_NON_LATIN_SCRIPT_RX.test(str)) return str;
  // Clean comma-separated location/address strings or mixed inline regional segments
  if (str.includes(',')) {
    const parts = str.split(',').map(p => p.trim()).filter(Boolean);
    const cleanedParts = [];
    const seen = new Set();
    for (const part of parts) {
      const latinOnly = part
        .replace(/\(\s*[\u0B80-\u0BFF\u0900-\u097F\u3040-\u30FF\u4E00-\u9FFF\s,/-]+\s*\)/g, '')
        .replace(CIVIC_NON_LATIN_GLOBAL_RX, ' ')
        .replace(/\s{2,}/g, ' ')
        .replace(/^[\s\-–—/|,]+|[\s\-–—/|,]+$/g, '')
        .trim();
      if (!latinOnly) continue;
      const key = latinOnly.toLowerCase();
      if (seen.has(key)) continue;
      seen.add(key);
      cleanedParts.push(latinOnly);
    }
    if (cleanedParts.length > 0) return cleanedParts.join(', ');
  }
  // Inline mixed sentence where Latin words are present alongside foreign script tokens
  if (/[A-Za-z]/.test(str)) {
    const stripped = str
      .replace(/\(\s*[\u0B80-\u0BFF\u0900-\u097F\u3040-\u30FF\u4E00-\u9FFF\s,/-]+\s*\)/g, '')
      .replace(CIVIC_NON_LATIN_GLOBAL_RX, ' ')
      .replace(/,\s*,+/g, ',')
      .replace(/\s{2,}/g, ' ')
      .replace(/^[\s,;|]+|[\s,;|]+$/g, '')
      .trim();
    if (stripped) return stripped;
  }
  return str;
};

window.civicNormalizeAddressForLang = function(rawAddress, targetLang, addressObj) {
  const lang = targetLang || window.getCivicLanguage();
  const raw = String(rawAddress || '').trim();
  if (lang === 'en') {
    if (addressObj && typeof addressObj === 'object') {
      const orderedKeys = [
        addressObj.road,
        addressObj.neighbourhood || addressObj.suburb || addressObj.village || addressObj.town || addressObj.city_district,
        addressObj.city || addressObj.county || addressObj.state_district,
        addressObj.state,
        addressObj.postcode,
        addressObj.country
      ];
      const builtParts = [];
      const seen = new Set();
      for (const candidate of orderedKeys) {
        if (!candidate) continue;
        const cleanSeg = window.civicNormalizeMixedTextForEnglish(String(candidate)).trim();
        if (!cleanSeg || CIVIC_NON_LATIN_SCRIPT_RX.test(cleanSeg)) continue;
        const k = cleanSeg.toLowerCase();
        if (seen.has(k)) continue;
        seen.add(k);
        builtParts.push(cleanSeg);
      }
      if (builtParts.length >= 2) return builtParts.join(', ');
    }
    if (raw) {
      const cleaned = window.civicNormalizeMixedTextForEnglish(raw);
      return cleaned || raw;
    }
  }
  return raw;
};

// Build fast lookup maps once
(function initCivicDictionaryMaps() {
  window._civicLowerMap = Object.create(null);
  for (const key of Object.keys(CIVIC_DICTIONARY)) {
    const norm = key.replace(/\s+/g, ' ').trim();
    window._civicLowerMap[norm.toLowerCase()] = key;
  }
  window._sortedCivicKeys = Object.keys(CIVIC_DICTIONARY).sort((a, b) => b.length - a.length);
  window._civicRegexCache = Object.create(null);
})();

function getPhraseRegex(key) {
  if (window._civicRegexCache[key]) return window._civicRegexCache[key];
  const escaped = key.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const startBoundary = /^[A-Za-z0-9]/.test(key) ? '\\b' : '';
  const endBoundary = /[A-Za-z0-9]$/.test(key) ? '\\b' : '';
  const rx = new RegExp(startBoundary + escaped + endBoundary, 'g');
  window._civicRegexCache[key] = rx;
  return rx;
}

function translateTextString(rawText, targetLang) {
  if (!rawText || !targetLang || targetLang === 'en') return rawText;
  const normalized = rawText.replace(/\s+/g, ' ').trim();
  if (!normalized) return rawText;

  // 1. Exact normalized match
  if (CIVIC_DICTIONARY[normalized] && CIVIC_DICTIONARY[normalized][targetLang]) {
    return CIVIC_DICTIONARY[normalized][targetLang];
  }

  // 2. Case-insensitive match
  const lowerKey = window._civicLowerMap && window._civicLowerMap[normalized.toLowerCase()];
  if (lowerKey && CIVIC_DICTIONARY[lowerKey] && CIVIC_DICTIONARY[lowerKey][targetLang]) {
    return CIVIC_DICTIONARY[lowerKey][targetLang];
  }

  // 3. Word-boundary-safe multi-phrase replacement (longest keys first)
  let out = normalized;
  let modified = false;
  const sortedKeys = window._sortedCivicKeys || [];
  for (let i = 0; i < sortedKeys.length; i++) {
    const key = sortedKeys[i];
    if (key.length < 3) continue;
    const translated = CIVIC_DICTIONARY[key] && CIVIC_DICTIONARY[key][targetLang];
    if (!translated || !out.includes(key)) continue;
    const rx = getPhraseRegex(key);
    const next = out.replace(rx, translated);
    if (next !== out) {
      out = next;
      modified = true;
    }
  }
  return modified ? out : rawText;
}

/**
 * Public translation helper for ad-hoc / dynamic strings in components
 */
window.civicTranslate = function(text, targetLang) {
  if (!text) return text;
  if (!targetLang) targetLang = localStorage.getItem('civic_lang') || 'en';
  if (targetLang === 'en') return text;
  return translateTextString(text, targetLang);
};

let _civicTranslating = false;

/**
 * Injects uniform typography rules for non-English languages (ta, hi, es, de, ja)
 * without altering English styling or any HTML structure:
 * - Titles (h1-h6): constant 18px
 * - All other text & information: constant 14px
 */
function ensureCivicNonEnglishTypographyStyles() {
  if (!document.head || document.getElementById('civic-i18n-uniform-typography')) return;
  const style = document.createElement('style');
  style.id = 'civic-i18n-uniform-typography';
  style.textContent = `
    html[data-civic-i18n-uniform="true"] body,
    html[data-civic-i18n-uniform="true"] body :where(
      div, p, span, a, button, label, li, dt, dd, td, th,
      input, select, textarea, strong, em, b, i, small, code, pre
    ):where(:not(.material-symbols-outlined):not(.material-icons):not(svg):not(svg *)) {
      font-size: 14px !important;
      line-height: 1.55 !important;
      letter-spacing: 0 !important;
    }

    html[data-civic-i18n-uniform="true"] body :is(button, a, input, select, textarea):where(:not(.material-symbols-outlined):not(.material-icons)) {
      line-height: 1.4 !important;
    }

    html[data-civic-i18n-uniform="true"] body #civic-topbar :is(p, span, a, button, select):where(:not(.material-symbols-outlined):not(.material-icons)) {
      line-height: 1.25 !important;
    }

    html[data-civic-i18n-uniform="true"] body :is(h1, h2, h3, h4, h5, h6),
    html[data-civic-i18n-uniform="true"] body :is(h1, h2, h3, h4, h5, h6) :where(:not(.material-symbols-outlined):not(.material-icons):not(svg):not(svg *)) {
      font-size: 18px !important;
      line-height: 1.45 !important;
      letter-spacing: 0 !important;
    }
  `;
  document.head.appendChild(style);
}

/**
 * Robust DOM translation engine that preserves pristine original values
 * allowing unlimited switching between any of the 6 supported languages
 */
function translateDOM(targetLang) {
  if (!targetLang) targetLang = window.getCivicLanguage();
  if (!document.body || _civicTranslating) return;

  _civicTranslating = true;
  try {
    // Update document language tag and uniform non-English typography state
    document.documentElement.lang = targetLang;
    const isEn = (targetLang === 'en');
    if (isEn) {
      document.documentElement.removeAttribute('data-civic-i18n-uniform');
    } else {
      ensureCivicNonEnglishTypographyStyles();
      document.documentElement.setAttribute('data-civic-i18n-uniform', 'true');
    }

    // Translate page <title>
    if (window._origDocTitle === undefined) {
      window._origDocTitle = document.title || '';
    }
    document.title = (targetLang === 'en')
      ? window._origDocTitle
      : translateTextString(window._origDocTitle, targetLang);

    // Sync all language dropdowns on the page
    document.querySelectorAll('select#lang-select, select#header-lang-select, select.civic-lang-switcher').forEach(sel => {
      if (sel && sel.value !== targetLang) {
        sel.value = targetLang;
      }
    });

    // Text nodes walker (skips icons, scripts, styles, svg, and language switchers)
    const walker = document.createTreeWalker(
      document.body,
      NodeFilter.SHOW_TEXT,
      {
        acceptNode: function(node) {
          const parent = node.parentElement;
          if (!parent) return NodeFilter.FILTER_REJECT;
          const parentTag = parent.tagName.toLowerCase();
          if (
            parentTag === 'script' ||
            parentTag === 'style' ||
            parentTag === 'noscript' ||
            parentTag === 'option' ||
            parentTag === 'select' ||
            parentTag === 'textarea' ||
            parentTag === 'code' ||
            parentTag === 'pre' ||
            parentTag === 'svg'
          ) {
            return NodeFilter.FILTER_REJECT;
          }
          if (
            parent.closest &&
            parent.closest('.civic-lang-switcher, #header-lang-select, #lang-select, .material-symbols-outlined, .material-icons, svg, [data-no-i18n]')
          ) {
            return NodeFilter.FILTER_REJECT;
          }
          const text = node.nodeValue.trim();
          if (!text || text.length < 2) return NodeFilter.FILTER_SKIP;
          return NodeFilter.FILTER_ACCEPT;
        }
      }
    );

    const textNodes = [];
    while (walker.nextNode()) {
      textNodes.push(walker.currentNode);
    }

    for (let i = 0; i < textNodes.length; i++) {
      const node = textNodes[i];
      if (node._fullOrigValue === undefined || (node._lastTranslatedValue !== undefined && node.nodeValue !== node._lastTranslatedValue)) {
        node._fullOrigValue = node.nodeValue;
      }
      const fullOrig = node._fullOrigValue;
      if (isEn) {
        const cleanEn = window.civicNormalizeMixedTextForEnglish(fullOrig);
        node._fullOrigValue = cleanEn;
        if (node.nodeValue !== cleanEn) node.nodeValue = cleanEn;
        node._lastTranslatedValue = cleanEn;
        continue;
      }

      const translated = translateTextString(fullOrig, targetLang);
      if (translated !== fullOrig) {
        const leadingMatch = fullOrig.match(/^\s*/);
        const trailingMatch = fullOrig.match(/\s*$/);
        const leading = leadingMatch ? leadingMatch[0] : '';
        const trailing = trailingMatch ? trailingMatch[0] : '';
        const nextVal = leading + translated.trim() + trailing;
        if (node.nodeValue !== nextVal) node.nodeValue = nextVal;
        node._lastTranslatedValue = nextVal;
      } else {
        if (node.nodeValue !== fullOrig) node.nodeValue = fullOrig;
        node._lastTranslatedValue = fullOrig;
      }
    }

    // Translate <option> elements in non-language <select> elements
    document.querySelectorAll('select:not(.civic-lang-switcher):not(#header-lang-select):not(#lang-select) option').forEach(opt => {
      if (opt._origText === undefined) {
        opt._origText = opt.textContent || '';
      }
      opt.textContent = isEn ? opt._origText : translateTextString(opt._origText, targetLang);
    });

    // Translate placeholders on inputs and textareas
    document.querySelectorAll('input[placeholder], textarea[placeholder]').forEach(el => {
      if (el._origPlaceholder === undefined) {
        el._origPlaceholder = el.getAttribute('placeholder') || '';
      }
      el.setAttribute('placeholder', isEn ? el._origPlaceholder : translateTextString(el._origPlaceholder, targetLang));
    });

    // Translate button/submit input values
    document.querySelectorAll('input[type="button"][value], input[type="submit"][value]').forEach(el => {
      if (el._origValue === undefined) {
        el._origValue = el.getAttribute('value') || '';
      }
      el.setAttribute('value', isEn ? el._origValue : translateTextString(el._origValue, targetLang));
    });

    // Translate title and aria-label attributes
    document.querySelectorAll('[title]').forEach(el => {
      if (el._origTitle === undefined) {
        el._origTitle = el.getAttribute('title') || '';
      }
      el.setAttribute('title', isEn ? el._origTitle : translateTextString(el._origTitle, targetLang));
    });
    document.querySelectorAll('[aria-label]').forEach(el => {
      if (el._origAriaLabel === undefined) {
        el._origAriaLabel = el.getAttribute('aria-label') || '';
      }
      el.setAttribute('aria-label', isEn ? el._origAriaLabel : translateTextString(el._origAriaLabel, targetLang));
    });
  } finally {
    _civicTranslating = false;
  }
}

/**
 * Public language switcher function called whenever user picks a language
 */
window.setCivicLanguage = function(langCode) {
  if (!langCode) return;
  const normalizedCode = CIVIC_VALID_LANG_CODES.includes(String(langCode).trim().toLowerCase())
    ? String(langCode).trim().toLowerCase()
    : 'en';
  localStorage.setItem('civic_lang', normalizedCode);
  translateDOM(normalizedCode);

  // Dispatch custom event for pages with specialized reactive dynamic UI
  window.dispatchEvent(new CustomEvent('civicLanguageChanged', { detail: { lang: normalizedCode } }));
};

// Auto-run on DOM ready and observe dynamic DOM updates (OTP banners, Supabase cards, etc.)
document.addEventListener('DOMContentLoaded', () => {
  const savedLang = window.getCivicLanguage();
  localStorage.setItem('civic_lang', savedLang);
  translateDOM(savedLang);

  let _debounceTimer = null;
  const observer = new MutationObserver((mutations) => {
    if (_civicTranslating) return;
    const activeLang = window.getCivicLanguage();
    if (activeLang === 'en') {
      const hasAddedMixed = mutations.some(m =>
        Array.from(m.addedNodes || []).some(n => {
          if (n.nodeType === 1 && n.closest && n.closest('.civic-lang-switcher, #header-lang-select, #lang-select, [data-no-i18n]')) return false;
          const txt = n.textContent || n.nodeValue || '';
          return CIVIC_NON_LATIN_SCRIPT_RX.test(txt);
        })
      );
      if (!hasAddedMixed) return;
    }
    clearTimeout(_debounceTimer);
    _debounceTimer = setTimeout(() => {
      translateDOM(activeLang);
    }, 60);
  });
  if (document.body) {
    observer.observe(document.body, { childList: true, subtree: true });
  }
});
