import type { ZodiacSignId } from '../astro/config';

export interface SignBriefInterpretation {
  headline: string;
  summary: string;
  traits: [string, string, string];
}

/**
 * Başlangıç kapsamı: Yalnızca 12 Yükselen, 12 Güneş ve 12 Ay burcu yorumu.
 * Günlük, akıcı, doğal Türkçe; teknik jargon ve çeviri kalıplarından arındırılmıştır.
 */
export const RISING_INTERPRETATIONS: Record<ZodiacSignId, SignBriefInterpretation> = {
  aries: {
    headline: 'Doğrudan, enerjik ve hemen harekete geçen ilk izlenim',
    summary:
      'Yeni bir ortama girdiğinizde fark edilmeniz uzun sürmez. Beklemek yerine ilk adımı atmayı seversiniz; tavırlarınız net, kararlarınız hızlıdır. İçinizden geleni pek saklamadan yaşarsınız, zamanla sabır geliştirdikçe bu canlılık sizi çok ileri taşır.',
    traits: ['Hızlı başlangıç', 'Açık sözlülük', 'Cesur duruş'],
  },
  taurus: {
    headline: 'Sakin, güven veren ve ayakları yere basan duruş',
    summary:
      'İnsanlar yanınızdayken kendilerini huzurlu hisseder. Acele kararlar almak yerine tartmayı, sağlam zeminde yürümeyi tercih edersiniz. Güzelliğe, rahatlığa ve emeğinizle kurduğunuz düzene bağlılığınız dışarıdan hemen anlaşılır.',
    traits: ['Güvenilirlik', 'Sakin tempo', 'Kalıcı tercihler'],
  },
  gemini: {
    headline: 'Meraklı, konuşkan ve her ortama çabuk ısınan yaklaşım',
    summary:
      'İnsanlarla kolay iletişim kurar, sohbeti canlı tutarsınız. Gözünüz çevredeki ayrıntıları hızlı yakalar; tek bir konuya takılıp kalmak yerine birden fazla alanla ilgilenmek size iyi gelir. Dışarıdan bakıldığında genç, kıvrak ve paylaşımcı bir izlenim bırakırsınız.',
    traits: ['Akıcı sohbet', 'Kıvrak zeka', 'Çok yönlülük'],
  },
  cancer: {
    headline: 'Sıcak, gözlemci ve sevdiklerini kollayan tavır',
    summary:
      'Tanımadığınız ortamlarda önce biraz geri durup havayı koklarsınız; güvendiğinizde ise çok samimi ve içten olursunuz. Karşınızdakinin ne hissettiğini kolayca anlarsınız. İnsanlar size dertlerini rahatça açabilir, çünkü gerçekten dinlersiniz.',
    traits: ['İçten sıcaklık', 'Güçlü sezgi', 'Koruyucu yaklaşım'],
  },
  leo: {
    headline: 'Güleryüzlü, kendinden emin ve dikkat çeken duruş',
    summary:
      'Bulunduğunuz odaya girdiğinizde duruşunuzla hemen bir canlılık getirirsiniz. Cömert, içten ve insanları yüreklendiren bir haliniz vardır. Yaptığınız işin görülmesi ve takdir edilmesi sizi besler; yaratıcılığınızı ortaya koyduğunuzda ışığınız iyice parlar.',
    traits: ['Doğal çekim', 'Cömert tavır', 'Özgüvenli duruş'],
  },
  virgo: {
    headline: 'Özenli, sade ve ayrıntıları fark eden yaklaşım',
    summary:
      'İlk karşılaşmada derli toplu, ölçülü ve dikkatli bir izlenim verirsiniz. Başkalarının gözünden kaçan küçük eksikleri hemen görür, işleri pratik çözümlerle kolaylaştırırsınız. Kendinize karşı biraz fazla eleştirel olabildiğinizde, esnemek size iyi gelir.',
    traits: ['İnce dikkat', 'Pratik çözüm', 'Düzenli görünüm'],
  },
  libra: {
    headline: 'Nazik, dengeli ve uzlaştırıcı ilk izlenim',
    summary:
      'İnsanlarla aranızda yumuşak ve rahat bir köprü kurarsınız. Sertlikten hoşlanmaz, herkesin kendini iyi hissettiği dengeli bir ortam yaratmaya çalışırsınız. Zevkli seçimleriniz ve kibar üslubunuz çevrenizde kolayca beğeni toplar.',
    traits: ['Kibar üslup', 'Denge arayışı', 'Estetik bakış'],
  },
  scorpio: {
    headline: 'Derin, gizemli ve kolay kolay unutulmayan duruş',
    summary:
      'Her şeyi ilk anda açmaz, önce karşınızdakini sessizce tanımak istersiniz. Bakışlarınız ve sakinliğiniz insanlarda güçlü bir merak uyandırır. Bir konuya ya da insana gerçekten bağlandığınızda yarım yamalak değil, bütün kalbinizle orada olursunuz.',
    traits: ['Güçlü sezgi', 'Ketum duruş', 'Kararlı bağlılık'],
  },
  sagittarius: {
    headline: 'Açık fikirli, neşeli ve özgür ruhlu yaklaşım',
    summary:
      'Hayata geniş bir pencereden bakarsınız; küçük pürüzlere takılıp kalmak yerine büyük resmi görmeye meyillisiniz. Esprili, samimi ve hareketli haliniz insanlara umut verir. Yeni yerler, yeni fikirler ve farklı insanlarla tanışmak sizi hep diri tutar.',
    traits: ['İyimser bakış', 'Özgür tavır', 'Samimi açıklık'],
  },
  capricorn: {
    headline: 'Olgun, ciddi ve sorumluluk sahibi ilk izlenim',
    summary:
      'Dışarıdan bakıldığında ne istediğini bilen, ağırbaşlı ve güvenilir biri gibi görünürsünüz. Boş sözlerden çok somut sonuçlara önem verirsiniz. Başta biraz mesafeli dursanız da tanıdıkça esprili, vefalı ve çok destekleyici yönünüz ortaya çıkar.',
    traits: ['Ağırbaşlılık', 'Sağlam irade', 'Yüksek sorumluluk'],
  },
  aquarius: {
    headline: 'Özgün, bağımsız ve kalıpların dışında duruş',
    summary:
      'Herkesle aynı çizgide yürümek zorunda hissetmezsiniz; kendi fikirleriniz ve kendi tarzınız vardır. İnsanlara dostça yaklaşırsınız ama kişisel alanınızı da özenle korursunuz. Yeni fikirlere açık olmanız sizi sohbeti keyifli ve şaşırtıcı biri yapar.',
    traits: ['Özgün tarz', 'Bağımsız alan', 'Yenilikçi bakış'],
  },
  pisces: {
    headline: 'Yumuşak, anlayışlı ve hayal gücü geniş yaklaşım',
    summary:
      'İnsanları yargılamadan dinleyen, sıcak ve sakin bir etkiniz vardır. Ortamın ruh halini çabucak hissedersiniz; sanat, müzik ya da derin sohbetler size çok iyi gelir. Başkalarına yardım etmeyi sevdiğiniz kadar kendi sınırlarınızı korumayı da öğrendiğinizde çok rahat edersiniz.',
    traits: ['Yumuşak etki', 'Derin empati', 'Zengin hayal gücü'],
  },
};

