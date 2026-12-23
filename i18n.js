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
  "📞 1800-425-4242 (Toll Free)": { "ta": "📞 1800-425-4242 (கட்டணமில்லா அழைப்பு)", "hi": "📞 1800-425-4242 (टोल फ्री)", "es": "📞 1800-425-4242 (Línea Gratuita)", "de": "📞 1800-425-4242 (Gebührenfrei)", "ja": "📞 1800-425-4242 (通話無料)" },
  "Modules": { "ta": "பிரிவுகள்", "hi": "मॉड्यूल", "es": "Módulos", "de": "Module", "ja": "モジュール" },
  "Module": { "ta": "பிரிவு", "hi": "मॉड्यूल", "es": "Módulo", "de": "Modul", "ja": "モジュール" },
  "Focus": { "ta": "கவனம்", "hi": "फ़ोकस", "es": "Enfoque", "de": "Fokus", "ja": "対象地域" },
  "Scope": { "ta": "வரம்பு", "hi": "दायरा", "es": "Alcance", "de": "Bereich", "ja": "範囲" },
  "Scope:": { "ta": "வரம்பு:", "hi": "दायरा:", "es": "Alcance:", "de": "Bereich:", "ja": "範囲:" },
  "Blocked": { "ta": "தடுக்கப்பட்டது", "hi": "अवरुद्ध", "es": "Bloqueado", "de": "Gesperrt", "ja": "ブロック済み" },
  "Unread": { "ta": "படிக்காதவை", "hi": "अपठित", "es": "Sin leer", "de": "Ungelesen", "ja": "未読" },
  "Accepted": { "ta": "ஏற்றுக்கொள்ளப்பட்டது", "hi": "स्वीकृत", "es": "Aceptado", "de": "Akzeptiert", "ja": "承認済み" },
  "Accept": { "ta": "ஏற்கவும்", "hi": "स्वीकार करें", "es": "Aceptar", "de": "Akzeptieren", "ja": "承認" },
  "Rejected": { "ta": "நிராகரிக்கப்பட்டது", "hi": "अस्वीकृत", "es": "Rechazado", "de": "Abgelehnt", "ja": "却下" },
  "Approved": { "ta": "அனுமதிக்கப்பட்டது", "hi": "मंज़ूर", "es": "Aprobado", "de": "Genehmigt", "ja": "承認済み" },
  "Not Completed": { "ta": "முடிவடையவில்லை", "hi": "पूर्ण नहीं हुआ", "es": "No completado", "de": "Nicht abgeschlossen", "ja": "未完了" },
  "Not Accepted": { "ta": "ஏற்கப்படவில்லை", "hi": "स्वीकार नहीं किया गया", "es": "No aceptado", "de": "Nicht akzeptiert", "ja": "未承認" },
  "Fake": { "ta": "போலி", "hi": "नकली", "es": "Falso", "de": "Gefälscht", "ja": "虚偽" },
  "Urgent": { "ta": "அவசரம்", "hi": "अत्यावश्यक", "es": "Urgente", "de": "Dringend", "ja": "緊急" },
  "Normal": { "ta": "சாதாரணம்", "hi": "सामान्य", "es": "Normal", "de": "Normal", "ja": "通常" },
  "Official": { "ta": "அதிகாரி", "hi": "अधिकारी", "es": "Oficial", "de": "Beamter", "ja": "担当者" },
  "Officials": { "ta": "அதிகாரிகள்", "hi": "अधिकारीगण", "es": "Oficiales", "de": "Beamte", "ja": "担当者" },
  "User": { "ta": "பயனர்", "hi": "उपयोगकर्ता", "es": "Usuario", "de": "Benutzer", "ja": "ユーザー" },
  "Users": { "ta": "பயனர்கள்", "hi": "उपयोगकर्ता", "es": "Usuarios", "de": "Benutzer", "ja": "ユーザー" },
  "Message": { "ta": "செய்தி", "hi": "संदेश", "es": "Mensaje", "de": "Nachricht", "ja": "メッセージ" },
  "Messages": { "ta": "செய்திகள்", "hi": "संदेश", "es": "Mensajes", "de": "Nachrichten", "ja": "メッセージ" },
  "Close": { "ta": "மூடு", "hi": "बंद करें", "es": "Cerrar", "de": "Schließen", "ja": "閉じる" },
  "Save": { "ta": "சேமி", "hi": "सहेजें", "es": "Guardar", "de": "Speichern", "ja": "保存" },
  "Copy": { "ta": "நகலெடு", "hi": "कॉपी करें", "es": "Copiar", "de": "Kopieren", "ja": "コピー" },
  "Copied": { "ta": "நகலெடுக்கப்பட்டது", "hi": "कॉपी हो गया", "es": "Copiado", "de": "Kopiert", "ja": "コピー済み" },
  "Copied!": { "ta": "நகலெடுக்கப்பட்டது!", "hi": "कॉपी हो गया!", "es": "¡Copiado!", "de": "Kopiert!", "ja": "コピーしました!" },
  "Sent": { "ta": "அனுப்பப்பட்டது", "hi": "भेजा गया", "es": "Enviado", "de": "Gesendet", "ja": "送信済み" },
  "Refresh": { "ta": "புதுப்பி", "hi": "रीफ्रेश करें", "es": "Actualizar", "de": "Aktualisieren", "ja": "更新" },
  "Inspect": { "ta": "ஆய்வு செய்", "hi": "निरीक्षण करें", "es": "Inspeccionar", "de": "Prüfen", "ja": "点検" },
  "Discard": { "ta": "நிராகரி", "hi": "हटाएं", "es": "Descartar", "de": "Verwerfen", "ja": "破棄" },
  "Dismiss": { "ta": "தள்ளுபடி செய்", "hi": "खारिज करें", "es": "Descartar", "de": "Schließen", "ja": "閉じる" },
  "Enlarge": { "ta": "பெரிதாக்கு", "hi": "बड़ा करें", "es": "Ampliar", "de": "Vergrößern", "ja": "拡大" },
  "Minimize": { "ta": "சுருக்கு", "hi": "छोटा करें", "es": "Minimizar", "de": "Minimieren", "ja": "最小化" },
  "Search": { "ta": "தேடு", "hi": "खोजें", "es": "Buscar", "de": "Suchen", "ja": "検索" },
  "Choose": { "ta": "தேர்ந்தெடு", "hi": "चुनें", "es": "Elegir", "de": "Auswählen", "ja": "選択" },
  "Ack": { "ta": "உறுதி", "hi": "पुष्टि", "es": "Acuse", "de": "Bestätigt", "ja": "確認" },
  "Acknowledged": { "ta": "பெறப்பட்டது உறுதி", "hi": "प्राप्ति की पुष्टि हुई", "es": "Recibido", "de": "Bestätigt", "ja": "受領確認済み" },
  "Added": { "ta": "சேர்க்கப்பட்டது", "hi": "जोड़ा गया", "es": "Añadido", "de": "Hinzugefügt", "ja": "追加済み" },
  "Marked": { "ta": "குறிக்கப்பட்டது", "hi": "चिह्नित किया गया", "es": "Marcado", "de": "Markiert", "ja": "記録済み" },
  "Audit": { "ta": "தணிக்கை", "hi": "ऑडिट", "es": "Auditoría", "de": "Prüfung", "ja": "監査" },
  "Category": { "ta": "வகை", "hi": "श्रेणी", "es": "Categoría", "de": "Kategorie", "ja": "カテゴリ" },
  "Description": { "ta": "விவரம்", "hi": "विवरण", "es": "Descripción", "de": "Beschreibung", "ja": "説明" },
  "Proof": { "ta": "ஆதாரம்", "hi": "प्रमाण", "es": "Prueba", "de": "Nachweis", "ja": "証拠" },
  "Day": { "ta": "நாள்", "hi": "दिन", "es": "Día", "de": "Tag", "ja": "日" },
  "Click": { "ta": "கிளிக் செய்யவும்", "hi": "क्लिक करें", "es": "Haga clic", "de": "Klicken", "ja": "クリック" },
  "Got It": { "ta": "புரிந்தது", "hi": "समझ गया", "es": "Entendido", "de": "Verstanden", "ja": "了解" },
  "Filtered": { "ta": "வடிகட்டப்பட்டது", "hi": "फ़िल्टर किया गया", "es": "Filtrado", "de": "Gefiltert", "ja": "絞り込み済み" },
  "All": { "ta": "அனைத்தும்", "hi": "सभी", "es": "Todos", "de": "Alle", "ja": "すべて" },
  "and": { "ta": "மற்றும்", "hi": "और", "es": "y", "de": "und", "ja": "および" },
  "or": { "ta": "அல்லது", "hi": "या", "es": "o", "de": "oder", "ja": "または" },
  "Compulsory": { "ta": "கட்டாயம்", "hi": "अनिवार्य", "es": "Obligatorio", "de": "Pflichtfeld", "ja": "必須" },
  "Optional": { "ta": "விருப்பத்தேர்வு", "hi": "वैकल्पिक", "es": "Opcional", "de": "Optional", "ja": "任意" },
  "Not compulsory": { "ta": "கட்டாயமில்லை", "hi": "अनिवार्य नहीं", "es": "No obligatorio", "de": "Nicht erforderlich", "ja": "任意項目" },
  "Not provided": { "ta": "வழங்கப்படவில்லை", "hi": "प्रदान नहीं किया गया", "es": "No proporcionado", "de": "Nicht angegeben", "ja": "未提供" },
  "Not selected yet": { "ta": "இன்னும் தேர்ந்தெடுக்கப்படவில்லை", "hi": "अभी तक चयनित नहीं", "es": "Aún no seleccionado", "de": "Noch nicht ausgewählt", "ja": "未選択" },
  "NOT SELECTED": { "ta": "தேர்ந்தெடுக்கப்படவில்லை", "hi": "चयनित नहीं", "es": "NO SELECCIONADO", "de": "NICHT AUSGEWÄHLT", "ja": "未選択" },
  "Selected ✓": { "ta": "தேர்ந்தெடுக்கப்பட்டது ✓", "hi": "चयनित ✓", "es": "Seleccionado ✓", "de": "Ausgewählt ✓", "ja": "選択済み ✓" },
  "Entered ✓": { "ta": "உள்ளிடப்பட்டது ✓", "hi": "दर्ज किया गया ✓", "es": "Ingresado ✓", "de": "Eingegeben ✓", "ja": "入力済み ✓" },
  "Submitted ✓": { "ta": "சமர்ப்பிக்கப்பட்டது ✓", "hi": "सबमिट किया गया ✓", "es": "Enviado ✓", "de": "Eingereicht ✓", "ja": "送信済み ✓" },
  "Seen ✓": { "ta": "பார்க்கப்பட்டது ✓", "hi": "देखा गया ✓", "es": "Visto ✓", "de": "Gesehen ✓", "ja": "確認済み ✓" },
  "Area Verified ✓": { "ta": "பகுதி சரிபார்க்கப்பட்டது ✓", "hi": "क्षेत्र सत्यापित ✓", "es": "Área verificada ✓", "de": "Gebiet bestätigt ✓", "ja": "エリア確認済み ✓" },
  "Location & City Recorded ✓": { "ta": "இடம் & நகரம் பதிவு செய்யப்பட்டது ✓", "hi": "स्थान और शहर दर्ज ✓", "es": "Ubicación y ciudad registradas ✓", "de": "Ort & Stadt erfasst ✓", "ja": "場所と都市を記録済み ✓" },
  "Approved • Sent to Office ✓": { "ta": "அனுமதிக்கப்பட்டது • அலுவலகத்திற்கு அனுப்பப்பட்டது ✓", "hi": "मंज़ूर • कार्यालय भेजा गया ✓", "es": "Aprobado • Enviado a oficina ✓", "de": "Genehmigt • An Amt gesendet ✓", "ja": "承認済み・担当窓口へ送信 ✓" },
  "Completed & Closed ✓": { "ta": "முடிவடைந்து மூடப்பட்டது ✓", "hi": "पूर्ण और बंद ✓", "es": "Completado y cerrado ✓", "de": "Abgeschlossen & geschlossen ✓", "ja": "完了・クローズ ✓" },
  "Notified Citizen & Admin ✓": { "ta": "குடிமகன் & நிர்வாகிக்கு அறிவிக்கப்பட்டது ✓", "hi": "नागरिक और एडमिन को सूचित किया गया ✓", "es": "Ciudadano y Admin notificados ✓", "de": "Bürger & Admin benachrichtigt ✓", "ja": "市民と管理者に通知済み ✓" },
  "Sent to Admin ✓": { "ta": "நிர்வாகிக்கு அனுப்பப்பட்டது ✓", "hi": "एडमिन को भेजा गया ✓", "es": "Enviado al Admin ✓", "de": "An Admin gesendet ✓", "ja": "管理者へ送信済み ✓" },
  "Verified Fixed on Site ✓": { "ta": "இடத்தில் சரிசெய்யப்பட்டது உறுதி ✓", "hi": "साइट पर मरम्मत सत्यापित ✓", "es": "Reparación verificada en sitio ✓", "de": "Vor Ort behoben ✓", "ja": "現場復旧確認済み ✓" },
  "Civic Member": { "ta": "சிவிக் உறுப்பினர்", "hi": "सिविक सदस्य", "es": "Miembro Cívico", "de": "Civic-Mitglied", "ja": "市民メンバー" },
  "CivicSafe ROAD DNA": { "ta": "சிவிக்சேஃப் சாலை DNA", "hi": "सिविकसेफ रोड DNA", "es": "CivicSafe ROAD DNA", "de": "CivicSafe ROAD DNA", "ja": "CivicSafe 道路DNA" },
  "Nearby Authorities": { "ta": "அருகிலுள்ள அதிகாரிகள்", "hi": "नज़दीकी अधिकारी", "es": "Autoridades Cercanas", "de": "Nahegelegene Behörden", "ja": "近隣の管轄機関" },
  "4 Modules": { "ta": "4 பிரிவுகள்", "hi": "4 मॉड्यूल", "es": "4 Módulos", "de": "4 Module", "ja": "4モジュール" },
  "3 Modules": { "ta": "3 பிரிவுகள்", "hi": "3 मॉड्यूल", "es": "3 Módulos", "de": "3 Module", "ja": "3モジュール" },
  "Authority Official Dashboard": { "ta": "அதிகாரி கட்டுப்பாட்டு முகப்பு", "hi": "अधिकारी आधिकारिक डैशबोर्ड", "es": "Panel Oficial de Autoridad", "de": "Behörden-Dashboard", "ja": "担当者公式ダッシュボード" },
  "Police & Government Authority Portal • Ward 24": { "ta": "காவல்துறை & அரசு அதிகாரிகள் தளம் • வார்டு 24", "hi": "पुलिस और सरकारी प्राधिकरण पोर्टल • वार्ड 24", "es": "Portal de Policía y Autoridad Vial • Distrito 24", "de": "Polizei- & Behördenportal • Bezirk 24", "ja": "警察・自治体道路局ポータル • 第24区" },
  "Jurisdiction Active": { "ta": "அதிகார எல்லை செயலில்", "hi": "क्षेत्राधिकार सक्रिय", "es": "Jurisdicción activa", "de": "Zuständigkeit aktiv", "ja": "管轄有効" },
  "Inspect Admin notifications & verified civic complaints": { "ta": "நிர்வாக அறிவிப்புகள் & சரிபார்க்கப்பட்ட புகார்களை ஆய்வு செய்யவும்", "hi": "एडमिन सूचनाएं और सत्यापित नागरिक शिकायतें देखें", "es": "Revisar notificaciones de Admin y quejas verificadas", "de": "Admin-Meldungen & geprüfte Beschwerden einsehen", "ja": "管理者通知と確認済み苦情を確認" },
  "Open Authority Profile (Admin Only)": { "ta": "அதிகாரி சுயவிவரத்தைத் திற (நிர்வாகி மட்டும்)", "hi": "अधिकारी प्रोफ़ाइल खोलें (केवल एडमिन)", "es": "Abrir perfil de autoridad (solo Admin)", "de": "Behördenprofil öffnen (nur Admin)", "ja": "担当者プロフィールを開く（管理者専用）" },
  "Needs review": { "ta": "ஆய்வு தேவை", "hi": "समीक्षा आवश्यक", "es": "Requiere revisión", "de": "Prüfung nötig", "ja": "要確認" },
  "In repair": { "ta": "பழுதுபார்ப்பில்", "hi": "मरम्मत जारी", "es": "En reparación", "de": "In Reparatur", "ja": "修理中" },
  "Alerts & Dispatches from Admin": { "ta": "நிர்வாகியிடமிருந்து எச்சரிக்கைகள் & அனுப்புதல்கள்", "hi": "एडमिन से अलर्ट और डिस्पैच", "es": "Alertas y despachos del Admin", "de": "Meldungen & Zuweisungen vom Admin", "ja": "管理者からの通知・配属" },
  "Priority-ordered unique dispatches from Admin": { "ta": "நிர்வாகியிடமிருந்து முன்னுரிமை அடிப்படையிலான அனுப்புதல்கள்", "hi": "एडमिन से प्राथमिकता क्रम में भेजी गई रिपोर्ट्स", "es": "Despachos únicos priorizados por el Admin", "de": "Priorisierte Zuweisungen vom Admin", "ja": "管理者からの優先順配信" },
  "Loading Admin alerts...": { "ta": "நிர்வாக எச்சரிக்கைகள் ஏற்றப்படுகின்றன...", "hi": "एडमिन अलर्ट लोड हो रहे हैं...", "es": "Cargando alertas del Admin...", "de": "Admin-Meldungen werden geladen...", "ja": "管理者通知を読み込み中..." },
  "Accepted Reports by Place → Authority & Govt. Management": { "ta": "இடத்தின் அடிப்படையில் ஏற்கப்பட்ட புகார்கள் → அதிகாரி & அரசு நிர்வாகம்", "hi": "स्थान के अनुसार स्वीकृत रिपोर्ट्स → प्राधिकरण और सरकारी प्रबंधन", "es": "Reportes aceptados por lugar → Autoridad y gestión", "de": "Akzeptierte Berichte nach Ort → Behörde & Verwaltung", "ja": "地域別承認済み報告 → 管轄機関・行政" },
  "City & place verification routing across departments": { "ta": "துறைகளுக்கு இடையிலான நகரம் & இட சரிபார்ப்பு வழித்தடம்", "hi": "विभागों में शहर और स्थान सत्यापन रूटिंग", "es": "Enrutamiento de verificación por ciudad entre departamentos", "de": "Stadt- und Ortsprüfung zwischen Abteilungen", "ja": "部門間の都市・地点確認ルーティング" },
  "All Places / Cities": { "ta": "அனைத்து இடங்கள் / நகரங்கள்", "hi": "सभी स्थान / शहर", "es": "Todos los lugares / ciudades", "de": "Alle Orte / Städte", "ja": "すべての地域・都市" },
  "Admin-Approved Complaints": { "ta": "நிர்வாகி அனுமதித்த புகார்கள்", "hi": "एडमिन द्वारा स्वीकृत शिकायतें", "es": "Quejas aprobadas por Admin", "de": "Vom Admin genehmigte Beschwerden", "ja": "管理者承認済みの苦情" },
  "Ready to inspect complaints, notify citizens & update repair status?": { "ta": "புகார்களை ஆய்வு செய்யவும், குடிமக்களுக்கு அறிவிக்கவும், பழுது நிலை புதுப்பிக்கவும் தயாரா?", "hi": "शिकायतों का निरीक्षण करने, नागरिकों को सूचित करने और मरम्मत स्थिति अपडेट करने के लिए तैयार हैं?", "es": "¿Listo para inspeccionar quejas, notificar ciudadanos y actualizar reparaciones?", "de": "Bereit zur Prüfung, Benachrichtigung und Reparaturaktualisierung?", "ja": "苦情の点検、市民への通知、修理状況の更新を行いますか？" },
  "1. Acknowledge & Repair Timeline": { "ta": "1. ஒப்புதல் & பழுதுபார்ப்பு கால அளவு", "hi": "1. पावती और मरम्मत समय-सीमा", "es": "1. Acuse y plazo de reparación", "de": "1. Eingangsbestätigung & Reparaturzeit", "ja": "1. 受領確認と修理予定期間" },
  "2. Site Inspection Decision": { "ta": "2. கள ஆய்வு முடிவு", "hi": "2. स्थल निरीक्षण निर्णय", "es": "2. Decisión de inspección en sitio", "de": "2. Vor-Ort-Prüfungsentscheidung", "ja": "2. 現場点検の判断" },
  "3. Final Completion Status & Optional Proof": { "ta": "3. இறுதி நிறைவு நிலை & விருப்ப ஆதாரம்", "hi": "3. अंतिम पूर्णता स्थिति और वैकल्पिक प्रमाण", "es": "3. Estado final y prueba opcional", "de": "3. Abschlussstatus & optionaler Nachweis", "ja": "3. 完了状況と任意証拠" },
  "12 Hours — Urgent Dispatch": { "ta": "12 மணிநேரம் — அவசர அனுப்புதல்", "hi": "12 घंटे — तत्काल कार्रवाई", "es": "12 Horas — Despacho urgente", "de": "12 Stunden — Eil-Einsatz", "ja": "12時間 — 緊急出動" },
  "24 Hours (1 Day) — Priority Fix": { "ta": "24 மணிநேரம் (1 நாள்) — முன்னுரிமை சரிசெய்தல்", "hi": "24 घंटे (1 दिन) — प्राथमिकता सुधार", "es": "24 Horas (1 Día) — Reparación prioritaria", "de": "24 Stunden (1 Tag) — Priorität", "ja": "24時間（1日）— 優先修理" },
  "48 Hours (2 Days) — Standard Repair": { "ta": "48 மணிநேரம் (2 நாட்கள்) — வழக்கமான பழுதுபார்ப்பு", "hi": "48 घंटे (2 दिन) — मानक मरम्मत", "es": "48 Horas (2 Días) — Reparación estándar", "de": "48 Stunden (2 Tage) — Standardreparatur", "ja": "48時間（2日）— 通常修理" },
  "72 Hours (3 Days) — Scheduled Crew": { "ta": "72 மணிநேரம் (3 நாட்கள்) — திட்டமிடப்பட்ட குழு", "hi": "72 घंटे (3 दिन) — निर्धारित टीम", "es": "72 Horas (3 Días) — Cuadrilla programada", "de": "72 Stunden (3 Tage) — Geplanter Einsatz", "ja": "72時間（3日）— 予定作業" },
  "5 Days — Major Resurfacing": { "ta": "5 நாட்கள் — பெரிய சாலை சீரமைப்பு", "hi": "5 दिन — प्रमुख सड़क पुनर्सतह", "es": "5 Días — Repavimentación mayor", "de": "5 Tage — Größere Sanierung", "ja": "5日 — 大規模舗装工事" },
  "7 Days — Structural Repair": { "ta": "7 நாட்கள் — கட்டமைப்பு பழுதுபார்ப்பு", "hi": "7 दिन — संरचनात्मक मरम्मत", "es": "7 Días — Reparación estructural", "de": "7 Tage — Strukturelle Reparatur", "ja": "7日 — 構造補修" },
  "Custom Duration...": { "ta": "தனிப்பயன் கால அளவு...", "hi": "कस्टम अवधि...", "es": "Duración personalizada...", "de": "Benutzerdefinierte Dauer...", "ja": "任意の期間..." },
  "e.g. 36 Hours": { "ta": "எ.கா. 36 மணிநேரம்", "hi": "जैसे 36 घंटे", "es": "ej. 36 Horas", "de": "z. B. 36 Stunden", "ja": "例: 36時間" },
  "Short message to Citizen & Admin...": { "ta": "குடிமகன் & நிர்வாகிக்கு சுருக்கமான செய்தி...", "hi": "नागरिक और एडमिन के लिए संक्षिप्त संदेश...", "es": "Mensaje breve al Ciudadano y Admin...", "de": "Kurze Nachricht an Bürger & Admin...", "ja": "市民と管理者への短いメッセージ..." },
  "Notify Citizen & Admin": { "ta": "குடிமகன் & நிர்வாகிக்கு அறிவி", "hi": "नागरिक और एडमिन को सूचित करें", "es": "Notificar a Ciudadano y Admin", "de": "Bürger & Admin benachrichtigen", "ja": "市民と管理者に通知" },
  "Notification sent to Citizen & Admin!": { "ta": "குடிமகன் & நிர்வாகிக்கு அறிவிப்பு அனுப்பப்பட்டது!", "hi": "नागरिक और एडमिन को सूचना भेजी गई!", "es": "¡Notificación enviada a Ciudadano y Admin!", "de": "Benachrichtigung an Bürger & Admin gesendet!", "ja": "市民と管理者に通知しました！" },
  "Shown to Citizen & Admin": { "ta": "குடிமகன் & நிர்வாகிக்கு காண்பிக்கப்படும்", "hi": "नागरिक और एडमिन को दिखाया गया", "es": "Mostrado a Ciudadano y Admin", "de": "Für Bürger & Admin sichtbar", "ja": "市民と管理者に表示" },
  "Shared with Citizen & Admin so users can confirm repair after this time.": { "ta": "இந்த நேரத்திற்குப் பிறகு பயனர்கள் சரிசெய்தலை உறுதிப்படுத்த குடிமகன் & நிர்வாகியுடன் பகிரப்பட்டது.", "hi": "नागरिक और एडमिन के साथ साझा किया गया ताकि उपयोगकर्ता इस समय के बाद मरम्मत की पुष्टि कर सकें।", "es": "Compartido con Ciudadano y Admin para confirmar la reparación tras este plazo.", "de": "Mit Bürger & Admin geteilt zur Bestätigung nach dieser Zeit.", "ja": "この時間後に修理確認できるよう市民と管理者に共有されます。" },
  "Received & Seen": { "ta": "பெறப்பட்டது & பார்க்கப்பட்டது", "hi": "प्राप्त और देखा गया", "es": "Recibido y visto", "de": "Erhalten & gesehen", "ja": "受領・確認済み" },
  "Accepted for Action": { "ta": "நடவடிக்கைக்கு ஏற்கப்பட்டது", "hi": "कार्रवाई के लिए स्वीकृत", "es": "Aceptado para acción", "de": "Zur Bearbeitung angenommen", "ja": "対応承認済み" },
  "Confirmed for Repair": { "ta": "பழுதுபார்ப்புக்கு உறுதி செய்யப்பட்டது", "hi": "मरम्मत के लिए पुष्टि की गई", "es": "Confirmado para reparación", "de": "Zur Reparatur bestätigt", "ja": "修理確定" },
  "Still Needs Repair (Hazard Present)": { "ta": "இன்னும் பழுது தேவை (ஆபத்து உள்ளது)", "hi": "अभी भी मरम्मत आवश्यक (खतरा मौजूद)", "es": "Aún requiere reparación (peligro presente)", "de": "Reparatur noch nötig (Gefahr)", "ja": "要修理（危険あり）" },
  "Confirm On-Site Road Status": { "ta": "கள சாலை நிலையை உறுதி செய்", "hi": "स्थल पर सड़क की स्थिति की पुष्टि करें", "es": "Confirmar estado vial en sitio", "de": "Straßenzustand vor Ort bestätigen", "ja": "現場道路状況を確認" },
  "Confirm On-Site Status": { "ta": "கள நிலையை உறுதி செய்", "hi": "स्थल स्थिति की पुष्टि करें", "es": "Confirmar estado en sitio", "de": "Status vor Ort bestätigen", "ja": "現場状況を確認" },
  "Confirm Repair Needed": { "ta": "பழுது தேவை என்பதை உறுதி செய்", "hi": "मरम्मत आवश्यक होने की पुष्टि करें", "es": "Confirmar reparación necesaria", "de": "Reparaturbedarf bestätigen", "ja": "修理必要を確認" },
  "Current Condition at Spot": { "ta": "இடத்தின் தற்போதைய நிலை", "hi": "स्थल पर वर्तमान स्थिति", "es": "Condición actual en el sitio", "de": "Aktueller Zustand vor Ort", "ja": "現場の現在の状態" },
  "Let the system know what you currently see at this road location.": { "ta": "இந்த சாலை இடத்தில் நீங்கள் தற்போது காண்பதை கணினிக்குத் தெரிவிக்கவும்.", "hi": "सिस्टम को बताएं कि आप वर्तमान में इस सड़क स्थान पर क्या देख रहे हैं।", "es": "Indique al sistema lo que observa actualmente en esta ubicación vial.", "de": "Teilen Sie dem System mit, was Sie aktuell vor Ort sehen.", "ja": "この道路地点の現在の状況をシステムに報告してください。" },
  "Mark resolved or explain why work is still pending": { "ta": "தீர்க்கப்பட்டதாகக் குறிக்கவும் அல்லது பணி ஏன் நிலுவையில் உள்ளது என விளக்கவும்", "hi": "समाधान चिह्नित करें या बताएं कि कार्य क्यों लंबित है", "es": "Marcar como resuelto o explicar por qué sigue pendiente", "de": "Als gelöst markieren oder Grund für Verzögerung angeben", "ja": "解決済みにするか未完了の理由を記入" },
  "Completion Proof (Optional)": { "ta": "நிறைவு ஆதாரம் (விருப்பத்தேர்வு)", "hi": "पूर्णता प्रमाण (वैकल्पिक)", "es": "Prueba de finalización (opcional)", "de": "Abschlussnachweis (optional)", "ja": "完了証明（任意）" },
  "Attach Photo / PDF": { "ta": "புகைப்படம் / PDF இணைக்கவும்", "hi": "फ़ोटो / PDF संलग्न करें", "es": "Adjuntar foto / PDF", "de": "Foto / PDF anhängen", "ja": "写真・PDFを添付" },
  "Attach Site Photo": { "ta": "களப் புகைப்படம் இணைக்கவும்", "hi": "साइट फ़ोटो संलग्न करें", "es": "Adjuntar foto del sitio", "de": "Standortfoto anhängen", "ja": "現場写真を添付" },
  "Attach Optional Proof (Photo / PDF)": { "ta": "விருப்ப ஆதாரம் இணைக்கவும் (புகைப்படம் / PDF)", "hi": "वैकल्पिक प्रमाण संलग्न करें (फ़ोटो / PDF)", "es": "Adjuntar prueba opcional (Foto / PDF)", "de": "Optionalen Nachweis anhängen (Foto / PDF)", "ja": "任意証拠を添付（写真・PDF）" },
  "Optional authority field photo": { "ta": "விருப்ப அதிகாரி களப் புகைப்படம்", "hi": "वैकल्पिक अधिकारी फ़ील्ड फ़ोटो", "es": "Foto de campo opcional de autoridad", "de": "Optionales Behördenfoto vor Ort", "ja": "担当者による任意現場写真" },
  "Optional proof attached": { "ta": "விருப்ப ஆதாரம் இணைக்கப்பட்டது", "hi": "वैकल्पिक प्रमाण संलग्न", "es": "Prueba opcional adjunta", "de": "Optionaler Nachweis angehängt", "ja": "任意証拠添付済み" },
  "Work Order # or proof note (optional)": { "ta": "பணி ஆணை எண் அல்லது ஆதார குறிப்பு (விருப்பத்தேர்வு)", "hi": "कार्य आदेश संख्या या प्रमाण नोट (वैकल्पिक)", "es": "N.º de orden o nota de prueba (opcional)", "de": "Arbeitsauftrags-Nr. oder Notiz (optional)", "ja": "作業指示番号または証明メモ（任意）" },
  "Reason Why Not Completed": { "ta": "முடிவடையாததற்கான காரணம்", "hi": "पूर्ण न होने का कारण", "es": "Motivo de no finalización", "de": "Grund für Nichtabschluss", "ja": "未完了の理由" },
  "Enter exact reason why this repair is not completed yet...": { "ta": "இந்த பழுதுபார்ப்பு ஏன் இன்னும் முடியவில்லை என்பதற்கான சரியான காரணத்தை உள்ளிடவும்...", "hi": "यह मरम्मत अभी तक पूरी क्यों नहीं हुई है, इसका सटीक कारण दर्ज करें...", "es": "Ingrese el motivo exacto por el cual aún no se completa...", "de": "Geben Sie den genauen Grund an, warum die Reparatur noch offen ist...", "ja": "修理が未完了の正確な理由を入力してください..." },
  "Enter pending reason": { "ta": "நிலுவை காரணத்தை உள்ளிடவும்", "hi": "लंबित कारण दर्ज करें", "es": "Ingrese motivo pendiente", "de": "Offenen Grund eingeben", "ja": "保留理由を入力" },
  "+ Materials Pending": { "ta": "+ பொருட்கள் நிலுவையில்", "hi": "+ सामग्री लंबित", "es": "+ Materiales pendientes", "de": "+ Material ausstehend", "ja": "+ 資材待ち" },
  "+ Traffic Permit": { "ta": "+ போக்குவரத்து அனுமதி", "hi": "+ यातायात अनुमति", "es": "+ Permiso de tráfico", "de": "+ Verkehrsgenehmigung", "ja": "+ 交通許可待ち" },
  "+ Utility Clearance": { "ta": "+ பயன்பாட்டு அனுமதி", "hi": "+ उपयोगिता स्वीकृति", "es": "+ Autorización de servicios", "de": "+ Leitungsfreigabe", "ja": "+ 埋設物確認待ち" },
  "+ Weather Delay": { "ta": "+ வானிலை தாமதம்", "hi": "+ मौसम देरी", "es": "+ Retraso por clima", "de": "+ Wetterverzögerung", "ja": "+ 天候による遅延" },
  "Confirm Completed & Proceed for Further Reports": { "ta": "முடிவடைந்ததை உறுதி செய்து அடுத்த புகார்களுக்குச் செல்லவும்", "hi": "पूर्ण होने की पुष्टि करें और अगली रिपोर्ट्स पर जाएं", "es": "Confirmar completado y continuar", "de": "Abschluss bestätigen & weiter", "ja": "完了を確認して次の報告へ進む" },
  "Proceed to Next Report": { "ta": "அடுத்த புகாருக்குச் செல்லவும்", "hi": "अगली रिपोर्ट पर जाएं", "es": "Continuar al siguiente reporte", "de": "Zum nächsten Bericht", "ja": "次の報告へ進む" },
  "Problem Confirmed Completed! Citizen & Admin Notified.": { "ta": "பிரச்சனை முடிவடைந்தது உறுதி செய்யப்பட்டது! குடிமகன் & நிர்வாகிக்கு அறிவிக்கப்பட்டது.", "hi": "समस्या पूर्ण होने की पुष्टि हुई! नागरिक और एडमिन को सूचित किया गया।", "es": "¡Problema confirmado como completado! Ciudadano y Admin notificados.", "de": "Problem als behoben bestätigt! Bürger & Admin benachrichtigt.", "ja": "完了が確認されました！市民と管理者に通知済み。" },
  "No accepted reports assigned yet.": { "ta": "இதுவரை ஏற்கப்பட்ட புகார்கள் ஒதுக்கப்படவில்லை.", "hi": "अभी तक कोई स्वीकृत रिपोर्ट आवंटित नहीं हुई है।", "es": "Aún no hay reportes aceptados asignados.", "de": "Noch keine akzeptierten Berichte zugewiesen.", "ja": "承認済みの担当報告はまだありません。" },
  "No complaints assigned yet.": { "ta": "இதுவரை புகார்கள் ஒதுக்கப்படவில்லை.", "hi": "अभी तक कोई शिकायत आवंटित नहीं हुई है।", "es": "Aún no hay quejas asignadas.", "de": "Noch keine Beschwerden zugewiesen.", "ja": "担当苦情はまだありません。" },
  "No receipt messages sent yet.": { "ta": "இதுவரை ஒப்புகை செய்திகள் அனுப்பப்படவில்லை.", "hi": "अभी तक कोई रसीद संदेश नहीं भेजा गया है।", "es": "Aún no se enviaron mensajes de acuse.", "de": "Noch keine Eingangsbestätigungen gesendet.", "ja": "受領メッセージはまだ送信されていません。" },
  "No receipt or status messages sent for this report yet.": { "ta": "இந்தப் புகாருக்கு இன்னும் ஒப்புகை அல்லது நிலை செய்திகள் அனுப்பப்படவில்லை.", "hi": "इस रिपोर्ट के लिए अभी तक कोई रसीद या स्थिति संदेश नहीं भेजा गया है।", "es": "Aún no hay mensajes de recibo o estado para este reporte.", "de": "Noch keine Empfangs- oder Statusmeldungen für diesen Bericht.", "ja": "この報告への受領・状況メッセージはまだありません。" },
  "No active complaint selected": { "ta": "செயலில் உள்ள புகார் தேர்ந்தெடுக்கப்படவில்லை", "hi": "कोई सक्रिय शिकायत चयनित नहीं", "es": "Ninguna queja activa seleccionada", "de": "Keine aktive Beschwerde ausgewählt", "ja": "有効な苦情が選択されていません" },
  "Select a complaint on the left": { "ta": "இடதுபுறத்தில் உள்ள புகாரைத் தேர்ந்தெடுக்கவும்", "hi": "बाईं ओर से कोई शिकायत चुनें", "es": "Seleccione una queja a la izquierda", "de": "Wählen Sie links eine Beschwerde", "ja": "左側から苦情を選択してください" },
  "Nearby & Peer Authorities Reference": { "ta": "அருகிலுள்ள & இணை அதிகாரிகள் குறிப்பு", "hi": "नज़दीकी और सहयोगी प्राधिकरण संदर्भ", "es": "Referencia de autoridades cercanas y pares", "de": "Nahegelegene & Partner-Behörden", "ja": "近隣・連携管轄機関リファレンス" },
  "Active Region": { "ta": "செயலில் உள்ள பகுதி", "hi": "सक्रिय क्षेत्र", "es": "Región activa", "de": "Aktive Region", "ja": "対象地域" },
  "Verify and connect with neighboring or same-city authorities—whether coordinating road repairs or cross-checking any application difficulties.": { "ta": "சாலைப் பழுதுகளை ஒருங்கிணைக்கவோ அல்லது பயன்பாட்டு சிக்கல்களைச் சரிபார்க்கவோ அருகிலுள்ள அல்லது அதே நகர அதிகாரிகளுடன் இணையவும்.", "hi": "सड़क मरम्मत के समन्वय या किसी भी ऐप समस्या की क्रॉस-चेकिंग के लिए नज़दीकी या उसी शहर के अधिकारियों से जुड़ें और सत्यापित करें।", "es": "Verifique y conecte con autoridades cercanas o de la misma ciudad para coordinar reparaciones o revisar incidencias.", "de": "Verbinden Sie sich zur Abstimmung mit Behörden derselben Stadt oder Nachbarregionen.", "ja": "道路補修の連携やアプリ上の課題確認のため、近隣・同一都市の担当機関と連絡・確認できます。" },
  "Search authority, city, state, ID...": { "ta": "அதிகாரி, நகரம், மாநிலம், ID தேடு...", "hi": "अधिकारी, शहर, राज्य, ID खोजें...", "es": "Buscar autoridad, ciudad, estado, ID...", "de": "Behörde, Stadt, Bundesland, ID suchen...", "ja": "機関、都市、州、IDを検索..." },
  "Same City & Neighbors": { "ta": "அதே நகரம் & அண்டைப் பகுதிகள்", "hi": "उसी शहर और पड़ोसी", "es": "Misma ciudad y vecinos", "de": "Gleiche Stadt & Nachbarn", "ja": "同一都市と近隣" },
  "Same City / District Only": { "ta": "அதே நகரம் / மாவட்டம் மட்டும்", "hi": "केवल उसी शहर / ज़िले", "es": "Solo misma ciudad / distrito", "de": "Nur gleiche Stadt / Bezirk", "ja": "同一都市・地区のみ" },
  "Same City / District": { "ta": "அதே நகரம் / மாவட்டம்", "hi": "उसी शहर / ज़िला", "es": "Misma ciudad / distrito", "de": "Gleiche Stadt / Bezirk", "ja": "同一都市・地区" },
  "Neighboring Corridors": { "ta": "அண்டை வழித்தடங்கள்", "hi": "पड़ोसी कॉरिडोर", "es": "Corredores vecinos", "de": "Nachbarkorridore", "ja": "隣接回廊" },
  "Neighboring Corridor": { "ta": "அண்டை வழித்தடம்", "hi": "पड़ोसी कॉरिडोर", "es": "Corredor vecino", "de": "Nachbarkorridor", "ja": "隣接回廊" },
  "Tamil Nadu (All Cities)": { "ta": "தமிழ்நாடு (அனைத்து நகரங்கள்)", "hi": "तमिलनाडु (सभी शहर)", "es": "Tamil Nadu (Todas las ciudades)", "de": "Tamil Nadu (Alle Städte)", "ja": "タミル・ナードゥ州（全都市）" },
  "Outside Tamil Nadu": { "ta": "தமிழ்நாட்டிற்கு வெளியே", "hi": "तमिलनाडु से बाहर", "es": "Fuera de Tamil Nadu", "de": "Außerhalb Tamil Nadu", "ja": "タミル・ナードゥ州外" },
  "All App Authorities": { "ta": "அனைத்து செயலி அதிகாரிகள்", "hi": "सभी ऐप अधिकारी", "es": "Todas las autoridades", "de": "Alle App-Behörden", "ja": "全登録機関" },
  "All Authorities": { "ta": "அனைத்து அதிகாரிகள்", "hi": "सभी अधिकारी", "es": "Todas las autoridades", "de": "Alle Behörden", "ja": "全機関" },
  "Focus City:": { "ta": "முதன்மை நகரம்:", "hi": "फ़ोकस शहर:", "es": "Ciudad enfoque:", "de": "Fokusstadt:", "ja": "対象都市:" },
  "Your City:": { "ta": "உங்கள் நகரம்:", "hi": "आपका शहर:", "es": "Tu ciudad:", "de": "Ihre Stadt:", "ja": "あなたの都市:" },
  "Loading nearby & peer authorities...": { "ta": "அருகிலுள்ள & இணை அதிகாரிகள் ஏற்றப்படுகிறார்கள்...", "hi": "नज़दीकी और सहयोगी अधिकारी लोड हो रहे हैं...", "es": "Cargando autoridades cercanas...", "de": "Nahegelegene Behörden werden geladen...", "ja": "近隣の管轄機関を読み込み中..." },
  "Peer Cross-Verification Note": { "ta": "இணை அதிகாரி சரிபார்ப்பு குறிப்பு", "hi": "सहयोगी क्रॉस-सत्यापन नोट", "es": "Nota de verificación cruzada", "de": "Partner-Gegenprüfungsnotiz", "ja": "連携機関相互確認メモ" },
  "Connect with another authority to verify shared roads or app issues": { "ta": "பகிரப்பட்ட சாலைகள் அல்லது செயலி சிக்கல்களைச் சரிபார்க்க மற்றொரு அதிகாரியுடன் இணையவும்", "hi": "साझा सड़कों या ऐप समस्याओं को सत्यापित करने के लिए किसी अन्य अधिकारी से जुड़ें", "es": "Conéctese con otra autoridad para verificar vías compartidas o problemas", "de": "Mit anderer Behörde für gemeinsame Straßen oder App-Fragen verbinden", "ja": "共有道路やアプリ上の問題を確認するため他機関と連絡" },
  "Select Peer Authority": { "ta": "இணை அதிகாரியைத் தேர்ந்தெடுக்கவும்", "hi": "सहयोगी अधिकारी चुनें", "es": "Seleccionar autoridad par", "de": "Partnerbehörde wählen", "ja": "連携機関を選択" },
  "Cross-Verification / Coordination Message": { "ta": "சரிபார்ப்பு / ஒருங்கிணைப்பு செய்தி", "hi": "क्रॉस-सत्यापन / समन्वय संदेश", "es": "Mensaje de verificación / coordinación", "de": "Abstimmungs- / Prüfnachricht", "ja": "相互確認・連携メッセージ" },
  "e.g. Checking if ECMC PWD can see the Perundurai Rd report or facing any app sync issue...": { "ta": "எ.கா. பெருந்துறை சாலை புகார் ECMC PWD-க்குத் தெரிகிறதா அல்லது செயலி ஒத்திசைவு சிக்கல் உள்ளதா எனச் சரிபார்க்கவும்...", "hi": "जैसे जांचें कि क्या ECMC PWD को पेरुंदुरै रोड रिपोर्ट दिख रही है या कोई सिंक समस्या है...", "es": "ej. Verificando si ECMC PWD ve el reporte de Perundurai Rd...", "de": "z. B. Prüfen, ob ECMC PWD den Bericht sieht...", "ja": "例: ECMC PWD側でPerundurai Rdの報告が表示されているか確認..." },
  "Note shared!": { "ta": "குறிப்பு பகிரப்பட்டது!", "hi": "नोट साझा किया गया!", "es": "¡Nota compartida!", "de": "Notiz geteilt!", "ja": "メモを共有しました！" },
  "Send to Peer Authority": { "ta": "இணை அதிகாரிக்கு அனுப்பு", "hi": "सहयोगी अधिकारी को भेजें", "es": "Enviar a autoridad par", "de": "An Partnerbehörde senden", "ja": "連携機関に送信" },
  "Recent Peer Cross-Verification Log": { "ta": "சமீபத்திய இணை சரிபார்ப்பு பதிவு", "hi": "हाल का सहयोगी क्रॉस-सत्यापन लॉग", "es": "Registro reciente de verificación cruzada", "de": "Aktuelles Gegenprüfungsprotokoll", "ja": "最近の相互確認ログ" },
  "No peer cross-verification notes yet.": { "ta": "இதுவரை இணை சரிபார்ப்பு குறிப்புகள் இல்லை.", "hi": "अभी तक कोई सहयोगी सत्यापन नोट नहीं।", "es": "Aún no hay notas de verificación cruzada.", "de": "Noch keine Gegenprüfungsnotizen.", "ja": "相互確認メモはまだありません。" },
  "Cross-Verify / Connect": { "ta": "சரிபார் / இணை", "hi": "सत्यापित करें / जुड़ें", "es": "Verificar / Conectar", "de": "Prüfen / Verbinden", "ja": "確認・連絡" },
  "Department:": { "ta": "துறை:", "hi": "विभाग:", "es": "Departamento:", "de": "Abteilung:", "ja": "担当部門:" },
  "Govt. Wing:": { "ta": "அரசு பிரிவு:", "hi": "सरकारी विंग:", "es": "Ala gubernamental:", "de": "Regierungsbereich:", "ja": "管轄行政:" },
  "Jurisdiction:": { "ta": "அதிகார எல்லை:", "hi": "क्षेत्राधिकार:", "es": "Jurisdicción:", "de": "Zuständigkeit:", "ja": "管轄区域:" },
  "Jurisdiction Area:": { "ta": "அதிகார எல்லைப் பகுதி:", "hi": "क्षेत्राधिकार क्षेत्र:", "es": "Área de jurisdicción:", "de": "Zuständigkeitsbereich:", "ja": "管轄エリア:" },
  "Email:": { "ta": "மின்னஞ்சல்:", "hi": "ईमेल:", "es": "Correo:", "de": "E-Mail:", "ja": "メール:" },
  "Phone:": { "ta": "தொலைபேசி:", "hi": "फ़ोन:", "es": "Teléfono:", "de": "Telefon:", "ja": "電話:" },
  "No authorities matched this filter. Switch scope or pick another Focus City.": { "ta": "இந்த வடிகட்டிக்கு அதிகாரிகள் பொருந்தவில்லை. வரம்பை மாற்றவும் அல்லது வேறு முதன்மை நகரத்தைத் தேர்ந்தெடுக்கவும்.", "hi": "इस फ़िल्टर से कोई अधिकारी मेल नहीं खाया। दायरा बदलें या दूसरा फ़ोकस शहर चुनें।", "es": "Ninguna autoridad coincide con este filtro. Cambie el alcance o elija otra ciudad.", "de": "Keine Behörde passt zu diesem Filter. Ändern Sie den Bereich oder die Fokusstadt.", "ja": "条件に一致する機関がありません。範囲または対象都市を変更してください。" },
  "No authorities matched this filter. Switch to All App Authorities to browse all regions.": { "ta": "இந்த வடிகட்டிக்கு அதிகாரிகள் இல்லை. அனைத்து பகுதிகளையும் பார்க்க 'அனைத்து செயலி அதிகாரிகள்' என்பதற்கு மாறவும்.", "hi": "इस फ़िल्टर से कोई अधिकारी नहीं मिला। सभी क्षेत्र देखने के लिए सभी ऐप अधिकारी चुनें।", "es": "Sin coincidencias. Cambie a Todas las autoridades para ver todas las regiones.", "de": "Keine Treffer. Wechseln Sie zu Alle App-Behörden.", "ja": "一致する機関がありません。全登録機関に切り替えてください。" },
  "Authority Official Profiles Directory": { "ta": "அதிகாரிகள் சுயவிவர அட்டவணை", "hi": "अधिकारी प्रोफ़ाइल निर्देशिका", "es": "Directorio de perfiles de autoridades", "de": "Behördenprofil-Verzeichnis", "ja": "担当者プロフィール一覧" },
  "Admin Verification Reference • City, Department, Government Management & Official Position": { "ta": "நிர்வாக சரிபார்ப்பு குறிப்பு • நகரம், துறை, அரசு நிர்வாகம் & பதவி", "hi": "एडमिन सत्यापन संदर्भ • शहर, विभाग, सरकारी प्रबंधन और आधिकारिक पद", "es": "Referencia de Admin • Ciudad, Departamento, Gestión y Cargo", "de": "Admin-Referenz • Stadt, Abteilung, Verwaltung & Position", "ja": "管理者確認リファレンス • 都市・部門・行政・役職" },
  "Filter officials by City / Place:": { "ta": "நகரம் / இடத்தின் அடிப்படையில் அதிகாரிகளை வடிகட்டு:", "hi": "शहर / स्थान के अनुसार अधिकारियों को फ़िल्टर करें:", "es": "Filtrar oficiales por ciudad / lugar:", "de": "Beamte nach Stadt / Ort filtern:", "ja": "都市・地域で担当者を絞り込む:" },
  "All Cities": { "ta": "அனைத்து நகரங்கள்", "hi": "सभी शहर", "es": "Todas las ciudades", "de": "Alle Städte", "ja": "すべての都市" },
  "Authority official profiles, positions, and internal IDs are visible only to the System Admin (`gowthambit18@gmail.com`), not citizen users.": { "ta": "அதிகாரிகளின் சுயவிவரங்கள், பதவிகள் மற்றும் உள் ID-கள் கணினி நிர்வாகிக்கு (gowthambit18@gmail.com) மட்டுமே தெரியும்; குடிமக்களுக்கு அல்ல.", "hi": "अधिकारियों के प्रोफ़ाइल, पद और आंतरिक ID केवल सिस्टम एडमिन (gowthambit18@gmail.com) को दिखते हैं, नागरिकों को नहीं।", "es": "Los perfiles y cargos oficiales solo son visibles para el Admin del sistema, no para ciudadanos.", "de": "Behördenprofile und interne IDs sind nur für den System-Admin sichtbar.", "ja": "担当者プロフィールや内部IDはシステム管理者のみ閲覧可能で、市民には非公開です。" },
  "Authority Maintenance Queue": { "ta": "அதிகாரி பராமரிப்பு வரிசை", "hi": "अधिकारी रखरखाव कतार", "es": "Cola de mantenimiento de autoridad", "de": "Wartungswarteschlange", "ja": "担当者保守キュー" },
  "Assigned Ward 24": { "ta": "ஒதுக்கப்பட்ட வார்டு 24", "hi": "आवंटित वार्ड 24", "es": "Distrito 24 asignado", "de": "Zugewiesener Bezirk 24", "ja": "第24区担当" },
  "Protocol: CCMC-RT-884": { "ta": "நெறிமுறை: CCMC-RT-884", "hi": "प्रोटोकॉल: CCMC-RT-884", "es": "Protocolo: CCMC-RT-884", "de": "Protokoll: CCMC-RT-884", "ja": "プロトコル: CCMC-RT-884" },
  "Enter real repair notes, materials used, and field crew observations...": { "ta": "உண்மையான பழுதுபார்ப்பு குறிப்புகள், பயன்படுத்தப்பட்ட பொருட்கள் மற்றும் களக் குழு ஆய்வுகளை உள்ளிடவும்...", "hi": "वास्तविक मरम्मत नोट्स, उपयोग की गई सामग्री और फ़ील्ड टीम के अवलोकन दर्ज करें...", "es": "Ingrese notas reales de reparación, materiales y observaciones...", "de": "Echte Reparaturhinweise, Materialien und Beobachtungen eingeben...", "ja": "実際の修理メモ、使用資材、現場チームの所見を入力..." },
  "Maintenance Logged & Verified": { "ta": "பராமரிப்பு பதிவு செய்யப்பட்டு சரிபார்க்கப்பட்டது", "hi": "रखरखाव दर्ज और सत्यापित", "es": "Mantenimiento registrado y verificado", "de": "Wartung erfasst & geprüft", "ja": "保守記録・確認完了" },
  "Audit Approved & Signed Off": { "ta": "தணிக்கை அனுமதிக்கப்பட்டு கையொப்பமிடப்பட்டது", "hi": "ऑडिट स्वीकृत और हस्ताक्षरित", "es": "Auditoría aprobada y firmada", "de": "Prüfung genehmigt & abgezeichnet", "ja": "監査承認・完了" },
  "+30 pts recovery": { "ta": "+30 புள்ளிகள் மீட்பு", "hi": "+30 अंक सुधार", "es": "+30 pts recuperación", "de": "+30 Pkt. Erholung", "ja": "+30ポイント回復" },
  "+30 pts recovery (Good)": { "ta": "+30 புள்ளிகள் மீட்பு (நன்று)", "hi": "+30 अंक सुधार (अच्छा)", "es": "+30 pts recuperación (Bueno)", "de": "+30 Pkt. Erholung (Gut)", "ja": "+30ポイント回復（良好）" },
  "Visual and surface smoothness test passed. No structural depression detected. Pavement integrity restored.": { "ta": "பார்வை மற்றும் மேற்பரப்பு சமநிலை சோதனை வெற்றி. கட்டமைப்பு தாழ்வு இல்லை. சாலை தரம் மீட்கப்பட்டது.", "hi": "दृश्य और सतह समतलता परीक्षण सफल। कोई संरचनात्मक गड्ढा नहीं। सड़क की मजबूती बहाल।", "es": "Prueba visual y de suavidad superada. Sin hundimientos estructurales. Pavimento restaurado.", "de": "Sicht- und Ebenheitsprüfung bestanden. Keine Absenkungen. Fahrbahn wiederhergestellt.", "ja": "目視および路面平坦性検査に合格。構造的陥没なし。舗装の健全性を回復しました。" },
  "Committing Ledger...": { "ta": "பதிவேட்டில் சேமிக்கப்படுகிறது...", "hi": "लेजर में सहेजा जा रहा है...", "es": "Guardando registro...", "de": "Protokoll wird gespeichert...", "ja": "台帳に記録中..." },
  "Admin Overview: All Cities & Authorities": { "ta": "நிர்வாகி கண்ணோட்டம்: அனைத்து நகரங்கள் & அதிகாரிகள்", "hi": "एडमिन अवलोकन: सभी शहर और अधिकारी", "es": "Resumen Admin: Todas las ciudades y autoridades", "de": "Admin-Übersicht: Alle Städte & Behörden", "ja": "管理者概要: 全都市・全管轄機関" },
  "Admin Only View": { "ta": "நிர்வாகி பார்வை மட்டும்", "hi": "केवल एडमिन दृश्य", "es": "Vista solo Admin", "de": "Nur Admin-Ansicht", "ja": "管理者専用表示" },
  "Officials Only": { "ta": "அதிகாரிகள் மட்டும்", "hi": "केवल अधिकारी", "es": "Solo oficiales", "de": "Nur Beamte", "ja": "担当者専用" },
  "Official Only": { "ta": "அதிகாரி மட்டும்", "hi": "केवल अधिकारी", "es": "Solo oficial", "de": "Nur Beamter", "ja": "担当者専用" },
  "No Active Work Order": { "ta": "செயலில் உள்ள பணி ஆணை இல்லை", "hi": "कोई सक्रिय कार्य आदेश नहीं", "es": "Sin orden de trabajo activa", "de": "Kein aktiver Arbeitsauftrag", "ja": "有効な作業指示なし" },
  "No Active Record": { "ta": "செயலில் உள்ள பதிவு இல்லை", "hi": "कोई सक्रिय रिकॉर्ड नहीं", "es": "Sin registro activo", "de": "Kein aktiver Datensatz", "ja": "有効な記録なし" },
  "No Logs Yet": { "ta": "இதுவரை பதிவுகள் இல்லை", "hi": "अभी तक कोई लॉग नहीं", "es": "Aún sin registros", "de": "Noch keine Protokolle", "ja": "ログはまだありません" },
  "No Citizen Photo": { "ta": "குடிமகன் புகைப்படம் இல்லை", "hi": "नागरिक फ़ोटो नहीं", "es": "Sin foto ciudadana", "de": "Kein Bürgerfoto", "ja": "市民写真なし" },
  "No Photo": { "ta": "புகைப்படம் இல்லை", "hi": "कोई फ़ोटो नहीं", "es": "Sin foto", "de": "Kein Foto", "ja": "写真なし" },
  "No Data": { "ta": "தரவு இல்லை", "hi": "कोई डेटा नहीं", "es": "Sin datos", "de": "Keine Daten", "ja": "データなし" },
  "No Active Report": { "ta": "செயலில் உள்ள புகார் இல்லை", "hi": "कोई सक्रिय रिपोर्ट नहीं", "es": "Sin reporte activo", "de": "Kein aktiver Bericht", "ja": "有効な報告なし" },
  "No Report Yet": { "ta": "இதுவரை புகார் இல்லை", "hi": "अभी तक कोई रिपोर्ट नहीं", "es": "Aún sin reportes", "de": "Noch kein Bericht", "ja": "報告はまだありません" },
  "No Report Analysed Yet": { "ta": "இதுவரை புகார் ஆய்வு செய்யப்படவில்லை", "hi": "अभी तक कोई रिपोर्ट विश्लेषित नहीं", "es": "Aún sin análisis de reporte", "de": "Noch kein Bericht analysiert", "ja": "分析済みの報告はまだありません" },
  "No Submissions Yet": { "ta": "இதுவரை சமர்ப்பிப்புகள் இல்லை", "hi": "अभी तक कोई सबमिशन नहीं", "es": "Aún sin envíos", "de": "Noch keine Einreichungen", "ja": "提出はまだありません" },
  "Admin Control Console": { "ta": "நிர்வாக கட்டுப்பாட்டு தளம்", "hi": "एडमिन कंट्रोल कंसोल", "es": "Consola de Control Admin", "de": "Admin-Steuerungskonsole", "ja": "管理者コントロールコンソール" },
  "Single-Admin App Health Monitoring, Report Screening & Authority Notification Center": { "ta": "ஒற்றை-நிர்வாகி செயலி கண்காணிப்பு, புகார் சரிபார்ப்பு & அதிகாரி அறிவிப்பு மையம்", "hi": "सिंगल-एडमिन ऐप स्वास्थ्य निगरानी, रिपोर्ट जांच और प्राधिकरण सूचना केंद्र", "es": "Monitoreo, revisión de reportes y centro de notificaciones para Admin único", "de": "App-Überwachung, Berichtsprüfung & Behördenbenachrichtigung", "ja": "単一管理者向けアプリ監視・報告審査・機関通知センター" },
  "Admin Report Alerts": { "ta": "நிர்வாக புகார் எச்சரிக்கைகள்", "hi": "एडमिन रिपोर्ट अलर्ट", "es": "Alertas de reportes Admin", "de": "Admin-Berichtsmeldungen", "ja": "管理者報告アラート" },
  "View Alert Popup": { "ta": "எச்சரிக்கை சாளரத்தைக் காண்க", "hi": "अलर्ट पॉपअप देखें", "es": "Ver alerta emergente", "de": "Meldungsfenster öffnen", "ja": "通知ポップアップを表示" },
  "New User Report Notification": { "ta": "புதிய பயனர் புகார் அறிவிப்பு", "hi": "नई उपयोगकर्ता रिपोर्ट सूचना", "es": "Nueva notificación de reporte", "de": "Neue Nutzerbericht-Meldung", "ja": "新規ユーザー報告通知" },
  "New User Report Notifications (Admin Only)": { "ta": "புதிய பயனர் புகார் அறிவிப்புகள் (நிர்வாகி மட்டும்)", "hi": "नई उपयोगकर्ता रिपोर्ट सूचनाएं (केवल एडमिन)", "es": "Notificaciones de reportes (solo Admin)", "de": "Neue Berichtsmeldungen (nur Admin)", "ja": "新規ユーザー報告通知（管理者専用）" },
  "Review citizen reports below and choose Accept or Reject.": { "ta": "கீழே உள்ள குடிமகன் புகார்களை ஆய்வு செய்து ஏற்கவும் அல்லது நிராகரிக்கவும்.", "hi": "नीचे नागरिक रिपोर्ट्स की समीक्षा करें और स्वीकार या अस्वीकार चुनें।", "es": "Revise los reportes abajo y elija Aceptar o Rechazar.", "de": "Prüfen Sie unten die Berichte und wählen Sie Akzeptieren oder Ablehnen.", "ja": "以下の市民報告を確認し、承認または却下を選択してください。" },
  "All citizen-submitted road problems arrive here so you can accept genuine ones or reject fake reports.": { "ta": "குடிமக்கள் சமர்ப்பிக்கும் அனைத்து சாலைப் புகார்களும் இங்கு வரும்; உண்மையானவற்றை ஏற்கவும் அல்லது போலியானவற்றை நிராகரிக்கவும்.", "hi": "नागरिकों द्वारा सबमिट की गई सभी सड़क समस्याएं यहां आती हैं ताकि आप सही रिपोर्ट स्वीकार और नकली अस्वीकार कर सकें।", "es": "Todos los problemas viales enviados llegan aquí para aceptar los reales o rechazar los falsos.", "de": "Alle eingereichten Straßenschäden erscheinen hier zur Prüfung.", "ja": "市民から送信されたすべての道路問題がここに届き、承認・却下できます。" },
  "Admin Alert (gowthambit18@gmail.com) • Accept or Reject directly below without missing any report": { "ta": "நிர்வாக எச்சரிக்கை (gowthambit18@gmail.com) • எந்தப் புகாரையும் தவறவிடாமல் கீழே நேரடியாக ஏற்கவும் அல்லது நிராகரிக்கவும்", "hi": "एडमिन अलर्ट (gowthambit18@gmail.com) • बिना किसी रिपोर्ट को छोड़े नीचे सीधे स्वीकार या अस्वीकार करें", "es": "Alerta Admin (gowthambit18@gmail.com) • Acepte o rechace abajo directamente", "de": "Admin-Alarm (gowthambit18@gmail.com) • Direkt unten prüfen", "ja": "管理者アラート (gowthambit18@gmail.com) • 見落としなく下で承認・却下" },
  "Pending Review": { "ta": "ஆய்வு நிலுவையில்", "hi": "समीक्षा लंबित", "es": "Revisión pendiente", "de": "Prüfung ausstehend", "ja": "審査待ち" },
  "Approved & Sent": { "ta": "அனுமதிக்கப்பட்டு அனுப்பப்பட்டது", "hi": "मंज़ूर और भेजा गया", "es": "Aprobado y enviado", "de": "Genehmigt & gesendet", "ja": "承認・送信済み" },
  "Authority Verified": { "ta": "அதிகாரி சரிபார்த்தார்", "hi": "प्राधिकरण द्वारा सत्यापित", "es": "Verificado por autoridad", "de": "Von Behörde bestätigt", "ja": "管轄機関確認済み" },
  "In Field": { "ta": "களத்தில்", "hi": "फ़ील्ड में", "es": "En campo", "de": "Im Einsatz", "ja": "現場対応中" },
  "Color Guide:": { "ta": "நிற வழிகாட்டி:", "hi": "रंग मार्गदर्शिका:", "es": "Guía de colores:", "de": "Farblegende:", "ja": "色分けガイド:" },
  "Amber = Pending Review": { "ta": "மஞ்சள் = ஆய்வு நிலுவையில்", "hi": "पीला = समीक्षा लंबित", "es": "Ámbar = Revisión pendiente", "de": "Gelb = Prüfung offen", "ja": "黄 = 審査待ち" },
  "Blue = Accepted & Sent": { "ta": "நீலம் = ஏற்கப்பட்டு அனுப்பப்பட்டது", "hi": "नीला = स्वीकृत और भेजा गया", "es": "Azul = Aceptado y enviado", "de": "Blau = Akzeptiert & gesendet", "ja": "青 = 承認・送信済み" },
  "Green = Resolved / Completed": { "ta": "பச்சை = தீர்க்கப்பட்டது / முடிந்தது", "hi": "हरा = समाधान / पूर्ण", "es": "Verde = Resuelto / Completado", "de": "Grün = Gelöst / Abgeschlossen", "ja": "緑 = 解決・完了" },
  "Red = Rejected / Fake": { "ta": "சிவப்பு = நிராகரிக்கப்பட்டது / போலி", "hi": "लाल = अस्वीकृत / नकली", "es": "Rojo = Rechazado / Falso", "de": "Rot = Abgelehnt / Gefälscht", "ja": "赤 = 却下・虚偽" },
  "Purple = Info Requested / Re-Verify": { "ta": "ஊதா = தகவல் கோரப்பட்டது / மறு-சரிபார்ப்பு", "hi": "बैंगनी = जानकारी मांगी गई / पुनः सत्यापन", "es": "Morado = Info solicitada / Re-verificar", "de": "Lila = Info angefordert / Neu prüfen", "ja": "紫 = 追加情報依頼・再確認" },
  "Import Offline Report Link": { "ta": "ஆஃப்லைன் புகார் இணைப்பை இறக்குமதி செய்", "hi": "ऑफ़लाइन रिपोर्ट लिंक आयात करें", "es": "Importar enlace de reporte sin conexión", "de": "Offline-Berichtslink importieren", "ja": "オフライン報告リンクを読み込む" },
  "Import Sync Link / Setup": { "ta": "ஒத்திசைவு இணைப்பு / அமைப்பு இறக்குமதி", "hi": "सिंक लिंक / सेटअप आयात करें", "es": "Importar enlace / configuración", "de": "Sync-Link / Setup importieren", "ja": "同期リンク・設定の読み込み" },
  "Hide Import Box": { "ta": "இறக்குமதி பெட்டியை மறை", "hi": "आयात बॉक्स छिपाएं", "es": "Ocultar cuadro", "de": "Importbox ausblenden", "ja": "読み込み欄を隠す" },
  "Import Report": { "ta": "புகாரை இறக்குமதி செய்", "hi": "रिपोर्ट आयात करें", "es": "Importar reporte", "de": "Bericht importieren", "ja": "報告を読み込む" },
  "If a citizen sent you a manual sync link or code, paste it below to add their report to this inbox.": { "ta": "குடிமகன் கைமுறை ஒத்திசைவு இணைப்பு அல்லது குறியீட்டை அனுப்பியிருந்தால், இன்பாக்ஸில் சேர்க்க கீழே ஒட்டவும்.", "hi": "यदि किसी नागरिक ने मैनुअल सिंक लिंक या कोड भेजा है, तो उसे इस इनबॉक्स में जोड़ने के लिए नीचे पेस्ट करें।", "es": "Si un ciudadano envió un enlace o código manual, péguelo abajo para añadirlo.", "de": "Falls ein Bürger einen Sync-Link gesendet hat, fügen Sie ihn unten ein.", "ja": "市民から手動同期リンクやコードが届いた場合は、以下に貼り付けて受信箱に追加します。" },
  "Paste Sync Link (admin.html?import_report=...) or code...": { "ta": "ஒத்திசைவு இணைப்பு (admin.html?import_report=...) அல்லது குறியீட்டை ஒட்டவும்...", "hi": "सिंक लिंक (admin.html?import_report=...) या कोड पेस्ट करें...", "es": "Pegue enlace (admin.html?import_report=...) o código...", "de": "Sync-Link (admin.html?import_report=...) oder Code einfügen...", "ja": "同期リンク (admin.html?import_report=...) またはコードを貼り付け..." },
  "Cloud Setup SQL": { "ta": "கிளவுட் அமைப்பு SQL", "hi": "क्लाउड सेटअप SQL", "es": "SQL de configuración en nube", "de": "Cloud-Setup-SQL", "ja": "クラウド設定SQL" },
  "Copy SQL": { "ta": "SQL நகலெடு", "hi": "SQL कॉपी करें", "es": "Copiar SQL", "de": "SQL kopieren", "ja": "SQLをコピー" },
  "Copied SQL!": { "ta": "SQL நகலெடுக்கப்பட்டது!", "hi": "SQL कॉपी हो गया!", "es": "¡SQL copiado!", "de": "SQL kopiert!", "ja": "SQLをコピーしました！" },
  "Optional Supabase SQL Setup (for cross-device sync):": { "ta": "விருப்பமான Supabase SQL அமைப்பு (சாதனங்களுக்கிடையிலான ஒத்திசைவுக்கு):", "hi": "वैकल्पिक Supabase SQL सेटअप (क्रॉस-डिवाइस सिंक के लिए):", "es": "Configuración SQL opcional de Supabase:", "de": "Optionales Supabase-SQL-Setup:", "ja": "任意のSupabase SQL設定（端末間同期用）:" },
  "Block Fake Users & Mail IDs": { "ta": "போலி பயனர்கள் & மின்னஞ்சல் ID-களைத் தடு", "hi": "नकली उपयोगकर्ता और ईमेल ID ब्लॉक करें", "es": "Bloquear usuarios y correos falsos", "de": "Gefälschte Nutzer & E-Mails sperren", "ja": "虚偽ユーザー・メールをブロック" },
  "Block User Login": { "ta": "பயனர் உள்நுழைவைத் தடு", "hi": "उपयोगकर्ता लॉगिन ब्लॉक करें", "es": "Bloquear inicio de sesión", "de": "Login sperren", "ja": "ログインをブロック" },
  "Block User & Mail": { "ta": "பயனர் & மின்னஞ்சலைத் தடு", "hi": "उपयोगकर्ता और ईमेल ब्लॉक करें", "es": "Bloquear usuario y correo", "de": "Nutzer & E-Mail sperren", "ja": "ユーザーとメールをブロック" },
  "Unblock Login": { "ta": "உள்நுழைவு தடையை நீக்கு", "hi": "लॉगिन अनब्लॉक करें", "es": "Desbloquear acceso", "de": "Login entsperren", "ja": "ブロック解除" },
  "Restore Access (Unblock)": { "ta": "அணுகலை மீட்டெடு (தடை நீக்கு)", "hi": "पहुंच बहाल करें (अनब्लॉक)", "es": "Restaurar acceso", "de": "Zugang wiederherstellen", "ja": "アクセス復元（解除）" },
  "Blocked users and email IDs cannot log in to the application. Block directly from any report above or enter an email below.": { "ta": "தடுக்கப்பட்ட பயனர்கள் மற்றும் மின்னஞ்சல் ID-கள் செயலியில் உள்நுழைய முடியாது. மேலுள்ள புகாரிலிருந்தோ அல்லது கீழே மின்னஞ்சலை உள்ளிட்டோ தடுக்கவும்.", "hi": "ब्लॉक किए गए उपयोगकर्ता और ईमेल ID ऐप में लॉगिन नहीं कर सकते। ऊपर किसी रिपोर्ट से ब्लॉक करें या नीचे ईमेल दर्ज करें।", "es": "Los usuarios bloqueados no pueden iniciar sesión. Bloquee desde un reporte o ingrese un correo abajo.", "de": "Gesperrte Nutzer können sich nicht anmelden. Sperren Sie oben oder geben Sie unten eine E-Mail ein.", "ja": "ブロックされたユーザーやメールはログインできません。上の報告から、または下にメールを入力してブロックできます。" },
  "Enter user's Mail ID or Phone (e.g. user@gmail.com)": { "ta": "பயனரின் மின்னஞ்சல் ID அல்லது தொலைபேசி எண்ணை உள்ளிடவும் (எ.கா. user@gmail.com)", "hi": "उपयोगकर्ता की मेल ID या फ़ोन दर्ज करें (जैसे user@gmail.com)", "es": "Ingrese correo o teléfono del usuario (ej. user@gmail.com)", "de": "E-Mail oder Telefon des Nutzers eingeben (z. B. user@gmail.com)", "ja": "ユーザーのメールまたは電話番号を入力（例: user@gmail.com）" },
  "Reason (e.g. Submitted multiple fake reports)": { "ta": "காரணம் (எ.கா. பல போலி புகார்களைச் சமர்ப்பித்தார்)", "hi": "कारण (जैसे कई नकली रिपोर्ट सबमिट कीं)", "es": "Motivo (ej. Envió múltiples reportes falsos)", "de": "Grund (z. B. Mehrere Fake-Berichte gesendet)", "ja": "理由（例: 複数の虚偽報告を送信）" },
  "No blocked users yet.": { "ta": "இதுவரை தடுக்கப்பட்ட பயனர்கள் இல்லை.", "hi": "अभी तक कोई ब्लॉक किया गया उपयोगकर्ता नहीं है।", "es": "Aún no hay usuarios bloqueados.", "de": "Noch keine gesperrten Nutzer.", "ja": "ブロックされたユーザーはまだいません。" },
  "Search ref, user, email, city, problem...": { "ta": "குறிப்பு எண், பயனர், மின்னஞ்சல், நகரம், பிரச்சனை தேடு...", "hi": "संदर्भ, उपयोगकर्ता, ईमेल, शहर, समस्या खोजें...", "es": "Buscar ref., usuario, correo, ciudad, problema...", "de": "Ref., Nutzer, E-Mail, Stadt, Problem suchen...", "ja": "番号・ユーザー・メール・都市・問題を検索..." },
  "Filter by citizen user, report ID, place, department, or authority...": { "ta": "குடிமகன், புகார் ID, இடம், துறை அல்லது அதிகாரி மூலம் வடிகட்டு...", "hi": "नागरिक, रिपोर्ट ID, स्थान, विभाग या अधिकारी द्वारा फ़िल्टर करें...", "es": "Filtrar por ciudadano, ID, lugar, departamento o autoridad...", "de": "Nach Bürger, Berichts-ID, Ort, Abteilung oder Behörde filtern...", "ja": "市民・報告ID・地域・部門・機関で絞り込む..." },
  "User Reports Inbox": { "ta": "பயனர் புகார்கள் இன்பாக்ஸ்", "hi": "उपयोगकर्ता रिपोर्ट इनबॉक्स", "es": "Bandeja de reportes ciudadanos", "de": "Eingang für Bürgerberichte", "ja": "ユーザー報告受信箱" },
  "Review Reports": { "ta": "புகார்களை ஆய்வு செய்", "hi": "रिपोर्ट की समीक्षा करें", "es": "Revisar reportes", "de": "Berichte prüfen", "ja": "報告を審査" },
  "All Reports (Including Pending Routing)": { "ta": "அனைத்து புகார்கள் (நிலுவை வழித்தடம் உட்பட)", "hi": "सभी रिपोर्ट्स (लंबित रूटिंग सहित)", "es": "Todos los reportes (incluyendo pendientes)", "de": "Alle Berichte (inkl. ausstehender)", "ja": "すべての報告（保留中を含む）" },
  "All Offices (Police + Municipal)": { "ta": "அனைத்து அலுவலகங்கள் (காவல்துறை + நகராட்சி)", "hi": "सभी कार्यालय (पुलिस + नगर निगम)", "es": "Todas las oficinas (Policía + Municipal)", "de": "Alle Ämter (Polizei + Stadt)", "ja": "全窓口（警察・自治体）" },
  "All (": { "ta": "அனைத்தும் (", "hi": "सभी (", "es": "Todos (", "de": "Alle (", "ja": "すべて (" },
  "Pending Review (": { "ta": "ஆய்வு நிலுவையில் (", "hi": "समीक्षा लंबित (", "es": "Revisión pendiente (", "de": "Prüfung offen (", "ja": "審査待ち (" },
  "Accepted → Sent (": { "ta": "ஏற்கப்பட்டு அனுப்பப்பட்டது (", "hi": "स्वीकृत → भेजा गया (", "es": "Aceptado → Enviado (", "de": "Akzeptiert → Gesendet (", "ja": "承認・送信済み (" },
  "Info Requested (": { "ta": "தகவல் கோரப்பட்டது (", "hi": "जानकारी मांगी गई (", "es": "Info solicitada (", "de": "Info angefordert (", "ja": "追加情報依頼 (" },
  "Resolved / Completed (": { "ta": "தீர்க்கப்பட்டது / முடிந்தது (", "hi": "समाधान / पूर्ण (", "es": "Resuelto / Completado (", "de": "Gelöst / Fertig (", "ja": "解決・完了 (" },
  "Rejected / Fake (": { "ta": "நிராகரிக்கப்பட்டது / போலி (", "hi": "अस्वीकृत / नकली (", "es": "Rechazado / Falso (", "de": "Abgelehnt / Fake (", "ja": "却下・虚偽 (" },
  "Loading reports for Admin review...": { "ta": "நிர்வாக ஆய்வுக்கு புகார்கள் ஏற்றப்படுகின்றன...", "hi": "एडमिन समीक्षा के लिए रिपोर्ट्स लोड हो रही हैं...", "es": "Cargando reportes para revisión del Admin...", "de": "Berichte für Admin-Prüfung werden geladen...", "ja": "管理者審査用の報告を読み込み中..." },
  "No pending user reports.": { "ta": "நிலுவையில் உள்ள பயனர் புகார்கள் இல்லை.", "hi": "कोई लंबित उपयोगकर्ता रिपोर्ट नहीं है।", "es": "No hay reportes pendientes.", "de": "Keine ausstehenden Berichte.", "ja": "保留中のユーザー報告はありません。" },
  "All user-submitted reports have already been accepted or rejected.": { "ta": "பயனர்கள் சமர்ப்பித்த அனைத்து புகார்களும் ஏற்கனவே ஏற்கப்பட்டுவிட்டன அல்லது நிராகரிக்கப்பட்டுவிட்டன.", "hi": "उपयोगकर्ताओं द्वारा सबमिट सभी रिपोर्ट्स पहले ही स्वीकार या अस्वीकार की जा चुकी हैं।", "es": "Todos los reportes enviados ya fueron aceptados o rechazados.", "de": "Alle eingereichten Berichte wurden bereits bearbeitet.", "ja": "送信された報告はすべて承認または却下済みです。" },
  "Send Message to Road Authority": { "ta": "சாலை அதிகாரிக்கு செய்தி அனுப்பு", "hi": "सड़क प्राधिकरण को संदेश भेजें", "es": "Enviar mensaje a autoridad vial", "de": "Nachricht an Straßenbehörde senden", "ja": "道路管理機関へメッセージを送信" },
  "Send quick instructions or urgent road alerts directly to Police or Municipal road offices.": { "ta": "காவல்துறை அல்லது நகராட்சி சாலை அலுவலகங்களுக்கு விரைவான அறிவுறுத்தல்கள் அல்லது அவசர எச்சரிக்கைகளை நேரடியாக அனுப்பவும்.", "hi": "पुलिस या नगर निगम सड़क कार्यालयों को सीधे त्वरित निर्देश या अत्यावश्यक सड़क अलर्ट भेजें।", "es": "Envíe instrucciones rápidas o alertas urgentes directamente a oficinas policiales o municipales.", "de": "Senden Sie direkte Anweisungen oder Eilmeldungen an Polizei oder Straßenämter.", "ja": "警察や自治体道路窓口へ直接、迅速な指示や緊急道路アラートを送信します。" },
  "Write clear instructions for the road office (location, issue, action needed)...": { "ta": "சாலை அலுவலகத்திற்கான தெளிவான அறிவுறுத்தல்களை எழுதவும் (இடம், பிரச்சனை, தேவையான நடவடிக்கை)...", "hi": "सड़क कार्यालय के लिए स्पष्ट निर्देश लिखें (स्थान, समस्या, आवश्यक कार्रवाई)...", "es": "Escriba instrucciones claras para la oficina vial (ubicación, problema, acción)...", "de": "Klare Anweisungen für das Straßenamt eingeben (Ort, Problem, Maßnahme)...", "ja": "道路窓口への明確な指示を入力（場所・問題・必要な対応）..." },
  "Short Title": { "ta": "சுருக்கத் தலைப்பு", "hi": "संक्षिप्त शीर्षक", "es": "Título breve", "de": "Kurztitel", "ja": "件名" },
  "e.g. Urgent Road Repair Needed": { "ta": "எ.கா. அவசர சாலை பழுதுபார்ப்பு தேவை", "hi": "जैसे तत्काल सड़क मरम्मत आवश्यक", "es": "ej. Reparación vial urgente necesaria", "de": "z. B. Dringende Straßenreparatur nötig", "ja": "例: 緊急道路補修が必要" },
  "Send Message": { "ta": "செய்தி அனுப்பு", "hi": "संदेश भेजें", "es": "Enviar mensaje", "de": "Nachricht senden", "ja": "メッセージを送信" },
  "Message sent to Authority!": { "ta": "அதிகாரிக்கு செய்தி அனுப்பப்பட்டது!", "hi": "प्राधिकरण को संदेश भेजा गया!", "es": "¡Mensaje enviado a la autoridad!", "de": "Nachricht an Behörde gesendet!", "ja": "担当機関にメッセージを送信しました！" },
  "Sent Messages": { "ta": "அனுப்பப்பட்ட செய்திகள்", "hi": "भेजे गए संदेश", "es": "Mensajes enviados", "de": "Gesendete Nachrichten", "ja": "送信済みメッセージ" },
  "Sent Updates": { "ta": "அனுப்பப்பட்ட புதுப்பிப்புகள்", "hi": "भेजे गए अपडेट", "es": "Actualizaciones enviadas", "de": "Gesendete Updates", "ja": "送信済み更新" },
  "No messages sent yet.": { "ta": "இதுவரை செய்திகள் அனுப்பப்படவில்லை.", "hi": "अभी तक कोई संदेश नहीं भेजा गया है।", "es": "Aún no se han enviado mensajes.", "de": "Noch keine Nachrichten gesendet.", "ja": "送信されたメッセージはまだありません。" },
  "Latest Updates": { "ta": "சமீபத்திய புதுப்பிப்புகள்", "hi": "नवीनतम अपडेट", "es": "Últimas actualizaciones", "de": "Neueste Updates", "ja": "最新の更新" },
  "View Authority Portal": { "ta": "அதிகாரி தளத்தைக் காண்க", "hi": "प्राधिकरण पोर्टल देखें", "es": "Ver portal de autoridad", "de": "Behördenportal öffnen", "ja": "担当者ポータルを見る" },
  "Open Authority Dashboard": { "ta": "அதிகாரி முகப்பைத் திற", "hi": "अधिकारी डैशबोर्ड खोलें", "es": "Abrir panel de autoridad", "de": "Behörden-Dashboard öffnen", "ja": "担当者ダッシュボードを開く" },
  "View All Forwarded Reports": { "ta": "அனுப்பப்பட்ட அனைத்து புகார்களையும் காண்க", "hi": "सभी अग्रेषित रिपोर्ट्स देखें", "es": "Ver todos los reportes reenviados", "de": "Alle weitergeleiteten Berichte ansehen", "ja": "転送されたすべての報告を見る" },
  "User Report → Forwarded Authority & Department Verification": { "ta": "பயனர் புகார் → அனுப்பப்பட்ட அதிகாரி & துறை சரிபார்ப்பு", "hi": "उपयोगकर्ता रिपोर्ट → अग्रेषित प्राधिकरण और विभाग सत्यापन", "es": "Reporte ciudadano → Verificación de autoridad y departamento", "de": "Bürgerbericht → Weitergeleitete Behördenprüfung", "ja": "ユーザー報告 → 転送先機関・部門確認" },
  "Verify which citizen report was sent to which Authority & Government Department by location, plus live Authority feedback": { "ta": "இடத்தின் அடிப்படையில் எந்தப் புகார் எந்த அதிகாரி & அரசுத் துறைக்கு அனுப்பப்பட்டது என்பதையும், நேரடி அதிகாரி பதிலையும் சரிபார்க்கவும்", "hi": "स्थान के अनुसार देखें कि कौन-सी रिपोर्ट किस प्राधिकरण और सरकारी विभाग को भेजी गई, साथ ही लाइव प्रतिक्रिया देखें", "es": "Verifique qué reporte se envió a qué autoridad y departamento, junto con su respuesta en vivo", "de": "Prüfen Sie, welcher Bericht an welche Behörde und Abteilung gesendet wurde", "ja": "場所ごとにどの報告がどの管轄機関・部門へ送信されたか、リアルタイムの回答とあわせて確認" },
  "Forwarded Department & Authority (Location Match)": { "ta": "அனுப்பப்பட்ட துறை & அதிகாரி (இடப் பொருத்தம்)", "hi": "अग्रेषित विभाग और प्राधिकरण (स्थान मिलान)", "es": "Departamento y autoridad asignados (por ubicación)", "de": "Zugewiesene Abteilung & Behörde (Ortsabgleich)", "ja": "転送先部門・機関（場所一致）" },
  "Forwarded Department & Authority Communication": { "ta": "அனுப்பப்பட்ட துறை & அதிகாரி தொடர்பு", "hi": "अग्रेषित विभाग और प्राधिकरण संवाद", "es": "Comunicación con departamento y autoridad", "de": "Kommunikation mit Abteilung & Behörde", "ja": "転送先部門・機関との連絡" },
  "Report & Citizen User": { "ta": "புகார் & குடிமகன் பயனர்", "hi": "रिपोर्ट और नागरिक उपयोगकर्ता", "es": "Reporte y ciudadano", "de": "Bericht & Bürger", "ja": "報告・市民ユーザー" },
  "Report & User": { "ta": "புகார் & பயனர்", "hi": "रिपोर्ट और उपयोगकर्ता", "es": "Reporte y usuario", "de": "Bericht & Nutzer", "ja": "報告・ユーザー" },
  "Report & Issue": { "ta": "புகார் & பிரச்சனை", "hi": "रिपोर्ट और समस्या", "es": "Reporte y problema", "de": "Bericht & Problem", "ja": "報告・問題" },
  "Report Ref / Location": { "ta": "புகார் எண் / இடம்", "hi": "रिपोर्ट संदर्भ / स्थान", "es": "Ref. de reporte / ubicación", "de": "Berichts-Ref. / Ort", "ja": "報告番号・場所" },
  "Location / Place Mentioned": { "ta": "குறிப்பிடப்பட்ட இடம்", "hi": "उल्लिखित स्थान", "es": "Ubicación mencionada", "de": "Genannter Ort", "ja": "記載された場所" },
  "Place / Location Mentioned": { "ta": "குறிப்பிடப்பட்ட இடம்", "hi": "उल्लिखित स्थान", "es": "Lugar mencionado", "de": "Genannter Ort", "ja": "記載された場所" },
  "Location Mentioned": { "ta": "குறிப்பிடப்பட்ட இடம்", "hi": "उल्लिखित स्थान", "es": "Ubicación mencionada", "de": "Genannter Ort", "ja": "記載された場所" },
  "Department / Govt. Wing": { "ta": "துறை / அரசு பிரிவு", "hi": "विभाग / सरकारी विंग", "es": "Departamento / Ala gub.", "de": "Abteilung / Regierungszweig", "ja": "部門・行政区分" },
  "Authority Responded / In Progress": { "ta": "அதிகாரி பதிலளித்தார் / பணியில்", "hi": "अधिकारी ने उत्तर दिया / प्रगति पर", "es": "Autoridad respondió / En progreso", "de": "Behörde hat geantwortet / In Arbeit", "ja": "機関回答済み・対応中" },
  "No accepted reports assigned to authorities yet.": { "ta": "இதுவரை அதிகாரிகளுக்கு ஏற்கப்பட்ட புகார்கள் ஒதுக்கப்படவில்லை.", "hi": "अभी तक अधिकारियों को कोई स्वीकृत रिपोर्ट आवंटित नहीं की गई है।", "es": "Aún no hay reportes aceptados asignados a autoridades.", "de": "Noch keine genehmigten Berichte an Behörden zugewiesen.", "ja": "機関に割り当てられた承認済み報告はまだありません。" },
  "Involved Authorities Directory": { "ta": "தொடர்புடைய அதிகாரிகள் அட்டவணை", "hi": "संबंधित अधिकारी निर्देशिका", "es": "Directorio de autoridades involucradas", "de": "Verzeichnis beteiligter Behörden", "ja": "関係管轄機関一覧" },
  "Involved Authorities List": { "ta": "தொடர்புடைய அதிகாரிகள் பட்டியல்", "hi": "संबंधित अधिकारियों की सूची", "es": "Lista de autoridades involucradas", "de": "Liste beteiligter Behörden", "ja": "関係機関リスト" },
  "List of All Involved Authorities (Admin Reference)": { "ta": "தொடர்புடைய அனைத்து அதிகாரிகளின் பட்டியல் (நிர்வாக குறிப்பு)", "hi": "सभी संबंधित अधिकारियों की सूची (एडमिन संदर्भ)", "es": "Lista de todas las autoridades (Referencia Admin)", "de": "Alle beteiligten Behörden (Admin-Referenz)", "ja": "全関係機関リスト（管理者参照用）" },
  "Refer to all Police, Municipal & Highways authorities registered in this application to apply and transfer reports accurately.": { "ta": "புகார்களைத் துல்லியமாக அனுப்பவும் மாற்றவும் இந்தச் செயலியில் பதிவுசெய்யப்பட்ட அனைத்து காவல்துறை, நகராட்சி மற்றும் நெடுஞ்சாலை அதிகாரிகளையும் பார்க்கவும்.", "hi": "रिपोर्ट सटीक रूप से भेजने और स्थानांतरित करने के लिए इस ऐप में पंजीकृत सभी पुलिस, नगर निगम और राजमार्ग अधिकारियों को देखें।", "es": "Consulte todas las autoridades policiales, municipales y viales registradas para transferir reportes con precisión.", "de": "Alle registrierten Polizei-, Stadt- und Straßenbehörden zur genauen Weiterleitung.", "ja": "報告を正確に割り当て・転送するため、登録されている全警察・自治体・道路機関を確認できます。" },
  "Authenticated civic engineering boards receiving approved reports": { "ta": "அனுமதிக்கப்பட்ட புகார்களைப் பெறும் அங்கீகரிக்கப்பட்ட பொறியியல் வாரியங்கள்", "hi": "स्वीकृत रिपोर्ट प्राप्त करने वाले प्रमाणित नागरिक इंजीनियरिंग बोर्ड", "es": "Juntas de ingeniería certificadas que reciben reportes aprobados", "de": "Zertifizierte Bauämter für genehmigte Berichte", "ja": "承認済み報告を受信する認定土木委員会" },
  "Across 3 Operating Divisions": { "ta": "3 செயல்பாட்டு பிரிவுகளில்", "hi": "3 परिचालन प्रभागों में", "es": "En 3 divisiones operativas", "de": "Über 3 Betriebsbereiche", "ja": "3つの運用部門にわたる" },
  "Loading involved authorities...": { "ta": "தொடர்புடைய அதிகாரிகள் ஏற்றப்படுகிறார்கள்...", "hi": "संबंधित अधिकारी लोड हो रहे हैं...", "es": "Cargando autoridades involucradas...", "de": "Beteiligte Behörden werden geladen...", "ja": "関係機関を読み込み中..." },
  "Search ID, city, place, department...": { "ta": "ID, நகரம், இடம், துறை தேடு...", "hi": "ID, शहर, स्थान, विभाग खोजें...", "es": "Buscar ID, ciudad, lugar, departamento...", "de": "ID, Stadt, Ort, Abteilung suchen...", "ja": "ID・都市・場所・部門を検索..." },
  "Preset: Genuine → Accept": { "ta": "முன்னமைவு: உண்மை → ஏற்றுக்கொள்", "hi": "प्रीसेट: वास्तविक → स्वीकार करें", "es": "Preajuste: Real → Aceptar", "de": "Vorlage: Echt → Akzeptieren", "ja": "定型文: 正当 → 承認" },
  "Preset: Fake → Reject": { "ta": "முன்னமைவு: போலி → நிராகரி", "hi": "प्रीसेट: नकली → अस्वीकार करें", "es": "Preajuste: Falso → Rechazar", "de": "Vorlage: Gefälscht → Ablehnen", "ja": "定型文: 虚偽 → 却下" },
  "Preset: Landmark & Related Issues": { "ta": "முன்னமைவு: அடையாளம் & தொடர்புடைய பிரச்சனைகள்", "hi": "प्रीसेट: लैंडमार्क और संबंधित समस्याएं", "es": "Preajuste: Referencia y problemas relacionados", "de": "Vorlage: Orientierungspunkt & Probleme", "ja": "定型文: 目印と関連問題" },
  "Preset: Related Hazards": { "ta": "முன்னமைவு: தொடர்புடைய ஆபத்துகள்", "hi": "प्रीसेट: संबंधित खतरे", "es": "Preajuste: Peligros relacionados", "de": "Vorlage: Verwandte Gefahren", "ja": "定型文: 関連危険箇所" },
  "Write Admin's thought (e.g., Verified genuine OR Fake photo / wrong location)...": { "ta": "நிர்வாகியின் கருத்தை எழுதவும் (எ.கா. உண்மை என சரிபார்க்கப்பட்டது அல்லது போலி புகைப்படம்)...", "hi": "एडमिन की टिप्पणी लिखें (जैसे वास्तविक सत्यापित या नकली फ़ोटो / गलत स्थान)...", "es": "Escriba la nota del Admin (ej. Verificado real o Foto falsa)...", "de": "Admin-Anmerkung eingeben (z. B. Echt geprüft oder Fake)...", "ja": "管理者の判断メモを入力（例: 実在確認済み、または虚偽写真）..." },
  "Only visible to Admin after login when user reports exist.": { "ta": "பயனர் புகார்கள் இருக்கும்போது உள்நுழைந்த பிறகு நிர்வாகிக்கு மட்டுமே தெரியும்.", "hi": "उपयोगकर्ता रिपोर्ट होने पर लॉगिन के बाद केवल एडमिन को दिखाई देगा।", "es": "Solo visible para el Admin tras iniciar sesión cuando hay reportes.", "de": "Nach Login nur für Admin sichtbar, wenn Berichte vorliegen.", "ja": "報告がある場合、ログイン後の管理者のみに表示されます。" },
  "Admin-Only Scope (": { "ta": "நிர்வாகி வரம்பு மட்டும் (", "hi": "केवल एडमिन दायरा (", "es": "Alcance solo Admin (", "de": "Nur Admin-Bereich (", "ja": "管理者限定範囲 (" },
  "Restrict": { "ta": "கட்டுப்படுத்து", "hi": "प्रतिबंधित करें", "es": "Restringir", "de": "Einschränken", "ja": "制限" },
  "Warn User": { "ta": "பயனரை எச்சரி", "hi": "उपयोगकर्ता को चेतावनी दें", "es": "Advertir usuario", "de": "Nutzer verwarnen", "ja": "ユーザーに警告" },
  "Click to enlarge citizen photo": { "ta": "குடிமகன் புகைப்படத்தை பெரிதாக்க கிளிக் செய்யவும்", "hi": "नागरिक फ़ोटो बड़ा करने के लिए क्लिक करें", "es": "Clic para ampliar la foto del ciudadano", "de": "Klicken zum Vergrößern des Bürgerfotos", "ja": "クリックして市民写真を拡大" },
  "Citizen Photo": { "ta": "குடிமகன் புகைப்படம்", "hi": "नागरिक फ़ोटो", "es": "Foto del ciudadano", "de": "Bürgerfoto", "ja": "市民の写真" },
  "Citizen Voice Note": { "ta": "குடிமகன் குரல் பதிவு", "hi": "नागरिक वॉइस नोट", "es": "Nota de voz del ciudadano", "de": "Sprachnotiz des Bürgers", "ja": "市民の音声メモ" },
  "Voice note attached with report": { "ta": "புகாருடன் குரல் பதிவு இணைக்கப்பட்டது", "hi": "रिपोर्ट के साथ वॉइस नोट संलग्न है", "es": "Nota de voz adjunta al reporte", "de": "Sprachnotiz angehängt", "ja": "報告に音声メモが添付されています" },
  "Not attached in report": { "ta": "புகாரில் இணைக்கப்படவில்லை", "hi": "रिपोर्ट में संलग्न नहीं", "es": "No adjuntado en el reporte", "de": "Nicht im Bericht angehängt", "ja": "報告に添付なし" },
  "Field Photo": { "ta": "களப் புகைப்படம்", "hi": "फ़ील्ड फ़ोटो", "es": "Foto de campo", "de": "Standortfoto", "ja": "現場写真" },
  "* Compulsory": { "ta": "* கட்டாயம்", "hi": "* अनिवार्य", "es": "* Obligatorio", "de": "* Pflichtfeld", "ja": "* 必須" },
  "* Compulsory (0/2)": { "ta": "* கட்டாயம் (0/2)", "hi": "* अनिवार्य (0/2)", "es": "* Obligatorio (0/2)", "de": "* Pflichtfeld (0/2)", "ja": "* 必須 (0/2)" },
  "* Compulsory (1–3)": { "ta": "* கட்டாயம் (1–3)", "hi": "* अनिवार्य (1–3)", "es": "* Obligatorio (1–3)", "de": "* Pflichtfeld (1–3)", "ja": "* 必須 (1–3)" },
  "* Description Compulsory": { "ta": "* விவரம் கட்டாயம்", "hi": "* विवरण अनिवार्य", "es": "* Descripción obligatoria", "de": "* Beschreibung Pflicht", "ja": "* 説明は必須" },
  "0 of 4 required parts filled": { "ta": "தேவையான 4 பகுதிகளில் 0 நிரப்பப்பட்டது", "hi": "4 आवश्यक भागों में से 0 भरे गए", "es": "0 de 4 partes obligatorias completadas", "de": "0 von 4 Pflichtteilen ausgefüllt", "ja": "必須4項目中0項目入力済み" },
  "0/4 Parts Filled": { "ta": "0/4 பகுதிகள் நிரப்பப்பட்டது", "hi": "0/4 भाग भरे गए", "es": "0/4 Partes completas", "de": "0/4 Teile ausgefüllt", "ja": "0/4 項目入力済み" },
  "Parts Filled": { "ta": "பகுதிகள் நிரப்பப்பட்டது", "hi": "भाग भरे गए", "es": "Partes completas", "de": "Teile ausgefüllt", "ja": "項目入力済み" },
  "1 to 3": { "ta": "1 முதல் 3", "hi": "1 से 3", "es": "1 a 3", "de": "1 bis 3", "ja": "1〜3" },
  "1. Problem(s) (1–3)": { "ta": "1. பிரச்சனை(கள்) (1–3)", "hi": "1. समस्या(एं) (1–3)", "es": "1. Problema(s) (1–3)", "de": "1. Problem(e) (1–3)", "ja": "1. 問題（1〜3件）" },
  "2. Description": { "ta": "2. விவரம்", "hi": "2. विवरण", "es": "2. Descripción", "de": "2. Beschreibung", "ja": "2. 説明" },
  "3. Verified Area & City": { "ta": "3. சரிபார்க்கப்பட்ட பகுதி & நகரம்", "hi": "3. सत्यापित क्षेत्र और शहर", "es": "3. Área y ciudad verificadas", "de": "3. Bestätigtes Gebiet & Stadt", "ja": "3. 確認済み地域・都市" },
  "4. Nearest Landmark & Lane Position": { "ta": "4. அருகிலுள்ள அடையாளம் & வழிப் பகுதி", "hi": "4. निकटतम लैंडमार्क और लेन स्थिति", "es": "4. Referencia cercana y carril", "de": "4. Nächster Orientierungspunkt & Spur", "ja": "4. 最寄りの目印・車線位置" },
  "1. Problem Duration": { "ta": "1. பிரச்சனை காலம்", "hi": "1. समस्या की अवधि", "es": "1. Duración del problema", "de": "1. Problemdauer", "ja": "1. 問題の継続期間" },
  "2. Traffic & Safety Impact": { "ta": "2. போக்குவரத்து & பாதுகாப்பு தாக்கம்", "hi": "2. यातायात और सुरक्षा प्रभाव", "es": "2. Impacto vial y de seguridad", "de": "2. Verkehrs- & Sicherheitsauswirkung", "ja": "2. 交通・安全への影響" },
  "3. Road Classification": { "ta": "3. சாலை வகைப்பாடு", "hi": "3. सड़क वर्गीकरण", "es": "3. Clasificación vial", "de": "3. Straßenklasse", "ja": "3. 道路区分" },
  "4. Safety & Road Info (0/4)": { "ta": "4. பாதுகாப்பு & சாலை தகவல் (0/4)", "hi": "4. सुरक्षा और सड़क जानकारी (0/4)", "es": "4. Info vial y seguridad (0/4)", "de": "4. Sicherheits- & Straßeninfo (0/4)", "ja": "4. 安全・道路情報 (0/4)" },
  "Select Problem Type(s)": { "ta": "பிரச்சனை வகை(களை)த் தேர்ந்தெடுக்கவும்", "hi": "समस्या का प्रकार चुनें", "es": "Seleccione tipo(s) de problema", "de": "Problemtyp(en) auswählen", "ja": "問題の種類を選択" },
  "Selected Problem(s)": { "ta": "தேர்ந்தெடுக்கப்பட்ட பிரச்சனை(கள்)", "hi": "चयनित समस्या(एं)", "es": "Problema(s) seleccionado(s)", "de": "Ausgewählte(s) Problem(e)", "ja": "選択した問題" },
  "Selected (0/3) — Tap 1 to 3 problems below": { "ta": "தேர்ந்தெடுக்கப்பட்டது (0/3) — கீழே 1 முதல் 3 பிரச்சனைகளைத் தட்டவும்", "hi": "चयनित (0/3) — नीचे 1 से 3 समस्याएं चुनें", "es": "Seleccionados (0/3) — Toque 1 a 3 problemas abajo", "de": "Ausgewählt (0/3) — Unten 1 bis 3 Probleme antippen", "ja": "選択中 (0/3) — 下から1〜3個選択" },
  "Maximum 3 problems can be selected at once. Tap a selected option to remove it first.": { "ta": "ஒரே நேரத்தில் அதிகபட்சம் 3 பிரச்சனைகளை மட்டுமே தேர்ந்தெடுக்க முடியும். மாற்ற முதலில் தேர்ந்தெடுத்ததைத் தட்டி நீக்கவும்.", "hi": "एक साथ अधिकतम 3 समस्याएं चुनी जा सकती हैं। बदलने के लिए पहले किसी चयनित विकल्प को हटाएं।", "es": "Máximo 3 problemas a la vez. Toque uno seleccionado para quitarlo primero.", "de": "Maximal 3 Probleme gleichzeitig auswählbar. Tippen Sie zum Entfernen auf eine Auswahl.", "ja": "同時に選択できる問題は最大3つです。選択済みの項目をタップして解除してください。" },
  "problems that describe the road condition": { "ta": "சாலை நிலையை விவரிக்கும் பிரச்சனைகள்", "hi": "सड़क की स्थिति बताने वाली समस्याएं", "es": "problemas que describen el estado de la vía", "de": "Probleme, die den Straßenzustand beschreiben", "ja": "道路状況を表す問題" },
  "Compulsory: describe the road hazard, nearby landmark, or traffic impact (minimum 5 characters)...": { "ta": "கட்டாயம்: சாலை ஆபத்து, அருகிலுள்ள அடையாளம் அல்லது போக்குவரத்து பாதிப்பை விவரிக்கவும் (குறைந்தது 5 எழுத்துக்கள்)...", "hi": "अनिवार्य: सड़क खतरे, नज़दीकी लैंडमार्क या यातायात प्रभाव का वर्णन करें (न्यूनतम 5 अक्षर)...", "es": "Obligatorio: describa el peligro vial, referencia o impacto (mínimo 5 caracteres)...", "de": "Pflichtfeld: Straßenschaden, Orientierungspunkt oder Verkehrsfolge beschreiben (mind. 5 Zeichen)...", "ja": "必須: 道路の危険、周辺の目印、交通への影響を記入（5文字以上）..." },
  "Compulsory: minimum 5 characters + nearby landmark": { "ta": "கட்டாயம்: குறைந்தது 5 எழுத்துக்கள் + அருகிலுள்ள அடையாளம்", "hi": "अनिवार्य: न्यूनतम 5 अक्षर + नज़दीकी लैंडमार्क", "es": "Obligatorio: mínimo 5 caracteres + referencia cercana", "de": "Pflicht: mindestens 5 Zeichen + Orientierungspunkt", "ja": "必須: 5文字以上＋最寄りの目印" },
  "Description is compulsory.": { "ta": "விவரம் கட்டாயம்.", "hi": "विवरण अनिवार्य है।", "es": "La descripción es obligatoria.", "de": "Beschreibung ist erforderlich.", "ja": "説明は必須です。" },
  "Write description in Step 2": { "ta": "படி 2-இல் விவரம் எழுதவும்", "hi": "चरण 2 में विवरण लिखें", "es": "Escriba descripción en el Paso 2", "de": "Beschreibung in Schritt 2 eingeben", "ja": "ステップ2に説明を入力" },
  "Road photo and voice note are optional.": { "ta": "சாலை புகைப்படம் மற்றும் குரல் குறிப்பு விருப்பத்தேர்வு.", "hi": "सड़क फ़ोटो और वॉइस नोट वैकल्पिक हैं।", "es": "Foto vial y nota de voz son opcionales.", "de": "Straßenfoto und Sprachnotiz sind optional.", "ja": "道路写真と音声メモは任意です。" },
  "No photo added": { "ta": "புகைப்படம் சேர்க்கப்படவில்லை", "hi": "कोई फ़ोटो नहीं जोड़ा गया", "es": "Sin foto añadida", "de": "Kein Foto hinzugefügt", "ja": "写真未追加" },
  "Photo Attached": { "ta": "புகைப்படம் இணைக்கப்பட்டது", "hi": "फ़ोटो संलग्न", "es": "Foto adjunta", "de": "Foto angehängt", "ja": "写真添付済み" },
  "Voice memo recorded": { "ta": "குரல் குறிப்பு பதிவு செய்யப்பட்டது", "hi": "वॉइस मेमो रिकॉर्ड हुआ", "es": "Nota de voz grabada", "de": "Sprachnotiz aufgenommen", "ja": "音声メモ録音済み" },
  "Recorded audio attached with your report:": { "ta": "உங்கள் புகாருடன் இணைக்கப்பட்ட குரல் பதிவு:", "hi": "आपकी रिपोर्ट के साथ संलग्न रिकॉर्ड किया गया ऑडियो:", "es": "Audio grabado adjunto a su reporte:", "de": "Aufgenommenes Audio am Bericht:", "ja": "報告に添付された録音音声:" },
  "Discard audio": { "ta": "குரல் பதிவை நீக்கு", "hi": "ऑडियो हटाएं", "es": "Descartar audio", "de": "Audio verwerfen", "ja": "音声を破棄" },
  "Allow microphone access...": { "ta": "மைக்ரோஃபோன் அனுமதியை வழங்கவும்...", "hi": "माइक्रोफ़ोन अनुमति दें...", "es": "Permitir acceso al micrófono...", "de": "Mikrofonzugriff erlauben...", "ja": "マイクへのアクセスを許可..." },
  "Waiting for mic permission": { "ta": "மைக் அனுமதிக்காக காத்திருக்கிறது", "hi": "माइक अनुमति की प्रतीक्षा", "es": "Esperando permiso de micrófono", "de": "Warte auf Mikrofonfreigabe", "ja": "マイク許可待ち" },
  "Recording 0:00...": { "ta": "பதிவு செய்யப்படுகிறது 0:00...", "hi": "रिकॉर्डिंग 0:00...", "es": "Grabando 0:00...", "de": "Aufnahme 0:00...", "ja": "録音中 0:00..." },
  "Recording... Tap to stop": { "ta": "பதிவாகிறது... நிறுத்த தட்டவும்", "hi": "रिकॉर्ड हो रहा है... रोकने के लिए टैप करें", "es": "Grabando... Toque para detener", "de": "Aufnahme läuft... Zum Stoppen tippen", "ja": "録音中... タップして停止" },
  "Speak clearly near your microphone": { "ta": "உங்கள் மைக்ரோஃபோனுக்கு அருகில் தெளிவாகப் பேசவும்", "hi": "अपने माइक्रोफ़ोन के पास स्पष्ट बोलें", "es": "Hable claramente cerca del micrófono", "de": "Sprechen Sie deutlich ins Mikrofon", "ja": "マイクの近くではっきり話してください" },
  "Microphone access denied or no mic found. Please allow mic permission.": { "ta": "மைக்ரோஃபோன் அனுமதி மறுக்கப்பட்டது அல்லது மைக் இல்லை. தயவுசெய்து அனுமதி அளிக்கவும்.", "hi": "माइक्रोफ़ोन अनुमति अस्वीकृत या माइक नहीं मिला। कृपया माइक अनुमति दें।", "es": "Acceso al micrófono denegado o no encontrado.", "de": "Mikrofonzugriff verweigert oder kein Mikrofon gefunden.", "ja": "マイクが拒否されたか見つかりません。許可してください。" },
  "Audio recording is not supported in this browser.": { "ta": "இந்த உலாவியில் குரல் பதிவு ஆதரிக்கப்படவில்லை.", "hi": "इस ब्राउज़र में ऑडियो रिकॉर्डिंग समर्थित नहीं है।", "es": "La grabación de audio no es compatible en este navegador.", "de": "Audioaufnahme wird in diesem Browser nicht unterstützt.", "ja": "このブラウザでは音声録音がサポートされていません。" },
  "Initiating camera...": { "ta": "கேமரா தொடங்கப்படுகிறது...", "hi": "कैमरा शुरू हो रहा है...", "es": "Iniciando cámara...", "de": "Kamera wird gestartet...", "ja": "カメラを起動中..." },
  "Search & Verify Exact Location": { "ta": "சரியான இடத்தைத் தேடி சரிபார்க்கவும்", "hi": "सटीक स्थान खोजें और सत्यापित करें", "es": "Buscar y verificar ubicación exacta", "de": "Genauen Ort suchen & bestätigen", "ja": "正確な場所を検索・確認" },
  "Two simple boxes:": { "ta": "இரண்டு எளிய பெட்டிகள்:", "hi": "दो सरल बॉक्स:", "es": "Dos cuadros simples:", "de": "Zwei einfache Felder:", "ja": "2つの簡単な入力欄:" },
  "Box 1": { "ta": "பெட்டி 1", "hi": "बॉक्स 1", "es": "Cuadro 1", "de": "Feld 1", "ja": "入力欄1" },
  "Box 2": { "ta": "பெட்டி 2", "hi": "बॉक्स 2", "es": "Cuadro 2", "de": "Feld 2", "ja": "入力欄2" },
  "finds your exact road/spot on Google Maps, and": { "ta": "Google Maps-இல் உங்கள் சரியான சாலை/இடத்தைக் கண்டறியும், மேலும்", "hi": "Google Maps पर आपकी सटीक सड़क/स्थान खोजता है, और", "es": "encuentra su calle exacta en Google Maps, y", "de": "findet Ihre genaue Straße auf Google Maps, und", "ja": "Googleマップで正確な道路・地点を見つけ、" },
  "selects the city office that will repair it.": { "ta": "அதைச் சரிசெய்யும் நகர அலுவலகத்தைத் தேர்ந்தெடுக்கும்.", "hi": "उसकी मरम्मत करने वाले शहर कार्यालय का चयन करता है।", "es": "selecciona la oficina municipal que lo reparará.", "de": "wählt das zuständige Stadtamt für die Reparatur.", "ja": "修理を担当する自治体窓口を選択します。" },
  "Search Exact Street, Area or Landmark": { "ta": "சரியான தெரு, பகுதி அல்லது அடையாளத்தைத் தேடு", "hi": "सटीक सड़क, क्षेत्र या लैंडमार्क खोजें", "es": "Buscar calle exacta, zona o referencia", "de": "Genaue Straße, Gebiet oder Orientierungspunkt suchen", "ja": "正確な通り・地域・目印を検索" },
  "(Pins Spot on Map)": { "ta": "(வரைபடத்தில் இடத்தைக் குறிக்கும்)", "hi": "(मानचित्र पर स्थान पिन करता है)", "es": "(Fija punto en el mapa)", "de": "(Markiert Punkt auf Karte)", "ja": "（地図にピン留め）" },
  "Search street, landmark, hospital, bus stand or area...": { "ta": "தெரு, அடையாளம், மருத்துவமனை, பேருந்து நிலையம் அல்லது பகுதியைத் தேடு...", "hi": "सड़क, लैंडमार्क, अस्पताल, बस स्टैंड या क्षेत्र खोजें...", "es": "Buscar calle, referencia, hospital, parada o zona...", "de": "Straße, Orientierungspunkt, Krankenhaus, Haltestelle suchen...", "ja": "通り、目印、病院、バス停、地域を検索..." },
  "City / Town Name for Road Office Routing": { "ta": "சாலை அலுவலக வழித்தடத்திற்கான நகரம் / ஊர் பெயர்", "hi": "सड़क कार्यालय रूटिंग के लिए शहर / कस्बे का नाम", "es": "Ciudad / Pueblo para asignar oficina vial", "de": "Stadt / Ort für die Straßenamt-Zuweisung", "ja": "道路窓口割り当て用の都市・町名" },
  "(Auto-Fills Above)": { "ta": "(மேலே இருந்து தானாக நிரப்பப்படும்)", "hi": "(ऊपर से स्वतः भरता है)", "es": "(Se rellena arriba automáticamente)", "de": "(Automatisch von oben)", "ja": "（上記から自動入力）" },
  "Auto-fills from Box 1 (or type city name like Erode, Coimbatore, Chennai)...": { "ta": "பெட்டி 1-இலிருந்து தானாக நிரப்பப்படும் (அல்லது ஈரோடு, கோவை, சென்னை என நகரப் பெயரை உள்ளிடவும்)...", "hi": "बॉक्स 1 से स्वतः भरता है (या इरोड, कोयंबटूर, चेन्नई जैसा शहर लिखें)...", "es": "Se rellena del Cuadro 1 (o escriba Erode, Coimbatore, Chennai)...", "de": "Wird aus Feld 1 ausgefüllt (oder Stadt wie Erode, Coimbatore eingeben)...", "ja": "入力欄1から自動入力（またはErode、Coimbatore、Chennaiなどを入力）..." },
  "Fills automatically when you choose a place in Box 1 or tap the map. Only edit this if you need to change which municipal office receives the report.": { "ta": "பெட்டி 1-இல் இடத்தைத் தேர்ந்தெடுக்கும்போது அல்லது வரைபடத்தைத் தட்டும்போது தானாக நிரப்பப்படும். எந்த நகராட்சி அலுவலகம் புகாரைப் பெற வேண்டும் என்பதை மாற்ற வேண்டுமெனில் மட்டுமே திருத்தவும்.", "hi": "बॉक्स 1 में स्थान चुनने या मैप पर टैप करने पर स्वतः भरता है। कार्यालय बदलने की आवश्यकता होने पर ही इसे संपादित करें।", "es": "Se completa automáticamente al elegir lugar o tocar el mapa. Edítelo solo para cambiar la oficina.", "de": "Füllt sich automatisch bei Ortswahl oder Kartenklick. Nur ändern, um das zuständige Amt zu wechseln.", "ja": "入力欄1の選択や地図タップで自動入力されます。担当窓口を変更する場合のみ編集してください。" },
  "Type the road name, bus stand, junction, or shop (for example:": { "ta": "சாலைப் பெயர், பேருந்து நிலையம், சந்திப்பு அல்லது கடையை உள்ளிடவும் (உதாரணம்:", "hi": "सड़क का नाम, बस स्टैंड, चौराहा या दुकान लिखें (उदाहरण:", "es": "Escriba nombre de vía, parada, cruce o tienda (por ejemplo:", "de": "Straßenname, Bushaltestelle, Kreuzung oder Geschäft eingeben (z. B.:", "ja": "道路名、バス停、交差点、店舗名などを入力（例:" },
  ") and pick a live match below.": { "ta": ") மற்றும் கீழே உள்ள நேரடி பொருத்தத்தைத் தேர்ந்தெடுக்கவும்.", "hi": ") और नीचे लाइव मिलान चुनें।", "es": ") y elija una coincidencia abajo.", "de": ") und unten einen Treffer wählen.", "ja": "）し、下の一覧から選択してください。" },
  "Pick any search option in Box 1, or click/drag the red pin directly on Google Maps below.": { "ta": "பெட்டி 1-இல் எந்தத் தேடல் விருப்பத்தையும் தேர்ந்தெடுக்கவும், அல்லது கீழே உள்ள Google Maps-இல் சிவப்பு பின்னை கிளிக் செய்யவும்/இழுக்கவும்.", "hi": "बॉक्स 1 में कोई भी खोज विकल्प चुनें, या नीचे Google Maps पर लाल पिन को क्लिक/ड्रैग करें।", "es": "Elija una opción en el Cuadro 1 o mueva el pin rojo en Google Maps.", "de": "Wählen Sie eine Option in Feld 1 oder ziehen Sie den roten Pin auf Google Maps.", "ja": "入力欄1から候補を選ぶか、下のGoogleマップで赤いピンをクリック／ドラッグしてください。" },
  "Step 1 of 2 • Map Spot": { "ta": "படி 1 / 2 • வரைபட இடம்", "hi": "चरण 1 / 2 • मैप स्थान", "es": "Paso 1 de 2 • Punto en mapa", "de": "Schritt 1 von 2 • Kartenpunkt", "ja": "ステップ 1/2 • 地図地点" },
  "Tap search result, map pin, or GPS": { "ta": "தேடல் முடிவு, வரைபட பின் அல்லது GPS-ஐத் தட்டவும்", "hi": "खोज परिणाम, मैप पिन या GPS टैप करें", "es": "Toque resultado, pin o GPS", "de": "Suchergebnis, Pin oder GPS antippen", "ja": "検索結果・ピン・GPSをタップ" },
  "Search live map places": { "ta": "நேரடி வரைபட இடங்களைத் தேடு", "hi": "लाइव मैप स्थान खोजें", "es": "Buscar lugares en mapa en vivo", "de": "Live-Kartenorte suchen", "ja": "ライブ地図の場所を検索" },
  "Search a spot above or click anywhere on Google Maps to drop pin": { "ta": "மேலே ஒரு இடத்தைத் தேடவும் அல்லது பின் வைக்க Google Maps-இல் எங்கும் கிளிக் செய்யவும்", "hi": "ऊपर स्थान खोजें या पिन लगाने के लिए Google Maps पर कहीं भी क्लिक करें", "es": "Busque arriba o haga clic en Google Maps para fijar el pin", "de": "Oben suchen oder auf Google Maps klicken, um Pin zu setzen", "ja": "上で検索するかGoogleマップ上をクリックしてピンを配置" },
  "Searching live map places matching \"": { "ta": "பொருந்தும் நேரடி வரைபட இடங்கள் தேடப்படுகின்றன \"", "hi": "मेल खाने वाले लाइव मैप स्थान खोजे जा रहे हैं \"", "es": "Buscando lugares en mapa que coincidan con \"", "de": "Suche Live-Kartenorte passend zu \"", "ja": "一致するライブ地図の場所を検索中 \"" },
  "No matching areas found for \"": { "ta": "பொருந்தும் பகுதிகள் இல்லை \"", "hi": "कोई मेल खाने वाला क्षेत्र नहीं मिला \"", "es": "No se encontraron áreas para \"", "de": "Keine passenden Gebiete gefunden für \"", "ja": "一致する地域が見つかりません \"" },
  "\". Try adding city name (e.g. Perundurai Road, Erode) or click directly on the map below.": { "ta": "\". நகரப் பெயரைச் சேர்த்து முயற்சிக்கவும் (எ.கா. பெருந்துறை சாலை, ஈரோடு) அல்லது கீழே வரைபடத்தில் கிளிக் செய்யவும்.", "hi": "\". शहर का नाम जोड़कर प्रयास करें (जैसे पेरुंदुरै रोड, इरोड) या नीचे मैप पर सीधे क्लिक करें।", "es": "\". Pruebe añadiendo la ciudad o haga clic en el mapa.", "de": "\". Fügen Sie die Stadt hinzu oder klicken Sie direkt auf die Karte.", "ja": "」。都市名を追加するか、下の地図を直接クリックしてください。" },
  "Acquiring device GPS...": { "ta": "சாதனத்தின் GPS பெறப்படுகிறது...", "hi": "डिवाइस GPS प्राप्त किया जा रहा है...", "es": "Obteniendo GPS del dispositivo...", "de": "Geräte-GPS wird ermittelt...", "ja": "端末のGPSを取得中..." },
  "GPS unavailable — please search & select area above": { "ta": "GPS கிடைக்கவில்லை — மேலே பகுதியைத் தேடித் தேர்ந்தெடுக்கவும்", "hi": "GPS उपलब्ध नहीं — कृपया ऊपर क्षेत्र खोजें और चुनें", "es": "GPS no disponible — busque y seleccione arriba", "de": "GPS nicht verfügbar — bitte oben Gebiet suchen", "ja": "GPS利用不可 — 上から地域を検索・選択してください" },
  "GPS: Pending report": { "ta": "GPS: புகார் நிலுவையில்", "hi": "GPS: रिपोर्ट लंबित", "es": "GPS: Reporte pendiente", "de": "GPS: Bericht ausstehend", "ja": "GPS: 報告待ち" },
  "Waiting for real report GPS & city placement.": { "ta": "உண்மையான புகார் GPS & நகர இடத்திற்காக காத்திருக்கிறது.", "hi": "वास्तविक रिपोर्ट GPS और शहर स्थान की प्रतीक्षा।", "es": "Esperando GPS real y ubicación de ciudad.", "de": "Warte auf echte GPS- und Stadtzuordnung.", "ja": "実際の報告GPSと都市位置の確定待ち。" },
  "Awaiting verified area or map pin": { "ta": "சரிபார்க்கப்பட்ட பகுதி அல்லது வரைபட பின்னுக்காக காத்திருக்கிறது", "hi": "सत्यापित क्षेत्र या मैप पिन की प्रतीक्षा", "es": "Esperando área verificada o pin", "de": "Warte auf bestätigtes Gebiet oder Pin", "ja": "確認済み地域または地図ピン待ち" },
  "No place selected yet — pick a location in Step 3": { "ta": "இன்னும் இடம் தேர்ந்தெடுக்கப்படவில்லை — படி 3-இல் இடத்தைத் தேர்ந்தெடுக்கவும்", "hi": "अभी कोई स्थान नहीं चुना गया — चरण 3 में चुनें", "es": "Sin lugar aún — elija ubicación en el Paso 3", "de": "Noch kein Ort gewählt — in Schritt 3 wählen", "ja": "場所未選択 — ステップ3で場所を選択してください" },
  "Office handling this area: Waiting for location": { "ta": "இந்தப் பகுதியை நிர்வகிக்கும் அலுவலகம்: இடத்திற்காக காத்திருக்கிறது", "hi": "इस क्षेत्र का कार्यालय: स्थान की प्रतीक्षा", "es": "Oficina responsable: Esperando ubicación", "de": "Zuständiges Amt: Warte auf Ort", "ja": "担当窓口: 場所の指定待ち" },
  "Office: Pick location or type city": { "ta": "அலுவலகம்: இடத்தைத் தேர்ந்தெடுக்கவும் அல்லது நகரத்தை உள்ளிடவும்", "hi": "कार्यालय: स्थान चुनें या शहर लिखें", "es": "Oficina: Elija lugar o escriba ciudad", "de": "Amt: Ort wählen oder Stadt eingeben", "ja": "窓口: 場所を選択または都市を入力" },
  "Location Locked & Ready": { "ta": "இடம் பூட்டப்பட்டு தயாராக உள்ளது", "hi": "स्थान लॉक और तैयार", "es": "Ubicación fijada y lista", "de": "Standort fixiert & bereit", "ja": "場所確定・準備完了" },
  "City / Authority Match": { "ta": "நகரம் / அதிகாரி பொருத்தம்", "hi": "शहर / प्राधिकरण मिलान", "es": "Coincidencia ciudad / autoridad", "de": "Stadt- / Behördenabgleich", "ja": "都市・機関マッチング" },
  "City / Authority:": { "ta": "நகரம் / அதிகாரி:", "hi": "शहर / प्राधिकरण:", "es": "Ciudad / Autoridad:", "de": "Stadt / Behörde:", "ja": "都市 / 担当機関:" },
  "Matched City Authority": { "ta": "பொருந்திய நகர அதிகாரி", "hi": "मेल खाने वाला शहर प्राधिकरण", "es": "Autoridad municipal coincidente", "de": "Zugeordnete Stadtbehörde", "ja": "一致した都市担当機関" },
  "Matched city authority and verification status will update automatically.": { "ta": "பொருந்திய நகர அதிகாரி மற்றும் சரிபார்ப்பு நிலை தானாகப் புதுப்பிக்கப்படும்.", "hi": "मेल खाने वाला शहर प्राधिकरण और सत्यापन स्थिति स्वतः अपडेट होगी।", "es": "La autoridad municipal y el estado se actualizarán automáticamente.", "de": "Zugeordnete Behörde und Prüfstatus werden automatisch aktualisiert.", "ja": "一致した都市機関と確認状況が自動で更新されます。" },
  "Matched department details will update automatically after submission.": { "ta": "சமர்ப்பித்த பிறகு பொருந்திய துறை விவரங்கள் தானாகப் புதுப்பிக்கப்படும்.", "hi": "सबमिट करने के बाद संबंधित विभाग का विवरण स्वतः अपडेट होगा।", "es": "Los detalles del departamento se actualizarán tras enviar.", "de": "Abteilungsdetails werden nach Einreichung automatisch aktualisiert.", "ja": "送信後、担当部門の詳細が自動的に更新されます。" },
  "Increase/Decrease Map Size": { "ta": "வரைபட அளவைப் பெரிதாக்கு/சிறிதாக்கு", "hi": "मानचित्र का आकार बढ़ाएं/घटाएं", "es": "Aumentar/reducir tamaño del mapa", "de": "Kartengröße vergrößern/verkleinern", "ja": "地図サイズを拡大／縮小" },
  "Zoom in (+)": { "ta": "பெரிதாக்கு (+)", "hi": "ज़ूम इन (+)", "es": "Acercar (+)", "de": "Vergrößern (+)", "ja": "拡大 (+)" },
  "Zoom out (-)": { "ta": "சிறிதாக்கு (-)", "hi": "ज़ूम आउट (-)", "es": "Alejar (-)", "de": "Verkleinern (-)", "ja": "縮小 (-)" },
  "Your Location": { "ta": "உங்கள் இடம்", "hi": "आपका स्थान", "es": "Su ubicación", "de": "Ihr Standort", "ja": "現在地" },
  "Open in Google Maps": { "ta": "Google Maps-இல் திற", "hi": "Google Maps में खोलें", "es": "Abrir en Google Maps", "de": "In Google Maps öffnen", "ja": "Googleマップで開く" },
  "Open in Google Maps ↗": { "ta": "Google Maps-இல் திற ↗", "hi": "Google Maps में खोलें ↗", "es": "Abrir en Google Maps ↗", "de": "In Google Maps öffnen ↗", "ja": "Googleマップで開く ↗" },
  "Open Map →": { "ta": "வரைபடத்தைத் திற →", "hi": "मैप खोलें →", "es": "Abrir mapa →", "de": "Karte öffnen →", "ja": "地図を開く →" },
  "Terrain": { "ta": "நிலப்பரப்பு", "hi": "भू-भाग", "es": "Relieve", "de": "Gelände", "ja": "地形" },
  "Site Urgency & Safety Assessment": { "ta": "இடத்தின் அவசர & பாதுகாப்பு மதிப்பீடு", "hi": "स्थल तात्कालिकता और सुरक्षा आकलन", "es": "Evaluación de urgencia y seguridad", "de": "Dringlichkeits- & Sicherheitsbewertung", "ja": "現場の緊急度・安全評価" },
  "Select duration and safety impact so Civic authorities prioritize dispatch accurately": { "ta": "அதிகாரிகள் துல்லியமாக முன்னுரிமை அளிக்க கால அளவு & பாதுகாப்பு பாதிப்பைத் தேர்ந்தெடுக்கவும்", "hi": "अधिकारी सटीक प्राथमिकता दे सकें इसके लिए अवधि और सुरक्षा प्रभाव चुनें", "es": "Seleccione duración e impacto para priorizar el despacho", "de": "Dauer und Sicherheitsfolge wählen für genaue Priorisierung", "ja": "担当機関が正確に優先対応できるよう継続期間と安全影響を選択" },
  "Just noticed today": { "ta": "இன்றுதான் கவனித்தேன்", "hi": "आज ही देखा", "es": "Recién notado hoy", "de": "Heute bemerkt", "ja": "今日気づいた" },
  "2–7 days": { "ta": "2–7 நாட்கள்", "hi": "2–7 दिन", "es": "2–7 días", "de": "2–7 Tage", "ja": "2〜7日" },
  "More than 1 week": { "ta": "1 வாரத்திற்கு மேல்", "hi": "1 सप्ताह से अधिक", "es": "Más de 1 semana", "de": "Mehr als 1 Woche", "ja": "1週間以上" },
  "Over 1 month": { "ta": "1 மாதத்திற்கு மேல்", "hi": "1 महीने से अधिक", "es": "Más de 1 mes", "de": "Über 1 Monat", "ja": "1か月以上" },
  "After recent rain": { "ta": "சமீபத்திய மழைக்குப் பிறகு", "hi": "हाल की बारिश के बाद", "es": "Tras lluvia reciente", "de": "Nach kürzlichem Regen", "ja": "最近の雨の後" },
  "Recurring / Chronic": { "ta": "அடிக்கடி / நீண்டகாலப் பிரச்சனை", "hi": "बार-बार / पुरानी समस्या", "es": "Recurrente / Crónico", "de": "Wiederkehrend / Chronisch", "ja": "繰り返し発生・慢性化" },
  "Vehicles slowing down": { "ta": "வாகனங்கள் மெதுவாகச் செல்கின்றன", "hi": "वाहन धीमे हो रहे हैं", "es": "Vehículos reduciendo velocidad", "de": "Fahrzeuge verlangsamen", "ja": "車両が減速している" },
  "Blocking lane / Accident risk": { "ta": "பாதை அடைப்பு / விபத்து அபாயம்", "hi": "लेन अवरुद्ध / दुर्घटना का खतरा", "es": "Bloqueo de carril / Riesgo de accidente", "de": "Spur blockiert / Unfallgefahr", "ja": "車線閉塞・事故の危険" },
  "Two-wheeler / Pedestrian": { "ta": "இருசக்கர வாகனம் / பாதசாரி", "hi": "दोपहिया / पैदल यात्री", "es": "Motos / Peatones", "de": "Zweirad / Fußgänger", "ja": "二輪車・歩行者" },
  "Heavy Traffic / Two-Wheeler Risk": { "ta": "கடும் போக்குவரத்து / இருசக்கர வாகன அபாயம்", "hi": "भारी यातायात / दोपहिया खतरा", "es": "Tráfico pesado / Riesgo dos ruedas", "de": "Starker Verkehr / Zweiradrisiko", "ja": "混雑・二輪車への危険" },
  "Water splash / Skid risk": { "ta": "நீர் தெறிப்பு / சறுக்கல் அபாயம்", "hi": "पानी के छींटे / फिसलने का खतरा", "es": "Salpicaduras / Riesgo de derrape", "de": "Spritzwasser / Rutschgefahr", "ja": "水はね・スリップの危険" },
  "Night visibility danger": { "ta": "இரவு பார்வை அபாயம்", "hi": "रात में दृश्यता का खतरा", "es": "Peligro de visibilidad nocturna", "de": "Sichtgefahr bei Nacht", "ja": "夜間の視界不良危険" },
  "Poor Night Visibility Risk": { "ta": "இரவு பார்வைக் குறைபாடு அபாயம்", "hi": "खराब रात्रि दृश्यता जोखिम", "es": "Riesgo por baja visibilidad nocturna", "de": "Schlechte Nachtsicht-Gefahr", "ja": "夜間視認性低下リスク" },
  "Near School / Hospital": { "ta": "பள்ளி / மருத்துவமனை அருகில்", "hi": "स्कूल / अस्पताल के पास", "es": "Cerca de escuela / hospital", "de": "Nahe Schule / Krankenhaus", "ja": "学校・病院の近く" },
  "School / Hospital Zone": { "ta": "பள்ளி / மருத்துவமனை பகுதி", "hi": "स्कूल / अस्पताल क्षेत्र", "es": "Zona escolar / hospitalaria", "de": "Schul- / Krankenhauszone", "ja": "学校・病院エリア" },
  "Worsening Rapidly — Urgent": { "ta": "விரைவாக மோசமடைகிறது — அவசரம்", "hi": "तेज़ी से बिगड़ रहा है — अत्यावश्यक", "es": "Empeorando rápido — Urgente", "de": "Verschlimmert sich schnell — Dringend", "ja": "急速に悪化中 — 緊急" },
  "Road Classification & Exact Landmark": { "ta": "சாலை வகைப்பாடு & சரியான அடையாளம்", "hi": "सड़क वर्गीकरण और सटीक लैंडमार्क", "es": "Clasificación vial y referencia exacta", "de": "Straßenklasse & genauer Orientierungspunkt", "ja": "道路区分と正確な目印" },
  "Specify the road category and nearest landmark so field inspection teams locate the defect directly": { "ta": "கள ஆய்வு குழு நேரடியாக இடத்தைக் கண்டறிய சாலை வகை & அருகிலுள்ள அடையாளத்தைக் குறிப்பிடவும்", "hi": "फ़ील्ड निरीक्षण टीम सीधे स्थान ढूंढ सके इसके लिए सड़क श्रेणी और नज़दीकी लैंडमार्क बताएं", "es": "Especifique categoría vial y referencia cercana para ubicar el daño directamente", "de": "Geben Sie Straßenkategorie und Orientierungspunkt für das Prüfteam an", "ja": "現場点検チームが直接場所を特定できるよう道路種別と最寄りの目印を入力" },
  "Residential Street": { "ta": "குடியிருப்புத் தெரு", "hi": "आवासीय सड़क", "es": "Calle residencial", "de": "Wohnstraße", "ja": "住宅街の道路" },
  "Main City Road": { "ta": "முதன்மை நகரச் சாலை", "hi": "मुख्य शहर की सड़क", "es": "Avenida principal", "de": "Hauptverkehrsstraße", "ja": "市内幹線道路" },
  "Highway / Expressway": { "ta": "நெடுஞ்சாலை / விரைவுச்சாலை", "hi": "राजमार्ग / एक्सप्रेसवे", "es": "Carretera / Autopista", "de": "Fernstraße / Autobahn", "ja": "国道・高速道路" },
  "Service / Market Road": { "ta": "சேவை / சந்தை சாலை", "hi": "सर्विस / बाज़ार रोड", "es": "Vía de servicio / mercado", "de": "Neben- / Marktstraße", "ja": "側道・商店街道路" },
  "Bridge / Junction": { "ta": "பாலம் / சந்திப்பு", "hi": "पुल / चौराहा", "es": "Puente / Cruce", "de": "Brücke / Kreuzung", "ja": "橋梁・交差点" },
  "e.g., Opposite Central Bus Stand, Left lane towards junction": { "ta": "எ.கா., மத்திய பேருந்து நிலையம் எதிரே, சந்திப்பு நோக்கி இடது வழி", "hi": "जैसे सेंट्रल बस स्टैंड के सामने, चौराहे की ओर बाईं लेन", "es": "ej., Frente a la terminal de buses, carril izquierdo", "de": "z. B. Gegenüber Zentraler Busbahnhof, linke Spur", "ja": "例: 中央バスターミナル向かい、交差点方面の左車線" },
  "Include a nearby shop, school, bus stop, or lane side (minimum 3 characters).": { "ta": "அருகிலுள்ள கடை, பள்ளி, பேருந்து நிறுத்தம் அல்லது பாதை பக்கத்தைக் குறிப்பிடவும் (குறைந்தது 3 எழுத்துக்கள்).", "hi": "नज़दीकी दुकान, स्कूल, बस स्टॉप या लेन शामिल करें (न्यूनतम 3 अक्षर)।", "es": "Incluya una tienda, escuela o parada cercana (mínimo 3 caracteres).", "de": "Nennen Sie ein nahes Geschäft, eine Schule oder Haltestelle (mind. 3 Zeichen).", "ja": "近くの店舗、学校、バス停、車線などを入力（3文字以上）。" },
  "Check your report details below — this updates as you fill out the form": { "ta": "கீழே உங்கள் புகார் விவரங்களைச் சரிபார்க்கவும் — படிவத்தை நிரப்பும்போது இது புதுப்பிக்கப்படும்", "hi": "नीचे अपनी रिपोर्ट का विवरण जांचें — फ़ॉर्म भरने पर यह स्वतः अपडेट होता है", "es": "Revise los detalles abajo — se actualiza al llenar el formulario", "de": "Prüfen Sie unten Ihre Angaben — wird beim Ausfüllen aktualisiert", "ja": "下の報告内容を確認してください（入力に応じて自動更新されます）" },
  "Compulsory Checklist Before Submitting": { "ta": "சமர்ப்பிப்பதற்கு முன் கட்டாய சரிபார்ப்புப் பட்டியல்", "hi": "सबमिट करने से पहले अनिवार्य जांच सूची", "es": "Lista obligatoria antes de enviar", "de": "Pflicht-Checkliste vor dem Absenden", "ja": "送信前の必須チェックリスト" },
  "Please complete all compulsory fields before submitting.": { "ta": "சமர்ப்பிப்பதற்கு முன் கட்டாய புலங்கள் அனைத்தையும் பூர்த்தி செய்யவும்.", "hi": "सबमिट करने से पहले कृपया सभी अनिवार्य फ़ील्ड भरें।", "es": "Complete todos los campos obligatorios antes de enviar.", "de": "Bitte füllen Sie vor dem Absenden alle Pflichtfelder aus.", "ja": "送信前にすべての必須項目を入力してください。" },
  "Compulsory fields missing:": { "ta": "கட்டாய புலங்கள் விடுபட்டுள்ளன:", "hi": "अनिवार्य फ़ील्ड खाली हैं:", "es": "Faltan campos obligatorios:", "de": "Pflichtfelder fehlen:", "ja": "必須項目が未入力です:" },
  "Everything required is filled — click Submit Report below to send": { "ta": "தேவையான அனைத்தும் நிரப்பப்பட்டுள்ளன — அனுப்ப கீழே 'புகாரைச் சமர்ப்பி' என்பதைக் கிளிக் செய்யவும்", "hi": "सभी आवश्यक विवरण भरे गए हैं — भेजने के लिए नीचे रिपोर्ट सबमिट करें क्लिक करें", "es": "Todo está completo — haga clic en Enviar reporte abajo", "de": "Alles ausgefüllt — unten auf Bericht absenden klicken", "ja": "必須項目がすべて入力されました。下の「報告を送信」をクリックしてください" },
  "Ready to Submit ✓": { "ta": "சமர்ப்பிக்கத் தயார் ✓", "hi": "सबमिट करने के लिए तैयार ✓", "es": "Listo para enviar ✓", "de": "Bereit zum Senden ✓", "ja": "送信準備完了 ✓" },
  "Status shown here after submit": { "ta": "சமர்ப்பித்த பிறகு நிலை இங்கு காண்பிக்கப்படும்", "hi": "सबमिट करने के बाद स्थिति यहां दिखेगी", "es": "El estado aparecerá aquí tras enviar", "de": "Status wird nach dem Senden hier angezeigt", "ja": "送信後に状況がここに表示されます" },
  "Submit Another Report": { "ta": "மற்றொரு புகாரைச் சமர்ப்பி", "hi": "एक और रिपोर्ट सबमिट करें", "es": "Enviar otro reporte", "de": "Weiteren Bericht senden", "ja": "別の報告を送信" },
  "Submit Your First Report": { "ta": "உங்கள் முதல் புகாரைச் சமர்ப்பி", "hi": "अपनी पहली रिपोर्ट सबमिट करें", "es": "Enviar su primer reporte", "de": "Ersten Bericht absenden", "ja": "最初の報告を送信" },
  "Start New Report": { "ta": "புதிய புகாரைத் தொடங்கு", "hi": "नई रिपोर्ट शुरू करें", "es": "Iniciar nuevo reporte", "de": "Neuen Bericht starten", "ja": "新しい報告を開始" },
  "Open AI Analysis": { "ta": "AI பகுப்பாய்வைத் திற", "hi": "AI विश्लेषण खोलें", "es": "Abrir análisis IA", "de": "KI-Analyse öffnen", "ja": "AI分析を開く" },
  "Open Road DNA": { "ta": "சாலை DNA-வைத் திற", "hi": "रोड DNA खोलें", "es": "Abrir Road DNA", "de": "Road DNA öffnen", "ja": "道路DNAを開く" },
  "Open My Reports": { "ta": "எனது புகார்களைத் திற", "hi": "मेरी रिपोर्ट्स खोलें", "es": "Abrir mis reportes", "de": "Meine Berichte öffnen", "ja": "マイレポートを開く" },
  "Admin Page →": { "ta": "நிர்வாகப் பக்கம் →", "hi": "एडमिन पेज →", "es": "Página Admin →", "de": "Admin-Seite →", "ja": "管理者ページ →" },
  "Admin Review": { "ta": "நிர்வாக ஆய்வு", "hi": "एडमिन समीक्षा", "es": "Revisión Admin", "de": "Admin-Prüfung", "ja": "管理者審査" },
  "Approve & Send to Authorities": { "ta": "அனுமதித்து அதிகாரிகளுக்கு அனுப்பு", "hi": "मंज़ूर करें और अधिकारियों को भेजें", "es": "Aprobar y enviar a autoridades", "de": "Genehmigen & an Behörden senden", "ja": "承認して機関へ送信" },
  "Reject as Fake": { "ta": "போலி என நிராகரி", "hi": "नकली के रूप में अस्वीकार करें", "es": "Rechazar como falso", "de": "Als Fake ablehnen", "ja": "虚偽として却下" },
  "Checking Admin Inbox...": { "ta": "நிர்வாக இன்பாக்ஸ் சரிபார்க்கப்படுகிறது...", "hi": "एडमिन इनबॉक्स की जांच हो रही है...", "es": "Revisando bandeja del Admin...", "de": "Admin-Eingang wird geprüft...", "ja": "管理者受信箱を確認中..." },
  "Checking Cloud Sync...": { "ta": "கிளவுட் ஒத்திசைவு சரிபார்க்கப்படுகிறது...", "hi": "क्लाउड सिंक की जांच हो रही है...", "es": "Comprobando sincronización...", "de": "Cloud-Sync wird geprüft...", "ja": "クラウド同期を確認中..." },
  "Checking route...": { "ta": "வழித்தடம் சரிபார்க்கப்படுகிறது...", "hi": "रूट की जांच हो रही है...", "es": "Comprobando ruta...", "de": "Route wird geprüft...", "ja": "経路を確認中..." },
  "Checking routing status...": { "ta": "வழித்தட நிலை சரிபார்க்கப்படுகிறது...", "hi": "रूटिंग स्थिति की जांच हो रही है...", "es": "Comprobando estado de envío...", "de": "Zustellstatus wird geprüft...", "ja": "割り当て状況を確認中..." },
  "Sending to Admin...": { "ta": "நிர்வாகிக்கு அனுப்பப்படுகிறது...", "hi": "एडमिन को भेजा जा रहा है...", "es": "Enviando al Admin...", "de": "An Admin senden...", "ja": "管理者へ送信中..." },
  "Cloud Sync Active": { "ta": "கிளவுட் ஒத்திசைவு செயலில்", "hi": "क्लाउड सिंक सक्रिय", "es": "Sincronización activa", "de": "Cloud-Sync aktiv", "ja": "クラウド同期有効" },
  "Cloud Synced → Delivered to Admin Inbox": { "ta": "கிளவுட் ஒத்திசைக்கப்பட்டது → நிர்வாக இன்பாக்ஸில் சேர்க்கப்பட்டது", "hi": "क्लाउड सिंक → एडमिन इनबॉक्स में पहुंचाया गया", "es": "Sincronizado → Entregado al Admin", "de": "Cloud-synchronisiert → An Admin zugestellt", "ja": "クラウド同期完了 → 管理者受信箱へ送信済み" },
  "Retry Cloud Sync": { "ta": "கிளவுட் ஒத்திசைவை மீண்டும் முயற்சி", "hi": "क्लाउड सिंक पुनः प्रयास करें", "es": "Reintentar sincronización", "de": "Cloud-Sync wiederholen", "ja": "クラウド同期を再試行" },
  "Local Save Only — Use Sync Link for Admin": { "ta": "உள்ளூர் சேமிப்பு மட்டும் — நிர்வாகிக்கு ஒத்திசைவு இணைப்பைப் பயன்படுத்தவும்", "hi": "केवल स्थानीय सेव — एडमिन के लिए सिंक लिंक उपयोग करें", "es": "Solo guardado local — Use enlace de sincronización", "de": "Nur lokal gespeichert — Sync-Link für Admin nutzen", "ja": "ローカル保存のみ — 管理者用に同期リンクを使用" },
  "Copy Admin Sync Link": { "ta": "நிர்வாக ஒத்திசைவு இணைப்பை நகலெடு", "hi": "एडमिन सिंक लिंक कॉपी करें", "es": "Copiar enlace para Admin", "de": "Admin-Sync-Link kopieren", "ja": "管理者同期リンクをコピー" },
  "Copied Sync Link!": { "ta": "ஒத்திசைவு இணைப்பு நகலெடுக்கப்பட்டது!", "hi": "सिंक लिंक कॉपी हो गया!", "es": "¡Enlace copiado!", "de": "Sync-Link kopiert!", "ja": "同期リンクをコピーしました！" },
  "Administrative Verification in Progress": { "ta": "நிர்வாக சரிபார்ப்பு நடைபெறுகிறது", "hi": "प्रशासनिक सत्यापन प्रगति पर है", "es": "Verificación administrativa en curso", "de": "Behördliche Prüfung läuft", "ja": "管理者による確認が進行中です" },
  "Administrative Verification in Progress:": { "ta": "நிர்வாக சரிபார்ப்பு நடைபெறுகிறது:", "hi": "प्रशासनिक सत्यापन प्रगति पर है:", "es": "Verificación administrativa en curso:", "de": "Behördliche Prüfung läuft:", "ja": "管理者による確認が進行中:" },
  "An administrator is currently verifying your report details prior to formal approval and transfer to": { "ta": "முறையான அனுமதி மற்றும் மாற்றுவதற்கு முன் நிர்வாகி தற்போது உங்கள் புகார் விவரங்களைச் சரிபார்க்கிறார்:", "hi": "एक प्रशासक औपचारिक स्वीकृति और हस्तांतरण से पहले आपकी रिपोर्ट का विवरण सत्यापित कर रहा है:", "es": "Un administrador está verificando su reporte antes de aprobarlo y transferirlo a", "de": "Ein Administrator prüft derzeit Ihre Angaben vor der Freigabe und Weiterleitung an", "ja": "管理者が正式承認および転送の前に報告内容を確認しています:" },
  "An administrator is currently reviewing your report details prior to formal approval and transfer to the municipal road authority. Your Road Health Score, Road DNA signature, AI diagnosis, and Predicted Resolution Time (PDR) will be generated once approved.": { "ta": "நகராட்சி சாலை அதிகாரிக்கு முறையான அனுமதி மற்றும் மாற்றத்திற்கு முன் நிர்வாகி உங்கள் புகார் விவரங்களை ஆய்வு செய்கிறார். அனுமதிக்கப்பட்டவுடன் சாலை நல மதிப்பெண், சாலை DNA, AI கண்டறிதல் மற்றும் கணிக்கப்பட்ட தீர்வு நேரம் (PDR) உருவாக்கப்படும்.", "hi": "नगर निगम सड़क प्राधिकरण को औपचारिक स्वीकृति और हस्तांतरण से पहले एक प्रशासक आपकी रिपोर्ट की समीक्षा कर रहा है। स्वीकृत होने पर आपका रोड हेल्थ स्कोर, रोड DNA, AI निदान और अनुमानित समाधान समय (PDR) स्वतः बनेगा।", "es": "Un administrador revisa su reporte antes de transferirlo a la autoridad vial. Su puntaje vial, Road DNA, diagnóstico IA y PDR se generarán al aprobarse.", "de": "Ein Administrator prüft Ihren Bericht vor der Weiterleitung. Road Health Score, Road DNA, KI-Diagnose und PDR werden nach Genehmigung erstellt.", "ja": "担当道路機関への正式承認・転送前に管理者が報告内容を確認しています。承認後に道路健全性スコア、道路DNA、AI診断、予測解決時間（PDR）が生成されます。" },
  "An administrator is reviewing your report to verify its details prior to formal approval and transfer to the municipal road authority. Your Road Health Score, AI Diagnosis, and Predicted Resolution Time (PDR) will be generated automatically once approved.": { "ta": "நகராட்சி சாலை அதிகாரிக்கு முறையான அனுமதி மற்றும் மாற்றத்திற்கு முன் நிர்வாகி உங்கள் புகாரைச் சரிபார்க்கிறார். அனுமதிக்கப்பட்டவுடன் உங்கள் சாலை நல மதிப்பெண், AI கண்டறிதல் மற்றும் கணிக்கப்பட்ட தீர்வு நேரம் (PDR) தானாக உருவாக்கப்படும்.", "hi": "नगर निगम सड़क प्राधिकरण को औपचारिक स्वीकृति और हस्तांतरण से पहले प्रशासक आपकी रिपोर्ट का सत्यापन कर रहा है। स्वीकृत होने पर आपका रोड हेल्थ स्कोर, AI निदान और PDR स्वतः बनेगा।", "es": "Un administrador verifica su reporte antes de enviarlo a la autoridad vial. Los puntajes y el PDR se generarán automáticamente al aprobarse.", "de": "Ein Administrator prüft Ihren Bericht vor der Weiterleitung. Scores, KI-Diagnose und PDR werden nach Freigabe erstellt.", "ja": "担当機関への正式承認・転送前に管理者が報告を確認しています。承認後、道路健全性スコア、AI診断、予測解決時間（PDR）が自動生成されます。" },
  ". You will be notified once the submission is approved or declined.": { "ta": ". சமர்ப்பிப்பு அனுமதிக்கப்பட்டவுடன் அல்லது நிராகரிக்கப்பட்டவுடன் உங்களுக்கு அறிவிக்கப்படும்.", "hi": ". सबमिशन स्वीकृत या अस्वीकृत होने पर आपको सूचित किया जाएगा।", "es": ". Se le notificará cuando sea aprobado o rechazado.", "de": ". Sie werden benachrichtigt, sobald der Bericht genehmigt oder abgelehnt wird.", "ja": "。承認または却下され次第、通知されます。" },
  "Under Administrative Verification": { "ta": "நிர்வாக சரிபார்ப்பின் கீழ் உள்ளது", "hi": "प्रशासनिक सत्यापन के अधीन", "es": "Bajo verificación administrativa", "de": "In behördlicher Prüfung", "ja": "管理者確認中" },
  "Under Administrative Verification — Analysis Pending Approval": { "ta": "நிர்வாக சரிபார்ப்பின் கீழ் உள்ளது — அனுமதிக்காக பகுப்பாய்வு நிலுவையில்", "hi": "प्रशासनिक सत्यापन के अधीन — स्वीकृति लंबित", "es": "Bajo verificación — Análisis pendiente de aprobación", "de": "In Prüfung — Analyse wartet auf Freigabe", "ja": "管理者確認中 — 承認待ちのため分析保留" },
  "Under Admin Verification": { "ta": "நிர்வாக சரிபார்ப்பின் கீழ்", "hi": "एडमिन सत्यापन के अधीन", "es": "Bajo verificación Admin", "de": "In Admin-Prüfung", "ja": "管理者確認中" },
  "Pending Admin Review": { "ta": "நிர்வாக ஆய்வு நிலுவையில்", "hi": "एडमिन समीक्षा लंबित", "es": "Revisión Admin pendiente", "de": "Admin-Prüfung ausstehend", "ja": "管理者審査待ち" },
  "Pending Admin": { "ta": "நிர்வாகி நிலுவையில்", "hi": "एडमिन लंबित", "es": "Admin pendiente", "de": "Admin ausstehend", "ja": "管理者保留" },
  "Pending Verification": { "ta": "சரிபார்ப்பு நிலுவையில்", "hi": "सत्यापन लंबित", "es": "Verificación pendiente", "de": "Prüfung ausstehend", "ja": "確認待ち" },
  "Held — Not Sent to Authority Yet": { "ta": "நிறுத்தி வைக்கப்பட்டுள்ளது — இன்னும் அதிகாரிக்கு அனுப்பப்படவில்லை", "hi": "रोका गया — अभी प्राधिकरण को नहीं भेजा गया", "es": "Retenido — Aún no enviado a la autoridad", "de": "Zurückgehalten — Noch nicht an Behörde gesendet", "ja": "保留中 — まだ機関へ未送信" },
  "Held from Authorities & Road Score until Admin accepts.": { "ta": "நிர்வாகி ஏற்கும் வரை அதிகாரிகள் & சாலை மதிப்பெண்ணிலிருந்து நிறுத்தப்பட்டுள்ளது.", "hi": "एडमिन की स्वीकृति तक प्राधिकरणों और रोड स्कोर से रोका गया।", "es": "Retenido de autoridades y puntaje hasta aprobación del Admin.", "de": "Bis zur Admin-Freigabe zurückgehalten.", "ja": "管理者が承認するまで機関送信およびスコア算出は保留されます。" },
  "Road Score & AI: Locked Until Accepted": { "ta": "சாலை மதிப்பெண் & AI: ஏற்கப்படும் வரை பூட்டப்பட்டுள்ளது", "hi": "रोड स्कोर और AI: स्वीकृति तक लॉक", "es": "Puntaje e IA: Bloqueados hasta aprobación", "de": "Score & KI: Bis Freigabe gesperrt", "ja": "道路スコア・AI: 承認までロック中" },
  "Check Admin Status": { "ta": "நிர்வாக நிலையைச் சரிபார்", "hi": "एडमिन स्थिति जांचें", "es": "Verificar estado Admin", "de": "Admin-Status prüfen", "ja": "管理者状況を確認" },
  "Track Admin Approval": { "ta": "நிர்வாக அனுமதியைக் கண்காணி", "hi": "एडमिन स्वीकृति ट्रैक करें", "es": "Seguir aprobación Admin", "de": "Admin-Freigabe verfolgen", "ja": "管理者承認を追跡" },
  "Admin Approved → Sent to Authorities for Verification": { "ta": "நிர்வாகி அனுமதித்தார் → சரிபார்ப்புக்கு அதிகாரிகளுக்கு அனுப்பப்பட்டது", "hi": "एडमिन ने मंज़ूर किया → सत्यापन के लिए अधिकारियों को भेजा गया", "es": "Aprobado por Admin → Enviado a autoridades", "de": "Von Admin genehmigt → An Behörden gesendet", "ja": "管理者承認済み → 確認のため機関へ送信" },
  "Admin Approved → Verified by Authority": { "ta": "நிர்வாகி அனுமதித்தார் → அதிகாரி சரிபார்த்தார்", "hi": "एडमिन ने मंज़ूर किया → प्राधिकरण द्वारा सत्यापित", "es": "Aprobado por Admin → Verificado por autoridad", "de": "Genehmigt → Von Behörde bestätigt", "ja": "管理者承認済み → 機関確認済み" },
  "Approved → Authorities": { "ta": "அனுமதிக்கப்பட்டது → அதிகாரிகள்", "hi": "मंज़ूर → अधिकारी", "es": "Aprobado → Autoridades", "de": "Genehmigt → Behörden", "ja": "承認済み → 管轄機関" },
  "Approved → Sent to Authorities": { "ta": "அனுமதிக்கப்பட்டது → அதிகாரிகளுக்கு அனுப்பப்பட்டது", "hi": "मंज़ूर → अधिकारियों को भेजा गया", "es": "Aprobado → Enviado a autoridades", "de": "Genehmigt → An Behörden gesendet", "ja": "承認済み → 機関へ送信" },
  "Forwarded to Authority (Accepted)": { "ta": "அதிகாரிக்கு அனுப்பப்பட்டது (ஏற்கப்பட்டது)", "hi": "प्राधिकरण को अग्रेषित (स्वीकृत)", "es": "Reenviado a autoridad (Aceptado)", "de": "An Behörde weitergeleitet (Akzeptiert)", "ja": "管轄機関へ転送済み（承認）" },
  "Sent to Authority": { "ta": "அதிகாரிக்கு அனுப்பப்பட்டது", "hi": "प्राधिकरण को भेजा गया", "es": "Enviado a autoridad", "de": "An Behörde gesendet", "ja": "機関へ送信済み" },
  "Sent to Authority & Verified": { "ta": "அதிகாரிக்கு அனுப்பப்பட்டு சரிபார்க்கப்பட்டது", "hi": "प्राधिकरण को भेजा और सत्यापित", "es": "Enviado y verificado por autoridad", "de": "Gesendet & von Behörde geprüft", "ja": "機関へ送信・確認済み" },
  "Approved! Submit Another Report": { "ta": "அனுமதிக்கப்பட்டது! மற்றொரு புகாரைச் சமர்ப்பி", "hi": "मंज़ूर! एक और रिपोर्ट सबमिट करें", "es": "¡Aprobado! Enviar otro reporte", "de": "Genehmigt! Weiteren Bericht senden", "ja": "承認済み！別の報告を送信" },
  "Rejected by Admin": { "ta": "நிர்வாகியால் நிராகரிக்கப்பட்டது", "hi": "एडमिन द्वारा अस्वीकृत", "es": "Rechazado por Admin", "de": "Vom Admin abgelehnt", "ja": "管理者により却下" },
  "Rejected by Admin (Fake)": { "ta": "நிர்வாகியால் நிராகரிக்கப்பட்டது (போலி)", "hi": "एडमिन द्वारा अस्वीकृत (नकली)", "es": "Rechazado por Admin (Falso)", "de": "Vom Admin abgelehnt (Fake)", "ja": "管理者により却下（虚偽）" },
  "Rejected (Fake)": { "ta": "நிராகரிக்கப்பட்டது (போலி)", "hi": "अस्वीकृत (नकली)", "es": "Rechazado (Falso)", "de": "Abgelehnt (Fake)", "ja": "却下（虚偽）" },
  "Cannot Submit — Rejected by Admin": { "ta": "சமர்ப்பிக்க முடியாது — நிர்வாகியால் நிராகரிக்கப்பட்டது", "hi": "सबमिट नहीं कर सकते — एडमिन द्वारा अस्वीकृत", "es": "No se puede enviar — Rechazado por Admin", "de": "Senden nicht möglich — Abgelehnt", "ja": "送信不可 — 管理者により却下" },
  "This report was not sent to the road team.": { "ta": "இந்தப் புகார் சாலைக் குழுவுக்கு அனுப்பப்படவில்லை.", "hi": "यह रिपोर्ट सड़क टीम को नहीं भेजी गई थी।", "es": "Este reporte no fue enviado al equipo vial.", "de": "Dieser Bericht wurde nicht an das Straßenteam gesendet.", "ja": "この報告は道路チームへ送信されませんでした。" },
  "Admin Decision: Rejected (Fake / Invalid)": { "ta": "நிர்வாக முடிவு: நிராகரிக்கப்பட்டது (போலி / தவறானது)", "hi": "एडमिन निर्णय: अस्वीकृत (नकली / अमान्य)", "es": "Decisión Admin: Rechazado (Falso / Inválido)", "de": "Admin-Entscheidung: Abgelehnt (Fake)", "ja": "管理者判断: 却下（虚偽・無効）" },
  "Admin Decision Note (Shown to User):": { "ta": "நிர்வாக முடிவு குறிப்பு (பயனருக்குக் காண்பிக்கப்படும்):", "hi": "एडमिन निर्णय नोट (उपयोगकर्ता को दिखाया गया):", "es": "Nota de decisión Admin (Visible al usuario):", "de": "Admin-Hinweis (für Nutzer sichtbar):", "ja": "管理者判断メモ（ユーザーに表示）:" },
  "Admin's Thought:": { "ta": "நிர்வாகியின் கருத்து:", "hi": "एडमिन का विचार:", "es": "Nota del Admin:", "de": "Admin-Anmerkung:", "ja": "管理者の判断:" },
  "Admin Asked You:": { "ta": "நிர்வாகி உங்களிடம் கேட்டது:", "hi": "एडमिन ने आपसे पूछा:", "es": "El Admin preguntó:", "de": "Admin fragte Sie:", "ja": "管理者からの質問:" },
  "Admin Requested:": { "ta": "நிர்வாகி கோரியது:", "hi": "एडमिन ने अनुरोध किया:", "es": "Admin solicitó:", "de": "Admin hat angefordert:", "ja": "管理者の依頼:" },
  "Admin Message: Additional Information Needed": { "ta": "நிர்வாக செய்தி: கூடுதல் தகவல் தேவை", "hi": "एडमिन संदेश: अतिरिक्त जानकारी आवश्यक", "es": "Mensaje Admin: Se requiere más información", "de": "Admin-Nachricht: Weitere Infos nötig", "ja": "管理者メッセージ: 追加情報が必要です" },
  "More Info Requested": { "ta": "கூடுதல் தகவல் கோரப்பட்டது", "hi": "अधिक जानकारी मांगी गई", "es": "Más info solicitada", "de": "Mehr Infos angefordert", "ja": "追加情報依頼中" },
  "More Info Requested (Held)": { "ta": "கூடுதல் தகவல் கோரப்பட்டது (நிறுத்தம்)", "hi": "अधिक जानकारी मांगी गई (रोका गया)", "es": "Más info solicitada (Retenido)", "de": "Mehr Infos angefordert (Zurückgehalten)", "ja": "追加情報依頼中（保留）" },
  "More Info Requested by Admin": { "ta": "நிர்வாகியால் கூடுதல் தகவல் கோரப்பட்டது", "hi": "एडमिन द्वारा अधिक जानकारी मांगी गई", "es": "Más info solicitada por Admin", "de": "Mehr Infos vom Admin angefordert", "ja": "管理者による追加情報依頼" },
  "Additional Info Sent • Re-Verifying": { "ta": "கூடுதல் தகவல் அனுப்பப்பட்டது • மறு-சரிபார்ப்பு", "hi": "अतिरिक्त जानकारी भेजी गई • पुनः सत्यापन", "es": "Info adicional enviada • Re-verificando", "de": "Zusatzinfo gesendet • Erneute Prüfung", "ja": "追加情報送信済み・再確認中" },
  "User Replied — Re-Verify": { "ta": "பயனர் பதிலளித்தார் — மறு-சரிபார்", "hi": "उपयोगकर्ता ने उत्तर दिया — पुनः सत्यापित करें", "es": "Usuario respondió — Re-verificar", "de": "Nutzer antwortete — Neu prüfen", "ja": "ユーザー返信済み — 再確認" },
  "User Submitted Additional Info:": { "ta": "பயனர் சமர்ப்பித்த கூடுதல் தகவல்:", "hi": "उपयोगकर्ता द्वारा दी गई अतिरिक्त जानकारी:", "es": "Info adicional enviada por usuario:", "de": "Vom Nutzer gesendete Zusatzinfo:", "ja": "ユーザー送信の追加情報:" },
  "Your Additional Info Submitted:": { "ta": "நீங்கள் சமர்ப்பித்த கூடுதல் தகவல்:", "hi": "आपकी भेजी गई अतिरिक्त जानकारी:", "es": "Su info adicional enviada:", "de": "Ihre gesendete Zusatzinfo:", "ja": "送信した追加情報:" },
  "Your Reply:": { "ta": "உங்கள் பதில்:", "hi": "आपका उत्तर:", "es": "Su respuesta:", "de": "Ihre Antwort:", "ja": "あなたの返信:" },
  "Send Info to Admin": { "ta": "நிர்வாகிக்கு தகவலை அனுப்பு", "hi": "एडमिन को जानकारी भेजें", "es": "Enviar info al Admin", "de": "Info an Admin senden", "ja": "管理者に情報を送信" },
  "Reply with Additional Info in My Reports →": { "ta": "எனது புகார்களில் கூடுதல் தகவலுடன் பதிலளி →", "hi": "मेरी रिपोर्ट्स में अतिरिक्त जानकारी के साथ उत्तर दें →", "es": "Responder con más info en Mis Reportes →", "de": "Mit Zusatzinfos in Meine Berichte antworten →", "ja": "マイレポートで追加情報を返信 →" },
  "View Decision in My Reports": { "ta": "எனது புகார்களில் முடிவைக் காண்க", "hi": "मेरी रिपोर्ट्स में निर्णय देखें", "es": "Ver decisión en Mis Reportes", "de": "Entscheidung in Meine Berichte ansehen", "ja": "マイレポートで結果を見る" },
  "Admin Only — Ask Report Owner for Additional Info / Related Problems": { "ta": "நிர்வாகி மட்டும் — புகார் உரிமையாளரிடம் கூடுதல் தகவல் / தொடர்புடைய பிரச்சனைகளைக் கேள்", "hi": "केवल एडमिन — रिपोर्ट मालिक से अतिरिक्त जानकारी / संबंधित समस्याएं पूछें", "es": "Solo Admin — Solicitar info adicional al reportante", "de": "Nur Admin — Zusatzinfos beim Melder anfordern", "ja": "管理者専用 — 報告者に追加情報・関連問題を質問" },
  "Citizen Additional Details": { "ta": "குடிமகன் கூடுதல் விவரங்கள்", "hi": "नागरिक अतिरिक्त विवरण", "es": "Detalles adicionales del ciudadano", "de": "Zusätzliche Bürgerangaben", "ja": "市民の追加詳細" },
  "Extra details needed: Duration, Traffic Impact, Road Type, Landmark": { "ta": "கூடுதல் விவரங்கள் தேவை: காலம், போக்குவரத்து பாதிப்பு, சாலை வகை, அடையாளம்", "hi": "अतिरिक्त विवरण आवश्यक: अवधि, यातायात प्रभाव, सड़क प्रकार, लैंडमार्क", "es": "Faltan detalles: Duración, impacto vial, tipo de vía, referencia", "de": "Zusatzinfos nötig: Dauer, Verkehr, Straßentyp, Orientierungspunkt", "ja": "必要な追加情報: 期間、交通影響、道路区分、目印" },
  "Report Authority Verification & Problem Solved Status": { "ta": "புகார் அதிகாரி சரிபார்ப்பு & பிரச்சனை தீர்வு நிலை", "hi": "रिपोर्ट प्राधिकरण सत्यापन और समस्या समाधान स्थिति", "es": "Verificación de autoridad y estado de solución", "de": "Behördenprüfung & Lösungsstatus", "ja": "機関確認・問題解決状況" },
  "Live communication: (1) Sent to Authority & Verified or Not, and (2) Problem Solved or Not": { "ta": "நேரடி தொடர்பு: (1) அதிகாரிக்கு அனுப்பப்பட்டதா & சரிபார்க்கப்பட்டதா, மற்றும் (2) பிரச்சனை தீர்ந்ததா இல்லையா", "hi": "लाइव संवाद: (1) प्राधिकरण को भेजा और सत्यापित हुआ या नहीं, और (2) समस्या हल हुई या नहीं", "es": "Seguimiento en vivo: (1) Enviado y verificado, y (2) Problema resuelto o no", "de": "Live-Status: (1) An Behörde gesendet & geprüft, (2) Problem gelöst", "ja": "ライブ状況: (1) 機関へ送信・確認済みか、(2) 問題が解決済みか" },
  "Shows whether each report was sent to Authority & verified, and whether the problem is solved or not.": { "ta": "ஒவ்வொரு புகாரும் அதிகாரிக்கு அனுப்பப்பட்டு சரிபார்க்கப்பட்டதா, மற்றும் பிரச்சனை தீர்ந்ததா என்பதைக் காட்டுகிறது.", "hi": "दिखाता है कि प्रत्येक रिपोर्ट प्राधिकरण को भेजी व सत्यापित हुई या नहीं, और समस्या हल हुई या नहीं।", "es": "Muestra si cada reporte fue verificado y si el problema está resuelto.", "de": "Zeigt, ob jeder Bericht geprüft und ob das Problem gelöst wurde.", "ja": "各報告が機関へ送信・確認されたか、問題が解決したかを表示します。" },
  "User Tracking Space": { "ta": "பயனர் கண்காணிப்புப் பகுதி", "hi": "उपयोगकर्ता ट्रैकिंग स्पेस", "es": "Espacio de seguimiento", "de": "Nutzer-Tracking-Bereich", "ja": "ユーザー追跡スペース" },
  "User View-Only": { "ta": "பயனர் பார்வை மட்டும்", "hi": "केवल उपयोगकर्ता दृश्य", "es": "Solo lectura usuario", "de": "Nur-Lese-Ansicht", "ja": "ユーザー閲覧専用" },
  "Read-Only User View": { "ta": "படிக்க மட்டும் பயனர் பார்வை", "hi": "केवल-पठनीय उपयोगकर्ता दृश्य", "es": "Vista de solo lectura", "de": "Schreibgeschützte Ansicht", "ja": "閲覧専用ビュー" },
  "Loading status...": { "ta": "நிலை ஏற்றப்படுகிறது...", "hi": "स्थिति लोड हो रही है...", "es": "Cargando estado...", "de": "Status wird geladen...", "ja": "状況を読み込み中..." },
  "Loading your report status...": { "ta": "உங்கள் புகார் நிலை ஏற்றப்படுகிறது...", "hi": "आपकी रिपोर्ट स्थिति लोड हो रही है...", "es": "Cargando estado de su reporte...", "de": "Berichtsstatus wird geladen...", "ja": "報告状況を読み込み中..." },
  "Loading your reports...": { "ta": "உங்கள் புகார்கள் ஏற்றப்படுகின்றன...", "hi": "आपकी रिपोर्ट्स लोड हो रही हैं...", "es": "Cargando sus reportes...", "de": "Ihre Berichte werden geladen...", "ja": "報告を読み込み中..." },
  "Loading reports...": { "ta": "புகார்கள் ஏற்றப்படுகின்றன...", "hi": "रिपोर्ट्स लोड हो रही हैं...", "es": "Cargando reportes...", "de": "Berichte werden geladen...", "ja": "報告を読み込み中..." },
  "My Active Reports": { "ta": "எனது செயலில் உள்ள புகார்கள்", "hi": "मेरी सक्रिय रिपोर्ट्स", "es": "Mis reportes activos", "de": "Meine aktiven Berichte", "ja": "有効なマイレポート" },
  "3. Authority & Verification Status": { "ta": "3. அதிகாரி & சரிபார்ப்பு நிலை", "hi": "3. प्राधिकरण और सत्यापन स्थिति", "es": "3. Estado de autoridad y verificación", "de": "3. Behörden- & Prüfstatus", "ja": "3. 機関・確認状況" },
  "4. Problem Resolution Status": { "ta": "4. பிரச்சனை தீர்வு நிலை", "hi": "4. समस्या समाधान स्थिति", "es": "4. Estado de resolución", "de": "4. Lösungsstatus", "ja": "4. 問題解決状況" },
  "Problem Solved Status": { "ta": "பிரச்சனை தீர்வு நிலை", "hi": "समस्या समाधान स्थिति", "es": "Estado de solución", "de": "Lösungsstatus", "ja": "問題解決状況" },
  "Problem Solved Status:": { "ta": "பிரச்சனை தீர்வு நிலை:", "hi": "समस्या समाधान स्थिति:", "es": "Estado de solución:", "de": "Lösungsstatus:", "ja": "問題解決状況:" },
  "Problem Status: Not Applicable (Rejected)": { "ta": "பிரச்சனை நிலை: பொருந்தாது (நிராகரிக்கப்பட்டது)", "hi": "समस्या स्थिति: लागू नहीं (अस्वीकृत)", "es": "Estado: No aplica (Rechazado)", "de": "Status: Nicht zutreffend (Abgelehnt)", "ja": "状況: 対象外（却下）" },
  "Not Completed (Reason Logged)": { "ta": "முடிவடையவில்லை (காரணம் பதிவு செய்யப்பட்டது)", "hi": "पूर्ण नहीं (कारण दर्ज)", "es": "No completado (Motivo registrado)", "de": "Nicht abgeschlossen (Grund erfasst)", "ja": "未完了（理由記録済み）" },
  "Completed & Closed": { "ta": "முடிவடைந்து மூடப்பட்டது", "hi": "पूर्ण और बंद", "es": "Completado y cerrado", "de": "Abgeschlossen & geschlossen", "ja": "完了・クローズ" },
  "Authority Reply:": { "ta": "அதிகாரி பதில்:", "hi": "प्राधिकरण उत्तर:", "es": "Respuesta de autoridad:", "de": "Behördenantwort:", "ja": "担当機関の回答:" },
  "Authority Update:": { "ta": "அதிகாரி புதுப்பிப்பு:", "hi": "प्राधिकरण अपडेट:", "es": "Actualización de autoridad:", "de": "Behörden-Update:", "ja": "担当機関の更新:" },
  "Your Report Status": { "ta": "உங்கள் புகார் நிலை", "hi": "आपकी रिपोर्ट स्थिति", "es": "Estado de su reporte", "de": "Ihr Berichtsstatus", "ja": "あなたの報告状況" },
  "Your Report Verification & Problem Status": { "ta": "உங்கள் புகார் சரிபார்ப்பு & பிரச்சனை நிலை", "hi": "आपकी रिपोर्ट सत्यापन और समस्या स्थिति", "es": "Verificación y estado de su reporte", "de": "Prüf- & Problemstatus Ihres Berichts", "ja": "報告の確認・解決状況" },
  "AI Analysis": { "ta": "AI பகுப்பாய்வு", "hi": "AI विश्लेषण", "es": "Análisis IA", "de": "KI-Analyse", "ja": "AI分析" },
  "AI Analysis Predicted PDR": { "ta": "AI பகுப்பாய்வு கணித்த PDR", "hi": "AI विश्लेषण अनुमानित PDR", "es": "PDR previsto por análisis IA", "de": "KI-Analyse-PDR-Prognose", "ja": "AI分析による予測PDR" },
  "AI Default Estimate Active": { "ta": "AI இயல்புநிலை மதிப்பீடு செயலில்", "hi": "AI डिफ़ॉल्ट अनुमान सक्रिय", "es": "Estimación IA predeterminada activa", "de": "KI-Standardschätzung aktiv", "ja": "AI標準予測が有効" },
  "AI Identified": { "ta": "AI கண்டறிந்தது", "hi": "AI द्वारा पहचाना गया", "es": "Identificado por IA", "de": "Durch KI erkannt", "ja": "AI検出" },
  "AI Model v4.2": { "ta": "AI மாதிரி v4.2", "hi": "AI मॉडल v4.2", "es": "Modelo IA v4.2", "de": "KI-Modell v4.2", "ja": "AIモデル v4.2" },
  "AI Road DNA Score:": { "ta": "AI சாலை DNA மதிப்பெண்:", "hi": "AI रोड DNA स्कोर:", "es": "Puntaje Road DNA IA:", "de": "KI-Road-DNA-Score:", "ja": "AI 道路DNAスコア:" },
  "Understanding Your AI Review": { "ta": "உங்கள் AI ஆய்வைப் புரிந்துகொள்ளுதல்", "hi": "अपनी AI समीक्षा को समझें", "es": "Comprenda su revisión IA", "de": "Ihre KI-Auswertung verstehen", "ja": "AI診断結果の見方" },
  "Understand what AI Diagnostics means": { "ta": "AI கண்டறிதல் என்றால் என்ன என்பதைப் புரிந்துகொள்ளுங்கள்", "hi": "समझें कि AI डायग्नोस्टिक्स का क्या अर्थ है", "es": "Comprenda qué significa el diagnóstico IA", "de": "Verstehen, was die KI-Diagnose bedeutet", "ja": "AI診断の意味を確認する" },
  "1. What AI Confidence Means": { "ta": "1. AI நம்பகத்தன்மை என்றால் என்ன", "hi": "1. AI विश्वास का क्या अर्थ है", "es": "1. Qué significa la confianza IA", "de": "1. Was KI-Vertrauen bedeutet", "ja": "1. AI信頼度とは" },
  "2. Expected Fix Time (PDR)": { "ta": "2. எதிர்பார்க்கப்படும் தீர்வு நேரம் (PDR)", "hi": "2. अपेक्षित सुधार समय (PDR)", "es": "2. Tiempo estimado de reparación (PDR)", "de": "2. Erwartete Reparaturzeit (PDR)", "ja": "2. 予測修理期間（PDR）" },
  "3. What Happens Next": { "ta": "3. அடுத்து என்ன நடக்கும்", "hi": "3. आगे क्या होगा", "es": "3. Qué sucede después", "de": "3. Wie es weitergeht", "ja": "3. 今後の流れ" },
  "Shows how clearly your photo, description, and location match the hazard so road teams can prioritize real issues quickly.": { "ta": "சாலைக் குழுக்கள் உண்மையான பிரச்சனைகளுக்கு விரைவாக முன்னுரிமை அளிக்க உங்கள் புகைப்படம், விவரம் மற்றும் இடம் எவ்வளவு தெளிவாகப் பொருந்துகின்றன என்பதைக் காட்டுகிறது.", "hi": "दिखाता है कि आपकी फ़ोटो, विवरण और स्थान खतरे से कितनी स्पष्ट रूप से मेल खाते हैं ताकि टीमें जल्दी प्राथमिकता दे सकें।", "es": "Muestra qué tan claros coinciden su foto, descripción y ubicación con el peligro.", "de": "Zeigt, wie klar Foto, Beschreibung und Ort zum Schaden passen.", "ja": "写真・説明・場所が危険状況とどれだけ明確に一致しているかを示します。" },
  "An estimated repair timeframe based on severity. Once the road office accepts your report, they confirm the exact schedule.": { "ta": "தீவிரத்தின் அடிப்படையில் மதிப்பிடப்பட்ட பழுதுபார்ப்பு கால அளவு. சாலை அலுவலகம் உங்கள் புகாரை ஏற்றதும் சரியான அட்டவணையை உறுதிப்படுத்தும்.", "hi": "गंभीरता के आधार पर अनुमानित मरम्मत समय-सीमा। कार्यालय द्वारा रिपोर्ट स्वीकार करने के बाद सटीक समय तय होता है।", "es": "Plazo estimado según la gravedad. Al aceptar el reporte, la oficina confirma el horario exacto.", "de": "Geschätzte Reparaturdauer je nach Schwere. Das Amt bestätigt den genauen Zeitplan.", "ja": "深刻度に基づく予測修理期間です。担当窓口の承認後に正確な予定が確定します。" },
  "After Admin approval, your report goes straight to the matched local road office shown on this page for inspection and repair.": { "ta": "நிர்வாக அனுமதிக்குப் பிறகு, உங்கள் புகார் ஆய்வு மற்றும் பழுதுபார்ப்புக்காக இந்தப் பக்கத்தில் காட்டப்பட்டுள்ள உள்ளூர் சாலை அலுவலகத்திற்கு நேரடியாகச் செல்லும்.", "hi": "एडमिन की स्वीकृति के बाद, आपकी रिपोर्ट निरीक्षण और मरम्मत के लिए सीधे इस पृष्ठ पर दिखाए गए स्थानीय सड़क कार्यालय को जाती है।", "es": "Tras aprobarse, su reporte va directo a la oficina vial local mostrada en esta página.", "de": "Nach Admin-Freigabe geht Ihr Bericht direkt an das hier gezeigte örtliche Straßenamt.", "ja": "管理者承認後、報告はこのページに表示されている地元の道路窓口へ直接送られ、点検・修理が行われます。" },
  "Recommended Road Repair Plan": { "ta": "பரிந்துரைக்கப்பட்ட சாலை பழுதுபார்ப்புத் திட்டம்", "hi": "अनुशंसित सड़क मरम्मत योजना", "es": "Plan de reparación vial recomendado", "de": "Empfohlener Straßenreparaturplan", "ja": "推奨道路補修計画" },
  "Recommended Road Fix Method": { "ta": "பரிந்துரைக்கப்பட்ட சாலை சரிசெய்யும் முறை", "hi": "अनुशंसित सड़क सुधार विधि", "es": "Método de reparación recomendado", "de": "Empfohlene Reparaturmethode", "ja": "推奨補修工法" },
  "See how this problem is typically repaired": { "ta": "இந்தப் பிரச்சனை பொதுவாக எவ்வாறு சரிசெய்யப்படுகிறது என்பதைக் காண்க", "hi": "देखें कि इस समस्या की मरम्मत सामान्यतः कैसे की जाती है", "es": "Vea cómo se repara habitualmente este problema", "de": "Sehen Sie, wie dieses Problem üblicherweise behoben wird", "ja": "この問題の一般的な補修方法を見る" },
  "View Repair Plan": { "ta": "பழுதுபார்ப்புத் திட்டத்தைக் காண்க", "hi": "मरम्मत योजना देखें", "es": "Ver plan de reparación", "de": "Reparaturplan ansehen", "ja": "補修計画を見る" },
  "How This Is Typically Fixed": { "ta": "இது பொதுவாக எவ்வாறு சரிசெய்யப்படுகிறது", "hi": "इसे सामान्यतः कैसे ठीक किया जाता है", "es": "Cómo se repara normalmente", "de": "Wie dies üblicherweise behoben wird", "ja": "一般的な対処方法" },
  "On-site engineering inspection, surface repair, and safety barrier placement.": { "ta": "கள பொறியியல் ஆய்வு, மேற்பரப்பு சரிசெய்தல் மற்றும் பாதுகாப்புத் தடுப்பு அமைப்பு.", "hi": "स्थल पर इंजीनियरिंग निरीक्षण, सतह मरम्मत और सुरक्षा बैरियर लगाना।", "es": "Inspección técnica en sitio, reparación superficial y barreras de seguridad.", "de": "Technische Vor-Ort-Prüfung, Oberflächenreparatur und Absicherung.", "ja": "現場技術点検、路面補修、および安全バリケードの設置。" },
  "Confidence derived from your submitted hazard report details.": { "ta": "நீங்கள் சமர்ப்பித்த சாலை ஆபத்து விவரங்களிலிருந்து பெறப்பட்ட நம்பகத்தன்மை.", "hi": "आपकी सबमिट की गई रिपोर्ट के विवरण से प्राप्त विश्वास स्तर।", "es": "Confianza calculada a partir de los detalles de su reporte.", "de": "Vertrauen aus den Angaben Ihres gemeldeten Schadens.", "ja": "提出された危険報告の詳細から算出された信頼度。" },
  "Add Safety Note": { "ta": "பாதுகாப்புக் குறிப்பைச் சேர்", "hi": "सुरक्षा नोट जोड़ें", "es": "Añadir nota de seguridad", "de": "Sicherheitshinweis hinzufügen", "ja": "安全メモを追加" },
  "Add On-Site Safety Note": { "ta": "களப் பாதுகாப்புக் குறிப்பைச் சேர்", "hi": "ऑन-साइट सुरक्षा नोट जोड़ें", "es": "Añadir nota de seguridad en sitio", "de": "Vor-Ort-Sicherheitshinweis hinzufügen", "ja": "現場安全メモを追加" },
  "Save Safety Note": { "ta": "பாதுகாப்புக் குறிப்பைச் சேமி", "hi": "सुरक्षा नोट सहेजें", "es": "Guardar nota de seguridad", "de": "Sicherheitshinweis speichern", "ja": "安全メモを保存" },
  "Highlight nearby risks so repair crews understand the real-world urgency at this spot.": { "ta": "பழுதுபார்க்கும் குழுக்கள் இந்த இடத்தின் அவசரத்தைப் புரிந்துகொள்ள அருகிலுள்ள அபாயங்களைக் குறிப்பிடவும்.", "hi": "आस-पास के जोखिमों को चिह्नित करें ताकि मरम्मत टीम इस स्थान की तात्कालिकता समझ सके।", "es": "Destaque riesgos cercanos para que las cuadrillas comprendan la urgencia.", "de": "Heben Sie Risiken hervor, damit Teams die Dringlichkeit verstehen.", "ja": "修理班が現場の緊急度を把握できるよう、周辺リスクを記入してください。" },
  "Safety Priority Tag": { "ta": "பாதுகாப்பு முன்னுரிமைக் குறி", "hi": "सुरक्षा प्राथमिकता टैग", "es": "Etiqueta de prioridad", "de": "Sicherheits-Prioritätsmarke", "ja": "安全優先タグ" },
  "Short Extra Note (Optional)": { "ta": "சுருக்கமான கூடுதல் குறிப்பு (விருப்பம்)", "hi": "संक्षिप्त अतिरिक्त नोट (वैकल्पिक)", "es": "Nota breve adicional (Opcional)", "de": "Kurze Zusatznotiz (Optional)", "ja": "短い補足メモ（任意）" },
  "e.g. Water collects after rain near bus stop": { "ta": "எ.கா. பேருந்து நிறுத்தம் அருகே மழைக்குப் பின் தண்ணீர் தேங்குகிறது", "hi": "जैसे बारिश के बाद बस स्टॉप के पास पानी भर जाता है", "es": "ej. Se acumula agua tras lluvia cerca de la parada", "de": "z. B. Wasser sammelt sich nach Regen an der Haltestelle", "ja": "例: 雨後にバス停付近へ水溜りができます" },
  "Quick Observation (Optional)": { "ta": "விரைவான அவதானிப்பு (விருப்பம்)", "hi": "त्वरित अवलोकन (वैकल्पिक)", "es": "Observación rápida (Opcional)", "de": "Kurze Beobachtung (Optional)", "ja": "簡易所見（任意）" },
  "e.g. Road patched cleanly / Still open pothole": { "ta": "எ.கா. சாலை சுத்தமாக மூடப்பட்டது / இன்னும் குழி உள்ளது", "hi": "जैसे सड़क साफ भरी गई / अभी भी गड्ढा खुला है", "es": "ej. Bache reparado / Sigue abierto", "de": "z. B. Straße sauber geflickt / Schlagloch noch offen", "ja": "例: 舗装補修完了 / まだ陥没が残存" },
  "Save Status Check": { "ta": "நிலைச் சரிபார்ப்பைச் சேமி", "hi": "स्थिति जांच सहेजें", "es": "Guardar verificación", "de": "Statusprüfung speichern", "ja": "状況確認を保存" },
  "Understand Road DNA & Health Score": { "ta": "சாலை DNA & நல மதிப்பெண்ணைப் புரிந்துகொள்ளுங்கள்", "hi": "रोड DNA और हेल्थ स्कोर को समझें", "es": "Comprenda Road DNA y el puntaje vial", "de": "Road DNA & Health Score verstehen", "ja": "道路DNAと健全性スコアについて" },
  "What Road DNA Means": { "ta": "சாலை DNA என்றால் என்ன", "hi": "रोड DNA का अर्थ", "es": "Qué significa Road DNA", "de": "Was Road DNA bedeutet", "ja": "道路DNAの意味" },
  "1. Road DNA ID (Digital Fingerprint)": { "ta": "1. சாலை DNA ID (டிஜிட்டல் கைரேகை)", "hi": "1. रोड DNA ID (डिजिटल फ़िंगरप्रिंट)", "es": "1. ID Road DNA (Huella digital)", "de": "1. Road DNA ID (Digitaler Fingerabdruck)", "ja": "1. 道路DNA ID（デジタル指紋）" },
  "Gives this exact road spot a permanent tracking ID so repeated complaints link together and receive higher priority.": { "ta": "இந்தச் சாலை இடத்திற்கு நிரந்தர கண்காணிப்பு ID தருகிறது; இதனால் மீண்டும் வரும் புகார்கள் இணைக்கப்பட்டு அதிக முன்னுரிமை பெறும்.", "hi": "इस सटीक सड़क स्थान को एक स्थायी ट्रैकिंग ID देता है ताकि बार-बार आने वाली शिकायतें जुड़ सकें और प्राथमिकता मिले।", "es": "Asigna un ID permanente a este punto vial para vincular quejas repetidas y dar mayor prioridad.", "de": "Gibt dieser Stelle eine dauerhafte Tracking-ID zur Bündelung und Priorisierung.", "ja": "この道路地点に固有の追跡IDを付与し、重複苦情を統合して優先度を高めます。" },
  "2. Road Health Score (0 – 100)": { "ta": "2. சாலை நல மதிப்பெண் (0 – 100)", "hi": "2. रोड हेल्थ स्कोर (0 – 100)", "es": "2. Puntaje de salud vial (0 – 100)", "de": "2. Road Health Score (0 – 100)", "ja": "2. 道路健全性スコア (0〜100)" },
  "Shows how safe the road is right now. A lower score (under 60) means urgent repair is needed to keep commuters safe.": { "ta": "தற்போது சாலை எவ்வளவு பாதுகாப்பாக உள்ளது என்பதைக் காட்டுகிறது. குறைந்த மதிப்பெண் (60-க்குக் கீழ்) உடனடி பழுது தேவை என்பதைக் குறிக்கும்.", "hi": "दिखाता है कि अभी सड़क कितनी सुरक्षित है। कम स्कोर (60 से नीचे) का अर्थ है यात्रियों की सुरक्षा के लिए तत्काल मरम्मत आवश्यक है।", "es": "Indica qué tan segura está la vía ahora. Un puntaje menor a 60 requiere reparación urgente.", "de": "Zeigt die aktuelle Verkehrssicherheit. Werte unter 60 erfordern dringende Reparatur.", "ja": "現在の道路の安全性を示します。60未満は利用者の安全のため緊急補修が必要です。" },
  "3. Expected Fix Window (PDR)": { "ta": "3. எதிர்பார்க்கப்படும் தீர்வு காலம் (PDR)", "hi": "3. अपेक्षित सुधार अवधि (PDR)", "es": "3. Ventana esperada de reparación (PDR)", "de": "3. Erwartetes Reparaturfenster (PDR)", "ja": "3. 予測修復期間（PDR）" },
  "Tells you how long the repair should take so you can check the spot and confirm when the work is finished.": { "ta": "பழுதுபார்ப்பு எவ்வளவு நேரம் எடுக்கும் என்பதைச் சொல்கிறது; பணி முடிந்ததும் இடத்தைச் சரிபார்த்து உறுதிப்படுத்தலாம்.", "hi": "बताता है कि मरम्मत में कितना समय लगना चाहिए ताकि कार्य पूरा होने पर आप स्थान की जांच और पुष्टि कर सकें।", "es": "Indica cuánto tardará la reparación para que pueda verificar y confirmar cuando finalice.", "de": "Zeigt die voraussichtliche Reparaturdauer zur Überprüfung nach Abschluss.", "ja": "修理にかかる目安期間を示し、完了後に現場を確認できます。" },
  "Check Road DNA & Score": { "ta": "சாலை DNA & மதிப்பெண்ணைச் சரிபார்", "hi": "रोड DNA और स्कोर जांचें", "es": "Verificar Road DNA y puntaje", "de": "Road DNA & Score prüfen", "ja": "道路DNA・スコアを確認" },
  "Re-Check AI Road Analysis": { "ta": "AI சாலை பகுப்பாய்வை மீண்டும் சரிபார்", "hi": "AI सड़क विश्लेषण पुनः जांचें", "es": "Re-verificar análisis vial IA", "de": "KI-Straßenanalyse erneut prüfen", "ja": "AI道路分析を再確認" },
  "Verified • Re-Check Ready": { "ta": "சரிபார்க்கப்பட்டது • மறு-சரிபார்ப்பு தயார்", "hi": "सत्यापित • पुनः जांच के लिए तैयार", "es": "Verificado • Listo para revisión", "de": "Bestätigt • Bereit zur Nachprüfung", "ja": "確認済み・再確認可能" },
  "Select Report Record:": { "ta": "புகார் பதிவைத் தேர்ந்தெடுக்கவும்:", "hi": "रिपोर्ट रिकॉर्ड चुनें:", "es": "Seleccionar registro de reporte:", "de": "Berichtsdatensatz wählen:", "ja": "報告レコードを選択:" },
  "Switch Report": { "ta": "புகாரை மாற்று", "hi": "रिपोर्ट बदलें", "es": "Cambiar reporte", "de": "Bericht wechseln", "ja": "報告を切替" },
  "Copy Summary": { "ta": "சுருக்கத்தை நகலெடு", "hi": "सारांश कॉपी करें", "es": "Copiar resumen", "de": "Zusammenfassung kopieren", "ja": "要約をコピー" },
  "Copied Summary!": { "ta": "சுருக்கம் நகலெடுக்கப்பட்டது!", "hi": "सारांश कॉपी हो गया!", "es": "¡Resumen copiado!", "de": "Zusammenfassung kopiert!", "ja": "要約をコピーしました！" },
  "Copy Record": { "ta": "பதிவை நகலெடு", "hi": "रिकॉर्ड कॉपी करें", "es": "Copiar registro", "de": "Datensatz kopieren", "ja": "記録をコピー" },
  "Save / Print": { "ta": "சேமி / அச்சிடு", "hi": "सहेजें / प्रिंट करें", "es": "Guardar / Imprimir", "de": "Speichern / Drucken", "ja": "保存・印刷" },
  "Print / Save": { "ta": "அச்சிடு / சேமி", "hi": "प्रिंट / सहेजें", "es": "Imprimir / Guardar", "de": "Drucken / Speichern", "ja": "印刷・保存" },
  "Forwarded Authority": { "ta": "அனுப்பப்பட்ட அதிகாரி", "hi": "अग्रेषित प्राधिकरण", "es": "Autoridad asignada", "de": "Zugewiesene Behörde", "ja": "転送先管轄機関" },
  "Assigned Authority": { "ta": "ஒதுக்கப்பட்ட அதிகாரி", "hi": "आवंटित प्राधिकरण", "es": "Autoridad asignada", "de": "Zugewiesene Behörde", "ja": "担当管轄機関" },
  "Assigned Authority:": { "ta": "ஒதுக்கப்பட்ட அதிகாரி:", "hi": "आवंटित प्राधिकरण:", "es": "Autoridad asignada:", "de": "Zugewiesene Behörde:", "ja": "担当管轄機関:" },
  "Handling Road Team & Expected Window": { "ta": "கையாளும் சாலைக் குழு & எதிர்பார்க்கப்படும் காலம்", "hi": "जिम्मेदार सड़क टीम और अपेक्षित समय-सीमा", "es": "Equipo vial encargado y plazo esperado", "de": "Zuständiges Straßenteam & Zeitfenster", "ja": "担当道路チームと予定期間" },
  "Digital road profile and structural assessment generated from real incident reports.": { "ta": "உண்மையான புகார்களிலிருந்து உருவாக்கப்பட்ட டிஜிட்டல் சாலை விவரம் மற்றும் கட்டமைப்பு மதிப்பீடு.", "hi": "वास्तविक घटना रिपोर्टों से तैयार डिजिटल रोड प्रोफ़ाइल और संरचनात्मक आकलन।", "es": "Perfil vial digital y evaluación estructural generada desde reportes reales.", "de": "Digitales Straßenprofil und Zustandsbewertung aus echten Meldungen.", "ja": "実際の事故・破損報告から生成されたデジタル道路プロファイルと構造評価。" },
  "Lifecycle verification tracking from real incident intake to resolution": { "ta": "புகார் பதிவு முதல் தீர்வு வரை முழுமையான சரிபார்ப்பு கண்காணிப்பு", "hi": "घटना दर्ज होने से समाधान तक संपूर्ण सत्यापन ट्रैकिंग", "es": "Seguimiento de verificación desde el ingreso hasta la resolución", "de": "Lebenszyklus-Prüfverfolgung vom Eingang bis zur Lösung", "ja": "受付から解決までのライフサイクル追跡" },
  "Fresh Start — No Road DNA Record Yet": { "ta": "புதிய தொடக்கம் — இன்னும் சாலை DNA பதிவு இல்லை", "hi": "नई शुरुआत — अभी तक कोई रोड DNA रिकॉर्ड नहीं", "es": "Inicio limpio — Aún sin registro Road DNA", "de": "Neustart — Noch kein Road-DNA-Eintrag", "ja": "新規開始 — 道路DNA記録はまだありません" },
  "All sample/previous records have been cleared. Submit a road complaint to generate a real Road DNA digital signature.": { "ta": "அனைத்து மாதிரி/முந்தைய பதிவுகளும் அழிக்கப்பட்டன. உண்மையான சாலை DNA டிஜிட்டல் கையொப்பத்தை உருவாக்க ஒரு புகாரைச் சமர்ப்பிக்கவும்.", "hi": "सभी नमूना/पिछले रिकॉर्ड साफ़ कर दिए गए हैं। वास्तविक रोड DNA डिजिटल हस्ताक्षर बनाने के लिए सड़क शिकायत सबमिट करें।", "es": "Registros previos borrados. Envíe una queja vial para generar su firma digital Road DNA.", "de": "Alle Musterdatensätze gelöscht. Reichen Sie eine Beschwerde für eine echte Road DNA ein.", "ja": "サンプル・過去の記録は消去されました。道路報告を送信すると実際の道路DNAデジタル署名が生成されます。" },
  "No history events yet. Submit a road report to create a live Road DNA timeline.": { "ta": "இதுவரை வரலாற்று நிகழ்வுகள் இல்லை. நேரடி சாலை DNA காலவரிசையை உருவாக்க புகாரைச் சமர்ப்பிக்கவும்.", "hi": "अभी तक कोई इतिहास घटना नहीं। लाइव रोड DNA टाइमलाइन बनाने के लिए रिपोर्ट सबमिट करें।", "es": "Sin historial aún. Envíe un reporte vial para crear la línea de tiempo Road DNA.", "de": "Noch keine Verlaufsereignisse. Senden Sie einen Bericht für eine Road-DNA-Chronik.", "ja": "履歴イベントはまだありません。道路報告を送信してライブ道路DNAタイムラインを作成してください。" },
  "No road defect logged yet. Submit a report to populate real defect details.": { "ta": "இதுவரை சாலைக் குறைபாடு பதிவு செய்யப்படவில்லை. உண்மையான விவரங்களைக் காண புகாரைச் சமர்ப்பிக்கவும்.", "hi": "अभी तक कोई सड़क खराबी दर्ज नहीं। वास्तविक विवरण भरने के लिए रिपोर्ट सबमिट करें।", "es": "Sin defectos registrados aún. Envíe un reporte para poblar los detalles.", "de": "Noch kein Straßenschaden erfasst. Reichen Sie einen Bericht ein.", "ja": "道路欠陥はまだ記録されていません。報告を送信して詳細を登録してください。" },
  "No location reported yet": { "ta": "இதுவரை இடம் தெரிவிக்கப்படவில்லை", "hi": "अभी तक कोई स्थान रिपोर्ट नहीं किया गया", "es": "Sin ubicación reportada aún", "de": "Noch kein Ort gemeldet", "ja": "場所の報告はまだありません" },
  "No active incident location": { "ta": "செயலில் உள்ள நிகழ்வு இடம் இல்லை", "hi": "कोई सक्रिय घटना स्थान नहीं", "es": "Sin ubicación activa de incidente", "de": "Kein aktiver Schadensort", "ja": "有効な発生場所なし" },
  "Awaiting real incident": { "ta": "உண்மையான நிகழ்வுக்காக காத்திருக்கிறது", "hi": "वास्तविक घटना की प्रतीक्षा", "es": "Esperando incidente real", "de": "Warte auf echten Vorfall", "ja": "実際の事案待ち" },
  "Awaiting Real Report": { "ta": "உண்மையான புகாருக்காக காத்திருக்கிறது", "hi": "वास्तविक रिपोर्ट की प्रतीक्षा", "es": "Esperando reporte real", "de": "Warte auf echten Bericht", "ja": "実際の報告待ち" },
  "Awaiting real user complaints": { "ta": "உண்மையான பயனர் புகார்களுக்காக காத்திருக்கிறது", "hi": "वास्तविक उपयोगकर्ता शिकायतों की प्रतीक्षा", "es": "Esperando quejas reales de usuarios", "de": "Warte auf echte Nutzerbeschwerden", "ja": "実際のユーザー苦情待ち" },
  "Awaiting Selection": { "ta": "தேர்வுக்காக காத்திருக்கிறது", "hi": "चयन की प्रतीक्षा", "es": "Esperando selección", "de": "Auswahl ausstehend", "ja": "選択待ち" },
  "Awaiting Submission": { "ta": "சமர்ப்பிப்புக்காக காத்திருக்கிறது", "hi": "सबमिशन की प्रतीक्षा", "es": "Esperando envío", "de": "Einreichung ausstehend", "ja": "送信待ち" },
  "Awaiting Authority Dispatch": { "ta": "அதிகாரி அனுப்புதலுக்காக காத்திருக்கிறது", "hi": "प्राधिकरण डिस्पैच की प्रतीक्षा", "es": "Esperando despacho de autoridad", "de": "Warte auf Behördenzuweisung", "ja": "管轄機関の配属待ち" },
  "Awaiting First Response": { "ta": "முதல் பதிலுக்காக காத்திருக்கிறது", "hi": "प्रथम प्रतिक्रिया की प्रतीक्षा", "es": "Esperando primera respuesta", "de": "Warte auf erste Antwort", "ja": "初回回答待ち" },
  "Pending real report": { "ta": "உண்மையான புகார் நிலுவையில்", "hi": "वास्तविक रिपोर्ट लंबित", "es": "Reporte real pendiente", "de": "Echter Bericht ausstehend", "ja": "実報告待ち" },
  "Submit a road complaint to view live AI hazard detection and confidence scores.": { "ta": "நேரடி AI ஆபத்து கண்டறிதல் மற்றும் நம்பகத்தன்மை மதிப்பெண்களைக் காண சாலை புகாரைச் சமர்ப்பிக்கவும்.", "hi": "लाइव AI खतरा पहचान और विश्वास स्कोर देखने के लिए सड़क शिकायत सबमिट करें।", "es": "Envíe una queja vial para ver la detección IA y puntajes de confianza.", "de": "Reichen Sie eine Meldung ein, um KI-Erkennung und Vertrauenswerte zu sehen.", "ja": "ライブAI危険検出と信頼度スコアを見るには道路苦情を送信してください。" },
  "Please upload or attach a photo on the left. The AI diagnostic metrics, priority, and road scores will appear once the image is processed.": { "ta": "இடதுபுறத்தில் புகைப்படத்தை பதிவேற்றவும் அல்லது இணைக்கவும். படம் செயலாக்கப்பட்டதும் AI அளவீடுகள், முன்னுரிமை மற்றும் சாலை மதிப்பெண்கள் தோன்றும்.", "hi": "कृपया बाईं ओर फ़ोटो अपलोड या संलग्न करें। छवि प्रोसेस होने पर AI मेट्रिक्स, प्राथमिकता और रोड स्कोर दिखेंगे।", "es": "Suba una foto a la izquierda. Las métricas IA y puntajes aparecerán al procesarla.", "de": "Laden Sie links ein Foto hoch. KI-Werte und Scores erscheinen nach der Verarbeitung.", "ja": "左側に写真をアップロードまたは添付してください。処理完了後にAI診断指標と道路スコアが表示されます。" },
  "City and road location details will appear once a report is filed.": { "ta": "புகார் பதிவு செய்யப்பட்டதும் நகரம் மற்றும் சாலை இட விவரங்கள் தோன்றும்.", "hi": "रिपोर्ट दर्ज होने के बाद शहर और सड़क स्थान का विवरण दिखाई देगा।", "es": "Los detalles de ciudad y ubicación aparecerán al presentar un reporte.", "de": "Stadt- und Straßenangaben erscheinen nach Einreichung eines Berichts.", "ja": "報告が提出されると都市と道路の場所詳細が表示されます。" },
  "Submitted road complaints will appear here in real time.": { "ta": "சமர்ப்பிக்கப்பட்ட சாலை புகார்கள் இங்கு உடனுக்குடன் தோன்றும்.", "hi": "सबमिट की गई सड़क शिकायतें यहां रीयल टाइम में दिखेंगी।", "es": "Las quejas viales enviadas aparecerán aquí en tiempo real.", "de": "Eingereichte Beschwerden erscheinen hier in Echtzeit.", "ja": "送信された道路苦情がここにリアルタイムで表示されます。" },
  "Calculating PDR...": { "ta": "PDR கணக்கிடப்படுகிறது...", "hi": "PDR की गणना हो रही है...", "es": "Calculando PDR...", "de": "PDR wird berechnet...", "ja": "PDRを計算中..." },
  "Predicted Resolution Duration (PDR):": { "ta": "கணிக்கப்பட்ட தீர்வு காலம் (PDR):", "hi": "अनुमानित समाधान अवधि (PDR):", "es": "Duración prevista de resolución (PDR):", "de": "Prognostizierte Lösungsdauer (PDR):", "ja": "予測解決期間（PDR）:" },
  "Predicted Resolution Time (PDR):": { "ta": "கணிக்கப்பட்ட தீர்வு நேரம் (PDR):", "hi": "अनुमानित समाधान समय (PDR):", "es": "Tiempo previsto de resolución (PDR):", "de": "Prognostizierte Lösungszeit (PDR):", "ja": "予測解決時間（PDR）:" },
  "Estimated Repair Time (PDR)": { "ta": "மதிப்பிடப்பட்ட பழுதுபார்ப்பு நேரம் (PDR)", "hi": "अनुमानित मरम्मत समय (PDR)", "es": "Tiempo estimado de reparación (PDR)", "de": "Geschätzte Reparaturzeit (PDR)", "ja": "予測補修時間（PDR）" },
  "AI predicts resolution timing from Road DNA Score; Authority can confirm exact PDR so citizens don't wait indefinitely.": { "ta": "சாலை DNA மதிப்பெண்ணிலிருந்து AI தீர்வு நேரத்தைக் கணிக்கிறது; குடிமக்கள் முடிவில்லாமல் காத்திருக்காமல் இருக்க அதிகாரி சரியான PDR-ஐ உறுதிப்படுத்தலாம்.", "hi": "AI रोड DNA स्कोर से समाधान समय का अनुमान लगाता है; अधिकारी सटीक PDR की पुष्टि कर सकते हैं ताकि नागरिक अनिश्चित समय तक इंतजार न करें।", "es": "La IA predice el plazo desde Road DNA; la autoridad confirma el PDR exacto para evitar esperas indefinidas.", "de": "Die KI schätzt die Dauer über Road DNA; die Behörde bestätigt den genauen PDR.", "ja": "AIが道路DNAスコアから解決時期を予測し、担当機関が正確なPDRを確定します。" },
  "Integrity Index: —": { "ta": "உறுதி குறியீடு: —", "hi": "अखंडता सूचकांक: —", "es": "Índice de integridad: —", "de": "Integritätsindex: —", "ja": "健全性指標: —" },
  "AI Score Assessment Basis & Contributing Factors": {
    ta: "AI மதிப்பெண் மதிப்பீட்டு அடிப்படை & பங்களிப்பு காரணிகள்",
    hi: "AI स्कोर मूल्यांकन आधार एवं योगदान कारक",
    es: "Base de evaluación de puntaje IA y factores contribuyentes",
    de: "KI-Bewertungsgrundlage & Einflussfaktoren",
    ja: "AIスコア評価基準と寄与要因"
  },
  "Formal breakdown of pavement, severity, and telemetry parameters evaluated to compute this Road Health Score.": {
    ta: "இந்த சாலை நல மதிப்பெண்ணைக் கணக்கிட மதிப்பாய்வு செய்யப்பட்ட சாலை, தீவிரம் மற்றும் அளவீட்டு அளவுருக்களின் முறையான விளக்கம்.",
    hi: "इस रोड हेल्थ स्कोर की गणना के लिए जांचे गए सड़क, गंभीरता और टेलीमेट्री मानकों का औपचारिक विवरण।",
    es: "Desglose formal de parámetros viales, gravedad y telemetría evaluados para calcular este puntaje.",
    de: "Formale Aufschlüsselung der Straßen-, Schweregrad- und Telemetrieparameter zur Berechnung dieses Scores.",
    ja: "この道路健全性スコアを算出するために評価された路面・深刻度・テレメトリ指標の正式な内訳。"
  },
  "Formula: Baseline (96) − Defect Impact − Severity Signals − Corridor Density + Verification Recovery (range 18–96).": {
    ta: "சூத்திரம்: அடிப்படை (96) − குறைபாடு தாக்கம் − தீவிரம் − வழித்தட அடர்வு + சரிபார்ப்பு மீட்பு (வரம்பு 18–96).",
    hi: "सूत्र: आधार (96) − दोष प्रभाव − गंभीरता संकेत − कॉरिडोर आवृत्ति + सत्यापन सुधार (सीमा 18–96)।",
    es: "Fórmula: Base (96) − Impacto del defecto − Señales de gravedad − Frecuencia + Verificación (rango 18–96).",
    de: "Formel: Basis (96) − Defekteinfluss − Schweregrad − Korridorhäufigkeit + Prüfung (Bereich 18–96).",
    ja: "計算式: 基準値(96) − 損傷影響 − 深刻度信号 − 発生頻度 + 検証回復（範囲 18–96）。"
  },
  "Standard calibration applied": {
    ta: "நிலையான அளவுத்திருத்தம் பயன்படுத்தப்பட்டது",
    hi: "मानक अंशांकन लागू",
    es: "Calibración estándar aplicada",
    de: "Standardkalibrierung angewendet",
    ja: "標準キャリブレーション適用済み"
  },
  "1. Pavement Defect Classification Impact": {
    ta: "1. சாலைக் குறைபாடு வகைப்பாடு தாக்கம்",
    hi: "1. सड़क दोष वर्गीकरण प्रभाव",
    es: "1. Impacto por clasificación del defecto vial",
    de: "1. Auswirkung der Straßenschadensklasse",
    ja: "1. 路面損傷分類の影響"
  },
  "2. Urgency & Site Triage Severity Signals": {
    ta: "2. அவசரம் & கள தீவிரத் தன்மை குறிகள்",
    hi: "2. तात्कालिकता एवं स्थल गंभीरता संकेत",
    es: "2. Señales de urgencia y gravedad en sitio",
    de: "2. Dringlichkeits- & Schweregradsignale",
    ja: "2. 緊急度・現場トリアージ深刻度指標"
  },
  "3. Corridor & Regional Incident Frequency": {
    ta: "3. வழித்தட மற்றும் பகுதி நிகழ்வு அதிர்வெண்",
    hi: "3. कॉरिडोर एवं क्षेत्रीय घटना आवृत्ति",
    es: "3. Frecuencia de incidentes en el corredor",
    de: "3. Häufigkeit von Vorfällen im Korridor",
    ja: "3. 路線・地域インシデント発生頻度"
  },
  "4. Authority Verification & Resolution Adjustment": {
    ta: "4. அதிகாரி சரிபார்ப்பு & தீர்வு மாற்றம்",
    hi: "4. प्राधिकरण सत्यापन एवं समाधान समायोजन",
    es: "4. Ajuste por verificación y resolución oficial",
    de: "4. Behördenprüfung & Behebungsanpassung",
    ja: "4. 担当機関確認および解決補正"
  },
  "5. AI Detection Confidence Telemetry Basis": {
    ta: "5. AI கண்டறிதல் நம்பகத்தன்மை அளவீட்டு அடிப்படை",
    hi: "5. AI पहचान विश्वास टेलीमेट्री आधार",
    es: "5. Base de confianza de detección IA",
    de: "5. Telemetrie-Basis für KI-Vertrauenswert",
    ja: "5. AI検出信頼度テレメトリ根拠"
  },
  "Node Sync: Nominal": { "ta": "முனை ஒத்திசைவு: சாதாரணம்", "hi": "नोड सिंक: सामान्य", "es": "Sincronización de nodo: Nominal", "de": "Knoten-Sync: Normal", "ja": "ノード同期: 正常" },
  "Phase 4 of 6 In Focus": { "ta": "கட்டம் 4 / 6 கவனத்தில்", "hi": "6 में से चरण 4 फोकस में", "es": "Fase 4 de 6 en foco", "de": "Phase 4 von 6 im Fokus", "ja": "全6段階中 フェーズ4" },
  "Step 3 of 7": { "ta": "படி 3 / 7", "hi": "चरण 3 / 7", "es": "Paso 3 de 7", "de": "Schritt 3 von 7", "ja": "ステップ 3/7" },
  "New Score": { "ta": "புதிய மதிப்பெண்", "hi": "नया स्कोर", "es": "Nuevo puntaje", "de": "Neuer Score", "ja": "新スコア" },
  "Detected Problem": { "ta": "கண்டறியப்பட்ட பிரச்சனை", "hi": "पहचानी गई समस्या", "es": "Problema detectado", "de": "Erkanntes Problem", "ja": "検出された問題" },
  "Reporter Description": { "ta": "புகார்தாரர் விவரம்", "hi": "रिपोर्टर विवरण", "es": "Descripción del reportante", "de": "Beschreibung des Melders", "ja": "報告者の説明" },
  "Location & Responsible Office": { "ta": "இடம் & பொறுப்பு அலுவலகம்", "hi": "स्थान और जिम्मेदार कार्यालय", "es": "Ubicación y oficina responsable", "de": "Standort & zuständiges Amt", "ja": "場所と担当窓口" },
  "Location & City Recorded": { "ta": "இடம் & நகரம் பதிவு செய்யப்பட்டது", "hi": "स्थान और शहर दर्ज", "es": "Ubicación y ciudad registradas", "de": "Ort & Stadt erfasst", "ja": "場所・都市記録済み" },
  "Live Evidence": { "ta": "நேரடி ஆதாரம்", "hi": "लाइव साक्ष्य", "es": "Evidencia en vivo", "de": "Live-Nachweis", "ja": "ライブ証拠" },
  "Live Snapshot": { "ta": "நேரடி படம்", "hi": "लाइव स्नैपशॉट", "es": "Captura en vivo", "de": "Live-Schnappschuss", "ja": "ライブスナップショット" },
  "Live Sync": { "ta": "நேரடி ஒத்திசைவு", "hi": "लाइव सिंक", "es": "Sincronización en vivo", "de": "Live-Sync", "ja": "ライブ同期" },
  "Updating live...": { "ta": "நேரடியாக புதுப்பிக்கப்படுகிறது...", "hi": "लाइव अपडेट हो रहा है...", "es": "Actualizando en vivo...", "de": "Wird live aktualisiert...", "ja": "リアルタイム更新中..." },
  "Communication & Status": { "ta": "தொடர்பு & நிலை", "hi": "संवाद और स्थिति", "es": "Comunicación y estado", "de": "Kommunikation & Status", "ja": "連絡・状況" },
  "Complaint Progress": { "ta": "புகார் முன்னேற்றம்", "hi": "शिकायत प्रगति", "es": "Progreso de la queja", "de": "Beschwerdefortschritt", "ja": "苦情の進捗" },
  "Final Status": { "ta": "இறுதி நிலை", "hi": "अंतिम स्थिति", "es": "Estado final", "de": "Endstatus", "ja": "最終状況" },
  "Submitted Date & Time": { "ta": "சமர்ப்பித்த தேதி & நேரம்", "hi": "सबमिट तिथि और समय", "es": "Fecha y hora de envío", "de": "Eingereicht am / um", "ja": "提出日時" },
  "Date & Time (Live)": { "ta": "தேதி & நேரம் (நேரடி)", "hi": "तिथि और समय (लाइव)", "es": "Fecha y hora (En vivo)", "de": "Datum & Uhrzeit (Live)", "ja": "日時（ライブ）" },
  "Current Status:": { "ta": "தற்போதைய நிலை:", "hi": "वर्तमान स्थिति:", "es": "Estado actual:", "de": "Aktueller Status:", "ja": "現在の状況:" },
  "Severity:": { "ta": "தீவிரம்:", "hi": "गंभीरता:", "es": "Gravedad:", "de": "Schweregrad:", "ja": "深刻度:" },
  "Coverage:": { "ta": "உள்ளடக்கம்:", "hi": "कवरेज:", "es": "Cobertura:", "de": "Abdeckung:", "ja": "対象範囲:" },
  "From:": { "ta": "அனுப்புநர்:", "hi": "प्रेषक:", "es": "De:", "de": "Von:", "ja": "送信元:" },
  "User:": { "ta": "பயனர்:", "hi": "उपयोगकर्ता:", "es": "Usuario:", "de": "Nutzer:", "ja": "ユーザー:" },
  "Location:": { "ta": "இடம்:", "hi": "स्थान:", "es": "Ubicación:", "de": "Ort:", "ja": "場所:" },
  "Place:": { "ta": "இடம்:", "hi": "स्थान:", "es": "Lugar:", "de": "Ort:", "ja": "場所:" },
  "Note:": { "ta": "குறிப்பு:", "hi": "नोट:", "es": "Nota:", "de": "Hinweis:", "ja": "メモ:" },
  "Status:": { "ta": "நிலை:", "hi": "स्थिति:", "es": "Estado:", "de": "Status:", "ja": "状況:" },
  "ID:": { "ta": "அடையாள எண்:", "hi": "ID:", "es": "ID:", "de": "ID:", "ja": "ID:" },
  "REF #": { "ta": "குறிப்பு #", "hi": "संदर्भ #", "es": "REF #", "de": "REF #", "ja": "参照番号 #" },
  "Ward / Locality": { "ta": "வார்டு / பகுதி", "hi": "वार्ड / मोहल्ला", "es": "Distrito / Localidad", "de": "Bezirk / Ortsteil", "ja": "区・地域" },
  "City / Area": { "ta": "நகரம் / பகுதி", "hi": "शहर / क्षेत्र", "es": "Ciudad / Área", "de": "Stadt / Gebiet", "ja": "都市・エリア" },
  "Place / City Reference": { "ta": "இடம் / நகர குறிப்பு", "hi": "स्थान / शहर संदर्भ", "es": "Referencia lugar / ciudad", "de": "Orts- / Stadtreferenz", "ja": "地域・都市参照" },
  "Road / Report ID": { "ta": "சாலை / புகார் ID", "hi": "सड़क / रिपोर्ट ID", "es": "ID de vía / reporte", "de": "Straßen- / Berichts-ID", "ja": "道路・報告ID" },
  "Report ID (Optional)": { "ta": "புகார் ID (விருப்பம்)", "hi": "रिपोर्ट ID (वैकल्पिक)", "es": "ID de reporte (Opcional)", "de": "Berichts-ID (Optional)", "ja": "報告ID（任意）" },
  "e.g. REP-101": { "ta": "எ.கா. REP-101", "hi": "जैसे REP-101", "es": "ej. REP-101", "de": "z. B. REP-101", "ja": "例: REP-101" },
  "e.g. Erode District Corridor": { "ta": "எ.கா. ஈரோடு மாவட்ட வழித்தடம்", "hi": "जैसे इरोड ज़िला कॉरिडोर", "es": "ej. Corredor del Distrito de Erode", "de": "z. B. Korridor Bezirk Erode", "ja": "例: Erode地区回廊" },
  "e.g. Erode Roads Division": { "ta": "எ.கா. ஈரோடு சாலைப் பிரிவு", "hi": "जैसे इरोड सड़क प्रभाग", "es": "ej. División Vial de Erode", "de": "z. B. Straßenbauamt Erode", "ja": "例: Erode道路部門" },
  "e.g. POL-CBE-01 or AUTH-CBE-01": { "ta": "எ.கா. POL-CBE-01 அல்லது AUTH-CBE-01", "hi": "जैसे POL-CBE-01 या AUTH-CBE-01", "es": "ej. POL-CBE-01 o AUTH-CBE-01", "de": "z. B. POL-CBE-01 oder AUTH-CBE-01", "ja": "例: POL-CBE-01 または AUTH-CBE-01" },
  "e.g. 9487326544 or +919487326544": { "ta": "எ.கா. 9487326544 அல்லது +919487326544", "hi": "जैसे 9487326544 या +919487326544", "es": "ej. 9487326544 o +919487326544", "de": "z. B. 9487326544 oder +919487326544", "ja": "例: 9487326544 または +919487326544" },
  "Account Blocked by Admin": { "ta": "நிர்வாகியால் கணக்கு தடுக்கப்பட்டது", "hi": "एडमिन द्वारा खाता ब्लॉक किया गया", "es": "Cuenta bloqueada por Admin", "de": "Konto vom Admin gesperrt", "ja": "管理者によりアカウントがブロックされました" },
  "Login Blocked": { "ta": "உள்நுழைவு தடுக்கப்பட்டது", "hi": "लॉगिन अवरुद्ध", "es": "Inicio de sesión bloqueado", "de": "Login gesperrt", "ja": "ログインがブロックされました" },
  "Your login access has been disabled due to repeated fake reports.": { "ta": "தொடர்ந்து போலி புகார்கள் சமர்ப்பித்ததால் உங்கள் உள்நுழைவு அணுகல் முடக்கப்பட்டுள்ளது.", "hi": "बार-बार नकली रिपोर्ट भेजने के कारण आपकी लॉगिन पहुंच अक्षम कर दी गई है।", "es": "Su acceso fue deshabilitado por reportes falsos repetidos.", "de": "Ihr Login wurde wegen wiederholter Fake-Meldungen gesperrt.", "ja": "虚偽報告の繰り返しによりログインが停止されました。" },
  "Admin Control Access": { "ta": "நிர்வாக கட்டுப்பாட்டு அணுகல்", "hi": "एडमिन कंट्रोल एक्सेस", "es": "Acceso de control Admin", "de": "Admin-Kontrollzugang", "ja": "管理者アクセス" },
  "Admin Login (Admin Control)": { "ta": "நிர்வாக உள்நுழைவு (நிர்வாக கட்டுப்பாடு)", "hi": "एडमिन लॉगिन (एडमिन कंट्रोल)", "es": "Acceso Admin (Control Admin)", "de": "Admin-Login (Steuerung)", "ja": "管理者ログイン（管理コンソール）" },
  "Admin ID": { "ta": "நிர்வாகி ID", "hi": "एडमिन ID", "es": "ID de Admin", "de": "Admin-ID", "ja": "管理者ID" },
  "Enter Admin ID": { "ta": "நிர்வாகி ID-ஐ உள்ளிடவும்", "hi": "एडमिन ID दर्ज करें", "es": "Ingrese ID de Admin", "de": "Admin-ID eingeben", "ja": "管理者IDを入力" },
  "Admin Security PIN": { "ta": "நிர்வாக பாதுகாப்பு PIN", "hi": "एडमिन सुरक्षा PIN", "es": "PIN de seguridad Admin", "de": "Admin-Sicherheits-PIN", "ja": "管理者セキュリティPIN" },
  "Enter 6-digit Security PIN": { "ta": "6-இலக்க பாதுகாப்பு PIN-ஐ உள்ளிடவும்", "hi": "6-अंकीय सुरक्षा PIN दर्ज करें", "es": "Ingrese PIN de 6 dígitos", "de": "6-stellige Sicherheits-PIN eingeben", "ja": "6桁のセキュリティPINを入力" },
  "Verify & Enter Admin Console": { "ta": "சரிபார்த்து நிர்வாக தளத்திற்குள் நுழைக", "hi": "सत्यापित करें और एडमिन कंसोल में प्रवेश करें", "es": "Verificar y entrar a Consola Admin", "de": "Prüfen & zur Admin-Konsole", "ja": "認証して管理者コンソールへ" },
  "Authority Login (Police / Govt Officials)": { "ta": "அதிகாரி உள்நுழைவு (காவல்துறை / அரசு அதிகாரிகள்)", "hi": "अधिकारी लॉगिन (पुलिस / सरकारी अधिकारी)", "es": "Acceso Autoridad (Policía / Oficiales)", "de": "Behörden-Login (Polizei / Beamte)", "ja": "担当者ログイン（警察・自治体職員）" },
  "Authority Official ID": { "ta": "அதிகாரி அடையாள எண்", "hi": "अधिकारी आधिकारिक ID", "es": "ID oficial de autoridad", "de": "Offizielle Behörden-ID", "ja": "担当者公式ID" },
  "Authority Official Verification": { "ta": "அதிகாரி அடையாள சரிபார்ப்பு", "hi": "अधिकारी आधिकारिक सत्यापन", "es": "Verificación oficial de autoridad", "de": "Behördliche Verifizierung", "ja": "担当者公式認証" },
  "Verify & Enter Authority Portal": { "ta": "சரிபார்த்து அதிகாரி தளத்திற்குள் நுழைக", "hi": "सत्यापित करें और प्राधिकरण पोर्टल में प्रवेश करें", "es": "Verificar y entrar al Portal de Autoridad", "de": "Prüfen & zum Behördenportal", "ja": "認証して担当者ポータルへ" },
  "Access denied: please enter your Admin ID and PIN.": { "ta": "அணுகல் மறுக்கப்பட்டது: உங்கள் நிர்வாகி ID மற்றும் PIN-ஐ உள்ளிடவும்.", "hi": "पहुंच अस्वीकृत: कृपया अपना एडमिन ID और PIN दर्ज करें।", "es": "Acceso denegado: ingrese su ID de Admin y PIN.", "de": "Zugriff verweigert: Bitte Admin-ID und PIN eingeben.", "ja": "アクセス拒否: 管理者IDとPINを入力してください。" },
  "Access denied: please enter your Authority Official ID and Security PIN.": { "ta": "அணுகல் மறுக்கப்பட்டது: உங்கள் அதிகாரி ID மற்றும் பாதுகாப்பு PIN-ஐ உள்ளிடவும்.", "hi": "पहुंच अस्वीकृत: कृपया अपना अधिकारी ID और सुरक्षा PIN दर्ज करें।", "es": "Acceso denegado: ingrese su ID oficial y PIN.", "de": "Zugriff verweigert: Bitte Behörden-ID und PIN eingeben.", "ja": "アクセス拒否: 担当者IDとPINを入力してください。" },
  "Google or Email OTP": { "ta": "Google அல்லது மின்னஞ்சல் OTP", "hi": "Google या ईमेल OTP", "es": "Google o OTP por correo", "de": "Google oder E-Mail-OTP", "ja": "Google またはメールOTP" },
  "Sign in with Google / Email": { "ta": "Google / மின்னஞ்சல் மூலம் உள்நுழைக", "hi": "Google / ईमेल से साइन इन करें", "es": "Iniciar sesión con Google / Correo", "de": "Mit Google / E-Mail anmelden", "ja": "Google / メールでログイン" },
  "Enter your phone number or sign in with Google to continue.": { "ta": "தொடர உங்கள் தொலைபேசி எண்ணை உள்ளிடவும் அல்லது Google மூலம் உள்நுழையவும்.", "hi": "जारी रखने के लिए अपना फ़ोन नंबर दर्ज करें या Google से साइन इन करें।", "es": "Ingrese su teléfono o inicie sesión con Google para continuar.", "de": "Telefonnummer eingeben oder mit Google fortfahren.", "ja": "続行するには電話番号を入力するかGoogleでログインしてください。" },
  "Enter the 6-digit verification code sent via SMS to your mobile number.": { "ta": "உங்கள் கைபேசி எண்ணுக்கு SMS மூலம் அனுப்பப்பட்ட 6-இலக்க சரிபார்ப்புக் குறியீட்டை உள்ளிடவும்.", "hi": "आपके मोबाइल नंबर पर SMS से भेजा गया 6-अंकीय सत्यापन कोड दर्ज करें।", "es": "Ingrese el código de 6 dígitos enviado por SMS a su móvil.", "de": "Geben Sie den per SMS gesendeten 6-stelligen Code ein.", "ja": "携帯番号へSMS送信された6桁の確認コードを入力してください。" },
  "Please enter all 6 digits of the OTP.": { "ta": "OTP-இன் 6 இலக்கங்களையும் உள்ளிடவும்.", "hi": "कृपया OTP के सभी 6 अंक दर्ज करें।", "es": "Ingrese los 6 dígitos del OTP.", "de": "Bitte alle 6 Ziffern des OTP eingeben.", "ja": "OTPの6桁すべてを入力してください。" },
  "Sending OTP...": { "ta": "OTP அனுப்பப்படுகிறது...", "hi": "OTP भेजा जा रहा है...", "es": "Enviando OTP...", "de": "OTP wird gesendet...", "ja": "OTP送信中..." },
  "Opening Google Sign-In...": { "ta": "Google உள்நுழைவு திறக்கப்படுகிறது...", "hi": "Google साइन-इन खुल रहा है...", "es": "Abriendo acceso de Google...", "de": "Google-Anmeldung wird geöffnet...", "ja": "Googleログインを開いています..." },
  "Offline / Device-Only Session (Phone Demo Login)": { "ta": "ஆஃப்லைன் / சாதனம் மட்டும் அமர்வு (தொலைபேசி டெமோ உள்நுழைவு)", "hi": "ऑफ़लाइन / डिवाइस-ओनली सत्र (फ़ोन डेमो लॉगिन)", "es": "Sesión sin conexión (Acceso demo telefónico)", "de": "Offline- / Gerätesitzung (Telefon-Demo)", "ja": "オフライン／端末限定セッション（デモログイン）" },
  "Member since": { "ta": "உறுப்பினர் தொடக்கம்", "hi": "सदस्य बने:", "es": "Miembro desde", "de": "Mitglied seit", "ja": "登録:" },
  "Member since 2026": { "ta": "2026 முதல் உறுப்பினர்", "hi": "2026 से सदस्य", "es": "Miembro desde 2026", "de": "Mitglied seit 2026", "ja": "2026年から登録" },
  "Dismiss for now": { "ta": "இப்போதைக்கு மூடு", "hi": "अभी के लिए हटाएं", "es": "Descartar por ahora", "de": "Vorerst verwerfen", "ja": "今は閉じる" },
  "Quick Guide:": { "ta": "விரைவு வழிகாட்டி:", "hi": "त्वरित मार्गदर्शिका:", "es": "Guía rápida:", "de": "Kurzanleitung:", "ja": "クイックガイド:" },
  "Open Full Popup": { "ta": "முழு சாளரத்தைத் திற", "hi": "पूरा पॉपअप खोलें", "es": "Abrir ventana completa", "de": "Vollständiges Fenster öffnen", "ja": "ポップアップを開く" },
  "Go to Full Inbox": { "ta": "முழு இன்பாக்ஸுக்குச் செல்", "hi": "पूर्ण इनबॉक्स पर जाएं", "es": "Ir a bandeja completa", "de": "Zum vollständigen Eingang", "ja": "受信箱全体へ" },
  "Open Assigned Reports & Inspection": { "ta": "ஒதுக்கப்பட்ட புகார்கள் & ஆய்வைத் திற", "hi": "आवंटित रिपोर्ट और निरीक्षण खोलें", "es": "Abrir reportes asignados e inspección", "de": "Zugewiesene Berichte & Prüfung öffnen", "ja": "担当報告と点検を開く" },
  "Open to Accept / Reject →": { "ta": "ஏற்க / நிராகரிக்க திற →", "hi": "स्वीकार / अस्वीकार करने के लिए खोलें →", "es": "Abrir para aceptar / rechazar →", "de": "Öffnen zum Prüfen →", "ja": "開いて承認／却下 →" },
  "View All Reports →": { "ta": "அனைத்து புகார்களையும் காண்க →", "hi": "सभी रिपोर्ट्स देखें →", "es": "Ver todos los reportes →", "de": "Alle Berichte ansehen →", "ja": "すべての報告を見る →" },
  "Redirecting to": { "ta": "இதற்கு திருப்பி விடப்படுகிறது", "hi": "पुनर्निर्देशित किया जा रहा है", "es": "Redirigiendo a", "de": "Weiterleitung zu", "ja": "リダイレクト中:" },
  "Set Time": { "ta": "நேரம் அமை", "hi": "समय सेट करें", "es": "Fijar plazo", "de": "Zeit festlegen", "ja": "期限を設定" },
  "Inspect Card": { "ta": "அட்டையை ஆய்வு செய்", "hi": "कार्ड जांचें", "es": "Inspeccionar ficha", "de": "Karte prüfen", "ja": "カードを点検" },
  "Tamil Nadu": { "ta": "தமிழ்நாடு", "hi": "तमिलनाडु", "es": "Tamil Nadu", "de": "Tamil Nadu", "ja": "タミル・ナードゥ州" },
  "Karnataka": { "ta": "கர்நாடகா", "hi": "कर्नाटक", "es": "Karnataka", "de": "Karnataka", "ja": "カルナータカ州" },
  "Kerala": { "ta": "கேரளா", "hi": "केरल", "es": "Kerala", "de": "Kerala", "ja": "ケーララ州" },
  "Puducherry": { "ta": "புதுச்சேரி", "hi": "पुडुचेरी", "es": "Puducherry", "de": "Puducherry", "ja": "ポンディシェリ" },
  "Andhra Pradesh": { "ta": "ஆந்திரப் பிரதேசம்", "hi": "आंध्र प्रदेश", "es": "Andhra Pradesh", "de": "Andhra Pradesh", "ja": "アーンドラ・プラデーシュ州" },
  "Telangana": { "ta": "தெலுங்கானா", "hi": "तेलंगाना", "es": "Telangana", "de": "Telangana", "ja": "テランガーナ州" },
  "Maharashtra": { "ta": "மகாராஷ்டிரா", "hi": "महाराष्ट्र", "es": "Maharashtra", "de": "Maharashtra", "ja": "マハーラーシュトラ州" },
  "Coimbatore": { "ta": "கோயம்புத்தூர்", "hi": "कोयंबटूर", "es": "Coimbatore", "de": "Coimbatore", "ja": "コインバトール" },
  "Erode": { "ta": "ஈரோடு", "hi": "इरोड", "es": "Erode", "de": "Erode", "ja": "イーロードゥ" },
  "Sathyamangalam": { "ta": "சத்தியமங்கலம்", "hi": "सत्यमंगलम", "es": "Sathyamangalam", "de": "Sathyamangalam", "ja": "サティヤマンガラム" },
  "Tiruppur": { "ta": "திருப்பூர்", "hi": "तिरुपुर", "es": "Tiruppur", "de": "Tiruppur", "ja": "ティルップール" },
  "Pollachi": { "ta": "பொள்ளாச்சி", "hi": "पोलाची", "es": "Pollachi", "de": "Pollachi", "ja": "ポッラーチ" },
  "Ooty (Udhagamandalam)": { "ta": "ஊட்டி (உதகமண்டலம்)", "hi": "ऊटी (उधगमंडलम)", "es": "Ooty (Udhagamandalam)", "de": "Ooty (Udhagamandalam)", "ja": "ウーティ（ウダカマンダラム）" },
  "Salem": { "ta": "சேலம்", "hi": "सेलम", "es": "Salem", "de": "Salem", "ja": "セーラム" },
  "Namakkal": { "ta": "நாமக்கல்", "hi": "नामक्कल", "es": "Namakkal", "de": "Namakkal", "ja": "ナーマッカル" },
  "Karur": { "ta": "கரூர்", "hi": "करूर", "es": "Karur", "de": "Karur", "ja": "カルール" },
  "Dharmapuri": { "ta": "தருமபுரி", "hi": "धर्मपुरी", "es": "Dharmapuri", "de": "Dharmapuri", "ja": "ダルマプリ" },
  "Hosur": { "ta": "ஓசூர்", "hi": "होसुर", "es": "Hosur", "de": "Hosur", "ja": "ホスール" },
  "Chennai": { "ta": "சென்னை", "hi": "चेन्नई", "es": "Chennai", "de": "Chennai", "ja": "チェンナイ" },
  "Chengalpattu": { "ta": "செங்கல்பட்டு", "hi": "चेंगलपट्टू", "es": "Chengalpattu", "de": "Chengalpattu", "ja": "チェンガルパットゥ" },
  "Kanchipuram": { "ta": "காஞ்சிபுரம்", "hi": "कांचीपुरम", "es": "Kanchipuram", "de": "Kanchipuram", "ja": "カーンチプラム" },
  "Tiruvallur": { "ta": "திருவள்ளூர்", "hi": "तिरुवल्लुर", "es": "Tiruvallur", "de": "Tiruvallur", "ja": "ティルヴァッルール" },
  "Vellore": { "ta": "வேலூர்", "hi": "वेल्लोर", "es": "Vellore", "de": "Vellore", "ja": "ヴェールール" },
  "Ranipet": { "ta": "ராணிப்பேட்டை", "hi": "रानीपेट", "es": "Ranipet", "de": "Ranipet", "ja": "ラーニペート" },
  "Tirupattur": { "ta": "திருப்பத்தூர்", "hi": "तिरुपत्तूर", "es": "Tirupattur", "de": "Tirupattur", "ja": "ティルパットゥール" },
  "Tiruvannamalai": { "ta": "திருவண்ணாமலை", "hi": "तिरुवन्नामलाई", "es": "Tiruvannamalai", "de": "Tiruvannamalai", "ja": "ティルヴァンナーマライ" },
  "Villupuram": { "ta": "விழுப்புரம்", "hi": "विलुपुरम", "es": "Villupuram", "de": "Villupuram", "ja": "ヴィルップラム" },
  "Kallakurichi": { "ta": "கள்ளக்குறிச்சி", "hi": "कल्लाकुरिची", "es": "Kallakurichi", "de": "Kallakurichi", "ja": "カッラクリチ" },
  "Cuddalore": { "ta": "கடலூர்", "hi": "कडलूर", "es": "Cuddalore", "de": "Cuddalore", "ja": "カダルール" },
  "Tiruchirappalli": { "ta": "திருச்சிராப்பள்ளி", "hi": "तिरुचिरापल्ली", "es": "Tiruchirappalli", "de": "Tiruchirappalli", "ja": "ティルチラーパッリ" },
  "Thanjavur": { "ta": "தஞ்சாவூர்", "hi": "तंजावुर", "es": "Thanjavur", "de": "Thanjavur", "ja": "タンジャーヴール" },
  "Kumbakonam": { "ta": "கும்பகோணம்", "hi": "कुंभकोणम", "es": "Kumbakonam", "de": "Kumbakonam", "ja": "クンバコーナム" },
  "Nagapattinam": { "ta": "நாகப்பட்டினம்", "hi": "नागपट्टिनम", "es": "Nagapattinam", "de": "Nagapattinam", "ja": "ナーガパッティナム" },
  "Pudukkottai": { "ta": "புதுக்கோட்டை", "hi": "पुदुक्कोट्टई", "es": "Pudukkottai", "de": "Pudukkottai", "ja": "プドゥッコッタイ" },
  "Madurai": { "ta": "மதுரை", "hi": "मदुरै", "es": "Madurai", "de": "Madurai", "ja": "マドゥライ" },
  "Dindigul": { "ta": "திண்டுக்கல்", "hi": "डिंडीगुल", "es": "Dindigul", "de": "Dindigul", "ja": "ディンディグル" },
  "Theni": { "ta": "தேனி", "hi": "थेनी", "es": "Theni", "de": "Theni", "ja": "テーニ" },
  "Sivaganga": { "ta": "சிவகங்கை", "hi": "शिवगंगा", "es": "Sivaganga", "de": "Sivaganga", "ja": "シヴァガンガ" },
  "Ramanathapuram": { "ta": "இராமநாதபுரம்", "hi": "रामनाथपुरम", "es": "Ramanathapuram", "de": "Ramanathapuram", "ja": "ラーマナータプラム" },
  "Virudhunagar": { "ta": "விருதுநகர்", "hi": "विरुधुनगर", "es": "Virudhunagar", "de": "Virudhunagar", "ja": "ヴィルドゥナガル" },
  "Tirunelveli": { "ta": "திருநெல்வேலி", "hi": "तिरुनेलवेली", "es": "Tirunelveli", "de": "Tirunelveli", "ja": "ティルネルヴェーリ" },
  "Tenkasi": { "ta": "தென்காசி", "hi": "तेनकासी", "es": "Tenkasi", "de": "Tenkasi", "ja": "テンカーシ" },
  "Thoothukudi": { "ta": "தூத்துக்குடி", "hi": "तूतुकुडी", "es": "Thoothukudi", "de": "Thoothukudi", "ja": "トゥーットゥックディ" },
  "Nagercoil": { "ta": "நாகர்கோவில்", "hi": "नागरकोइल", "es": "Nagercoil", "de": "Nagercoil", "ja": "ナーガルコーイル" },
  "Bengaluru": { "ta": "பெங்களூரு", "hi": "बेंगलुरु", "es": "Bengaluru", "de": "Bengaluru", "ja": "ベンガルール" },
  "Mysuru": { "ta": "மைசூரு", "hi": "मैसूरु", "es": "Mysuru", "de": "Mysuru", "ja": "マイソール" },
  "Kochi": { "ta": "கொச்சி", "hi": "कोच्चि", "es": "Kochi", "de": "Kochi", "ja": "コーチ" },
  "Thiruvananthapuram": { "ta": "திருவனந்தபுரம்", "hi": "तिरुवनंतपुरम", "es": "Thiruvananthapuram", "de": "Thiruvananthapuram", "ja": "ティルヴァナンタプラム" },
  "Tirupati": { "ta": "திருப்பதி", "hi": "तिरुपति", "es": "Tirupati", "de": "Tirupati", "ja": "ティルパティ" },
  "Hyderabad": { "ta": "ஹைதராபாத்", "hi": "हैदराबाद", "es": "Hyderabad", "de": "Hyderabad", "ja": "ハイデラバード" },
  "Mumbai": { "ta": "மும்பை", "hi": "मुंबई", "es": "Mumbai", "de": "Mumbai", "ja": "ムンバイ" },
  "Traffic Police": { "ta": "போக்குவரத்து காவல்துறை", "hi": "यातायात पुलिस", "es": "Policía de Tráfico", "de": "Verkehrspolizei", "ja": "交通警察" },
  "Road Authority": { "ta": "சாலை ஆணையம்", "hi": "सड़क प्राधिकरण", "es": "Autoridad Vial", "de": "Straßenbehörde", "ja": "道路局" },
  "Municipal Corporation": { "ta": "மாநகராட்சி", "hi": "नगर निगम", "es": "Corporación Municipal", "de": "Stadtverwaltung", "ja": "市役所" },
  "Public Works": { "ta": "பொதுப்பணி", "hi": "लोक निर्माण", "es": "Obras Públicas", "de": "Öffentliche Bauarbeiten", "ja": "公共事業" },
  "Highways": { "ta": "நெடுஞ்சாலைகள்", "hi": "राजमार्ग", "es": "Carreteras", "de": "Fernstraßen", "ja": "幹線道路" },
  "Engineering": { "ta": "பொறியியல்", "hi": "इंजीनियरिंग", "es": "Ingeniería", "de": "Ingenieurwesen", "ja": "工学・土木" },
  "Division": { "ta": "பிரிவு", "hi": "प्रभाग", "es": "División", "de": "Abteilung", "ja": "部門" },
  "Department": { "ta": "துறை", "hi": "विभाग", "es": "Departamento", "de": "Abteilung", "ja": "部署" },
  "Corridor": { "ta": "வழித்தடம்", "hi": "कॉरिडोर", "es": "Corredor", "de": "Korridor", "ja": "回廊" },
  "District": { "ta": "மாவட்டம்", "hi": "ज़िला", "es": "Distrito", "de": "Bezirk", "ja": "地区" },
  "Inspector": { "ta": "ஆய்வாளர்", "hi": "निरीक्षक", "es": "Inspector", "de": "Inspektor", "ja": "監督官" },
  "Government Department": { "ta": "அரசுத் துறை", "hi": "सरकारी विभाग", "es": "Departamento gubernamental", "de": "Regierungsabteilung", "ja": "政府・行政部門" },
  "Government Management": { "ta": "அரசு நிர்வாகம்", "hi": "सरकारी प्रबंधन", "es": "Gestión gubernamental", "de": "Regierungsverwaltung", "ja": "行政管理" },
  "Photo": { "ta": "புகைப்படம்", "hi": "फ़ोटो", "es": "Foto", "de": "Foto", "ja": "写真" },
  "GPS": { "ta": "GPS", "hi": "GPS", "es": "GPS", "de": "GPS", "ja": "GPS" },
  "For verified": { "ta": "சரிபார்க்கப்பட்ட", "hi": "सत्यापित", "es": "Para verificados", "de": "Für verifizierte", "ja": "認証済みの" },
  "Police & Government Road Officials": { "ta": "காவல்துறை & அரசு சாலை அதிகாரிகள்", "hi": "पुलिस और सरकारी सड़क अधिकारी", "es": "Policía y oficiales viales", "de": "Polizei- & Straßenbeamte", "ja": "警察・自治体道路担当者" },
  "only. Grants access strictly to Authority pages & report references (sample ID:": { "ta": "மட்டும். அதிகாரி பக்கங்கள் & புகார் குறிப்புகளுக்கு மட்டுமே அணுகல் (மாதிரி ID:", "hi": "केवल। केवल प्राधिकरण पृष्ठों और रिपोर्ट संदर्भों तक पहुंच (नमूना ID:", "es": "solamente. Acceso estricto a páginas de autoridad (ID de muestra:", "de": "nur. Zugriff strikt auf Behördenseiten (Beispiel-ID:", "ja": "専用。担当者ページと報告参照のみにアクセス可能（サンプルID:" },
  "Admin Only": { "ta": "நிர்வாகி மட்டும்", "hi": "केवल एडमिन", "es": "Solo Admin", "de": "Nur Admin", "ja": "管理者専用" },
  "For Admin Only": { "ta": "நிர்வாகிக்கு மட்டும்", "hi": "केवल एडमिन के लिए", "es": "Solo para Admin", "de": "Nur für Admin", "ja": "管理者専用" },
  "Restricted strictly to": { "ta": "இவருக்கு மட்டுமே கட்டுப்படுத்தப்பட்டது:", "hi": "सख्ती से इनके लिए प्रतिबंधित:", "es": "Restringido estrictamente a", "de": "Streng beschränkt auf", "ja": "以下に厳格に制限:" },
  "to monitor app health & control all screens (not a government/authority employee). Wrong IDs are denied.": { "ta": "செயலி நிலையை கண்காணிக்க & அனைத்து திரைகளையும் கட்டுப்படுத்த (அரசு/அதிகாரி ஊழியர் அல்ல). தவறான ID-கள் மறுக்கப்படும்.", "hi": "ऐप स्वास्थ्य की निगरानी और सभी स्क्रीन नियंत्रित करने के लिए (सरकारी कर्मचारी नहीं)। गलत ID अस्वीकृत होंगी।", "es": "para monitorear la app y controlar todas las pantallas. IDs incorrectos serán denegados.", "de": "zur App-Überwachung und Steuerung aller Bereiche. Falsche IDs werden abgelehnt.", "ja": "アプリの稼働監視と全画面管理用（自治体職員以外）。誤ったIDは拒否されます。" },
  "Coimbatore Corp. — Works Div.": { "ta": "கோயம்புத்தூர் மாநகராட்சி — பணிப் பிரிவு", "hi": "कोयंबटूर निगम — कार्य प्रभाग", "es": "Corp. Coimbatore — Div. Obras", "de": "Stadt Coimbatore — Bauamt", "ja": "コインバトール市役所 — 土木課" },
  "City Traffic Police — Control Room": { "ta": "நகர போக்குவரத்து காவல்துறை — கட்டுப்பாட்டு அறை", "hi": "शहर यातायात पुलिस — नियंत्रण कक्ष", "es": "Policía de Tráfico — Sala de control", "de": "Stadtverkehrspolizei — Leitstelle", "ja": "市交通警察 — 指令室" },
  "District Public Transport Authority": { "ta": "மாவட்ட பொதுப் போக்குவரத்து ஆணையம்", "hi": "ज़िला लोक परिवहन प्राधिकरण", "es": "Autoridad Distrital de Transporte", "de": "Bezirksverkehrsbehörde", "ja": "地区公共交通機関" },
  ". Estimated delay: 12–18 min. Repair dispatch recommended urgently.": { "ta": ". மதிப்பிடப்பட்ட தாமதம்: 12–18 நிமிடம். அவசரமாக பழுது குழு அனுப்ப பரிந்துரைக்கப்படுகிறது.", "hi": ". अनुमानित देरी: 12–18 मिनट। तत्काल मरम्मत दल भेजने की अनुशंसा।", "es": ". Retraso estimado: 12–18 min. Se recomienda despacho urgente.", "de": ". Geschätzte Verzögerung: 12–18 Min. Eil-Einsatz empfohlen.", "ja": "。予測遅延: 12〜18分。緊急補修出動を推奨。" },
  "Coimbatore Corporation — Works Division": { "ta": "கோயம்புத்தூர் மாநகராட்சி — பணிப் பிரிவு", "hi": "कोयंबटूर नगर निगम — कार्य प्रभाग", "es": "Corporación Coimbatore — División Obras", "de": "Stadt Coimbatore — Bauabteilung", "ja": "コインバトール市役所 — 土木部門" },
  "Coimbatore City Traffic Police — Control Room": { "ta": "கோயம்புத்தூர் நகர போக்குவரத்து காவல்துறை — கட்டுப்பாட்டு அறை", "hi": "कोयंबटूर शहर यातायात पुलिस — नियंत्रण कक्ष", "es": "Policía de Tráfico de Coimbatore — Control", "de": "Verkehrspolizei Coimbatore — Leitstelle", "ja": "コインバトール市交通警察 — 指令室" },
  "Coimbatore District — Public Transport Authority": { "ta": "கோயம்புத்தூர் மாவட்டம் — பொதுப் போக்குவரத்து ஆணையம்", "hi": "कोयंबटूर ज़िला — लोक परिवहन प्राधिकरण", "es": "Distrito de Coimbatore — Transporte Público", "de": "Bezirk Coimbatore — Nahverkehrsbehörde", "ja": "コインバトール地区 — 公共交通機関" },
  "No reports submitted yet. Click": { "ta": "இதுவரை புகார்கள் சமர்ப்பிக்கப்படவில்லை. கிளிக் செய்யவும்", "hi": "अभी तक कोई रिपोर्ट सबमिट नहीं हुई। क्लिक करें", "es": "Aún no hay reportes enviados. Haga clic en", "de": "Noch keine Berichte eingereicht. Klicken Sie auf", "ja": "まだ報告が提出されていません。クリック:" },
  "No reports submitted yet": { "ta": "இதுவரை புகார்கள் சமர்ப்பிக்கப்படவில்லை", "hi": "अभी तक कोई रिपोर्ट सबमिट नहीं हुई", "es": "Aún no hay reportes enviados", "de": "Noch keine Berichte eingereicht", "ja": "まだ報告が提出されていません" },
  "above to file your first real complaint.": { "ta": "உங்கள் முதல் உண்மையான புகாரைப் பதிவு செய்ய மேலே கிளிக் செய்யவும்.", "hi": "अपनी पहली वास्तविक शिकायत दर्ज करने के लिए ऊपर क्लिक करें।", "es": "arriba para presentar su primer reporte real.", "de": "oben, um Ihre erste Beschwerde einzureichen.", "ja": "上のボタンから最初の報告を提出してください。" },
  "GIS assigned to local road maintenance sector": { "ta": "உள்ளூர் சாலைப் பராமரிப்பு பிரிவுக்கு GIS ஒதுக்கப்பட்டது", "hi": "स्थानीय सड़क रखरखाव सेक्टर को GIS आवंटित", "es": "GIS asignado al sector local de mantenimiento", "de": "GIS dem lokalen Straßenwartungssektor zugewiesen", "ja": "地域の道路保守区域にGIS割り当て済み" },
  "Your report will only save locally on this phone/browser unless you sign in with": { "ta": "நீங்கள் உள்நுழையாவிட்டால் உங்கள் புகார் இந்தத் தொலைபேசி/உலாவியில் மட்டுமே சேமிக்கப்படும்:", "hi": "जब तक आप साइन इन नहीं करते, आपकी रिपोर्ट केवल इस फ़ोन/ब्राउज़र पर स्थानीय रूप से सहेजी जाएगी:", "es": "Su reporte solo se guardará localmente a menos que inicie sesión con", "de": "Ihr Bericht wird nur lokal gespeichert, sofern Sie sich nicht anmelden mit", "ja": "ログインしない限り、報告はこの端末・ブラウザ内のみに保存されます:" },
  "so it reaches Admin across devices.": { "ta": "எனவே அது எல்லா சாதனங்களிலும் நிர்வாகியைச் சென்றடையும்.", "hi": "ताकि यह सभी डिवाइसों पर एडमिन तक पहुंचे।", "es": "para que llegue al Admin en todos los dispositivos.", "de": "damit er den Admin geräteübergreifend erreicht.", "ja": "それにより全端末で管理者に届きます。" },
  "Select 1": { "ta": "1 தேர்ந்தெடு", "hi": "1 चुनें", "es": "Seleccione 1", "de": "Wählen Sie 1", "ja": "1つ選択" },
  "Attached Proof & Notes": { "ta": "இணைக்கப்பட்ட ஆதாரம் & குறிப்புகள்", "hi": "संलग्न प्रमाण और नोट्स", "es": "Pruebas y notas adjuntas", "de": "Angehängte Nachweise & Notizen", "ja": "添付された証拠・メモ" },
  "Fill in all required details above, then click": { "ta": "மேலே உள்ள தேவையான விவரங்கள் அனைத்தையும் நிரப்பி, பின்னர் கிளிக் செய்யவும்", "hi": "ऊपर सभी आवश्यक विवरण भरें, फिर क्लिक करें", "es": "Complete todos los datos requeridos arriba y haga clic en", "de": "Alle Pflichtangaben oben ausfüllen und dann klicken auf", "ja": "上の必須項目をすべて入力してからクリック:" },
  ". After that, an Admin will check your report and send it to the road team.": { "ta": ". அதன் பிறகு, நிர்வாகி உங்கள் புகாரைச் சரிபார்த்து சாலைக் குழுவுக்கு அனுப்புவார்.", "hi": ". उसके बाद, एक एडमिन आपकी रिपोर्ट जांचेगा और सड़क टीम को भेजेगा।", "es": ". Después, un Admin revisará su reporte y lo enviará al equipo vial.", "de": ". Danach prüft ein Admin Ihren Bericht und sendet ihn ans Straßenteam.", "ja": "。その後、管理者が内容を確認して道路チームへ送信します。" },
  "Only an": { "ta": "ஒரு", "hi": "केवल एक", "es": "Solo un", "de": "Nur ein", "ja": "以下の担当者のみ:" },
  "can accept real reports or decline fake ones here.": { "ta": "மட்டுமே இங்கு உண்மையான புகார்களை ஏற்கவோ அல்லது போலியானவற்றை நிராகரிக்கவோ முடியும்.", "hi": "ही यहां वास्तविक रिपोर्ट स्वीकार या नकली अस्वीकार कर सकते हैं।", "es": "puede aceptar reportes reales o rechazar falsos aquí.", "de": "kann hier echte Berichte annehmen oder gefälschte ablehnen.", "ja": "のみがここで正当な報告の承認または虚偽報告の却下を行えます。" },
  "How satisfied are you with the fix done on Main Road, 7th Cross?": { "ta": "பிரதான சாலை, 7வது குறுக்குத் தெருவில் செய்யப்பட்ட பழுதுபார்ப்பில் நீங்கள் எவ்வளவு திருப்தி அடைகிறீர்கள்?", "hi": "मेन रोड, 7वें क्रॉस पर की गई मरम्मत से आप कितने संतुष्ट हैं?", "es": "¿Qué tan satisfecho está con la reparación realizada?", "de": "Wie zufrieden sind Sie mit der Reparatur?", "ja": "修理の仕上がりについてどの程度満足していますか？" },
  "What This Means": { "ta": "இதன் பொருள் என்ன", "hi": "इसका क्या अर्थ है", "es": "Qué significa esto", "de": "Was das bedeutet", "ja": "これが意味すること" },
  "Full Repair Details": { "ta": "முழு பழுதுபார்ப்பு விவரங்கள்", "hi": "पूर्ण मरम्मत विवरण", "es": "Detalles completos de reparación", "de": "Vollständige Reparaturdetails", "ja": "修理詳細" },
  "The AI result is only a suggestion. A": { "ta": "AI முடிவு ஒரு பரிந்துரை மட்டுமே. ஒரு", "hi": "AI परिणाम केवल एक सुझाव है। एक", "es": "El resultado de IA es solo una sugerencia. Un", "de": "Das KI-Ergebnis ist nur ein Vorschlag. Ein", "ja": "AIの判定は目安です。" },
  "real authority officer": { "ta": "உண்மையான அதிகாரி", "hi": "वास्तविक प्राधिकरण अधिकारी", "es": "oficial real de autoridad", "de": "echter Behördenbeamter", "ja": "実際の担当官" },
  "will review your complaint before any action is taken. You'll receive an SMS update at every step.": { "ta": "எந்த நடவடிக்கையும் எடுப்பதற்கு முன் உங்கள் புகாரை ஆய்வு செய்வார். ஒவ்வொரு நிலையிலும் SMS புதுப்பிப்பைப் பெறுவீர்கள்.", "hi": "कोई भी कार्रवाई करने से पहले आपकी शिकायत की समीक्षा करेगा। हर चरण पर आपको SMS अपडेट मिलेगा।", "es": "revisará su queja antes de actuar. Recibirá SMS en cada paso.", "de": "prüft Ihre Beschwerde vor Maßnahmen. Sie erhalten bei jedem Schritt SMS-Updates.", "ja": "が対応前に苦情を確認します。各段階でSMS通知が届きます。" },
  "Why This Priority": { "ta": "ஏன் இந்த முன்னுரிமை", "hi": "यह प्राथमिकता क्यों", "es": "Por qué esta prioridad", "de": "Warum diese Priorität", "ja": "この優先度の理由" },
  "Score calculated by AI Analysis from surface integrity, impact severity, and incident frequency.": { "ta": "மேற்பரப்பு தரம், தாக்க தீவிரம் மற்றும் புகார் எண்ணிக்கையிலிருந்து AI பகுப்பாய்வு மூலம் கணக்கிடப்பட்ட மதிப்பெண்.", "hi": "सतह की स्थिति, प्रभाव की गंभीरता और घटना आवृत्ति से AI विश्लेषण द्वारा गणना किया गया स्कोर।", "es": "Puntaje calculado por IA según estado de la vía, gravedad y frecuencia.", "de": "Durch KI aus Oberflächenzustand, Schwere und Häufigkeit berechnet.", "ja": "路面の状態、影響の深刻度、発生頻度からAI分析で算出されたスコア。" },
  "Authority Dispatch": { "ta": "அதிகாரி அனுப்புதல்", "hi": "प्राधिकरण डिस्पैच", "es": "Despacho de autoridad", "de": "Behörden-Einsatz", "ja": "担当機関への配属" },
  "Live routing matched to your submitted location so you can verify exactly which authority and government department received your report.": { "ta": "உங்கள் இடத்துடன் பொருந்திய நேரலை வழித்தடம்; எந்த அதிகாரி மற்றும் அரசுத் துறை புகாரைப் பெற்றது என்பதைச் சரிபார்க்கலாம்.", "hi": "आपके स्थान से मिलान की गई लाइव रूटिंग ताकि आप देख सकें कि किस अधिकारी और विभाग को रिपोर्ट मिली।", "es": "Enrutamiento en vivo según su ubicación para verificar qué autoridad recibió su reporte.", "de": "Live-Zuweisung nach Standort zur Prüfung der zuständigen Behörde.", "ja": "提出場所に基づくリアルタイム割り当て。どの担当機関・部門が受信したか確認できます。" },
  "Mapped (Awaiting Admin)": { "ta": "இணைக்கப்பட்டது (நிர்வாகி காத்திருப்பு)", "hi": "मैप किया गया (एडमिन प्रतीक्षा)", "es": "Asignado (Esperando Admin)", "de": "Zugeordnet (Wartet auf Admin)", "ja": "割り当て済み（管理者待ち）" },
  "Ticket —": { "ta": "டிக்கெட் —", "hi": "टिकट —", "es": "Ticket —", "de": "Ticket —", "ja": "チケット —" },
  "Municipal Road Engineering Dept": { "ta": "நகராட்சி சாலைப் பொறியியல் துறை", "hi": "नगर निगम सड़क इंजीनियरिंग विभाग", "es": "Depto. Municipal de Ingeniería Vial", "de": "Städtisches Straßenbauamt", "ja": "自治体道路工学部" },
  "Switch to Module 2 (Assigned Reports) or click": { "ta": "பிரிவு 2 (ஒதுக்கப்பட்ட புகார்கள்) என்பதற்கு மாறவும் அல்லது கிளிக் செய்யவும்", "hi": "मॉड्यूल 2 (आवंटित रिपोर्ट्स) पर जाएं या क्लिक करें", "es": "Cambie al Módulo 2 (Reportes asignados) o haga clic en", "de": "Zu Modul 2 (Zugewiesene Berichte) wechseln oder klicken", "ja": "モジュール2（担当報告）に切り替えるかクリック:" },
  "on any assigned complaint above.": { "ta": "மேலே உள்ள எந்த ஒதுக்கப்பட்ட புகாரிலும்.", "hi": "ऊपर किसी भी आवंटित शिकायत पर।", "es": "en cualquier queja asignada arriba.", "de": "auf eine der zugewiesenen Beschwerden oben.", "ja": "上のいずれかの担当苦情で。" },
  "No approved report selected yet.": { "ta": "அனுமதிக்கப்பட்ட புகார் எதுவும் இன்னும் தேர்ந்தெடுக்கப்படவில்லை.", "hi": "अभी तक कोई स्वीकृत रिपोर्ट चयनित नहीं।", "es": "Aún no hay reporte aprobado seleccionado.", "de": "Noch kein genehmigter Bericht ausgewählt.", "ja": "承認済み報告がまだ選択されていません。" },
  "Report received and seen by Authority control desk. Verified as securely logged — field team notified for rapid verification.": { "ta": "புகார் அதிகாரி கட்டுப்பாட்டு மையத்தால் பெறப்பட்டு பார்க்கப்பட்டது. பாதுகாப்பாகப் பதிவு செய்யப்பட்டது — விரைவான சரிபார்ப்புக்கு களக் குழுவுக்கு அறிவிக்கப்பட்டது.", "hi": "प्राधिकरण नियंत्रण डेस्क द्वारा रिपोर्ट प्राप्त और देखी गई। सुरक्षित रूप से दर्ज — त्वरित सत्यापन के लिए फ़ील्ड टीम को सूचित।", "es": "Reporte recibido y visto por la autoridad. Registrado con seguridad; equipo de campo notificado.", "de": "Bericht bei der Leitstelle eingegangen und gesehen. Einsatzteam wurde informiert.", "ja": "担当機関指令室が報告を受領・確認しました。安全に記録され、現場チームへ迅速な確認を通知しました。" },
  "Verify the issue at the site, then confirm repair work or reject if invalid.": { "ta": "இடத்தில் பிரச்சனையைச் சரிபார்த்து, பின்னர் பழுதுபார்ப்பை உறுதிப்படுத்தவும் அல்லது தவறானால் நிராகரிக்கவும்.", "hi": "साइट पर समस्या सत्यापित करें, फिर मरम्मत की पुष्टि करें या अमान्य होने पर अस्वीकार करें।", "es": "Verifique el problema en el sitio y confirme la reparación o rechace si es inválido.", "de": "Prüfen Sie das Problem vor Ort und bestätigen Sie die Reparatur oder lehnen Sie ab.", "ja": "現場で問題を確認し、修理確定または無効時は却下してください。" },
  "Assigned to maintenance crew.": { "ta": "பராமரிப்பு குழுவுக்கு ஒதுக்கப்பட்டது.", "hi": "रखरखाव टीम को सौंपा गया।", "es": "Asignado al equipo de mantenimiento.", "de": "Dem Wartungsteam zugewiesen.", "ja": "保守チームに割り当てられました。" },
  "Issue resolved": { "ta": "பிரச்சனை தீர்க்கப்பட்டது", "hi": "समस्या हल हो गई", "es": "Problema resuelto", "de": "Problem gelöst", "ja": "問題が解決されました" },
  "Resolved & ready for next report.": { "ta": "தீர்க்கப்பட்டது & அடுத்த புகாருக்குத் தயார்.", "hi": "समाधान हुआ और अगली रिपोर्ट के लिए तैयार।", "es": "Resuelto y listo para el siguiente reporte.", "de": "Gelöst & bereit für nächsten Bericht.", "ja": "解決済み・次の報告に対応可能。" },
  "Select focus city for Same City & Neighboring Corridors": { "ta": "அதே நகரம் & அண்டை வழித்தடங்களுக்கான முதன்மை நகரத்தைத் தேர்ந்தெடுக்கவும்", "hi": "उसी शहर और पड़ोसी कॉरिडोर के लिए फ़ोकस शहर चुनें", "es": "Seleccione ciudad enfoque para misma ciudad y corredores", "de": "Fokusstadt für gleiche Stadt & Nachbarkorridore wählen", "ja": "同一都市と隣接回廊の対象都市を選択" },
  "Restricted — Admin Purpose Only": { "ta": "கட்டுப்படுத்தப்பட்டது — நிர்வாகி பயன்பாட்டிற்கு மட்டும்", "hi": "प्रतिबंधित — केवल एडमिन उपयोग", "es": "Restringido — Solo uso Admin", "de": "Beschränkt — Nur für Admin", "ja": "制限付き — 管理者専用" },
  "Field Repair Stage": { "ta": "கள பழுதுபார்ப்பு நிலை", "hi": "फ़ील्ड मरम्मत चरण", "es": "Etapa de reparación en campo", "de": "Reparaturphase vor Ort", "ja": "現場補修段階" },
  "Recorded by signed-in Authority Official": { "ta": "உள்நுழைந்த அதிகாரியால் பதிவு செய்யப்பட்டது", "hi": "साइन-इन अधिकारी द्वारा दर्ज", "es": "Registrado por oficial autenticado", "de": "Erfasst vom angemeldeten Beamten", "ja": "ログイン中の担当官により記録" },
  "Monitor overall app health, receive citizen hazard reports immediately, accept genuine reports to forward to city Authorities, or reject fake reports. Only Admin can access this console.": { "ta": "ஒட்டுமொத்த செயலி நிலையைக் கண்காணிக்கவும், குடிமகன் சாலைப் புகார்களை உடனே பெறவும், உண்மையானவற்றை நகர அதிகாரிகளுக்கு அனுப்பவும் அல்லது போலியானவற்றை நிராகரிக்கவும். நிர்வாகி மட்டுமே இத்தளத்தை அணுக முடியும்.", "hi": "समग्र ऐप स्वास्थ्य की निगरानी करें, नागरिक खतरे की रिपोर्ट तुरंत प्राप्त करें, सही रिपोर्ट अधिकारियों को भेजें या नकली अस्वीकार करें। केवल एडमिन ही इस कंसोल तक पहुंच सकते हैं।", "es": "Supervise la salud de la app, reciba reportes ciudadanos al instante y acepte los reales o rechace falsos. Acceso solo para Admin.", "de": "Überwachen Sie die App, empfangen Sie Bürgermeldungen sofort und leiten Sie echte Berichte weiter. Nur für Admin.", "ja": "アプリ全体の稼働監視、市民からの危険報告の即時受信、正当報告の転送、虚偽報告の却下を行います。管理者のみアクセス可能です。" },
  "intakes": { "ta": "வரவுகள்", "hi": "प्राप्त रिपोर्ट", "es": "ingresos", "de": "Eingänge", "ja": "受付件数" },
  "to send genuine reports to the city road office, or": { "ta": "உண்மையான புகார்களை நகர சாலை அலுவலகத்திற்கு அனுப்ப, அல்லது", "hi": "सही रिपोर्ट शहर के सड़क कार्यालय को भेजने के लिए, या", "es": "para enviar reportes reales a la oficina vial, o", "de": "um echte Berichte ans Straßenamt zu senden, oder", "ja": "正当な報告を道路窓口へ送信する、または" },
  "to block fake ones.": { "ta": "போலியானவற்றைத் தடுக்க.", "hi": "नकली रिपोर्ट ब्लॉक करने के लिए।", "es": "para bloquear los falsos.", "de": "um gefälschte zu blockieren.", "ja": "虚偽報告をブロックするため。" },
  "Road Office / Authority": { "ta": "சாலை அலுவலகம் / அதிகாரி", "hi": "सड़क कार्यालय / प्राधिकरण", "es": "Oficina vial / Autoridad", "de": "Straßenamt / Behörde", "ja": "道路窓口・管轄機関" },
  "Greater Chennai Traffic Police": { "ta": "பெருநகர சென்னை போக்குவரத்து காவல்துறை", "hi": "ग्रेटर चेन्नई यातायात पुलिस", "es": "Policía de Tráfico de Gran Chennai", "de": "Verkehrspolizei Groß-Chennai", "ja": "グレーター・チェンナイ交通警察" },
  "Erode Traffic Police & Roads Division": { "ta": "ஈரோடு போக்குவரத்து காவல்துறை & சாலைப் பிரிவு", "hi": "इरोड यातायात पुलिस और सड़क प्रभाग", "es": "Policía de Tráfico y Vías de Erode", "de": "Verkehrspolizei & Straßenamt Erode", "ja": "イーロードゥ交通警察・道路部門" },
  "Government / Municipal Road Authority": { "ta": "அரசு / நகராட்சி சாலை ஆணையம்", "hi": "सरकारी / नगर निगम सड़क प्राधिकरण", "es": "Autoridad Vial Gubernamental / Municipal", "de": "Staatliche / Städtische Straßenbehörde", "ja": "政府・自治体道路機関" },
  "Coimbatore Traffic Police & Roads": { "ta": "கோயம்புத்தூர் போக்குவரத்து காவல்துறை & சாலைகள்", "hi": "कोयंबटूर यातायात पुलिस और सड़कें", "es": "Policía de Tráfico y Vías de Coimbatore", "de": "Verkehrspolizei & Straßen Coimbatore", "ja": "コインバトール交通警察・道路局" },
  "Acknowledge Alert": { "ta": "எச்சரிக்கையை உறுதி செய்", "hi": "अलर्ट की पुष्टि करें", "es": "Confirmar alerta", "de": "Meldung bestätigen", "ja": "通知を確認" },
  "Admin Gate Active": { "ta": "நிர்வாக தடுப்பு செயலில்", "hi": "एडमिन गेट सक्रिय", "es": "Filtro Admin activo", "de": "Admin-Prüfsperre aktiv", "ja": "管理者ゲート有効" },
  "Apply to Transfer": { "ta": "மாற்றுவதற்கு விண்ணப்பி", "hi": "स्थानांतरण के लिए आवेदन करें", "es": "Solicitar transferencia", "de": "Weiterleitung beantragen", "ja": "転送を申請" },
  "Authority: Verify area or city first": { "ta": "அதிகாரி: முதலில் பகுதி அல்லது நகரத்தைச் சரிபார்க்கவும்", "hi": "प्राधिकरण: पहले क्षेत्र या शहर सत्यापित करें", "es": "Autoridad: verifique primero área o ciudad", "de": "Behörde: Zuerst Gebiet oder Stadt prüfen", "ja": "管轄機関: 先に地域または都市を確認してください" },
  "Blocked from forwarding to authorities.": { "ta": "அதிகாரிகளுக்கு அனுப்புவதிலிருந்து தடுக்கப்பட்டது.", "hi": "अधिकारियों को अग्रेषित करने से रोका गया।", "es": "Bloqueado para reenvío a autoridades.", "de": "Von Weiterleitung an Behörden gesperrt.", "ja": "管轄機関への転送がブロックされました。" },
  "Client ID": { "ta": "கிளையன்ட் ID", "hi": "क्लाइंट ID", "es": "ID de cliente", "de": "Client-ID", "ja": "クライアントID" },
  "Client Secret": { "ta": "கிளையன்ட் ரகசியம்", "hi": "क्लाइंट सीक्रेट", "es": "Secreto de cliente", "de": "Client-Secret", "ja": "クライアントシークレット" },
  "Incorrect code. Please enter the temporary OTP shown above.": { "ta": "தவறான குறியீடு. மேலே காட்டப்பட்டுள்ள தற்காலிக OTP-ஐ உள்ளிடவும்.", "hi": "गलत कोड। कृपया ऊपर दिखाया गया अस्थायी OTP दर्ज करें।", "es": "Código incorrecto. Ingrese el OTP temporal mostrado arriba.", "de": "Falscher Code. Bitte obiges temporäres OTP eingeben.", "ja": "コードが正しくありません。上に表示された一時OTPを入力してください。" },
  "Info Requested": { "ta": "தகவல் கோரப்பட்டது", "hi": "जानकारी मांगी गई", "es": "Info solicitada", "de": "Info angefordert", "ja": "追加情報依頼" },
  "No accepted reports matching this place/city filter yet.": { "ta": "இந்த இடம்/நகர வடிகட்டிக்குப் பொருந்தும் ஏற்கப்பட்ட புகார்கள் இன்னும் இல்லை.", "hi": "इस स्थान/शहर फ़िल्टर से मेल खाने वाली कोई स्वीकृत रिपोर्ट अभी तक नहीं है।", "es": "Aún no hay reportes aceptados para este lugar o ciudad.", "de": "Noch keine akzeptierten Berichte für diesen Ort.", "ja": "この地域・都市条件に一致する承認済み報告はまだありません。" },
  "No authority profile matched this city filter.": { "ta": "இந்த நகர வடிகட்டிக்கு எந்த அதிகாரி சுயவிவரமும் பொருந்தவில்லை.", "hi": "इस शहर फ़िल्टर से कोई अधिकारी प्रोफ़ाइल मेल नहीं खाई।", "es": "Ningún perfil de autoridad coincide con esta ciudad.", "de": "Kein Behördenprofil passt zu dieser Stadt.", "ja": "この都市条件に一致する担当者プロフィールがありません。" },
  "No citizen complaints routed to": { "ta": "இதற்கு குடிமகன் புகார்கள் அனுப்பப்படவில்லை:", "hi": "यहां कोई नागरिक शिकायत नहीं भेजी गई:", "es": "No hay quejas ciudadanas asignadas a", "de": "Keine Bürgerbeschwerden zugewiesen an", "ja": "以下に割り当てられた苦情はありません:" },
  "No matching authorities found in directory.": { "ta": "அட்டவணையில் பொருந்தும் அதிகாரிகள் இல்லை.", "hi": "निर्देशिका में कोई मिलान करने वाले अधिकारी नहीं मिले।", "es": "No se encontraron autoridades coincidentes.", "de": "Keine passenden Behörden im Verzeichnis.", "ja": "一覧に一致する機関が見つかりません。" },
  "No matching reports for this Authority/Department filter yet.": { "ta": "இந்த அதிகாரி/துறை வடிகட்டிக்குப் பொருந்தும் புகார்கள் இன்னும் இல்லை.", "hi": "इस प्राधिकरण/विभाग फ़िल्टर के लिए अभी कोई मिलान रिपोर्ट नहीं।", "es": "Aún no hay reportes para este filtro de autoridad.", "de": "Noch keine Berichte für diese Behörde.", "ja": "この機関・部門条件に一致する報告はまだありません。" },
  "No matching user reports found.": { "ta": "பொருந்தும் பயனர் புகார்கள் இல்லை.", "hi": "कोई मिलान उपयोगकर्ता रिपोर्ट नहीं मिली।", "es": "No se encontraron reportes de usuario.", "de": "Keine passenden Nutzerberichte gefunden.", "ja": "一致するユーザー報告が見つかりません。" },
  "No notifications from Admin yet.": { "ta": "நிர்வாகியிடமிருந்து இதுவரை அறிவிப்புகள் இல்லை.", "hi": "एडमिन से अभी तक कोई सूचना नहीं।", "es": "Aún no hay notificaciones del Admin.", "de": "Noch keine Meldungen vom Admin.", "ja": "管理者からの通知はまだありません。" },
  "No pending reports available. Completed and rejected reports are not shown here.": { "ta": "நிலுவையில் உள்ள புகார்கள் இல்லை. முடிந்த மற்றும் நிராகரிக்கப்பட்ட புகார்கள் இங்கு காட்டப்படாது.", "hi": "कोई लंबित रिपोर्ट उपलब्ध नहीं। पूर्ण और अस्वीकृत रिपोर्ट यहां नहीं दिखाई जातीं।", "es": "Sin reportes pendientes. Los completados y rechazados no se muestran aquí.", "de": "Keine offenen Berichte. Abgeschlossene und abgelehnte werden hier ausgeblendet.", "ja": "保留中の報告はありません。完了・却下済みは表示されません。" },
  "No reports filed yet. Click": { "ta": "இதுவரை புகார்கள் பதிவு செய்யப்படவில்லை. கிளிக் செய்யவும்", "hi": "अभी तक कोई रिपोर्ट दर्ज नहीं। क्लिक करें", "es": "Aún no hay reportes registrados. Haga clic en", "de": "Noch keine Berichte gemeldet. Klicken Sie auf", "ja": "まだ報告が登録されていません。クリック:" },
  "Please paste a friend Sync Link (admin.html?import_report=...) or sync code.": { "ta": "ஒத்திசைவு இணைப்பு (admin.html?import_report=...) அல்லது குறியீட்டை ஒட்டவும்.", "hi": "कृपया सिंक लिंक (admin.html?import_report=...) या सिंक कोड पेस्ट करें।", "es": "Pegue un enlace de sincronización (admin.html?import_report=...) o código.", "de": "Bitte Sync-Link (admin.html?import_report=...) oder Code einfügen.", "ja": "同期リンク (admin.html?import_report=...) またはコードを貼り付けてください。" },
  "Please state the reason why the problem is not completed yet before saving.": { "ta": "சேமிப்பதற்கு முன் பிரச்சனை ஏன் இன்னும் முடியவில்லை என்பதற்கான காரணத்தைக் குறிப்பிடவும்.", "hi": "सहेजने से पहले कृपया बताएं कि समस्या अभी तक पूरी क्यों नहीं हुई।", "es": "Indique el motivo de no finalización antes de guardar.", "de": "Bitte Grund für Nichtabschluss vor dem Speichern angeben.", "ja": "保存する前に未完了の理由を入力してください。" },
  "Review road issue reports and report-related details submitted by citizens.": { "ta": "குடிமக்கள் சமர்ப்பித்த சாலைப் புகார்கள் & தொடர்புடைய விவரங்களை ஆய்வு செய்யவும்.", "hi": "नागरिकों द्वारा सबमिट सड़क समस्या रिपोर्ट और विवरण की समीक्षा करें।", "es": "Revise los reportes viales y detalles enviados por ciudadanos.", "de": "Prüfen Sie von Bürgern eingereichte Straßenberichte.", "ja": "市民から提出された道路問題報告と詳細を確認します。" },
  "Road Hazard": { "ta": "சாலை ஆபத்து", "hi": "सड़क खतरा", "es": "Peligro vial", "de": "Straßengefahr", "ja": "道路危険" },
  "Select Spot": { "ta": "இடத்தைத் தேர்ந்தெடு", "hi": "स्थान चुनें", "es": "Seleccionar punto", "de": "Punkt wählen", "ja": "地点を選択" },
  "This report is resolved & closed. You can now proceed for further reports.": { "ta": "இந்தப் புகார் தீர்க்கப்பட்டு மூடப்பட்டது. இப்போது அடுத்த புகார்களுக்குச் செல்லலாம்.", "hi": "यह रिपोर्ट हल और बंद हो गई है। अब आप आगे की रिपोर्ट पर जा सकते हैं।", "es": "Este reporte está resuelto y cerrado. Puede continuar.", "de": "Dieser Bericht ist gelöst & geschlossen. Sie können fortfahren.", "ja": "この報告は解決・クローズされました。次の報告へ進めます。" },
  "Verification Status": { "ta": "சரிபார்ப்பு நிலை", "hi": "सत्यापन स्थिति", "es": "Estado de verificación", "de": "Prüfstatus", "ja": "確認状況" },
  "You can view preliminary submission details in AI Analysis and Road DNA below.": { "ta": "கீழே உள்ள AI பகுப்பாய்வு மற்றும் சாலை DNA-வில் ஆரம்ப புகார் விவரங்களைக் காணலாம்.", "hi": "आप नीचे AI विश्लेषण और रोड DNA में प्रारंभिक सबमिशन विवरण देख सकते हैं।", "es": "Puede ver detalles preliminares en Análisis IA y Road DNA abajo.", "de": "Vorläufige Details sehen Sie unten in KI-Analyse und Road DNA.", "ja": "下のAI分析および道路DNAで提出初期詳細を確認できます。" },
  "You may proceed to": { "ta": "நீங்கள் இதற்குச் செல்லலாம்:", "hi": "आप आगे जा सकते हैं:", "es": "Puede continuar a", "de": "Sie können fortfahren zu", "ja": "次へ進むことができます:" },
  "below while updates sync automatically every 8 seconds.": { "ta": "புதுப்பிப்புகள் ஒவ்வொரு 8 வினாடிகளுக்கும் தானாக ஒத்திசைக்கப்படும்.", "hi": "जबकि अपडेट हर 8 सेकंड में स्वतः सिंक होते हैं।", "es": "abajo mientras se sincroniza cada 8 segundos.", "de": "unten, während Updates alle 8 Sekunden synchronisieren.", "ja": "（8秒ごとに自動同期されます）。" },
  "for verification.": { "ta": "சரிபார்ப்புக்காக.", "hi": "सत्यापन के लिए।", "es": "para verificación.", "de": "zur Prüfung.", "ja": "確認のため。" },
  "once now for a fresh session.": { "ta": "புதிய அமர்வுக்கு இப்போது ஒருமுறை.", "hi": "नए सत्र के लिए अभी एक बार।", "es": "una vez ahora para nueva sesión.", "de": "einmal für eine neue Sitzung.", "ja": "新しいセッションのため一度実行してください。" },
  "to Redirect URLs.": { "ta": "Redirect URLs-க்கு.", "hi": "Redirect URLs में।", "es": "a las URLs de redirección.", "de": "zu Redirect-URLs.", "ja": "リダイレクトURLに追加。" },
  "to submit your first real report and track Authority verification & resolution here.": { "ta": "உங்கள் முதல் உண்மையான புகாரைச் சமர்ப்பித்து அதிகாரி சரிபார்ப்பு & தீர்வை இங்கு கண்காணிக்கவும்.", "hi": "अपनी पहली वास्तविक रिपोर्ट सबमिट करें और यहां प्राधिकरण सत्यापन व समाधान ट्रैक करें।", "es": "para enviar su primer reporte real y seguir su verificación aquí.", "de": "um Ihren ersten Bericht einzureichen und hier zu verfolgen.", "ja": "最初の報告を提出し、ここで機関確認と解決状況を追跡してください。" },
  "yet. Real complaints submitted and approved by Admin will appear here.": { "ta": "இன்னும் இல்லை. நிர்வாகியால் அனுமதிக்கப்பட்ட உண்மையான புகார்கள் இங்கு தோன்றும்.", "hi": "अभी नहीं। एडमिन द्वारा स्वीकृत वास्तविक शिकायतें यहां दिखेंगी।", "es": "todavía. Las quejas reales aprobadas aparecerán aquí.", "de": "noch nicht. Genehmigte Beschwerden erscheinen hier.", "ja": "まだありません。管理者承認済みの報告がここに表示されます。" },
  "yet. Use temporary OTP:": { "ta": "இன்னும் இல்லை. தற்காலிக OTP-ஐப் பயன்படுத்தவும்:", "hi": "अभी नहीं। अस्थायी OTP उपयोग करें:", "es": "todavía. Use el OTP temporal:", "de": "noch nicht. Temporäres OTP nutzen:", "ja": "まだありません。一時OTPを使用:" },
  "• Area:": { "ta": "• பகுதி:", "hi": "• क्षेत्र:", "es": "• Zona:", "de": "• Gebiet:", "ja": "• エリア:" },
  "Ward 24, East Zone, Coimbatore": { "ta": "வார்டு 24, கிழக்கு மண்டலம், கோயம்புத்தூர்", "hi": "वार्ड 24, पूर्व क्षेत्र, कोयंबटूर", "es": "Distrito 24, Zona Este, Coimbatore", "de": "Bezirk 24, Ostzone, Coimbatore", "ja": "コインバトール東地区 第24区" },
  "Citizen ID #CIV-00000": { "ta": "குடிமகன் ID #CIV-00000", "hi": "नागरिक ID #CIV-00000", "es": "ID Ciudadano #CIV-00000", "de": "Bürger-ID #CIV-00000", "ja": "市民ID #CIV-00000" },
  "Paste the": { "ta": "இதை ஒட்டவும்:", "hi": "पेस्ट करें:", "es": "Pegue el", "de": "Einfügen:", "ja": "貼り付け:" },
  "above": { "ta": "மேலே", "hi": "ऊपर", "es": "arriba", "de": "oben", "ja": "上" },
  "below": { "ta": "கீழே", "hi": "नीचे", "es": "abajo", "de": "unten", "ja": "下" },
  "Greater": { "ta": "பெருநகர", "hi": "ग्रेटर", "es": "Gran", "de": "Groß-", "ja": "グレーター" },
  "Works": { "ta": "பணிகள்", "hi": "कार्य", "es": "Obras", "de": "Bauwesen", "ja": "土木" },
  "Public": { "ta": "பொது", "hi": "सार्वजनिक", "es": "Público", "de": "Öffentlich", "ja": "公共" },
  "Transport": { "ta": "போக்குவரத்து", "hi": "परिवहन", "es": "Transporte", "de": "Verkehr", "ja": "交通" },
  "City": { "ta": "நகரம்", "hi": "शहर", "es": "Ciudad", "de": "Stadt", "ja": "市" },
  "Road": { "ta": "சாலை", "hi": "सड़क", "es": "Vía", "de": "Straße", "ja": "道路" },
  "Ward": { "ta": "வார்டு", "hi": "वार्ड", "es": "Distrito", "de": "Bezirk", "ja": "区" },
  "Share with private companies or contacts:": { "ta": "தனியார் நிறுவனங்கள் அல்லது தொடர்புகளுடன் பகிரவும்:", "hi": "निजी कंपनियों या संपर्कों के साथ साझा करें:", "es": "Compartir con empresas privadas o contactos:", "de": "Mit privaten Firmen oder Kontakten teilen:", "ja": "民間企業や連絡先と共有する：" },
  "Download Summary": { "ta": "சுருக்கத்தைப் பதிவிறக்கவும்", "hi": "सारांश डाउनलोड करें", "es": "Descargar Resumen", "de": "Zusammenfassung herunterladen", "ja": "概要をダウンロード" },
  "Extract & Download Full Report Summary": { "ta": "முழுப் புகார் சுருக்கத்தையும் பிரித்தெடுத்துப் பதிவிறக்கவும்", "hi": "पूरी रिपोर्ट का सारांश निकालें और डाउनलोड करें", "es": "Extraer y Descargar Resumen Completo", "de": "Vollständige Zusammenfassung herunterladen", "ja": "完全な報告概要を抽出・ダウンロード" },
  "Save a clear detailed file to your Downloads to share with private companies, institutions, or personal contacts.": { "ta": "தனியார் நிறுவனங்கள், கல்வி/பிற நிறுவனங்கள் அல்லது தனிப்பட்ட தொடர்புகளுடன் பகிர தெளிவான முழு விவரக் கோப்பை உங்கள் பதிவிறக்கங்களில் சேமிக்கவும்.", "hi": "निजी कंपनियों, संस्थानों या व्यक्तिगत संपर्कों से साझा करने के लिए अपने डाउनलोड्स में स्पष्ट विस्तृत फ़ाइल सहेजें।", "es": "Guarde un archivo detallado claro en sus Descargas para compartir con empresas privadas, instituciones o contactos.", "de": "Speichern Sie eine klare Detaildatei in Ihren Downloads, um sie mit privaten Firmen oder Kontakten zu teilen.", "ja": "民間企業、団体、または個人の連絡先と共有するために、わかりやすい詳細ファイルをダウンロードに保存します。" },
  "Copy Summary": { "ta": "சுருக்கத்தை நகலெடு", "hi": "सारांश कॉपी करें", "es": "Copiar Resumen", "de": "Zusammenfassung kopieren", "ja": "概要をコピー" },
  "Download or Share Complete Report Summary": { "ta": "முழுப் புகார் சுருக்கத்தைப் பதிவிறக்கவும் அல்லது பகிரவும்", "hi": "पूरी रिपोर्ट सारांश डाउनलोड या साझा करें", "es": "Descargar o Compartir Resumen Completo", "de": "Vollständigen Bericht herunterladen oder teilen", "ja": "報告概要をダウンロードまたは共有" },
  "Save a complete, simple-word report file to your Downloads to send to private companies, institutions, or contacts—even without submitting to public authorities.": { "ta": "பொது அதிகாரிகளுக்குச் சமர்ப்பிக்காமலேயே தனியார் நிறுவனங்கள், அமைப்புகள் அல்லது தொடர்புகளுக்கு அனுப்ப எளிய சொற்களிலான முழுப் புகார் கோப்பைப் பதிவிறக்கவும்.", "hi": "सरकारी अधिकारियों को सबमिट किए बिना भी निजी कंपनियों, संस्थानों या संपर्कों को भेजने के लिए सरल शब्दों में पूरी रिपोर्ट फ़ाइल डाउनलोड करें।", "es": "Guarde un archivo de reporte completo en palabras simples en sus Descargas para enviarlo a empresas privadas o contactos, incluso sin enviarlo a autoridades.", "de": "Speichern Sie eine leicht verständliche Berichtsdatei in Ihren Downloads für private Firmen oder Kontakte – auch ohne Behördenmeldung.", "ja": "公的機関へ提出しなくても、民間企業や団体、連絡先へ送れる平易な完全報告ファイルをダウンロードに保存します。" },
  "Downloaded!": { "ta": "பதிவிறக்கப்பட்டது!", "hi": "डाउनलोड हो गया!", "es": "¡Descargado!", "de": "Heruntergeladen!", "ja": "ダウンロード完了！" },
  "Copied!": { "ta": "நகலெடுக்கப்பட்டது!", "hi": "कॉपी हो गया!", "es": "¡Copiado!", "de": "Kopiert!", "ja": "コピー完了！" },
  "View Summary": { "ta": "சுருக்கத்தைப் பார்", "hi": "सारांश देखें", "es": "Ver Resumen", "de": "Zusammenfassung ansehen", "ja": "概要を見る" },
  "Download PDF": { "ta": "PDF பதிவிறக்கவும்", "hi": "PDF डाउनलोड करें", "es": "Descargar PDF", "de": "PDF herunterladen", "ja": "PDFをダウンロード" },
  "Creating PDF...": { "ta": "PDF உருவாக்கப்படுகிறது...", "hi": "PDF बन रहा है...", "es": "Creando PDF...", "de": "PDF wird erstellt...", "ja": "PDFを作成中..." },
  "PDF Downloaded!": { "ta": "PDF பதிவிறக்கப்பட்டது!", "hi": "PDF डाउनलोड हो गया!", "es": "¡PDF Descargado!", "de": "PDF heruntergeladen!", "ja": "PDFをダウンロードしました！" },
  "Download Web Card (.html)": { "ta": "வலை அட்டை (.html) பதிவிறக்கு", "hi": "वेब कार्ड (.html) डाउनलोड करें", "es": "Descargar Tarjeta Web (.html)", "de": "Web-Karte (.html) herunterladen", "ja": "Webカード (.html) をダウンロード" },
  "HTML Downloaded!": { "ta": "HTML பதிவிறக்கப்பட்டது!", "hi": "HTML डाउनलोड हो गया!", "es": "¡HTML Descargado!", "de": "HTML heruntergeladen!", "ja": "HTMLをダウンロードしました！" },
  "Extract, View & Download Report Summary": { "ta": "புகார் சுருக்கத்தைப் பார்க்கவும் & பதிவிறக்கவும்", "hi": "रिपोर्ट सारांश देखें और डाउनलोड करें", "es": "Ver y Descargar Resumen del Reporte", "de": "Berichtszusammenfassung ansehen & herunterladen", "ja": "報告概要の表示・ダウンロード" },
  "Preview the styled summary card or download it as a formatted PDF / Web Card to share with private companies, institutions, or personal contacts.": { "ta": "வடிவமைக்கப்பட்ட சுருக்க அட்டையைப் பார்க்கவும் அல்லது தனியார் நிறுவனங்கள், அமைப்புகள் அல்லது தொடர்புகளுடன் பகிர PDF / Web Card ஆகப் பதிவிறக்கவும்.", "hi": "स्टाइल किए गए सारांश कार्ड को देखें या निजी कंपनियों, संस्थानों या संपर्कों से साझा करने के लिए PDF / वेब कार्ड के रूप में डाउनलोड करें।", "es": "Vea la tarjeta de resumen o descárguela como PDF / Tarjeta Web con estilo para compartir con empresas privadas o contactos.", "de": "Sehen Sie sich die formatierte Zusammenfassung an oder laden Sie sie als PDF / Web-Karte für private Firmen oder Kontakte herunter.", "ja": "整形された概要カードを確認するか、民間企業や団体、連絡先と共有するためにPDFまたはWebカードとしてダウンロードします。" },
  "View or Download Styled Report Summary": { "ta": "அழகிய புகார் சுருக்கத்தைப் பார் அல்லது பதிவிறக்கு", "hi": "स्टाइल्ड रिपोर्ट सारांश देखें या डाउनलोड करें", "es": "Ver o Descargar Resumen de Reporte", "de": "Gestalteten Bericht ansehen oder herunterladen", "ja": "整形済み報告概要の表示・ダウンロード" },
  "Preview the full formatted summary card or download as a styled PDF / Web Card to share with private companies, institutions, or contacts—even without submitting to public authorities.": { "ta": "பொது அதிகாரிகளுக்குச் சமர்ப்பிக்காமலேயே தனியார் நிறுவனங்கள், அமைப்புகள் அல்லது தொடர்புகளுடன் பகிர முழு சுருக்க அட்டையைப் பார்க்கவும் அல்லது PDF / Web Card ஆகப் பதிவிறக்கவும்.", "hi": "सरकारी अधिकारियों को सबमिट किए बिना भी निजी कंपनियों, संस्थानों या संपर्कों से साझा करने के लिए पूरा सारांश कार्ड देखें या स्टाइल्ड PDF / वेब कार्ड डाउनलोड करें।", "es": "Vea la tarjeta de resumen completa o descárguela como PDF / Tarjeta Web para compartir con empresas privadas o contactos, sin enviarla a autoridades.", "de": "Sehen Sie sich die vollständige Übersichtskarte an oder laden Sie sie als PDF / Web-Karte für private Firmen oder Kontakte herunter – auch ohne Behördenmeldung.", "ja": "公的機関へ提出しなくても、民間企業や団体、連絡先と共有できる概要カードを確認するか、PDF／Webカードとしてダウンロードします。" },
  "Report Summary Preview": { "ta": "புகார் சுருக்க முன்னோட்டம்", "hi": "रिपोर्ट सारांश पूर्वावलोकन", "es": "Vista Previa del Resumen", "de": "Berichtsvorschau", "ja": "報告概要プレビュー" },
  "Review all details below, then download as an attractive PDF or HTML card to share with private companies, institutions, or contacts.": { "ta": "கீழுள்ள அனைத்து விவரங்களையும் சரிபார்த்து, தனியார் நிறுவனங்கள், அமைப்புகள் அல்லது தொடர்புகளுடன் பகிர PDF அல்லது HTML அட்டையாகப் பதிவிறக்கவும்.", "hi": "नीचे सभी विवरण जांचें और निजी कंपनियों, संस्थानों या संपर्कों से साझा करने के लिए आकर्षक PDF या HTML कार्ड के रूप में डाउनलोड करें।", "es": "Revise todos los detalles abajo y descargue un PDF atractivo o tarjeta HTML para compartir con empresas privadas o contactos.", "de": "Prüfen Sie alle Details unten und laden Sie sie als ansprechendes PDF oder HTML-Karte für private Firmen oder Kontakte herunter.", "ja": "以下の詳細を確認し、民間企業・団体・連絡先と共有するために見やすいPDFまたはHTMLカードとしてダウンロードしてください。" },
  "Open Exact Pin on Google Maps": { "ta": "Google Maps-ல் சரியான இடத்தைத் திற", "hi": "Google Maps पर सटीक स्थान खोलें", "es": "Abrir Ubicación Exacta en Google Maps", "de": "Genauen Standort auf Google Maps öffnen", "ja": "Googleマップで正確な場所を開く" },
  "Copy Text": { "ta": "உரையை நகலெடு", "hi": "टेक्स्ट कॉपी करें", "es": "Copiar Texto", "de": "Text kopieren", "ja": "テキストをコピー" },
  "View Updated Citizen Tracking (My Reports)": { "ta": "புதுப்பிக்கப்பட்ட குடிமகன் கண்காணிப்பைப் பார் (என் புகார்கள்)", "hi": "अपडेट की गई नागरिक ट्रैकिंग देखें (मेरी रिपोर्ट)", "es": "Ver Seguimiento Ciudadano Actualizado (Mis Reportes)", "de": "Aktualisierte Bürgerverfolgung ansehen (Meine Berichte)", "ja": "更新された市民追跡を見る（マイ報告）" },
  "Enter your phone number or email ID, or sign in with Google to continue.": { "ta": "தொடர உங்கள் தொலைபேசி எண் அல்லது மின்னஞ்சல் ID-ஐ உள்ளிடவும், அல்லது Google மூலம் உள்நுழையவும்.", "hi": "जारी रखने के लिए अपना फ़ोन नंबर या ईमेल ID दर्ज करें, या Google से साइन इन करें।", "es": "Ingrese su número de teléfono o correo electrónico, o inicie sesión con Google para continuar.", "de": "Geben Sie Ihre Telefonnummer oder E-Mail-Adresse ein oder melden Sie sich mit Google an.", "ja": "続行するには電話番号またはメールアドレスを入力するか、Googleでサインインしてください。" },
  "Phone Number or Email ID": { "ta": "தொலைபேசி எண் அல்லது மின்னஞ்சல் ID", "hi": "फ़ोन नंबर या ईमेल ID", "es": "Número de Teléfono o Correo", "de": "Telefonnummer oder E-Mail-ID", "ja": "電話番号またはメールアドレス" },
  "Please enter a valid 10-digit phone number or email address": { "ta": "சரியான 10 இலக்க தொலைபேசி எண் அல்லது மின்னஞ்சல் முகவரியை உள்ளிடவும்", "hi": "कृपया वैध 10-अंकीय फ़ोन नंबर या ईमेल पता दर्ज करें", "es": "Por favor ingrese un número de 10 dígitos o correo válido", "de": "Bitte geben Sie eine gültige 10-stellige Telefonnummer oder E-Mail-Adresse ein", "ja": "有効な10桁の電話番号またはメールアドレスを入力してください" },
  "How satisfied are you with the completed road repair?": { "ta": "முடிக்கப்பட்ட சாலை பழுதுபார்த்தல் பணியில் நீங்கள் எவ்வளவு திருப்தியடைகிறீர்கள்?", "hi": "पूर्ण हुए सड़क सुधार कार्य से आप कितने संतुष्ट हैं?", "es": "¿Qué tan satisfecho está con la reparación vial completada?", "de": "Wie zufrieden sind Sie mit der abgeschlossenen Straßenreparatur?", "ja": "完了した道路修理にどの程度ご満足ですか？" },
  "Report Reference": { "ta": "புகார் குறிப்பு எண்", "hi": "रिपोर्ट संदर्भ संख्या", "es": "Referencia del Reporte", "de": "Berichtsreferenz", "ja": "報告参照番号" },
  "Verified City / Area": { "ta": "சரிபார்க்கப்பட்ட நகரம் / பகுதி", "hi": "सत्यापित शहर / क्षेत्र", "es": "Ciudad / Área Verificada", "de": "Geprüfte Stadt / Region", "ja": "確認済み都市・エリア" },
  "AI Detection Confidence": { "ta": "AI கண்டறிதல் நம்பகத்தன்மை", "hi": "AI पहचान विश्वास स्तर", "es": "Confianza de Detección IA", "de": "KI-Erkennungsgenauigkeit", "ja": "AI検出信頼度" },
  "Report Time": { "ta": "புகார் நேரம்", "hi": "रिपोर्ट समय", "es": "Hora del Reporte", "de": "Meldezeit", "ja": "報告時刻" },
  "Related Location Reports & Community Verification": { "ta": "தொடர்புடைய இடப் புகார்கள் & பொதுமக்கள் சரிபார்ப்பு", "hi": "संबंधित स्थान रिपोर्ट और सामुदायिक सत्यापन", "es": "Reportes Relacionados y Verificación Ciudadana", "de": "Verwandte Ortsberichte & Bürgerprüfung", "ja": "関連地域の報告と市民確認" },
  "Verify Same Problem Exists at This Location": { "ta": "இந்த இடத்தில் அதே பிரச்சனை உள்ளதை உறுதிப்படுத்துக", "hi": "इस स्थान पर यही समस्या होने की पुष्टि करें", "es": "Verificar que el Mismo Problema Existe Aquí", "de": "Gleiches Problem an diesem Ort bestätigen", "ja": "同じ問題がこの場所にあるか確認" },
  "If you have also seen this issue here, verify below so Admin & Authority receive confirmed multi-citizen proof.": { "ta": "நீங்களும் இந்தப் பிரச்சனையை இங்கு பார்த்திருந்தால் கீழே உறுதிப்படுத்தவும்; நிர்வாகி & அதிகாரிக்கு பல குடிமக்கள் உறுதிப்படுத்தல் அனுப்பப்படும்.", "hi": "यदि आपने भी यह समस्या यहाँ देखी है, तो नीचे सत्यापित करें ताकि एडमिन व प्राधिकरण को पक्का प्रमाण मिले।", "es": "Si también vio este problema aquí, verifíquelo abajo para notificar a Admin y Autoridad.", "de": "Wenn Sie dieses Problem hier auch gesehen haben, bestätigen Sie unten für Admin & Behörde.", "ja": "ここでも同じ問題を見た場合は下から確認してください。管理者と機関に複数市民の証拠が自動送信されます。" },
  "Verify Same Problem Exists": { "ta": "அதே பிரச்சனை உள்ளதை உறுதி செய்", "hi": "यही समस्या होने की पुष्टि करें", "es": "Confirmar Mismo Problema", "de": "Gleiches Problem bestätigen", "ja": "同じ問題を確認" },
  "Verified Same Problem Exists": { "ta": "அதே பிரச்சனை உறுதிப்படுத்தப்பட்டது", "hi": "समस्या की पुष्टि हो गई", "es": "Mismo Problema Confirmado", "de": "Problem bestätigt", "ja": "同じ問題を確認済み" },
  "Open Related Record": { "ta": "தொடர்புடைய பதிவைத் திற", "hi": "संबंधित रिकॉर्ड खोलें", "es": "Abrir Registro Relacionado", "de": "Verwandten Bericht öffnen", "ja": "関連記録を開く" },
  "First Logged Report Here": { "ta": "இங்கு பதிவு செய்யப்பட்ட முதல் புகார்", "hi": "यहाँ दर्ज पहली रिपोर्ट", "es": "Primer Reporte Aquí", "de": "Erster Bericht hier", "ja": "この場所の初回報告" },
  "Same Location & Problem": { "ta": "அதே இடம் & பிரச்சனை", "hi": "समान स्थान और समस्या", "es": "Mismo Lugar y Problema", "de": "Gleicher Ort & Problem", "ja": "同じ場所・同じ問題" },
  "Same Location / Nearby": { "ta": "அதே இடம் / அருகில்", "hi": "समान स्थान / पास में", "es": "Mismo Lugar / Cercano", "de": "Gleicher Ort / Nähe", "ja": "同じ場所・周辺" },
  "Similar Road Problem": { "ta": "இதே போன்ற சாலைப் பிரச்சனை", "hi": "समान सड़क समस्या", "es": "Problema Vial Similar", "de": "Ähnliches Straßenproblem", "ja": "類似の道路問題" },
  "Checking Matches...": { "ta": "பொருத்தங்கள் சரிபார்க்கப்படுகின்றன...", "hi": "मिलान जाँचा जा रहा है...", "es": "Buscando coincidencias...", "de": "Prüfe Treffer...", "ja": "一致を確認中..." },
  "Profile QR": { "ta": "சுயவிவர QR", "hi": "प्रोफ़ाइल QR", "es": "QR de Perfil", "de": "Profil-QR", "ja": "プロフィールQR" },
  "Tap to Scan": { "ta": "ஸ்கேன் செய்ய தட்டவும்", "hi": "स्कैन करने के लिए टैप करें", "es": "Tocar para Escanear", "de": "Zum Scannen tippen", "ja": "タップしてスキャン" },
  "Citizen Verification Pass": { "ta": "குடிமகன் சரிபார்ப்பு அட்டை", "hi": "नागरिक सत्यापन पास", "es": "Pase de Verificación Ciudadana", "de": "Bürger-Nachweispass", "ja": "市民確認パス" },
  "Road DNA Verification QR": { "ta": "ரோடு DNA சரிபார்ப்பு QR", "hi": "रोड DNA सत्यापन QR", "es": "QR de Verificación Road DNA", "de": "Road-DNA-Prüf-QR", "ja": "道路DNA確認QR" },
  "Download QR": { "ta": "QR பதிவிறக்கவும்", "hi": "QR डाउनलोड करें", "es": "Descargar QR", "de": "QR herunterladen", "ja": "QRをダウンロード" },
  "Copy Link": { "ta": "இணைப்பை நகலெடு", "hi": "लिंक कॉपी करें", "es": "Copiar Enlace", "de": "Link kopieren", "ja": "リンクをコピー" }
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

