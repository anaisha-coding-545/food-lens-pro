export const APP_LANGUAGES = [
  { id: 'en', name: 'English', locale: 'en-US' },
  { id: 'fr', name: 'Français', locale: 'fr-FR' },
  { id: 'de', name: 'Deutsch', locale: 'de-DE' },
  { id: 'hi', name: 'हिन्दी', locale: 'hi-IN' },
  { id: 'es', name: 'Español', locale: 'es-ES' },
  { id: 'ja', name: '日本語', locale: 'ja-JP' },
  { id: 'ko', name: '한국어', locale: 'ko-KR' },
  { id: 'zh', name: '中文', locale: 'zh-CN' }
];

// Stable keys provide immediate, credential-free translations for core UI.
// Less common copy is translated by the existing cached /api/translate-ui flow.
export const UI_TRANSLATIONS = {
  'common.loading': { en: 'Loading…', fr: 'Chargement…', de: 'Wird geladen…', hi: 'लोड हो रहा है…', es: 'Cargando…', ja: '読み込み中…', ko: '불러오는 중…', zh: '正在加载…' },
  'common.retry': { en: 'Retry', fr: 'Réessayer', de: 'Erneut versuchen', hi: 'फिर कोशिश करें', es: 'Reintentar', ja: '再試行', ko: '다시 시도', zh: '重试' },
  'common.close': { en: 'Close', fr: 'Fermer', de: 'Schließen', hi: 'बंद करें', es: 'Cerrar', ja: '閉じる', ko: '닫기', zh: '关闭' },
  'common.search': { en: 'Search', fr: 'Rechercher', de: 'Suchen', hi: 'खोजें', es: 'Buscar', ja: '検索', ko: '검색', zh: '搜索' },
  'home.scanFood': { en: 'Analyze Food Now', fr: 'Analyser cet aliment', de: 'Lebensmittel jetzt analysieren', hi: 'अभी भोजन का विश्लेषण करें', es: 'Analizar alimento ahora', ja: '食品を今すぐ分析', ko: '지금 식품 분석', zh: '立即分析食品' },
  'home.replacePhoto': { en: 'Replace Photo', fr: 'Remplacer la photo', de: 'Foto ersetzen', hi: 'फ़ोटो बदलें', es: 'Reemplazar foto', ja: '写真を変更', ko: '사진 바꾸기', zh: '更换照片' },
  'home.searchFood': { en: 'Search food', fr: 'Rechercher un aliment', de: 'Lebensmittel suchen', hi: 'खाद्य पदार्थ खोजें', es: 'Buscar alimento', ja: '食品を検索', ko: '식품 검색', zh: '搜索食品' },
  'home.searchPlaceholder': { en: 'Or search by food name, e.g. chocolate, chips, juice…', fr: 'Ou recherchez un aliment, par ex. chocolat, chips ou jus…', de: 'Oder nach Lebensmitteln suchen, z. B. Schokolade, Chips, Saft…', hi: 'या भोजन का नाम खोजें, जैसे चॉकलेट, चिप्स या जूस…', es: 'O busca un alimento, p. ej., chocolate, patatas fritas o zumo…', ja: 'または食品名で検索（例：チョコレート、チップス、ジュース）…', ko: '또는 식품명 검색(예: 초콜릿, 칩, 주스)…', zh: '或按食品名称搜索，例如巧克力、薯片、果汁…' },
  'home.eyebrow': { en: 'Smart Food Nutrition, Additive & Barcode Scanner', fr: 'Analyse nutritionnelle, des additifs et des codes-barres', de: 'Intelligente Analyse von Nährwerten, Zusatzstoffen und Barcodes', hi: 'स्मार्ट पोषण, एडिटिव और बारकोड स्कैनर', es: 'Analizador inteligente de nutrición, aditivos y códigos de barras', ja: '栄養・添加物・バーコードをスマートに分析', ko: '스마트 영양·첨가물·바코드 분석기', zh: '智能食品营养、添加剂和条形码扫描器' },
  'home.heroPrefix': { en: 'Know What You', fr: 'Découvrez ce que vous', de: 'Wissen Sie, was Sie', hi: 'जानें कि आप क्या', es: 'Descubre lo que', ja: '食べるものを知りましょう', ko: '무엇을 먹는지', zh: '了解你吃的食物' },
  'home.heroAccent': { en: 'Eat!', fr: 'mangez !', de: 'essen!', hi: 'खाते हैं!', es: 'comes.', ja: '！', ko: '알아보세요!', zh: '！' },
  'home.heroDescription': { en: 'Discover what’s good and what’s not about your favourite food products. Uncover hidden sugars, sodium, unhealthy fats, and beneficial nutrients in seconds.', fr: 'Découvrez les qualités et les points à surveiller dans vos aliments préférés. Repérez en quelques secondes les sucres cachés, le sodium, les graisses moins favorables et les nutriments utiles.', de: 'Erfahren Sie, was an Ihren Lieblingsprodukten gut ist und worauf Sie achten sollten. Entdecken Sie versteckten Zucker, Natrium, ungünstige Fette und wertvolle Nährstoffe in Sekunden.', hi: 'अपने पसंदीदा खाद्य उत्पादों की खूबियाँ और ध्यान देने योग्य बातें जानें। छिपी हुई चीनी, सोडियम, अस्वास्थ्यकर वसा और लाभकारी पोषक तत्व कुछ ही सेकंड में देखें।', es: 'Descubre lo bueno y lo que conviene revisar en tus alimentos favoritos. Detecta en segundos azúcares ocultos, sodio, grasas poco saludables y nutrientes beneficiosos.', ja: 'お気に入りの食品のよい点と気をつけたい点を確認しましょう。隠れた糖分、ナトリウム、好ましくない脂質、役立つ栄養素をすぐに見つけられます。', ko: '좋아하는 식품의 장점과 주의할 점을 확인하세요. 숨은 당류, 나트륨, 건강에 좋지 않은 지방과 유익한 영양소를 몇 초 만에 살펴볼 수 있습니다.', zh: '了解你喜爱的食品有哪些优点和需要留意之处，快速查看隐藏糖分、钠、不健康脂肪和有益营养素。' },
  'home.prosCons': { en: 'Plain-English Pros & Cons', fr: 'Avantages et inconvénients expliqués clairement', de: 'Vor- und Nachteile verständlich erklärt', hi: 'आसान भाषा में फायदे और नुकसान', es: 'Ventajas e inconvenientes en lenguaje claro', ja: 'メリット・デメリットをわかりやすく表示', ko: '장단점을 알기 쉽게 설명', zh: '清晰易懂的优缺点说明' },
  'home.scorePill': { en: '0–100 Health Score & Nutri-Score', fr: 'Score santé sur 100 et Nutri-Score', de: 'Gesundheitsscore von 0–100 und Nutri-Score', hi: '0–100 स्वास्थ्य स्कोर और Nutri-Score', es: 'Puntuación de salud de 0 a 100 y Nutri-Score', ja: '0～100の健康スコアとNutri-Score', ko: '0–100 건강 점수 및 Nutri-Score', zh: '0–100 健康评分与 Nutri-Score' },
  'home.scannerPill': { en: 'Barcode & Photo Scanner', fr: 'Scanner de codes-barres et de photos', de: 'Barcode- und Fotoscanner', hi: 'बारकोड और फ़ोटो स्कैनर', es: 'Escáner de códigos de barras e imágenes', ja: 'バーコード・写真スキャナー', ko: '바코드 및 사진 스캐너', zh: '条形码和照片扫描器' },
  'home.dropTitle': { en: 'Drop your food product photo here', fr: 'Déposez ici la photo de votre produit alimentaire', de: 'Legen Sie hier ein Foto des Lebensmittels ab', hi: 'खाद्य उत्पाद की फ़ोटो यहाँ छोड़ें', es: 'Suelta aquí la foto de tu producto', ja: '食品の写真をここにドロップ', ko: '식품 사진을 여기에 놓으세요', zh: '将食品照片拖放到此处' },
  'home.dropDescription': { en: 'Drag & drop any packaged food, biscuit, cereal, or instant meal', fr: 'Glissez-déposez un aliment emballé, un biscuit, des céréales ou un plat instantané', de: 'Ziehen Sie verpackte Lebensmittel, Kekse, Müsli oder Fertiggerichte hierher', hi: 'पैक्ड भोजन, बिस्कुट, अनाज या इंस्टेंट मील को यहाँ ड्रैग और ड्रॉप करें', es: 'Arrastra aquí cualquier alimento envasado, galleta, cereal o comida instantánea', ja: '包装食品、ビスケット、シリアル、インスタント食品をドラッグ＆ドロップ', ko: '포장 식품, 비스킷, 시리얼 또는 즉석식품을 끌어다 놓으세요', zh: '拖放包装食品、饼干、谷物或方便餐食品图片' },
  'home.chooseImage': { en: 'Choose Image', fr: 'Choisir une image', de: 'Bild auswählen', hi: 'छवि चुनें', es: 'Elegir imagen', ja: '画像を選択', ko: '이미지 선택', zh: '选择图片' },
  'home.liveCamera': { en: 'Live Camera', fr: 'Caméra en direct', de: 'Live-Kamera', hi: 'लाइव कैमरा', es: 'Cámara en directo', ja: 'カメラで撮影', ko: '실시간 카메라', zh: '实时相机' },
  'home.scanBarcode': { en: 'Scan Barcode', fr: 'Scanner le code-barres', de: 'Barcode scannen', hi: 'बारकोड स्कैन करें', es: 'Escanear código de barras', ja: 'バーコードをスキャン', ko: '바코드 스캔', zh: '扫描条形码' },
  'home.supportedImages': { en: 'Supports JPG, PNG, WEBP, or Camera snapshots (up to 15MB)', fr: 'Formats JPG, PNG et WEBP, ou photos prises avec la caméra (15 Mo max.)', de: 'Unterstützt JPG, PNG, WEBP und Kameraaufnahmen (bis zu 15 MB)', hi: 'JPG, PNG, WEBP और कैमरा फ़ोटो समर्थित (अधिकतम 15 MB)', es: 'Admite JPG, PNG, WEBP o fotos de la cámara (hasta 15 MB)', ja: 'JPG、PNG、WEBP、カメラ撮影画像に対応（最大15 MB）', ko: 'JPG, PNG, WEBP 및 카메라 사진 지원(최대 15MB)', zh: '支持 JPG、PNG、WEBP 图片或相机照片（最大 15MB）' },
  'home.productPreview': { en: 'Product preview', fr: 'Aperçu du produit', de: 'Produktvorschau', hi: 'उत्पाद का पूर्वावलोकन', es: 'Vista previa del producto', ja: '商品プレビュー', ko: '제품 미리보기', zh: '产品预览' },
  'home.uploadedFood': { en: 'Uploaded Food', fr: 'Aliment importé', de: 'Hochgeladenes Lebensmittel', hi: 'अपलोड किया गया खाद्य पदार्थ', es: 'Alimento subido', ja: 'アップロードした食品', ko: '업로드한 식품', zh: '已上传食品' },
  'home.removeImage': { en: 'Remove image', fr: 'Supprimer l’image', de: 'Bild entfernen', hi: 'छवि हटाएँ', es: 'Eliminar imagen', ja: '画像を削除', ko: '이미지 삭제', zh: '移除图片' },
  'analysis.scanning': { en: 'Analyzing Food Item', fr: 'Analyse de l’aliment', de: 'Lebensmittel wird analysiert', hi: 'खाद्य पदार्थ का विश्लेषण हो रहा है', es: 'Analizando el alimento', ja: '食品を分析中', ko: '식품 분석 중', zh: '正在分析食品' },
  'analysis.identifying': { en: 'Identifying the product and checking available product data…', fr: 'Identification du produit et vérification des données disponibles…', de: 'Produkt wird erkannt und verfügbare Produktdaten werden geprüft…', hi: 'उत्पाद की पहचान और उपलब्ध जानकारी की जाँच की जा रही है…', es: 'Identificando el producto y comprobando los datos disponibles…', ja: '商品を特定し、利用可能な商品データを確認しています…', ko: '제품을 식별하고 사용 가능한 제품 정보를 확인하고 있습니다…', zh: '正在识别产品并检查可用的产品数据…' },
  'analysis.healthScore': { en: 'Health score', fr: 'Score santé', de: 'Gesundheitswert', hi: 'स्वास्थ्य स्कोर', es: 'Puntuación de salud', ja: '健康スコア', ko: '건강 점수', zh: '健康评分' },
  'analysis.ingredients': { en: 'Ingredients', fr: 'Ingrédients', de: 'Zutaten', hi: 'सामग्री', es: 'Ingredientes', ja: '原材料', ko: '성분', zh: '配料' },
  'analysis.allergens': { en: 'Allergens', fr: 'Allergènes', de: 'Allergene', hi: 'एलर्जेन', es: 'Alérgenos', ja: 'アレルゲン', ko: '알레르기 유발 성분', zh: '过敏原' },
  'analysis.nutrition': { en: 'Nutrition', fr: 'Nutrition', de: 'Nährwerte', hi: 'पोषण', es: 'Nutrición', ja: '栄養', ko: '영양', zh: '营养' },
  'settings.language': { en: 'App language', fr: 'Langue de l’application', de: 'App-Sprache', hi: 'ऐप की भाषा', es: 'Idioma de la aplicación', ja: 'アプリの言語', ko: '앱 언어', zh: '应用语言' },
  'nav.home': { en: 'Home', fr: 'Accueil', de: 'Startseite', hi: 'होम', es: 'Inicio', ja: 'ホーム', ko: '홈', zh: '首页' },
  'nav.howItWorks': { en: 'How It Works', fr: 'Comment ça marche', de: 'So funktioniert es', hi: 'यह कैसे काम करता है', es: 'Cómo funciona', ja: '使い方', ko: '이용 방법', zh: '使用方法' },
  'nav.about': { en: 'About', fr: 'À propos', de: 'Über uns', hi: 'परिचय', es: 'Acerca de', ja: 'FoodLensについて', ko: '소개', zh: '关于' },
  'nav.history': { en: 'History', fr: 'Historique', de: 'Verlauf', hi: 'इतिहास', es: 'Historial', ja: '履歴', ko: '기록', zh: '历史记录' },
  'nav.settings': { en: 'Settings', fr: 'Paramètres', de: 'Einstellungen', hi: 'सेटिंग्स', es: 'Configuración', ja: '設定', ko: '설정', zh: '设置' },
  'nav.barcode': { en: 'Barcode', fr: 'Code-barres', de: 'Barcode', hi: 'बारकोड', es: 'Código de barras', ja: 'バーコード', ko: '바코드', zh: '条形码' },
  'nav.scanFood': { en: 'Scan Food', fr: 'Scanner un aliment', de: 'Lebensmittel scannen', hi: 'खाना स्कैन करें', es: 'Escanear alimento', ja: '食品をスキャン', ko: '식품 스캔', zh: '扫描食品' },
  'nav.foodLensHome': { en: 'FoodLens Home', fr: 'Accueil FoodLens', de: 'FoodLens-Startseite', hi: 'FoodLens होम', es: 'Inicio de FoodLens', ja: 'FoodLensホーム', ko: 'FoodLens 홈', zh: 'FoodLens 首页' },
  'nav.primary': { en: 'Main navigation', fr: 'Navigation principale', de: 'Hauptnavigation', hi: 'मुख्य नेविगेशन', es: 'Navegación principal', ja: 'メインナビゲーション', ko: '기본 탐색', zh: '主导航' },
  'nav.smartAnalyzer': { en: 'Smart Food Analyzer', fr: 'Analyse intelligente des aliments', de: 'Intelligente Lebensmittelanalyse', hi: 'स्मार्ट फ़ूड एनालाइज़र', es: 'Analizador inteligente de alimentos', ja: 'スマート食品分析', ko: '스마트 식품 분석기', zh: '智能食品分析器' },
  'nav.recentHistory': { en: 'Recent Scans & History', fr: 'Scans récents et historique', de: 'Letzte Scans und Verlauf', hi: 'हाल के स्कैन और इतिहास', es: 'Escaneos recientes e historial', ja: '最近のスキャンと履歴', ko: '최근 스캔 및 기록', zh: '最近扫描与历史记录' },
  'nav.stopReading': { en: 'Stop reading', fr: 'Arrêter la lecture', de: 'Vorlesen beenden', hi: 'पढ़ना बंद करें', es: 'Detener lectura', ja: '読み上げを停止', ko: '읽기 중지', zh: '停止朗读' },
  'nav.readAloud': { en: 'Read this page aloud', fr: 'Lire cette page à voix haute', de: 'Diese Seite vorlesen', hi: 'इस पेज को ज़ोर से पढ़ें', es: 'Leer esta página en voz alta', ja: 'このページを読み上げる', ko: '이 페이지 소리 내어 읽기', zh: '朗读此页面' },
  'nav.scanBarcode': { en: 'Scan Barcode', fr: 'Scanner un code-barres', de: 'Barcode scannen', hi: 'बारकोड स्कैन करें', es: 'Escanear código de barras', ja: 'バーコードをスキャン', ko: '바코드 스캔', zh: '扫描条形码' },
  'footer.quickLinks': { en: 'Quick Links', fr: 'Liens rapides', de: 'Schnellzugriff', hi: 'त्वरित लिंक', es: 'Enlaces rápidos', ja: 'クイックリンク', ko: '빠른 링크', zh: '快速链接' },
  'footer.categoriesCovered': { en: 'Categories Covered', fr: 'Catégories prises en charge', de: 'Abgedeckte Kategorien', hi: 'शामिल श्रेणियाँ', es: 'Categorías incluidas', ja: '対応カテゴリー', ko: '분석 가능한 식품', zh: '涵盖类别' },
  'footer.aboutFoodLens': { en: 'About FoodLens', fr: 'À propos de FoodLens', de: 'Über FoodLens', hi: 'FoodLens के बारे में', es: 'Acerca de FoodLens', ja: 'FoodLensについて', ko: 'FoodLens 소개', zh: '关于 FoodLens' },
  'footer.sampleProducts': { en: 'Sample Demo Products', fr: 'Exemples de produits', de: 'Beispielprodukte', hi: 'डेमो उत्पाद देखें', es: 'Productos de demostración', ja: 'サンプル商品', ko: '샘플 제품', zh: '示例产品' },
  'footer.aboutDescription': { en: 'Empowering consumers to look beyond catchy marketing claims on packaged foods. Understand nutritional advantages, flagged ingredients, and instant health scores at a glance.', fr: 'Aider les consommateurs à voir au-delà des arguments marketing des aliments emballés. Comprenez leurs atouts nutritionnels, les ingrédients signalés et leur score santé en un coup d’œil.', de: 'Wir helfen Verbraucherinnen und Verbrauchern, Werbeversprechen auf verpackten Lebensmitteln kritisch zu hinterfragen. Erkennen Sie Nährwertvorteile, auffällige Zutaten und Gesundheitsscores auf einen Blick.', hi: 'पैकेटबंद खाद्य पदार्थों के आकर्षक दावों से आगे देखने में उपभोक्ताओं की मदद करें। पोषण संबंधी खूबियाँ, ध्यान देने योग्य सामग्री और स्वास्थ्य स्कोर एक नज़र में जानें।', es: 'Ayudamos a los consumidores a mirar más allá de las llamativas afirmaciones publicitarias de los alimentos envasados. Consulta de un vistazo sus ventajas nutricionales, ingredientes destacados y puntuación de salud.', ja: '包装食品の目を引く宣伝文句だけでなく、その先を確かめられるよう消費者を支援します。栄養面の特長、注意すべき原材料、健康スコアをひと目で確認できます。', ko: '포장 식품의 눈길을 끄는 광고 문구 너머를 살펴볼 수 있도록 돕습니다. 영양상의 장점, 주의 성분, 건강 점수를 한눈에 확인하세요.', zh: '帮助消费者看清包装食品醒目宣传语背后的信息，一目了然地了解营养优点、需留意的成分和健康评分。' },
  'footer.tagline': { en: 'Know What You Eat • 100% Free Food Transparency', fr: 'Sachez ce que vous mangez • Transparence alimentaire 100 % gratuite', de: 'Wissen, was Sie essen • 100 % kostenlose Lebensmitteltransparenz', hi: 'जानें आप क्या खाते हैं • 100% निःशुल्क खाद्य पारदर्शिता', es: 'Saber qué comes • Transparencia alimentaria 100 % gratuita', ja: '食べるものを知ろう • 食品情報を無料で公開', ko: '무엇을 먹는지 확인하세요 • 100% 무료 식품 정보', zh: '了解所食 • 100% 免费食品信息透明服务' },
  'footer.categorySnacks': { en: 'Packaged Snacks & Crisps', fr: 'Snacks et chips emballés', de: 'Verpackte Snacks und Chips', hi: 'पैक किए गए स्नैक्स और चिप्स', es: 'Aperitivos y patatas fritas envasados', ja: '包装スナック・ポテトチップス', ko: '포장 스낵 및 감자칩', zh: '包装零食和薯片' },
  'footer.categoryBiscuits': { en: 'Biscuits, Cookies & Granola', fr: 'Biscuits, cookies et granola', de: 'Kekse, Cookies und Granola', hi: 'बिस्कुट, कुकीज़ और ग्रेनोला', es: 'Galletas y granola', ja: 'ビスケット・クッキー・グラノーラ', ko: '비스킷, 쿠키 및 그래놀라', zh: '饼干、曲奇和格兰诺拉麦片' },
  'footer.categoryChocolate': { en: 'Chocolates & Confectionery', fr: 'Chocolats et confiseries', de: 'Schokolade und Süßwaren', hi: 'चॉकलेट और मिठाइयाँ', es: 'Chocolates y confitería', ja: 'チョコレート・菓子', ko: '초콜릿 및 제과', zh: '巧克力和糖果' },
  'footer.categoryMeals': { en: 'Instant Noodles & Meals', fr: 'Nouilles et plats instantanés', de: 'Instantnudeln und Fertiggerichte', hi: 'इंस्टेंट नूडल्स और भोजन', es: 'Fideos y comidas instantáneas', ja: 'インスタント麺・食事', ko: '즉석면 및 간편식', zh: '方便面和即食餐' },
  'footer.categoryDrinks': { en: 'Packaged Fruit Juices & Sodas', fr: 'Jus de fruits et sodas emballés', de: 'Verpackte Fruchtsäfte und Limonaden', hi: 'पैक्ड फलों के जूस और सोडा', es: 'Zumos envasados y refrescos', ja: 'パッケージ入り果汁飲料・炭酸飲料', ko: '포장 과일 주스 및 탄산음료', zh: '包装果汁和汽水' },
  'footer.categoryDairy': { en: 'Dairy, Yogurts & Cereals', fr: 'Produits laitiers, yaourts et céréales', de: 'Milchprodukte, Joghurt und Getreideprodukte', hi: 'डेयरी, दही और अनाज', es: 'Lácteos, yogures y cereales', ja: '乳製品・ヨーグルト・シリアル', ko: '유제품, 요거트 및 시리얼', zh: '乳制品、酸奶和谷物' },
  'footer.copyright': { en: '© {year} FoodLens – Smart Food Analyzer. All rights reserved.', fr: '© {year} FoodLens – Analyse intelligente des aliments. Tous droits réservés.', de: '© {year} FoodLens – Intelligente Lebensmittelanalyse. Alle Rechte vorbehalten.', hi: '© {year} FoodLens – स्मार्ट फ़ूड एनालाइज़र। सर्वाधिकार सुरक्षित।', es: '© {year} FoodLens – Analizador inteligente de alimentos. Todos los derechos reservados.', ja: '© {year} FoodLens – スマート食品分析。無断転載を禁じます。', ko: '© {year} FoodLens – 스마트 식품 분석기. 모든 권리 보유.', zh: '© {year} FoodLens – 智能食品分析器。保留所有权利。' },
  'footer.madeForHealth': { en: 'Built for healthier lifestyles with', fr: 'Conçu pour un mode de vie plus sain, avec', de: 'Für einen gesünderen Lebensstil entwickelt – mit', hi: 'बेहतर स्वास्थ्यपूर्ण जीवनशैली के लिए बनाया गया', es: 'Creado para promover un estilo de vida más saludable, con', ja: 'より健康的な暮らしのために', ko: '더 건강한 생활을 위해 만들었습니다', zh: '致力于帮助您享有更健康的生活' },
  'footer.transparentData': { en: 'and transparent food data', fr: 'et des données alimentaires transparentes', de: 'und transparenten Lebensmitteldaten', hi: 'और पारदर्शी खाद्य जानकारी के साथ', es: 'y datos alimentarios transparentes', ja: '透明性の高い食品データとともに', ko: '투명한 식품 정보를 제공합니다', zh: '并提供透明的食品数据' }
};