export const SUN_INTERPRETATIONS: Record<ZodiacSignId, SignBriefInterpretation> = {
  aries: {
    headline: 'Girişimci, doğrudan ve kendi yolunu açan yapı',
    summary:
      'Hayatta harekete geçmek, yeni bir şey başlatmak ve zorlukların üstüne gitmek size canlılık verir. Başkalarının onayını beklemek yerine kendi kararınızın arkasında durmayı tercih edersiniz. Hevesiniz yüksek olduğunda önünüzde kolay kolay engel durmaz.',
    traits: ['Öncü ruh', 'Yüksek enerji', 'Net duruş'],
  },
  taurus: {
    headline: 'Sabırlı, kararlı ve değerlerine sahip çıkan yapı',
    summary:
      'Hayatta güven, huzur ve kalıcılık sizin için ön plandadır. Bir işe başladığınızda acele etmez ama sonunu getirene kadar vazgeçmezsiniz. Hayatın somut güzelliklerinden — iyi bir sofradan, doğadan, sakin bir evden — gerçek keyif alırsınız.',
    traits: ['Sağlam sabır', 'Sadakat', 'Üretken istikrar'],
  },
  gemini: {
    headline: 'Öğrenmeye açık, hareketli ve iletişim gücü yüksek yapı',
    summary:
      'Zihniniz hep canlıdır; yeni bilgiler edinmek, fikir alışverişi yapmak ve farklı bakış açıları görmek sizi besler. Tekdüzelik çabuk sıkılmanıza yol açar. Konuşarak, yazarak ya da insanları bir araya getirerek kendinizi çok iyi ifade edersiniz.',
    traits: ['Öğrenme merakı', 'Esnek düşünce', 'Güçlü ifade'],
  },
  cancer: {
    headline: 'Vefalı, duygusal bağı güçlü ve yuva odaklı yapı',
    summary:
      'Sizin için hayattaki en gerçek değer, güvendiğiniz insanlarla kurduğunuz derin bağdır. Geçmişi, anıları ve sevdiklerinizi özenle korursunuz. Hassas görünmenizin altında, söz konusu sevdikleriniz olduğunda şaşırtıcı derecede güçlü bir dayanıklılık yatar.',
    traits: ['Derin vefa', 'Güçlü sezgi', 'Sahiplenici sevgi'],
  },
  leo: {
    headline: 'Sıcakkanlı, yaratıcı ve yürekten yaşayan yapı',
    summary:
      'İçinizde hayatı coşkuyla yaşama ve iz bırakma isteği vardır. Sevdiklerinize karşı cömert ve koruyucusunuz; sıradan anları bile özel hale getirmeyi bilirsiniz. Kendi yeteneklerinize güvendiğiniz ve gururu esneklikle dengelediğinizde çevrenize ilham verirsiniz.',
    traits: ['Yaratıcı coşku', 'Büyük yürek', 'Doğal liderlik'],
  },
  virgo: {
    headline: 'Fayda üretmeyi seven, düzenli ve özenli yapı',
    summary:
      'Yaptığınız işin gerçekten işe yaraması ve düzgün olması sizin için önemlidir. Karmaşık durumları sadeleştirmekte, plan kurmakta ve eksikleri toparlamakta ustasınız. Gösterişten çok samimi emeğe değer verirsiniz.',
    traits: ['Özenli emek', 'Analitik bakış', 'Güvenilir düzen'],
  },
  libra: {
    headline: 'Adalet duygusu güçlü, uyumlu ve zarif yapı',
    summary:
      'Hayatı tek başınıza değil, paylaşarak ve denge kurarak anlamlandırırsınız. İki tarafı da görebildiğiniz için zaman zaman karar vermekte zorlansanız da, hakkaniyetli yaklaşımınızla çevrenizde güven uyandırırsınız. Estetik ve zarafet yaşam alanınızın parçasıdır.',
    traits: ['Hakkaniyet', 'Uyumlu iletişim', 'Zarif zevk'],
  },
  scorpio: {
    headline: 'Tutkulu, sezgisel ve yüzeysel olanla yetinmeyen yapı',
    summary:
      'İnsanların ve olayların perde arkasını görmek istersiniz; sahte tavırları çabucak fark edersiniz. Zor zamanlarda toparlanma ve yeniden ayağa kalkma gücünüz çok yüksektir. Güvendiğiniz insanlara karşı son derece sadık ve koruyucusunuz.',
    traits: ['Yüksek irade', 'Derin bakış', 'Dönüşüm gücü'],
  },
  sagittarius: {
    headline: 'Anlam arayan, iyimser ve ufkunu genişleten yapı',
    summary:
      'Sınırlar içinde sıkışıp kalmak size göre değildir; öğrenerek, gezerek ve yeni deneyimler yaşayarak büyürsünüz. Zor günlerde bile mizah duygunuzu ve umudunuzu koruyabilirsiniz. Dürüstlüğünüz bazen fazla doğrudan gelse de niyetiniz her zaman açıktır.',
    traits: ['Geniş ufuk', 'İçten dürüstlük', 'Yaşam sevinci'],
  },
  capricorn: {
    headline: 'Hedef odaklı, dayanıklı ve uzun vadeli düşünen yapı',
    summary:
      'Başarıyı şansa bırakmak yerine adım adım inşa etmeyi seçersiniz. Zor sorumluluklardan kaçmaz, söz verdiğiniz işi mutlaka tamamlarsınız. Yıllar geçtikçe rahatlayan, emeğinin karşılığını gördükçe hayatın tadını daha çok çıkaran bir yapınız vardır.',
    traits: ['Uzun soluklu sabır', 'Öz disiplin', 'Güvenilir sonuç'],
  },
  aquarius: {
    headline: 'Özgür düşünen, insancıl ve geleceğe bakan yapı',
    summary:
      'Eski alışkanlıkları sorgulamaktan ve daha iyi bir yol aramaktan çekinmezsiniz. Arkadaşlık, eşitlik ve toplumsal fayda sizin için değerlidir. Duygularınızı abartmadan, daha akılcı bir çerçevede yaşarsınız; fikirlerinizle fark yaratırsınız.',
    traits: ['Özgür düşünce', 'İlerici bakış', 'Vefalı dostluk'],
  },
  pisces: {
    headline: 'Şefkatli, sezgisel ve ince ruhlu yapı',
    summary:
      'Dünyayı yalnızca akılla değil, derin bir his dünyasıyla kavrarsınız. İnsanların acısına da sevincine de kolayca ortak olursunuz. Yaratıcı işler, dinginlik ve ruhunuzu dinlendiren zamanlar dengede kalmanız için çok kıymetlidir.',
    traits: ['İnce şefkat', 'Yaratıcı duyarlılık', 'Güçlü içgörü'],
  },
};