// Build fast lookup maps once (supports single-pass case-insensitive longest-match replacement)
(function initCivicDictionaryMaps() {
  window._civicLowerMap = Object.create(null);
  for (const key of Object.keys(CIVIC_DICTIONARY)) {
    const norm = key.replace(/\s+/g, ' ').trim();
    window._civicLowerMap[norm.toLowerCase()] = key;
  }
  window._sortedCivicKeys = Object.keys(CIVIC_DICTIONARY).sort((a, b) => b.length - a.length);
  window._civicRegexCache = Object.create(null);
  window._civicLangRegexCache = Object.create(null);
})();

function getPhraseRegex(key) {
  if (window._civicRegexCache[key]) return window._civicRegexCache[key];
  const escaped = key.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const startBoundary = /^[A-Za-z0-9]/.test(key) ? '\\b' : '';
  const endBoundary = /[A-Za-z0-9]$/.test(key) ? '\\b' : '';
  const rx = new RegExp(startBoundary + escaped + endBoundary, 'gi');
  window._civicRegexCache[key] = rx;
  return rx;
}

function getLanguageMasterRegex(targetLang) {
  if (window._civicLangRegexCache[targetLang]) return window._civicLangRegexCache[targetLang];
  const parts = [];
  const sortedKeys = window._sortedCivicKeys || [];
  for (let i = 0; i < sortedKeys.length; i++) {
    const key = sortedKeys[i];
    if (key.length < 3) continue;
    const translated = CIVIC_DICTIONARY[key] && CIVIC_DICTIONARY[key][targetLang];
    if (!translated) continue;
    const escaped = key.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const startBoundary = /^[A-Za-z0-9]/.test(key) ? '\\b' : '';
    const endBoundary = /[A-Za-z0-9]$/.test(key) ? '\\b' : '';
    parts.push(startBoundary + escaped + endBoundary + '(?!\\.html)');
  }
  const rx = parts.length ? new RegExp(parts.join('|'), 'gi') : null;
  window._civicLangRegexCache[targetLang] = rx;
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

  // 2. Case-insensitive exact match
  const lowerKey = window._civicLowerMap && window._civicLowerMap[normalized.toLowerCase()];
  if (lowerKey && CIVIC_DICTIONARY[lowerKey] && CIVIC_DICTIONARY[lowerKey][targetLang]) {
    return CIVIC_DICTIONARY[lowerKey][targetLang];
  }

  // 3. Single-pass case-insensitive longest-first multi-phrase replacement
  const masterRx = getLanguageMasterRegex(targetLang);
  if (!masterRx) return rawText;
  let modified = false;
  const out = normalized.replace(masterRx, (match) => {
    const k = window._civicLowerMap && window._civicLowerMap[match.replace(/\s+/g, ' ').trim().toLowerCase()];
    const tr = k && CIVIC_DICTIONARY[k] && CIVIC_DICTIONARY[k][targetLang];
    if (tr) {
      modified = true;
      return tr;
    }
    return match;
  });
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