export function t(key, language = 'en', values = {}) {
  const template = UI_TRANSLATIONS[key]?.[language] ?? UI_TRANSLATIONS[key]?.en ?? key;
  return template.replace(/\{(\w+)\}/g, (_, name) => String(values[name] ?? `{${name}}`));
}

export const TRANSLATION_WARNINGS = {
  en: 'The full site could not be translated. Add OPENAI_API_KEY to the project .env file and restart the server.',
  fr: 'Le site n’a pas pu être entièrement traduit. Ajoutez OPENAI_API_KEY au fichier .env du projet, puis redémarrez le serveur.',
  de: 'Die Website konnte nicht vollständig übersetzt werden. Fügen Sie OPENAI_API_KEY zur Projektdatei .env hinzu und starten Sie den Server neu.',
  hi: 'पूरी वेबसाइट का अनुवाद नहीं हो सका। प्रोजेक्ट की .env फ़ाइल में OPENAI_API_KEY जोड़ें और सर्वर रीस्टार्ट करें।',
  es: 'No se pudo traducir todo el sitio. Añade OPENAI_API_KEY al archivo .env del proyecto y reinicia el servidor.',
  ja: 'サイト全体を翻訳できませんでした。プロジェクトの.envファイルにOPENAI_API_KEYを追加し、サーバーを再起動してください。',
  ko: '사이트 전체를 번역하지 못했습니다. 프로젝트 .env 파일에 OPENAI_API_KEY를 추가하고 서버를 다시 시작하세요.',
  zh: '无法翻译整个网站。请将 OPENAI_API_KEY 添加到项目的 .env 文件，然后重启服务器。'
};