export const MOON_INTERPRETATIONS: Record<ZodiacSignId, SignBriefInterpretation> = {
  aries: {
    headline: 'Duygularını anlık, sıcak ve saklamadan yaşayan iç dünya',
    summary:
      'Ne hissediyorsanız o an belli olur; kırıldığınızda çabuk parlar ama uzun süre kin tutmadan çabuk sakinleşirsiniz. Duygusal olarak rahatlamak için harekete geçmeye, spor yapmaya ya da kendi başınıza nefes almaya ihtiyaç duyarsınız.',
    traits: ['Anlık tepki', 'Hızlı toparlanma', 'Duygusal bağımsızlık'],
  },
  taurus: {
    headline: 'Huzur, düzen ve sıcak alışkanlıklarla beslenen iç dünya',
    summary:
      'İç dünyanızda ani iniş çıkışlardan hoşlanmazsınız; bildiğiniz, güvendiğiniz bir ortam size iyi gelir. Sevginizi süslü cümlelerden çok dokunuşla, ilgiyle ve istikrarlı bir varlıkla gösterirsiniz. Stresli günlerde iyi bir yemek ve sessiz bir akşam sizi hemen dengeler.',
    traits: ['Sakin iç denge', 'Sadık sevgi', 'Konfor ihtiyacı'],
  },
  gemini: {
    headline: 'Hissettiklerini konuşarak ve anlamlandırarak rahatlayan iç dünya',
    summary:
      'İçiniz sıkıldığında bir arkadaşla dertleşmek, yazmak ya da kafanızı dağıtacak yeni bir şey okumak size iyi gelir. Duygularınızı önce zihninizde tartarsınız. Sizi anlayan ve sohbet edebildiğiniz insanlarla kendinizi çok güvende hissedersiniz.',
    traits: ['Paylaşım ihtiyacı', 'Hızlı ruh hali değişimi', 'Zihinsel rahatlama'],
  },
  cancer: {
    headline: 'Derin hisseden, sevdiklerine bağlı ve şefkatli iç dünya',
    summary:
      'Duygusal hafızanız çok güçlüdür; yapılan iyiliği de kırgınlığı da kolay unutmazsınız. Evde olmak, aileyle ya da çok yakın birkaç dostla vakit geçirmek pilinizi doldurur. Karşınızdakinin söylemediği hisleri bile kolayca sezebilirsiniz.',
    traits: ['Derin bağlılık', 'Yüksek duyarlılık', 'Yuva huzuru'],
  },
  leo: {
    headline: 'Sıcak, sadık ve değer gördüğünde çiçek açan iç dünya',
    summary:
      'Sevildiğinizi hissetmek ve sevginizi coşkuyla paylaşmak ruhunuza iyi gelir. Kırıldığınızda gururunuz incinebilir ama içten bir yaklaşım sizi çabuk yumuşatır. Neşeli ortamlar, oyun, yaratıcılık ve samimi takdir size moral verir.',
    traits: ['Sıcak sevgi', 'İçten sadakat', 'Takdir ihtiyacı'],
  },
  virgo: {
    headline: 'İlgi ve sevgisini pratik yardımla gösteren iç dünya',
    summary:
      'Birini sevdiğinizde onun hayatını kolaylaştırmak, eksiklerini düşünmek sizin doğal dilinizdir. Kafanızda çok fazla şey döndüğünde kaygılanabilirsiniz; çevrenizi toparlamak veya küçük bir plan yapmak iç dünyanızı hemen sakinleştirir.',
    traits: ['İnce düşüncelilik', 'Düzenle rahatlama', 'Gerçekçi duygular'],
  },
  libra: {
    headline: 'Huzurlu ilişkiler ve uyumlu ortamlarda dinlenen iç dünya',
    summary:
      'Kavga, gerginlik ve kabalık ruhunuzu çabuk yorar. Kendinizi en iyi, karşılıklı anlayışın ve kibarlığın olduğu bir ilişkide hissedersiniz. Başkalarını üzmemek için kendi isteğinizi ertelemek yerine ne hissettiğinizi açıkça söylemek sizi rahatlatır.',
    traits: ['Barış ihtiyacı', 'Paylaşımcı kalp', 'Duygusal zarafet'],
  },
  scorpio: {
    headline: 'Yoğun, derin ve tam güven arayan iç dünya',
    summary:
      'Duygularınız yüzeyde kalmaz; sevdiğinizde de üzüldüğünüzde de derinden yaşarsınız. Herkese hemen açılmazsınız ama güvendiğiniz kişiye sonsuz bir sadakatle bağlanırsınız. Kendi başınıza kalıp duygularınızı sindirdiğiniz zamanlar size güç verir.',
    traits: ['Yoğun hisler', 'Tam güven arayışı', 'Güçlü iç direnç'],
  },
  sagittarius: {
    headline: 'Ferahlık, umut ve hareketle canlanan iç dünya',
    summary:
      'Üzerinizde baskı hissettiğinizde bunalırsınız; açık hava, yolculuk ya da yeni bir hedef ruhunuzu hemen ferahlatır. Zor duyguların içinde uzun süre kalmak yerine ileriye bakmayı seçersiniz. Samimi, esprili ve özgür ilişkiler sizi mutlu eder.',
    traits: ['Ferahlık ihtiyacı', 'İyimser kalp', 'Özgür bağlılık'],
  },
  capricorn: {
    headline: 'Duygularını ölçülü yaşayan, güvenilir ve metanetli iç dünya',
    summary:
      'Zor zamanlarda soğukkanlı kalabilir, çevrenizdekilere dayanak olabilirsiniz. Kırılganlığınızı herkese göstermekten çekinirsiniz; ancak güven duyduğunuzda çok sağlam ve ömürlük bir bağ kurarsınız. Kendinize dinlenme ve duygularınızı paylaşma izni vermek iyi gelir.',
    traits: ['Duygusal metanet', 'Kalıcı bağlılık', 'Kontrollü duruş'],
  },
  aquarius: {
    headline: 'Kendi alanına saygı duyulan, samimi ama bunaltmayan iç dünya',
    summary:
      'Aşırı kıskançlık veya baskı sizi uzaklaştırır; hem dostluk hem sevgi barındıran rahat bağlarda kendinizi güvende hissedersiniz. Duygularınıza biraz dışarıdan bakabildiğiniz için kriz anlarında sakin kalmanız kolaydır.',
    traits: ['Kişisel alan', 'Dostça sevgi', 'Sakin bakış'],
  },
  pisces: {
    headline: 'Son derece duyarlı, şefkatli ve huzur arayan iç dünya',
    summary:
      'Çevrenizdeki insanların ruh halini sünger gibi çekebilirsiniz; bu yüzden kalabalık ve gürültülü günlerin ardından sessizliğe ihtiyaç duyarsınız. Müzik, deniz kenarı, kitap ya da yaratıcı uğraşlar kalbinizi en güzel dinlendiren şeylerdir.',
    traits: ['Yüksek empati', 'Dinginlik ihtiyacı', 'Şefkatli kalp'],
  },
};

