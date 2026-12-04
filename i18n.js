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
  }
};

/**
 * Public translation helper for ad-hoc strings in components
 */
window.civicTranslate = function(text, targetLang) {
  if (!text) return text;
  if (!targetLang) targetLang = localStorage.getItem('civic_lang') || 'en';
  if (targetLang === 'en') return text;
  const trimmed = text.trim();
  if (CIVIC_DICTIONARY[trimmed] && CIVIC_DICTIONARY[trimmed][targetLang]) {
    return text.replace(trimmed, CIVIC_DICTIONARY[trimmed][targetLang]);
  }
  return text;
};

/**
 * Robust DOM translation engine that preserves pristine values
 * allowing unlimited switching between any of the 6 supported languages
 */
function translateDOM(targetLang) {
  if (!targetLang) targetLang = localStorage.getItem('civic_lang') || 'en';

  // Update document language tag
  document.documentElement.lang = targetLang;

  // Sync all language dropdowns on the page
  document.querySelectorAll('select#lang-select, select#header-lang-select, select.civic-lang-switcher').forEach(sel => {
    if (sel && sel.value !== targetLang) {
      sel.value = targetLang;
    }
  });

  const isEn = (targetLang === 'en');

  // Pre-sort dictionary keys descending by length for clean multi-word phrase replacement
  if (!window._sortedCivicKeys) {
    window._sortedCivicKeys = Object.keys(CIVIC_DICTIONARY).sort((a, b) => b.length - a.length);
  }
  const sortedKeys = window._sortedCivicKeys;

  // Text nodes walker
  const walker = document.createTreeWalker(
    document.body,
    NodeFilter.SHOW_TEXT,
    {
      acceptNode: function(node) {
        const parentTag = node.parentElement ? node.parentElement.tagName.toLowerCase() : '';
        if (parentTag === 'script' || parentTag === 'style' || parentTag === 'noscript' || parentTag === 'option' || parentTag === 'select' || (node.parentElement && node.parentElement.closest && node.parentElement.closest('.civic-lang-switcher, #header-lang-select, #lang-select'))) {
          return NodeFilter.FILTER_REJECT;
        }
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

  textNodes.forEach(node => {
    if (node._fullOrigValue === undefined) {
      node._fullOrigValue = node.nodeValue;
    }
    const fullOrig = node._fullOrigValue;
    const trimmedOrig = fullOrig.trim();

    if (isEn) {
      node.nodeValue = fullOrig;
      return;
    }

    // Direct match on trimmed text
    if (CIVIC_DICTIONARY[trimmedOrig] && CIVIC_DICTIONARY[trimmedOrig][targetLang]) {
      node.nodeValue = fullOrig.replace(trimmedOrig, CIVIC_DICTIONARY[trimmedOrig][targetLang]);
      return;
    }

    // Phrase replacement from pristine original
    let currentVal = fullOrig;
    let modified = false;
    for (const key of sortedKeys) {
      if (key.length >= 3 && currentVal.includes(key) && CIVIC_DICTIONARY[key][targetLang]) {
        currentVal = currentVal.split(key).join(CIVIC_DICTIONARY[key][targetLang]);
        modified = true;
      }
    }
    if (modified) {
      node.nodeValue = currentVal;
    }
  });

  // Translate placeholders on inputs and textareas
  document.querySelectorAll('input[placeholder], textarea[placeholder]').forEach(el => {
    if (el._origPlaceholder === undefined) {
      el._origPlaceholder = el.getAttribute('placeholder') || '';
    }
    const origPlaceholder = el._origPlaceholder.trim();
    if (isEn) {
      el.setAttribute('placeholder', el._origPlaceholder);
    } else if (CIVIC_DICTIONARY[origPlaceholder] && CIVIC_DICTIONARY[origPlaceholder][targetLang]) {
      el.setAttribute('placeholder', CIVIC_DICTIONARY[origPlaceholder][targetLang]);
    } else {
      let phVal = el._origPlaceholder;
      for (const key of sortedKeys) {
        if (key.length >= 3 && phVal.includes(key) && CIVIC_DICTIONARY[key][targetLang]) {
          phVal = phVal.split(key).join(CIVIC_DICTIONARY[key][targetLang]);
        }
      }
      el.setAttribute('placeholder', phVal);
    }
  });

  // Translate title and aria-label attributes
  document.querySelectorAll('[title]').forEach(el => {
    if (el._origTitle === undefined) {
      el._origTitle = el.getAttribute('title') || '';
    }
    const origTitle = el._origTitle.trim();
    if (isEn) {
      el.setAttribute('title', el._origTitle);
    } else if (CIVIC_DICTIONARY[origTitle] && CIVIC_DICTIONARY[origTitle][targetLang]) {
      el.setAttribute('title', CIVIC_DICTIONARY[origTitle][targetLang]);
    }
  });
}

/**
 * Public language switcher function called whenever user picks a language
 */
window.setCivicLanguage = function(langCode) {
  if (!langCode) return;
  localStorage.setItem('civic_lang', langCode);
  translateDOM(langCode);

  // Dispatch custom event for pages with specialized reactive dynamic UI
  window.dispatchEvent(new CustomEvent('civicLanguageChanged', { detail: { lang: langCode } }));
};

// Auto-run on DOM ready
document.addEventListener('DOMContentLoaded', () => {
  const savedLang = localStorage.getItem('civic_lang') || 'en';
  translateDOM(savedLang);
});