const CHUNK_SIZE = 35;

function readCache(language) {
  try { return JSON.parse(localStorage.getItem(`foodlens_translations_${language}`) || '{}'); }
  catch { return {}; }
}

async function translateBatch(language, strings) {
  const response = await fetch('/api/translate-ui', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ language, strings })
  });
  const payload = await response.json();
  if (!response.ok) throw new Error(payload.error || 'Translation request failed.');
  if (!Array.isArray(payload.translations) || payload.translations.length !== strings.length) {
    throw new Error('Translation service returned an incomplete result.');
  }
  return payload.translations;
}

export function localizeRenderedApp(root, language, onError) {
  const languageInfo = APP_LANGUAGES.find((item) => item.id === language) || APP_LANGUAGES[0];
  document.documentElement.lang = languageInfo.locale;
  document.title = language === 'en' ? 'FoodLens – Smart Food Analyzer | Know What You Eat' : 'FoodLens';
  if (!root || language === 'en') return () => {};

  const textTranslations = readCache(language);
  const failed = new Set();
  const pending = new Set();
  const translatedText = new WeakMap();
  const translatedAttributes = new WeakMap();
  const modifiedTargets = [];
  let timer;
  let active = true;

  const applyText = (target, translated) => {
    if (!active || !target.node.isConnected || target.get() !== target.sourceValue || !translated) return;
    translatedText.set(target.node, translated);
    target.set(target.render ? target.render(translated) : translated);
    modifiedTargets.push({ target, translatedValue: target.get() });
  };

  const run = async (targets) => {
    const cacheMisses = [...new Set(targets.map((target) => target.original))]
      .filter((value) => !Object.hasOwn(textTranslations, value) && !failed.has(value) && !pending.has(value));

    for (let i = 0; i < cacheMisses.length; i += CHUNK_SIZE) {
      const batch = cacheMisses.slice(i, i + CHUNK_SIZE);
      batch.forEach((value) => pending.add(value));
      try {
        const translations = await translateBatch(language, batch);
        batch.forEach((original, index) => { textTranslations[original] = translations[index] || original; });
        try { localStorage.setItem(`foodlens_translations_${language}`, JSON.stringify(textTranslations)); } catch { /* Keep translations for this page even when storage is full. */ }
      } catch (error) {
        batch.forEach((original) => failed.add(original));
        if (active) onError?.(error.message);
        console.warn('Could not translate app text:', error.message);
      } finally {
        batch.forEach((value) => pending.delete(value));
      }
    }

    for (const target of targets) {
      const translated = textTranslations[target.original];
      if (!translated || translated === target.original) continue;
      if (target.kind === 'text') {
        applyText(target, translated);
      } else if (active && target.node.isConnected && target.get() === target.sourceValue) {
        const byAttribute = translatedAttributes.get(target.node) || {};
        byAttribute[target.attribute] = translated;
        translatedAttributes.set(target.node, byAttribute);
        target.set(translated);
        modifiedTargets.push({ target, translatedValue: translated });
      }
    }
    if (cacheMisses.length && active) setTimeout(collect, 0);
  };

  const collect = () => {
    if (!active) return;
    const targets = [];
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
      const parent = node.parentElement;
      const sourceValue = node.nodeValue || '';
      const value = sourceValue.trim();
      if (!parent || !value || parent.closest('script,style,textarea,code,pre,[data-no-translate]')) continue;
      if (translatedText.get(node) === value) continue;
      const leading = sourceValue.match(/^\s*/)?.[0] || '';
      const trailing = sourceValue.match(/\s*$/)?.[0] || '';
      targets.push({ kind: 'text', node, original: value, sourceValue, get: () => node.nodeValue, set: (text) => { node.nodeValue = text; }, render: (text) => `${leading}${text}${trailing}` });
    }

    root.querySelectorAll('*').forEach((element) => {
      if (element.closest('script,style,[data-no-translate]')) return;
      for (const attribute of ['placeholder', 'title', 'aria-label', 'alt']) {
        const value = element.getAttribute(attribute);
        if (!value || translatedAttributes.get(element)?.[attribute] === value) continue;
        targets.push({ kind: 'attribute', node: element, attribute, original: value, sourceValue: value, get: () => element.getAttribute(attribute), set: (text) => element.setAttribute(attribute, text) });
      }
    });
    if (targets.length) void run(targets);
  };

  const observer = new MutationObserver(() => {
    clearTimeout(timer);
    timer = setTimeout(collect, 180);
  });
  observer.observe(root, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ['placeholder', 'title', 'aria-label', 'alt'] });
  collect();

  return () => {
    active = false;
    clearTimeout(timer);
    observer.disconnect();
    for (const { target, translatedValue } of modifiedTargets) {
      if (target.node.isConnected && target.get() === translatedValue) target.set(target.sourceValue);
    }
  };
}