export const RISING_INTERPRETATIONS_EN: Record<ZodiacSignId, SignBriefInterpretation> = {
  aries: {
    headline: 'Direct, lively, and quick to take the first step',
    summary:
      'People notice your energy the moment you walk into a room. You prefer taking action over waiting around, and your choices tend to be clear and immediate. You wear your enthusiasm openly, and pairing that drive with patience takes you far.',
    traits: ['Quick initiative', 'Candid style', 'Bold presence'],
  },
  taurus: {
    headline: 'Calm, steady, and grounded first impression',
    summary:
      'Others naturally feel at ease around you. Rather than rushing into decisions, you like to take your time and build on solid ground. Your appreciation for comfort, quality, and steady routines shows up effortlessly in how you carry yourself.',
    traits: ['Reliability', 'Unhurried pace', 'Lasting taste'],
  },
  gemini: {
    headline: 'Curious, talkative, and quick to connect',
    summary:
      'You strike up conversations easily and keep things moving. Your mind catches small details fast, and juggling more than one interest keeps you energized. From the outside, you come across as bright, adaptable, and easy to talk to.',
    traits: ['Easy conversation', 'Quick wit', 'Versatility'],
  },
  cancer: {
    headline: 'Warm, observant, and quietly protective',
    summary:
      'In unfamiliar settings you tend to read the room first, then open up with genuine warmth once trust is built. You pick up on how people feel without needing many words, which makes others comfortable opening up to you.',
    traits: ['Genuine warmth', 'Sharp intuition', 'Caring manner'],
  },
  leo: {
    headline: 'Confident, upbeat, and naturally noticeable',
    summary:
      'You bring unmistakable warmth and presence wherever you go. Generous and encouraging by nature, you enjoy putting your heart into what you do—and seeing your effort appreciated brings out your brightest side.',
    traits: ['Natural magnetism', 'Generous spirit', 'Warm confidence'],
  },
  virgo: {
    headline: 'Thoughtful, composed, and attentive to detail',
    summary:
      'Your first impression is neat, observant, and practical. You spot tiny things others overlook and have a knack for making complicated tasks simpler. Giving yourself a little grace when you feel overly self-critical keeps you balanced.',
    traits: ['Fine attention', 'Practical sense', 'Composed look'],
  },
  libra: {
    headline: 'Gracious, balanced, and easygoing approach',
    summary:
      'You build smooth, welcoming bridges with people. Harshness puts you off, so you naturally aim for fairness and a pleasant atmosphere. Your eye for balance and polite manner win people over effortlessly.',
    traits: ['Kind tone', 'Fair-minded', 'Refined eye'],
  },
  scorpio: {
    headline: 'Composed, private, and quietly unforgettable',
    summary:
      'You rarely reveal everything at once—you prefer to observe quietly and get a real sense of who you are dealing with. Your calm focus draws curiosity, and once you commit to a person or goal, you are all in.',
    traits: ['Keen insight', 'Private nature', 'Deep commitment'],
  },
  sagittarius: {
    headline: 'Open-minded, cheerful, and free-spirited',
    summary:
      'You look at life through a wide lens instead of getting stuck on minor setbacks. Your humor, honesty, and upbeat outlook lift the mood around you. Fresh places, big ideas, and new perspectives keep you feeling alive.',
    traits: ['Optimistic view', 'Free spirit', 'Open candor'],
  },
  capricorn: {
    headline: 'Mature, steady, and quietly dependable',
    summary:
      'People read you as capable, serious about your word, and focused on real results rather than empty talk. You may seem a bit reserved at first, yet those who get to know you discover a dry sense of humor and fierce loyalty.',
    traits: ['Quiet authority', 'Strong follow-through', 'Dependable'],
  },
  aquarius: {
    headline: 'Original, independent, and refreshingly yourself',
    summary:
      'You do not feel pressured to blend into the crowd—you bring your own perspective and style. Friendly yet protective of your personal space, your openness to fresh ideas makes you an engaging and surprising presence.',
    traits: ['Original style', 'Personal freedom', 'Fresh outlook'],
  },
  pisces: {
    headline: 'Gentle, receptive, and richly imaginative',
    summary:
      'You offer a calm, non-judgmental presence that puts people at ease. You sense the mood of a room right away and thrive around music, art, and meaningful conversation. Balancing your helpfulness with clear personal boundaries keeps you refreshed.',
    traits: ['Soft presence', 'Deep empathy', 'Creative mind'],
  },
};

export const SUN_INTERPRETATIONS_EN: Record<ZodiacSignId, SignBriefInterpretation> = {
  aries: {
    headline: 'Driven, self-starting, and eager to break new ground',
    summary:
      'Starting something fresh and meeting challenges head-on gives you real vitality. Rather than waiting for permission, you trust your own instincts and learn by doing. Once your enthusiasm catches fire, few obstacles slow you down.',
    traits: ['Pioneering drive', 'High energy', 'Clear will'],
  },
  taurus: {
    headline: 'Patient, loyal, and committed to lasting value',
    summary:
      'Peace of mind, stability, and tangible results matter deeply to you. You may take your time starting a project, yet once you commit you see it through with remarkable steadiness. Simple real-world pleasures—good food, nature, a cozy home—truly recharge you.',
    traits: ['Steady patience', 'Loyalty', 'Grounded focus'],
  },
  gemini: {
    headline: 'Curious, agile, and energized by ideas and conversation',
    summary:
      'Your mind is always in motion—learning new things, trading stories, and exploring different angles keeps life interesting. Routine wears on you quickly, while writing, talking, and connecting people let your natural strengths shine.',
    traits: ['Curious mind', 'Mental agility', 'Expressive'],
  },
  cancer: {
    headline: 'Devoted, intuitive, and anchored by meaningful bonds',
    summary:
      'What matters most to you is genuine trust with the people you love. You hold memories, family, and home close to your heart. Beneath a gentle exterior lies surprising resilience whenever someone you care about needs support.',
    traits: ['Deep loyalty', 'Strong intuition', 'Protective care'],
  },
  leo: {
    headline: 'Warm-hearted, expressive, and eager to leave a mark',
    summary:
      'You want to live wholeheartedly and share what you create with others. Generous and protective toward the people in your circle, you know how to turn ordinary moments into something memorable. Balancing pride with openness makes you a natural inspiration.',
    traits: ['Creative spark', 'Big-hearted', 'Natural leader'],
  },
  virgo: {
    headline: 'Helpful, discerning, and proud of thoughtful work',
    summary:
      'You care about doing things well and making a practical difference. You have a real talent for sorting out clutter, planning ahead, and spotting how something can work better. Sincere effort means far more to you than showiness.',
    traits: ['Thoughtful craft', 'Clear logic', 'Quiet reliability'],
  },
  libra: {
    headline: 'Fair-minded, collaborative, and drawn to harmony',
    summary:
      'Life feels richer to you when it is shared in balance. Seeing every side of an issue can occasionally slow down big choices, yet your fairness and tact earn lasting respect. Beauty and gracious surroundings naturally lift your spirits.',
    traits: ['Fairness', 'Warm diplomacy', 'Eye for harmony'],
  },
  scorpio: {
    headline: 'Focused, perceptive, and uninterested in surface talk',
    summary:
      'You look past polite appearances to understand what is really going on beneath the surface. Your ability to recover from hard chapters and come back stronger is remarkable, and your loyalty to people you trust runs deep.',
    traits: ['Strong willpower', 'Perceptive eye', 'Resilience'],
  },
  sagittarius: {
    headline: 'Meaning-seeking, optimistic, and hungry to explore',
    summary:
      'Feeling boxed in drains you—you grow through travel, learning, and widening your perspective. Even during tough stretches, you rarely lose your sense of humor or hope. Your blunt honesty comes from a genuine, open heart.',
    traits: ['Wide horizon', 'Candid honesty', 'Upbeat spirit'],
  },
  capricorn: {
    headline: 'Goal-oriented, resilient, and built for the long haul',
    summary:
      'You prefer earning your progress step by step rather than leaving things to luck. You do not shy away from tough responsibilities and follow through on promises. As the years go by, you often grow lighter and enjoy the rewards of your steady effort even more.',
    traits: ['Long-term focus', 'Self-discipline', 'Proven results'],
  },
  aquarius: {
    headline: 'Independent-minded, humane, and forward-looking',
    summary:
      'You are never afraid to question outdated habits and imagine a better way forward. Friendship, fairness, and contributing to something bigger than yourself matter deeply to you. You stay level-headed under pressure and stand out through original thinking.',
    traits: ['Free thinking', 'Forward vision', 'True friendship'],
  },
  pisces: {
    headline: 'Compassionate, intuitive, and richly perceptive',
    summary:
      'You understand the world as much through feeling as through logic. You easily connect with other people’s joys and struggles, and you flourish when you carve out quiet space for creativity, reflection, and rest.',
    traits: ['Gentle kindness', 'Creative sensitivity', 'Deep insight'],
  },
};

export const MOON_INTERPRETATIONS_EN: Record<ZodiacSignId, SignBriefInterpretation> = {
  aries: {
    headline: 'Immediate, candid, and quick-moving emotional world',
    summary:
      'What you feel shows up right away—you may flare up fast when frustrated, yet you rarely hold a grudge and bounce back just as quickly. Movement, exercise, or a bit of independent space helps you reset.',
    traits: ['Honest reactions', 'Fast recovery', 'Emotional independence'],
  },
  taurus: {
    headline: 'Calmed by peace, warmth, and familiar comforts',
    summary:
      'Sudden emotional rollercoasters drain you; you thrive in steady, reassuring surroundings. You show care through presence, touch, and consistency more than grand speeches. A good meal and a quiet evening restore your balance quickly.',
    traits: ['Inner steadiness', 'Loyal affection', 'Love of comfort'],
  },
  gemini: {
    headline: 'Processes feelings best by talking and making sense of them',
    summary:
      'When something weighs on you, chatting with a close friend, writing it down, or reading something absorbing clears your head. You naturally reflect on your emotions, and you feel safest with people who genuinely engage with your thoughts.',
    traits: ['Need to share', 'Quick mood shifts', 'Mental clarity'],
  },
  cancer: {
    headline: 'Deeply feeling, devoted, and anchored by home',
    summary:
      'Your emotional memory is vivid—you remember kindness and hurt alike for a long time. Quiet time at home with family or a tight circle of trusted friends refills your energy. You often sense unspoken feelings before anyone says a word.',
    traits: ['Deep attachment', 'High sensitivity', 'Comfort of home'],
  },
  leo: {
    headline: 'Warm, loyal, and brightened by genuine appreciation',
    summary:
      'Feeling valued and expressing your affection openly feeds your spirit. Pride can sting when you feel overlooked, yet sincere warmth softens you right away. Playfulness, creative outlets, and heartfelt connection keep your spirits high.',
    traits: ['Warm affection', 'Loyal heart', 'Thrives on appreciation'],
  },
  virgo: {
    headline: 'Shows care through thoughtful, practical support',
    summary:
      'When you love someone, you naturally look for small ways to make their day easier. Overthinking can stir up restlessness, and tidying your space or sketching out a simple plan calms your mind almost immediately.',
    traits: ['Thoughtful care', 'Soothed by order', 'Grounded feelings'],
  },
  libra: {
    headline: 'Restores balance through peaceful bonds and kindness',
    summary:
      'Tension, harshness, and conflict wear you down fast. You feel most at ease in partnerships built on mutual respect and gentle communication. Speaking up for your own needs—even gently—keeps resentment from building.',
    traits: ['Need for peace', 'Sharing heart', 'Emotional grace'],
  },
  scorpio: {
    headline: 'Intense, private, and drawn to complete trust',
    summary:
      'Your feelings run deep rather than skimming the surface. You open up selectively, yet once trust is earned your devotion is unwavering. Having quiet solitude to digest strong emotions keeps you grounded and resilient.',
    traits: ['Deep feelings', 'Needs real trust', 'Inner strength'],
  },
  sagittarius: {
    headline: 'Lifted by open space, optimism, and movement',
    summary:
      'Feeling cramped or micromanaged makes you restless; fresh air, a change of scenery, or an exciting goal lifts your mood right away. You prefer looking forward rather than dwelling on heavy moods, and warm, easygoing bonds suit you best.',
    traits: ['Need for space', 'Hopeful heart', 'Free-spirited care'],
  },
  capricorn: {
    headline: 'Measured, steady, and quietly protective in hard times',
    summary:
      'You keep your cool when things get messy and often become the rock others lean on. You may hesitate to show vulnerability right away, yet your commitments run deep and lasting. Giving yourself permission to rest and share how you feel brings real relief.',
    traits: ['Emotional poise', 'Lasting loyalty', 'Steady presence'],
  },
  aquarius: {
    headline: 'Needs breathing room alongside genuine friendship',
    summary:
      'Possessiveness or heavy pressure makes you pull back; you feel safest in relationships that blend warmth with freedom and mutual respect. Stepping back to view feelings objectively helps you stay calm in tense moments.',
    traits: ['Personal space', 'Friendly warmth', 'Calm perspective'],
  },
  pisces: {
    headline: 'Deeply empathetic, tender, and drawn to quiet serenity',
    summary:
      'You easily absorb the moods of the people around you, which makes quiet downtime essential after busy days. Music, water, books, and creative daydreaming gently restore your emotional balance.',
    traits: ['Strong empathy', 'Need for calm', 'Tender heart'],
  },
};

export function getRisingInterpretation(
  signId: ZodiacSignId,
  lang: 'tr' | 'en'
): SignBriefInterpretation {
  return lang === 'en' ? RISING_INTERPRETATIONS_EN[signId] : RISING_INTERPRETATIONS[signId];
}

export function getSunInterpretation(
  signId: ZodiacSignId,
  lang: 'tr' | 'en'
): SignBriefInterpretation {
  return lang === 'en' ? SUN_INTERPRETATIONS_EN[signId] : SUN_INTERPRETATIONS[signId];
}

export function getMoonInterpretation(
  signId: ZodiacSignId,
  lang: 'tr' | 'en'
): SignBriefInterpretation {
  return lang === 'en' ? MOON_INTERPRETATIONS_EN[signId] : MOON_INTERPRETATIONS[signId];
}

