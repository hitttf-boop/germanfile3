/* GERMAN FILE — Volumes 1–3 (A1.2, A2.1, A2.2). Original content for Persian-speaking learners. */
(function () {
  const GF = (window.GF = window.GF || {});
  GF.rawVolumes = GF.rawVolumes || [];
  GF.rawVolumes.push(
    {
      id: 'gf1',
      num: '1',
      name: 'German File 1',
      cefr: 'A1.2',
      cefrLabel: 'A1 · Secure',
      color: '#2f6fb5',
      meta: 'A1 – Elementary',
      rationale: 'این جلد در سطح A1.2 (تثبیت سطح A1) جای میگیرد، زیرا زبانآموز در آن تنها با افعال منظم زمان حال مانند machen و lernen، فعل کمکی haben و ترتیب جمله با فعل در جایگاه دوم سروکار دارد. واژگان به موضوعات عینی و روزمرهای چون روال صبحگاهی، خرید، اتاقهای خانه، ساعت و غذا محدود است و تفاوت حالت فاعلی و مفعولی به شکل ساده و با مثالهای کوتاه آموزش داده میشود. متون حداکثر پنج جملهاند و جملات وابسته، زمانهای گذشته و ساختارهای پیچیده هنوز معرفی نشدهاند. بر این اساس شایستگیهای این مرحله عبارتاند از: توصیف روال روزانه، خرید کردن و پرسیدن قیمت، و معرفی اتاقهای منزل.',
      canDo: [
        'میتوانم روال روزانهام را با افعال منظم زمان حال توصیف کنم.',
        'میتوانم در فروشگاه چیزی بخرم، قیمت بپرسم و بگویم چه چیزی دارم.',
        'میتوانم اتاقهای خانهام را نام ببرم و با «es gibt» بگویم در آنها چه چیزی وجود دارد.'
      ],
      topics: [
        {
          t: 'Mein Alltag', tf: 'روزمره من', th: 'Daily routines & present tense',
          g: {
            n: 'Regelmäßige Verben im Präsens',
            fa: 'فعلهای منظم در آلمانی در زمان حال با افزودن پایانههای ثابت به ریشه صرف میشوند: ich mache، du machst، er/sie/es macht، wir machen، ihr macht، sie machen. در جمله ساده فعل صرفشده همیشه در جایگاه دوم میآید؛ بنابراین «Ich lerne jeden Tag Deutsch» درست است و «Ich jeden Tag Deutsch lerne» غلط. قیدهای زمان مانند jeden Tag معمولاً بعد از فعل و قبل از مفعول میآیند.',
            f: 'ich mache · du machst · er/sie/es macht · wir machen · ihr macht · sie machen',
            e: [['Ich mache jeden Tag Hausaufgaben.', 'من هر روز تکالیfm را انجام میدهم.'], ['Du lernst Deutsch.', 'تو آلمانی میخوانی.'], ['Er arbeitet in Berlin.', 'او در برلین کار میکند.'], ['Wir frühstücken um sieben.', 'ما ساعت هفت صبحانه میخوریم.']],
            s: [['Ich ___ jeden Tag Deutsch.', 'lerne'], ['Er ___ in einer Schule.', 'arbeitet'], ['Du ___ Hausaufgaben.', 'machst']],
            q: ['کدام جمله از نظر ترتیب کلمات درست است؟', ['Ich lerne jeden Tag Deutsch.', 'Ich jeden Tag Deutsch lerne.', 'Lerne ich jeden Tag Deutsch?'], 0, 'در جمله خبری ساده فعل صرفشده باید در جایگاه دوم بیاید.']
          },
          v: {
            s: 'Tagesablauf',
            w: [
              ['der Tag', 'der', 'die Tage', 'روز', '/taːk/', 'Mein Tag ist lang.', 'روز من طولانی است.'],
              ['machen', '—', '—', 'انجام دادن', '/ˈmaxn̩/', 'Ich mache Hausaufgaben.', 'من تکالیfm را انجام میدهم.'],
              ['lernen', '—', '—', 'یاد گرفتن', '/ˈlɛʁnən/', 'Ich lerne Deutsch.', 'من آلمانی میخوانم.'],
              ['arbeiten', '—', '—', 'کار کردن', '/ˈaʁbaɪtn̩/', 'Er arbeitet in Berlin.', 'او در برلین کار میکند.'],
              ['frühstücken', '—', '—', 'صبحانه خوردن', '/ˈfʁyːʃtʏkn̩/', 'Wir frühstücken um sieben.', 'ما ساعت هفت صبحانه میخوریم.'],
              ['die Schule', 'die', 'die Schulen', 'مدرسه', '/ˈʃuːlə/', 'Die Schule beginnt um acht.', 'مدرسه ساعت هشت شروع میشود.'],
              ['der Morgen', 'der', 'die Morgen', 'صبح', '/ˈmɔʁɡn̩/', 'Am Morgen bin ich müde.', 'صبحها خستهام.'],
              ['die Hausaufgaben', 'die', '—', 'تکالیف', '/ˈhaʊsaufɡaːbn̩/', 'Ich mache die Hausaufgaben.', 'من تکالیfm را انجام میدهم.']
            ]
          },
          p: {
            f: 'در این واحد روی صدای «ch» در «machen» و صدای «ü» در «frühstücken» تمرکز میکنیم. «ch» بعد از «a» صدای «خ» ضخیم و بعد از «i» صدای نرم «یش» است. «ü» با لبهای گرد و زبان جلو تلفظ میشود.',
            s: [['ch', 'machen', '/ˈmaxn̩/'], ['ü', 'frühstücken', '/ˈfʁyːʃtʏkn̩/'], ['sch', 'Schule', '/ˈʃuːlə/'], ['a', 'Tag', '/taːk/']],
            st: 'تکیه در «MAchen» و «LERnen» بر هجای اول است؛ در «arBEItən» روی «bei» و در «frühSTÜcken» روی «stück» است.',
            it: 'در جمله خبری «Ich lerne Deutsch» آهنگ به آرامی نزولی میشود؛ در پرسش بله/خیر «Lernst du Deutsch؟» پایان جمله صعودی است.',
            l: ['Ich mache Hausaufgaben.', 'Er arbeitet in Berlin.', 'Wir frühstücken um sieben.'],
            m: 'Ich lerne jeden Tag Deutsch und mache Hausaufgaben.'
          },
          c: {
            s: 'صبح وقتی همکلاسیها را میبینید، معمولاً میپرسید چه کاری انجام میدهند و روال روزانهتان را شرح میدهید. در آلمانی زمان را با «um» بیان میکنند: «um sieben» یعنی ساعت هفت.',
            d: [['A', 'Guten Morgen! Was machst du heute?', 'صبح بخیر! امروز چه کار میکنی؟'], ['B', 'Ich lerne Deutsch und mache Hausaufgaben.', 'من آلمانی میخوانم و تکالیfm را انجام میدهم.'], ['A', 'Um wie viel Uhr frühstückst du?', 'ساعت چند صبحانه میخوری؟'], ['B', 'Um sieben Uhr. Und du?', 'ساعت هفت. و تو؟'], ['B', 'Ich arbeite um acht.', 'من ساعت هشت کار میکنم.']],
            r: 'نقشآفرینی: روال صبحگاهی خود را برای همکلاسیتان بگویید. از «ich mache»، «ich lerne» و «um … Uhr» استفاده کنید.',
            x: [['Was machst du?', 'چه کار میکنی؟'], ['Um wie viel Uhr?', 'ساعت چند؟'], ['Jeden Tag.', 'هر روز.']]
          },
          l: {
            t: 'Ein Tag bei Anna',
            d: [['Anna', 'Guten Morgen, Jonas!', 'صبح بخیر، یوناس!'], ['Jonas', 'Hallo Anna! Was machst du jetzt?', 'سلام آنا! الان چه کار میکنی؟'], ['Anna', 'Ich frühstücke und lerne Deutsch.', 'صبحانه میخورم و آلمانی میخوانم.'], ['Jonas', 'Ich arbeite um acht.', 'من ساعت هشت کار میکنم.'], ['Anna', 'Um wie viel Uhr machst du Hausaufgaben?', 'ساعت چند تکالیف انجام میدهی؟'], ['Jonas', 'Um sechs Uhr.', 'ساعت شش.']],
            q: [['Was macht Anna jetzt?', ['Sie lernt Deutsch und frühstückt', 'Sie arbeitet', 'Sie schläft'], 0], ['Wann arbeitet Jonas?', ['Um acht', 'Um sieben', 'Um sechs'], 0]]
          },
          sp: {
            p: 'سه جمله درباره روال روزانهتان بگویید و زمان آن را هم ذکر کنید.',
            m: 'Am Morgen frühstücke ich um sieben. Ich lerne Deutsch und mache Hausaufgaben.',
            t: ['ich mache …', 'ich lerne …', 'um … Uhr']
          },
          r: {
            t: 'Annas Tag',
            x: ['Anna wohnt in Berlin. Sie lernt Deutsch und arbeitet in einem Büro. Jeden Morgen frühstückt sie um sieben.', 'Um acht arbeitet sie im Büro. Am Abend macht sie Hausaufgaben und ist müde.'],
            k: [['der Tag', 'روز'], ['jeden Morgen', 'هر صبح'], ['das Büro', 'دفتر کار'], ['der Abend', 'عصر']],
            q: [['Was macht Anna am Morgen?', ['Sie frühstückt um sieben', 'Sie arbeitet', 'Sie macht Hausaufgaben'], 0], ['Wo arbeitet Anna?', ['Im Büro', 'In der Schule', 'Zu Hause'], 0]],
            a: ['چرا میگوییم «Anna arbeitet» و نه «Anna arbeiten»؟', 'زیرا فعل با ضمیر «sie» به شکل «arbeitet» صرف میشود؛ پایانه «-et» برای او مفرد است.']
          },
          w: {
            t: 'جملات افعال منظم را مرتب کنید و جای خالی را پر کنید.',
            b: ['Ich lerne jeden Tag Deutsch', ['Ich', 'Deutsch', 'lerne', 'jeden', 'Tag']],
            g: [['Ich ___ jeden Tag Deutsch.', 'lerne', 'فعل lernen با ich'], ['Er ___ im Büro.', 'arbeitet', 'فعل arbeiten با er'], ['Du ___ Hausaufgaben.', 'machst', 'فعل machen با du']],
            m: ['چهار جمله درباره روال روزانهتان بنویسید.', 'Hallo!\nIch frühstücke um sieben.\nIch lerne Deutsch.\nIch mache Hausaufgaben.\nTschüss!'],
            c: [['Ich lernen Deutsch.', 'Ich lerne Deutsch.', 'فعل «lernen» با ضمیر «ich» پایانه «-e» میگیرد.'], ['Ich lerne jeden Tag Deutsch lerne.', 'Ich lerne jeden Tag Deutsch.', 'در یک جمله تنها یک فعل صرفشده میآید.'], ['Er arbeite in Berlin.', 'Er arbeitet in Berlin.', 'برای «er» فعل منظم پایانه «-et» میگیرد.']]
          }
        },
        {
          t: 'Im Supermarkt einkaufen', tf: 'خرید در سوپرمارکت', th: 'Shopping & prices',
          g: {
            n: 'haben + Akkusativ beim Einkaufen',
            fa: 'فعل «haben» (داشتن) صرف میشود: ich habe، du hast، er/sie hat، wir haben، ihr habt، sie haben. وقتی چیزی را میخریم، مفعول مستقیم در حالت اکوزاتیو میآید: der Apfel → den Apfel، die Milch → die Milch، das Brot → das Brot، die Äpfel → die Äpfel. تنها اسم مذکر مفرد شکلش عوض میشود (der → den). برای پرسیدن قیمت میگوییم «Wie viel kostet das؟» و پاسخ «Das kostet drei Euro».',
            f: 'ich habe · du hast · er/sie hat · wir haben · der → den · Wie viel kostet das? – Das kostet … Euro.',
            e: [['Ich habe einen Apfel.', 'من یک سیب دارم.'], ['Wie viel kostet die Milch?', 'شیر چند پول است؟'], ['Das kostet zwei Euro.', 'این دو یورو است.'], ['Wir kaufen das Brot.', 'ما نان را میخریم.']],
            s: [['Ich ___ einen Apfel.', 'habe'], ['Wie viel ___ das?', 'kostet'], ['Der Käse → ___ Käse.', 'den']],
            q: ['کدام شکل اکوزاتیو مذکر مفرد درست است؟', ['der Apfel', 'den Apfel', 'dem Apfel'], 1, 'مفعول مستقیم مذکر مفرد با «den» میآید.']
          },
          v: {
            s: 'Lebensmittel & Einkauf',
            w: [
              ['der Apfel', 'der', 'die Äpfel', 'سیب', '/ˈapfl̩/', 'Ich kaufe einen Apfel.', 'من یک سیب میخرم.'],
              ['die Milch', 'die', '—', 'شیر', '/mɪlç/', 'Die Milch kostet einen Euro.', 'شیر یک یورو است.'],
              ['das Brot', 'das', 'die Brote', 'نان', '/bʁoːt/', 'Ich habe ein Brot.', 'من یک نان دارم.'],
              ['der Käse', 'der', '—', 'پنیر', '/ˈkɛːzə/', 'Der Käse ist teuer.', 'پنیر گران است.'],
              ['das Geld', 'das', '—', 'پول', '/ɡɛlt/', 'Ich habe kein Geld.', 'من پول ندارم.'],
              ['der Euro', 'der', 'die Euro', 'یورو', '/ˈɔʏʁo/', 'Das kostet fünf Euro.', 'این پنج یورو است.'],
              ['kaufen', '—', '—', 'خریدن', '/ˈkaʊfn̩/', 'Ich kaufe Obst.', 'من میوه میخرم.'],
              ['die Kasse', 'die', 'die Kassen', 'صندوق پرداخت', '/ˈkasə/', 'Die Kasse ist dort.', 'صندوق آنجاست.']
            ]
          },
          p: {
            f: 'در «Milch» صدای «ch» نرم و در «kaufen» ترکیب «au» مانند «آو» است. «ä» در «Käse» مانند «ئه» با دهان باز تلفظ میشود. «eu» در «Euro» شبیه «اُی» است.',
            s: [['ch', 'Milch', '/mɪlç/'], ['au', 'kaufen', '/ˈkaʊfn̩/'], ['ä', 'Käse', '/ˈkɛːzə/'], ['eu', 'Euro', '/ˈɔʏʁo/']],
            st: 'تکیه در «APfel» و «KÄse» بر هجای اول است؛ در «KASSE» هم هجای اول و در «KAUfen» هجای اول تکیه دارد.',
            it: 'در پرسش «Wie viel kostet das؟» آهنگ نزولی است، چون پرسش با کلمه پرسشی آغاز میشود.',
            l: ['Ich kaufe einen Apfel.', 'Das kostet zwei Euro.', 'Die Milch, bitte.'],
            m: 'Ich kaufe einen Apfel und ein Brot. Das kostet drei Euro.'
          },
          c: {
            s: 'در سوپرمارکت آلمانی ابتدا سبد برمیدارید، اجناس را برمیدارید و نزد صندوق پرداخت میروید. پرسیدن قیمت با «Wie viel kostet …؟» و پرداخت با «Das macht … Euro» رایج است.',
            d: [['A', 'Guten Tag!', 'روز بخیر!'], ['B', 'Guten Tag! Ich möchte einen Apfel und die Milch.', 'روز بخیر! من یک سیب و شیر میخواهم.'], ['A', 'Das macht drei Euro, bitte.', 'جمعاً سه یورو، لطفاً.'], ['B', 'Hier ist das Geld.', 'پول اینجاست.'], ['A', 'Danke schön!', 'خیلی ممنون!']],
            r: 'نقشآفرینی: یکی از شما فروشنده و دیگری خریدار است. چیزهایی بخرید، قیمت بپرسید و پرداخت کنید. از «ich möchte»، «haben» و اکوزاتیو استفاده کنید.',
            x: [['Wie viel kostet das?', 'این چند پول است؟'], ['Das macht drei Euro.', 'جمعاً سه یورو میشود.'], ['Hier ist das Geld.', 'پول اینجاست.']]
          },
          l: {
            t: 'Beim Einkaufen',
            d: [['Anna', 'Hallo! Ich möchte einen Apfel und ein Brot.', 'سلام! من یک سیب و یک نان میخواهم.'], ['Verkäufer', 'Guten Tag! Das kostet zusammen drei Euro.', 'روز بخیر! این جمعاً سه یورو است.'], ['Anna', 'Und die Milch? Wie viel kostet sie?', 'و شیر؟ چند پول است؟'], ['Verkäufer', 'Die Milch kostet einen Euro.', 'شیر یک یورو است.'], ['Anna', 'Dann habe ich vier Euro.', 'پس من چهار یورو دارم.'], ['Verkäufer', 'Danke schön!', 'خیلی ممنون!']],
            q: [['Was kauft Anna?', ['Einen Apfel, ein Brot und Milch', 'Nur Brot', 'Nur einen Apfel'], 0], ['Wie viel kostet die Milch?', ['Einen Euro', 'Drei Euro', 'Vier Euro'], 0]]
          },
          sp: {
            p: 'بگویید امروز چه چیزهایی خریدهاید و قیمت آنها چقدر بود.',
            m: 'Ich kaufe einen Apfel und die Milch. Das kostet drei Euro.',
            t: ['ich habe …', 'wie viel kostet …?', 'das kostet … Euro']
          },
          r: {
            t: 'Der Einkauf',
            x: ['Anna ist im Supermarkt. Sie hat einen Apfel, ein Brot und die Milch. Der Apfel kostet einen Euro.', 'Das Brot kostet zwei Euro und die Milch kostet einen Euro. Anna hat vier Euro.'],
            k: [['der Supermarkt', 'سوپرمارکت'], ['kaufen', 'خریدن'], ['kosten', 'قیمت داشتن'], ['das Geld', 'پول']],
            q: [['Wo ist Anna?', ['Im Supermarkt', 'Im Kurs', 'Zu Hause'], 0], ['Wie viel kostet das Brot?', ['Zwei Euro', 'Einen Euro', 'Vier Euro'], 0]],
            a: ['چرا «einen Apfel» نوشته شده و نه «ein Apfel»؟', 'زیرا «Apfel» اسم مذکر مفرد و مفعول مستقیم است و حرف تعریف «der» به شکل «einen» درمیآید.']
          },
          w: {
            t: 'جملات خرید و قیمت را درست کنید.',
            b: ['Ich habe einen Apfel', ['Ich', 'einen', 'habe', 'Apfel', 'ein']],
            g: [['Ich ___ einen Apfel.', 'habe', 'فعل haben با ich'], ['Wie viel ___ das?', 'kostet', 'پرسش قیمت'], ['Ich kaufe ___ Milch.', 'die', 'حالت اکوزاتیو مونث']],
            m: ['یک یادداشت خرید کوتاه بنویسید.', 'Hallo!\nIch kaufe einen Apfel und die Milch.\nDas kostet drei Euro.\nAnna'],
            c: [['Ich habe ein Apfel.', 'Ich habe einen Apfel.', '«Apfel» مذکر است و در حالت مفعولی «einen» میخواهد.'], ['Wie viel kostet das sind?', 'Wie viel kostet das?', 'فعل «kosten» در پرسش همان شکل «kostet» را حفظ میکند.'], ['Das kostet drei Euros.', 'Das kostet drei Euro.', 'نام «Euro» بعد از عدد تغییر نمیکند.']]
          }
        },
        {
          t: 'Meine Wohnung', tf: 'آپارتمان من', th: 'Home & rooms',
          g: {
            n: 'der, die, das + es gibt',
            fa: 'اسمها در آلمانی سه جنسیت دارند: der (مذکر)، die (مونث)، das (خنثی). حفظ جنسیت همراه با اسم مهم است، چون حروف تعریف و صفتها را تعیین میکند: der Tisch، die Küche، das Zimmer. برای گفتن اینکه چیزی در جایی وجود دارد، از «es gibt» استفاده میکنیم که همیشه با اکوزاتیو میآید: «Es gibt einen Tisch im Zimmer». در پرسش «Gibt es …؟» هم همین ساختار به کار میرود.',
            f: 'der Tisch · die Küche · das Zimmer · Es gibt einen Tisch. · Gibt es ein Bad?',
            e: [['Das ist mein Zimmer.', 'این اتاق من است.'], ['Es gibt einen Tisch und zwei Stühle.', 'یک میز و دو صندلی وجود دارد.'], ['Die Küche ist klein.', 'آشپزخانه کوچک است.'], ['Gibt es ein Bad?', 'حمام وجود دارد؟']],
            s: [['___ Tisch ist groß.', 'Der'], ['Es ___ einen Tisch.', 'gibt'], ['Gibt ___ ein Bad?', 'es']],
            q: ['کدام حرف تعریف برای «Zimmer» درست است؟', ['der', 'die', 'das'], 2, '«Zimmer» اسم خنثی است و حرف تعریف «das» میخواهد.']
          },
          v: {
            s: 'Die Wohnung',
            w: [
              ['die Wohnung', 'die', 'die Wohnungen', 'آپارتمان', '/ˈvoːnʊŋ/', 'Meine Wohnung ist klein.', 'آپارتمان من کوچک است.'],
              ['das Zimmer', 'das', 'die Zimmer', 'اتاق', '/ˈtsɪmɐ/', 'Das Zimmer ist hell.', 'اتاق روشن است.'],
              ['die Küche', 'die', 'die Küchen', 'آشپزخانه', '/ˈkʏçə/', 'Die Küche ist modern.', 'آشپزخانه مدرن است.'],
              ['das Bad', 'das', 'die Bäder', 'حمام', '/baːt/', 'Das Bad ist klein.', 'حمام کوچک است.'],
              ['der Tisch', 'der', 'die Tische', 'میز', '/tɪʃ/', 'Der Tisch ist braun.', 'میز قهوهای است.'],
              ['der Stuhl', 'der', 'die Stühle', 'صندلی', '/ʃtuːl/', 'Es gibt einen Stuhl.', 'یک صندلی وجود دارد.'],
              ['das Bett', 'das', 'die Betten', 'تخت', '/bɛt/', 'Das Bett ist weich.', 'تخت نرم است.'],
              ['das Fenster', 'das', 'die Fenster', 'پنجره', '/ˈfɛnstɐ/', 'Das Fenster ist groß.', 'پنجره بزرگ است.']
            ]
          },
          p: {
            f: 'در «Küche» صدای «ü» با لبهای گرد و «ch» نرم است. در «Fenster» حرف «f» و «st» واضح خوانده میشوند. «Stuhl» با «st» آغاز میشود که شبیه «شت» است.',
            s: [['ü', 'Küche', '/ˈkʏçə/'], ['ch', 'Küche', '/ˈkʏçə/'], ['st', 'Stuhl', '/ʃtuːl/'], ['f', 'Fenster', '/ˈfɛnstɐ/']],
            st: 'تکیه در «WOHNUNG»، «ZIMMER»، «KÜCHE» و «FENSTER» بر هجای اول است.',
            it: 'در «Es gibt einen Tisch» آهنگ نزولی و در «Gibt es ein Bad؟» صعودی است.',
            l: ['Das ist mein Zimmer.', 'Es gibt einen Tisch.', 'Gibt es ein Bad?'],
            m: 'Das ist meine Wohnung. Es gibt eine Küche und ein Bad.'
          },
          c: {
            s: 'وقتی کسی خانهتانرا میبیند، معمولاً اتاقها و وسایل آنرا توصیف میکنید. در آلمانی جنسیت اسم را میگوییم و سپس با «es gibt» میگوییم چه چیزی وجود دارد.',
            d: [['A', 'Das ist meine Wohnung.', 'این آپارتمان من است.'], ['B', 'Wie groß ist sie?', 'چقدر بزرگ است؟'], ['A', 'Sie ist klein. Es gibt eine Küche und ein Bad.', 'کوچک است. یک آشپزخانه و حمام وجود دارد.'], ['B', 'Und in deinem Zimmer?', 'در اتاق تو چی؟'], ['A', 'Es gibt einen Tisch, ein Bett und ein Fenster.', 'یک میز، تخت و پنجره وجود دارد.']],
            r: 'نقشآفرینی: خانهتانرا معرفی کنید. نام اتاقها و وسایل داخل آنرا بگویید و حتماً از «es gibt» و حروف تعریف der/die/das استفاده کنید.',
            x: [['Das ist mein Zimmer.', 'این اتاق من است.'], ['Es gibt einen Tisch.', 'یک میز وجود دارد.'], ['Gibt es ein Bad?', 'حمام وجود دارد؟']]
          },
          l: {
            t: 'Eine neue Wohnung',
            d: [['Jonas', 'Das ist meine neue Wohnung.', 'این آپارتمان جدید من است.'], ['Anna', 'Wie schön! Gibt es eine Küche?', 'چهقدر قشنگ! آشپزخانه هست؟'], ['Jonas', 'Ja, die Küche ist groß.', 'بله، آشپزخانه بزرگ است.'], ['Anna', 'Und das Bad?', 'و حمام؟'], ['Jonas', 'Das Bad ist klein, aber es gibt ein Fenster.', 'حمام کوچک است، ولی پنجرهای هست.']],
            q: [['Wie ist die Küche?', ['Groß', 'Klein', 'Neu'], 0], ['Was gibt es im Bad?', ['Ein Fenster', 'Ein Bett', 'Einen Tisch'], 0]]
          },
          sp: {
            p: 'اتاقها و وسایل خانهتانرا با سه یا چهار جمله معرفی کنید.',
            m: 'Das ist meine Wohnung. Es gibt eine Küche, ein Bad und mein Zimmer.',
            t: ['das ist …', 'es gibt …', 'der/die/das …']
          },
          r: {
            t: 'Mein Zimmer',
            x: ['Meine Wohnung ist klein, aber schön. Es gibt eine Küche, ein Bad und zwei Zimmer.', 'In meinem Zimmer gibt es einen Tisch, ein Bett und ein Fenster. Die Küche ist neu.'],
            k: [['die Wohnung', 'آپارتمان'], ['das Zimmer', 'اتاق'], ['es gibt', 'وجود داشتن'], ['neu', 'جدید']],
            q: [['Wie viele Zimmer gibt es?', ['Zwei', 'Eins', 'Drei'], 0], ['Was ist im Zimmer?', ['Ein Tisch und ein Bett', 'Eine Küche', 'Ein Bad'], 0]],
            a: ['چرا در جمله «Es gibt einen Tisch» از «einen» استفاده شده است؟', 'زیرا «Tisch» مذکر مفرد است و بعد از «es gibt» حالت اکوزاتیو به کار میرود.']
          },
          w: {
            t: 'جنسیت اسمها و ساختار «es gibt» را تمرین کنید.',
            b: ['Es gibt einen Tisch im Zimmer', ['Es', 'Tisch', 'gibt', 'einen', 'im', 'Zimmer']],
            g: [['___ Küche ist klein.', 'Die', 'جنسیت مونث'], ['Es ___ ein Bett.', 'gibt', 'ساختار وجود'], ['Gibt ___ ein Fenster?', 'es', 'پرسش با es gibt']],
            m: ['چهار جمله درباره خانهتان بنویسید.', 'Hallo!\nDas ist meine Wohnung.\nEs gibt eine Küche und ein Bad.\nMein Zimmer ist klein.\nTschüss!'],
            c: [['Es gibt ein Tisch im Zimmer.', 'Es gibt einen Tisch im Zimmer.', '«Tisch» مذکر است و بعد از «es gibt» شکل اکوزاتیو «einen» لازم است.'], ['Die Zimmer ist klein.', 'Das Zimmer ist klein.', '«Zimmer» خنثی است و حرف تعریف «das» میخواهد.'], ['Gibt es einen Bad?', 'Gibt es ein Bad?', '«Bad» خنثی است و در پرسش با «es gibt» شکل «ein» به کار میرود.']]
          }
        },
        {
          t: 'Wie spät ist es?', tf: 'ساعت چیست؟', th: 'Time & numbers 60–100',
          g: {
            n: 'Uhrzeit und Zahlen 60–100',
            fa: 'برای پرسیدن ساعت میگوییم «Wie spät ist es؟» یا «Wie viel Uhr ist es؟» و پاسخ «Es ist sieben Uhr» است. در آلمانی ساعت رسمی بر مبنای ۲۴ ساعت است: «Es ist dreizehn Uhr» یعنی ساعت ۱۳. برای دقیقهها الگوی «Uhr + دقیقه» وجود دارد: «Es ist sieben Uhr dreißig» (هفت و سی دقیقه). اعداد ۶۰ تا ۱۰۰ از الگوی sechzig، siebzig، achtzig، neunzig، hundert و ترکیبهایی مانند einundachtzig (۸۱) ساخته میشوند؛ عدد کوچکتر پیش از عدد بزرگتر میآید.',
            f: 'Wie spät ist es? – Es ist sieben Uhr. · siebzig · achtzig · neunzig · hundert · Es ist acht Uhr fünfzehn.',
            e: [['Wie spät ist es?', 'ساعت چیست؟'], ['Es ist acht Uhr.', 'ساعت هشت است.'], ['Es ist sieben Uhr dreißig.', 'ساعت هفت و سی دقیقه است.'], ['Ich komme um neun Uhr.', 'من ساعت نه میآیم.']],
            s: [['Wie ___ ist es?', 'spät'], ['Es ist acht ___.', 'Uhr'], ['Es ist sieben Uhr ___. (30)', 'dreißig']],
            q: ['عدد ۸۱ در آلمانی چگونه گفته میشود؟', ['einundachtzig', 'achtzigeins', 'achtundachtzig'], 0, 'عدد کوچکتر «ein» پیش از «und» و عدد دهگانه «achtzig» میآید.']
          },
          v: {
            s: 'Uhrzeiten & Zahlen',
            w: [
              ['die Uhr', 'die', 'die Uhren', 'ساعت', '/uːɐ̯/', 'Die Uhr ist neu.', 'ساعت جدید است.'],
              ['wie spät', '—', '—', 'چند ساعت است', '/viː ʃpɛːt/', 'Wie spät ist es?', 'ساعت چیست؟'],
              ['siebzig', '—', '—', 'هفتاد', '/ˈziːptsɪç/', 'Er ist siebzig Jahre alt.', 'او هفتاد ساله است.'],
              ['achtzig', '—', '—', 'هشتاد', '/ˈaxtsɪç/', 'Mein Vater ist achtzig.', 'پدرم هشتاد ساله است.'],
              ['neunzig', '—', '—', 'نود', '/ˈnɔʏntsɪç/', 'Die Oma ist neunzig.', 'مادربزرگ نود ساله است.'],
              ['hundert', '—', '—', 'صد', '/ˈhʊndɐt/', 'Das kostet hundert Euro.', 'این صد یورو است.'],
              ['die Minute', 'die', 'die Minuten', 'دقیقه', '/miˈnuːtə/', 'Es sind zehn Minuten.', 'ده دقیقه است.'],
              ['der Abend', 'der', 'die Abende', 'عصر', '/ˈaːbɛnt/', 'Am Abend ist es kühl.', 'عصر هوا خنک است.']
            ]
          },
          p: {
            f: 'در اعداد مانند «siebzig» و «achtzig» صدای «z» شبیه «تس» و «ß» شبیه «س» تیز است. «ch» در «achtzig» صدای «خ» ضخیم است.',
            s: [['z', 'siebzig', '/ˈziːptsɪç/'], ['ß', 'dreißig', '/ˈdʁaɪsɪç/'], ['ch', 'achtzig', '/ˈaxtsɪç/'], ['eu', 'neunzig', '/ˈnɔʏntsɪç/']],
            st: 'در عدد مرکب «einundachtzig» تکیه بر «ein» است و «und» بدون تکیه خوانده میشود.',
            it: 'در «Wie spät ist es؟» آهنگ نزولی است، چون پرسش با کلمه پرسشی شروع میشود.',
            l: ['Wie spät ist es?', 'Es ist acht Uhr dreißig.', 'Es ist dreizehn Uhr.'],
            m: 'Es ist sieben Uhr dreißig. Ich komme um acht Uhr.'
          },
          c: {
            s: 'در آلمانی هنگام قرار ملاقات معمولاً ساعت را با «um» میگویند: «um neun Uhr». در مکالمات روزمره گاهی ساعت را بر مبنای ۱۲ میگویند، ولی در اعلام رسمی از ۲۴ ساعت استفاده میشود.',
            d: [['A', 'Wie spät ist es?', 'ساعت چیست؟'], ['B', 'Es ist sieben Uhr dreißig.', 'ساعت هفت و سی دقیقه است.'], ['A', 'Der Kurs beginnt um acht Uhr.', 'کلاس ساعت هشت شروع میشود.'], ['B', 'Und wann kommst du?', 'و تو کی میآیی؟'], ['A', 'Ich komme um neun Uhr.', 'من ساعت نه میآیم.']],
            r: 'نقشآفرینی: ساعت فعلی را بپرسید و زمان شروع کلاس یا قرارتان را بگویید. حتماً از «Wie spät ist es؟» و «um … Uhr» استفاده کنید.',
            x: [['Wie spät ist es?', 'ساعت چیست؟'], ['Es ist acht Uhr.', 'ساعت هشت است.'], ['Um wie viel Uhr?', 'ساعت چند؟']]
          },
          l: {
            t: 'Wie spät ist es?',
            d: [['Anna', 'Hallo Jonas! Wie spät ist es?', 'سلام یوناس! ساعت چیست؟'], ['Jonas', 'Es ist acht Uhr fünfzehn.', 'ساعت هشت و پانزده دقیقه است.'], ['Anna', 'Der Zug kommt um neun Uhr.', 'قطار ساعت نه میآید.'], ['Jonas', 'Und der Kurs?', 'و کلاس؟'], ['Anna', 'Der Kurs beginnt um dreizehn Uhr.', 'کلاس ساعت سیزده شروع میشود.']],
            q: [['Wie spät ist es?', ['Acht Uhr fünfzehn', 'Neun Uhr', 'Dreizehn Uhr'], 0], ['Wann kommt der Zug?', ['Um neun Uhr', 'Um acht Uhr', 'Um dreizehn Uhr'], 0]]
          },
          sp: {
            p: 'ساعت فعلی و زمان یک قرار مهم را بگویید.',
            m: 'Es ist jetzt acht Uhr. Ich komme um neun Uhr.',
            t: ['wie spät ist es?', 'es ist … Uhr', 'um … Uhr']
          },
          r: {
            t: 'Der Zeitplan',
            x: ['Heute beginnt der Kurs um acht Uhr. Anna kommt um sieben Uhr vierzig. Das ist früh.', 'Am Abend ist sie um neun Uhr zu Hause. Die Uhr zeigt neun Uhr dreißig.'],
            k: [['die Uhr', 'ساعت'], ['beginnen', 'شروع شدن'], ['der Abend', 'عصر'], ['früh', 'زود']],
            q: [['Wann beginnt der Kurs?', ['Um acht Uhr', 'Um neun Uhr', 'Um sieben Uhr'], 0], ['Wann ist Anna zu Hause?', ['Um neun Uhr', 'Um acht Uhr', 'Um dreizehn Uhr'], 0]],
            a: ['چرا در متن «um neun Uhr» نوشته شده و نه فقط «um neun»؟', 'زیرا برای بیان دقیق ساعت معمولاً کلمه «Uhr» بعد از عدد میآید.']
          },
          w: {
            t: 'ساعت و اعداد را بنویسید.',
            b: ['Es ist acht Uhr dreißig', ['Es', 'dreißig', 'ist', 'Uhr', 'acht']],
            g: [['Wie ___ ist es?', 'spät', 'پرسش ساعت'], ['Es ist neun ___.', 'Uhr', 'کلمه ساعت'], ['Das kostet ___ Euro. (100)', 'hundert', 'عدد صد']],
            m: ['یک پیام کوتاه درباره ساعت و قرارتان بنویسید.', 'Hallo!\nHeute beginnt der Kurs um acht Uhr.\nIch komme um neun Uhr.\nTschüss!'],
            c: [['Wie spät ist es? – Ich bin acht Uhr.', 'Wie spät ist es? – Es ist acht Uhr.', 'برای بیان ساعت از «es ist» استفاده میشود، نه «ich bin».'], ['Es ist acht Uhr dreißig Minuten.', 'Es ist acht Uhr dreißig.', 'بعد از عدد دقیقه کلمه «Minuten» تکرار نمیشود.'], ['Ich komme um acht.', 'Ich komme um acht Uhr.', 'برای بیان دقیق ساعت «Uhr» لازم است.']]
          }
        },
        {
          t: 'Im Restaurant', tf: 'در رستوران', th: 'Food & ordering',
          g: {
            n: 'Das Essen bestellen + zählbare Nomen',
            fa: 'در رستوران از عبارت «Ich möchte …» برای سفارش و «Ich habe …» برای گفتن اینکه چه چیزی دارید استفاده میکنیم. اسمهای قابل شمارش بعد از عدد معمولاً شکل جمع میگیرند: ein Apfel، zwei Äpfel؛ واژه مهم «eine Portion» (یک قسمت) هم کاربرد زیادی دارد: «Ich möchte eine Portion Reis». اسمهای غیرقابل شمارش مانند «Wasser» و «Reis» بعد از عدد بدون «ein» میآیند: «zwei Gläser Wasser» (دو لیوان آب). حرف ربط «oder» (یا) در منو رایج است.',
            f: 'Ich möchte eine Portion Reis. · zwei Äpfel · ein Glas Wasser · oder · Die Rechnung, bitte.',
            e: [['Ich möchte eine Portion Reis, bitte.', 'من یک قسمت برنج میخواهم، لطفاً.'], ['Zwei Gläser Wasser, bitte.', 'دو لیوان آب، لطفاً.'], ['Ich habe einen Teller und eine Gabel.', 'من بشقاب و چنگال دارم.'], ['Möchtest du Fleisch oder Fisch?', 'گوشت میخواهی یا ماهی؟']],
            s: [['Ich ___ eine Portion Reis.', 'möchte'], ['Zwei ___ Wasser, bitte.', 'Gläser'], ['Ich ___ einen Teller.', 'habe']],
            q: ['شکل جمع «Apfel» کدام است؟', ['Apfels', 'Äpfel', 'Äpfeln'], 1, 'جمع «Apfel» به شکل «Äpfel» است و بعد از عدد «zwei» میآید.']
          },
          v: {
            s: 'Essen & Trinken',
            w: [
              ['das Essen', 'das', '—', 'غذا', '/ˈɛsn̩/', 'Das Essen ist gut.', 'غذا خوب است.'],
              ['der Reis', 'der', '—', 'برنج', '/ʁaɪs/', 'Ich möchte Reis.', 'من برنج میخواهم.'],
              ['das Glas', 'das', 'die Gläser', 'لیوان', '/ɡlaːs/', 'Ein Glas Wasser, bitte.', 'یک لیوان آب، لطفاً.'],
              ['der Teller', 'der', 'die Teller', 'بشقاب', '/ˈtɛlɐ/', 'Ich habe einen Teller.', 'من بشقاب دارم.'],
              ['die Gabel', 'die', 'die Gabeln', 'چنگال', '/ˈɡaːbl̩/', 'Die Gabel ist hier.', 'چنگال اینجاست.'],
              ['das Fleisch', 'das', '—', 'گوشت', '/flaɪʃ/', 'Ich esse kein Fleisch.', 'من گوشت نمیخورم.'],
              ['der Fisch', 'der', 'die Fische', 'ماهی', '/fɪʃ/', 'Der Fisch ist frisch.', 'ماهی تازه است.'],
              ['die Rechnung', 'die', 'die Rechnungen', 'صورت حساب', '/ˈʁɛçnʊŋ/', 'Die Rechnung, bitte!', 'صورت حساب، لطفاً!']
            ]
          },
          p: {
            f: 'در «Fleisch» ترکیب «ei» مانند «آی» و «sch» مانند «ش» است. در «Gabel» صدای «g» نرم و در «Gläser» «ä» با دهان باز تلفظ میشود.',
            s: [['ei', 'Fleisch', '/flaɪʃ/'], ['sch', 'Fleisch', '/flaɪʃ/'], ['ä', 'Gläser', '/ˈɡlɛːzɐ/'], ['g', 'Gabel', '/ˈɡaːbl̩/']],
            st: 'تکیه در «ESsen»، «REIS» و «GAbel» بر هجای اول است؛ در «GLÄser» روی «ä» است.',
            it: 'در سفارش «Ich möchte eine Portion Reis, bitte» آهنگ نزولی و لحن نرم است.',
            l: ['Ich möchte eine Portion Reis.', 'Ein Glas Wasser, bitte.', 'Die Rechnung, bitte.'],
            m: 'Ich möchte eine Portion Reis und ein Glas Wasser, bitte.'
          },
          c: {
            s: 'در رستوران آلمانی ابتدا منو را میگیرید، سپس سفارش میدهید و در پایان صورت حساب میخواهید. سفارش با «Ich möchte» و «bitte» مؤدبانهتر است. پیشخدمت معمولاً میپرسد «Was möchten Sie essen؟».',
            d: [['A', 'Guten Abend! Was möchten Sie essen?', 'عصر بخیر! میخواهید چه چیزی بخورید؟'], ['B', 'Ich möchte eine Portion Reis und Fisch, bitte.', 'من یک قسمت برنج و ماهی میخواهم، لطفاً.'], ['A', 'Und zu trinken?', 'و برای نوشیدن؟'], ['B', 'Ein Glas Wasser, bitte.', 'یک لیوان آب، لطفاً.'], ['A', 'Das macht vierzehn Euro.', 'جمعاً چهارده یورو میشود.'], ['B', 'Die Rechnung, bitte.', 'صورت حساب، لطفاً.']],
            r: 'نقشآفرینی: یکی پیشخدمت و دیگری مهمان است. غذا و نوشیدنی سفارش دهید، قیمت بپرسید و صورت حساب بگیرید. از «ich möchte» و اسمهای قابل شمارش استفاده کنید.',
            x: [['Was möchten Sie essen?', 'چه میخواهید بخورید؟'], ['Ich möchte eine Portion …', 'من یک قسمت … میخواهم.'], ['Die Rechnung, bitte.', 'صورت حساب، لطفاً.']]
          },
          l: {
            t: 'Ein Abend im Restaurant',
            d: [['Kellner', 'Guten Abend! Was möchten Sie?', 'عصر بخیر! چه میخواهید؟'], ['Anna', 'Ich möchte eine Portion Reis und einen Fisch.', 'من یک قسمت برنج و یک ماهی میخواهم.'], ['Kellner', 'Und etwas zu trinken?', 'و چیزی برای نوشیدن؟'], ['Anna', 'Zwei Gläser Wasser, bitte.', 'دو لیوان آب، لطفاً.'], ['Kellner', 'Das kostet zwölf Euro.', 'این دوازده یورو است.'], ['Anna', 'Danke! Die Rechnung, bitte.', 'ممنون! صورت حساب، لطفاً.']],
            q: [['Was möchte Anna essen?', ['Reis und Fisch', 'Nur Reis', 'Fleisch'], 0], ['Wie viel kostet es?', ['Zwölf Euro', 'Zwei Euro', 'Vierzehn Euro'], 0]]
          },
          sp: {
            p: 'سفارش غذای خود را در رستوران بگویید.',
            m: 'Guten Tag, ich möchte eine Portion Reis und ein Glas Wasser, bitte.',
            t: ['ich möchte …', 'eine Portion …', 'ein Glas …']
          },
          r: {
            t: 'Das Abendessen',
            x: ['Anna und Jonas sind im Restaurant. Anna möchte Reis und Fisch. Jonas möchte eine Portion Fleisch.', 'Sie haben zwei Gläser Wasser. Das Essen kostet zwölf Euro und schmeckt gut.'],
            k: [['das Restaurant', 'رستوران'], ['die Portion', 'قسمت / سهم'], ['schmecken', 'مزه داشتن'], ['der Kellner', 'پیشخدمت']],
            q: [['Wo sind Anna und Jonas?', ['Im Restaurant', 'Im Supermarkt', 'Zu Hause'], 0], ['Was möchte Anna?', ['Reis und Fisch', 'Fleisch', 'Nur Wasser'], 0]],
            a: ['چرا عبارت «eine Portion Reis» به کار رفته است؟', 'زیرا «Reis» بدون حرف تعریف میآید و «eine Portion» مقدار آن را مشخص میکند.']
          },
          w: {
            t: 'سفارش غذا را کامل کنید و جملات را درست بنویسید.',
            b: ['Ich möchte eine Portion Reis', ['Ich', 'Reis', 'möchte', 'eine', 'Portion']],
            g: [['Ich ___ eine Portion Reis.', 'möchte', 'سفارش مؤدبانه'], ['Zwei ___ Wasser, bitte.', 'Gläser', 'جمع لیوان'], ['Die ___, bitte.', 'Rechnung', 'درخواست صورت حساب']],
            m: ['سفارش کوتاه خود را بنویسید.', 'Guten Tag!\nIch möchte eine Portion Reis und ein Glas Wasser, bitte.\nDanke schön!\nAnna'],
            c: [['Ich möchte eine Portion Reis bitte.', 'Ich möchte eine Portion Reis, bitte.', 'پیش از «bitte» معمولاً ویرگول میآید.'], ['Zwei Glas Wasser, bitte.', 'Zwei Gläser Wasser, bitte.', 'بعد از عدد «zwei» اسم «Glas» به شکل جمع «Gläser» میآید.'], ['Ich möchte einen Reis.', 'Ich möchte eine Portion Reis.', '«Reis» اسم غیرقابل شمارش است و مستقیم با «einen» نمیتواند بیاید.']]
          }
        },
        {
          t: 'Freizeit und Hobbys', tf: 'اوقات فراغت و سرگرمیها', th: 'Hobbies & gern/aber',
          g: {
            n: 'gern + aber im Präsens',
            fa: 'کلمه «gern» (با علاقه) قبل یا بعد از فعل میآید و نشان میدهد کسی کاری را دوست دارد: «Ich lese gern». حرف ربط «aber» (اما) دو جمله را به هم وصل میکند و بعد از آن ترتیب جمله طبیعی است: «Ich lese gern, aber mein Bruder spielt Fußball». عبارت «gern haben» به معنای «دوست داشتن» است: «Ich habe gern Musik». در جمله با دو فعل، فعل صرفشده در جایگاه دوم و فعل اصلی در انتها میآید.',
            f: 'Ich lese gern. · Sie spielt gern Fußball. · …, aber … · Ich habe gern Musik.',
            e: [['Ich lese gern Bücher.', 'من خواندن کتاب را دوست دارم.'], ['Mein Bruder spielt gern Fußball.', 'برادرم فوتبال بازی کردن را دوست دارد.'], ['Ich singe gern, aber ich tanze nicht.', 'من آواز خواندن را دوست دارم، ولی رقص نمیکنم.'], ['Wir haben gern Musik.', 'ما موسیقی را دوست داریم.']],
            s: [['Ich ___ gern Bücher.', 'lese'], ['Er spielt ___ Fußball.', 'gern'], ['Ich singe gern, ___ ich tanze nicht.', 'aber']],
            q: ['کدام جمله با «aber» درست است؟', ['Ich lese gern, aber mein Bruder spielt Fußball.', 'Ich lese gern, mein Bruder aber spielt Fußball.', 'Aber ich lese gern mein Bruder spielt Fußball.'], 0, '«aber» میان دو جمله میآید و جمله دوم ترتیب عادی خود را حفظ میکند.']
          },
          v: {
            s: 'Freizeit & Hobbys',
            w: [
              ['die Freizeit', 'die', '—', 'اوقات فراغت', '/ˈfʁaɪtsaɪt/', 'In der Freizeit lese ich gern.', 'در اوقات فراغت کتاب میخوانم.'],
              ['das Hobby', 'das', 'die Hobbys', 'سرگرمی', '/ˈhɔbi/', 'Mein Hobby ist Lesen.', 'سرگرمی من خواندن است.'],
              ['lesen', '—', '—', 'خواندن', '/ˈleːzn̩/', 'Ich lese gern.', 'من دوست دارم بخوانم.'],
              ['spielen', '—', '—', 'بازی کردن / نواختن', '/ˈʃpiːlən/', 'Sie spielt Klavier.', 'او پیانو مینوازد.'],
              ['der Fußball', 'der', 'die Fußbälle', 'فوتبال', '/ˈfuːsbal/', 'Wir spielen Fußball.', 'ما فوتبال بازی میکنیم.'],
              ['die Musik', 'die', '—', 'موسیقی', '/muˈziːk/', 'Ich habe gern Musik.', 'من موسیقی را دوست دارم.'],
              ['tanzen', '—', '—', 'رقصیدن', '/ˈtsantsn̩/', 'Sie tanzt gern.', 'او دوست دارد برقصد.'],
              ['das Kino', 'das', 'die Kinos', 'سینما', '/ˈtsiːno/', 'Wir gehen gern ins Kino.', 'ما دوست داریم به سینما برویم.']
            ]
          },
          p: {
            f: 'در «Freizeit» ترکیب «ei» مانند «آی» و «z» شبیه «تس» است. «sp» در «spielen» شبیه «شت» بدون «پ» اضافی خوانده میشود.',
            s: [['ei', 'Freizeit', '/ˈfʁaɪtsaɪt/'], ['z', 'tanzen', '/ˈtsantsn̩/'], ['sp', 'spielen', '/ˈʃpiːlən/'], ['ch', 'Buch', '/buːx/']],
            st: 'تکیه در «FREIzeit»، «HOBby» و «MUsik» بر هجای اول است؛ در «spieLEN» هجای دوم تکیه دارد.',
            it: 'در جمله «Ich lese gern, aber mein Bruder spielt Fußball» پس از «aber» مکث کوتاهی ایجاد میشود و آهنگ دوباره شروع میشود.',
            l: ['Ich lese gern.', 'Sie spielt gern Fußball.', 'Ich singe gern, aber ich tanze nicht.'],
            m: 'In der Freizeit lese ich gern und spiele Fußball.'
          },
          c: {
            s: 'وقتی از سرگرمیها صحبت میکنیم، معمولاً میگوییم چه کاری را با علاقه انجام میدهیم و چه کاری را نه. «gern» علاقه را میرساند و «aber» دو نظر متفاوت را به هم وصل میکند.',
            d: [['A', 'Was machst du in der Freizeit?', 'در اوقات فراغت چه کار میکنی؟'], ['B', 'Ich lese gern und spiele gern Fußball.', 'دوست دارم بخوانم و فوتبال بازی کنم.'], ['A', 'Ich singe gern, aber ich tanze nicht.', 'من آواز دوست دارم، ولی رقص نمیکنم.'], ['B', 'Hast du ein Hobby?', 'سرگرمی داری؟'], ['A', 'Ja, mein Hobby ist Musik.', 'بله، سرگرمی من موسیقی است.']],
            r: 'نقشآفرینی: بگویید کدام کارها را با علاقه انجام میدهید و کدام کارها را نه. حتماً از «gern» و «aber» در یک جمله استفاده کنید.',
            x: [['Was machst du gern?', 'دوست داری چه کاری کنی؟'], ['Ich lese gern.', 'من دوست دارم بخوانم.'], ['Aber ich tanze nicht.', 'اما من رقص نمیکنم.']]
          },
          l: {
            t: 'Hobbys im Kurs',
            d: [['Anna', 'Was machst du in der Freizeit, Jonas?', 'در اوقات فراغت چه کار میکنی، یوناس؟'], ['Jonas', 'Ich spiele gern Fußball und lese gern.', 'دوست دارم فوتبال بازی کنم و کتاب بخوانم.'], ['Anna', 'Ich singe gern, aber ich spiele kein Klavier.', 'من آواز دوست دارم، ولی پیانو نمینوازم.'], ['Jonas', 'Hast du gern Musik?', 'موسیقی را دوست داری؟'], ['Anna', 'Ja, sehr gern!', 'بله، خیلی دوست دارم!']],
            q: [['Was macht Jonas gern?', ['Fußball spielen und lesen', 'Singen', 'Tanzen'], 0], ['Was macht Anna nicht?', ['Klavier spielen', 'Singen', 'Lesen'], 0]]
          },
          sp: {
            p: 'دو سرگرمی خود و یک کاری که دوست ندارید بگویید.',
            m: 'Ich lese gern und spiele gern Fußball, aber ich tanze nicht.',
            t: ['ich … gern', 'aber …', 'mein Hobby ist …']
          },
          r: {
            t: 'Meine Freizeit',
            x: ['In meiner Freizeit lese ich gern Bücher. Ich spiele auch gern Fußball mit meinen Freunden.', 'Mein Bruder spielt gern Klavier, aber er tanzt nicht. Wir haben gern Musik.'],
            k: [['die Freizeit', 'اوقات فراغت'], ['gern', 'با علاقه'], ['aber', 'اما'], ['der Freund', 'دوست']],
            q: [['Was macht der Autor gern?', ['Lesen und Fußball spielen', 'Tanzen', 'Klavier spielen'], 0], ['Was macht der Bruder nicht?', ['Tanzt nicht', 'Spielt nicht Klavier', 'Liest nicht'], 0]],
            a: ['چرا جمله دوم با «aber» شروع شده است؟', 'زیرا آن جمله نکهای برخلاف جمله اول بیان میکند؛ «aber» به معنای «اما» است و دو جمله را وصل میکند.']
          },
          w: {
            t: 'جملات علاقه و تضاد را درست کنید.',
            b: ['Ich lese gern, aber ich tanze nicht', ['Ich', 'aber', 'lese', 'tanze', 'gern', 'ich', 'nicht']],
            g: [['Ich ___ gern Bücher.', 'lese', 'فعل lesen با ich'], ['Er spielt ___ Fußball.', 'gern', 'بیان علاقه'], ['Ich singe gern, ___ ich tanze nicht.', 'aber', 'حرف ربط تضاد']],
            m: ['چهار جمله درباره سرگرمیهایتان بنویسید.', 'Hallo!\nIn der Freizeit lese ich gern.\nIch spiele gern Fußball, aber ich tanze nicht.\nMein Hobby ist Musik.\nTschüss!'],
            c: [['Ich lese gern aber ich tanze nicht.', 'Ich lese gern, aber ich tanze nicht.', 'پیش از «aber» معمولاً ویرگول میآید.'], ['Ich gern lese Bücher.', 'Ich lese gern Bücher.', '«gern» معمولاً بعد از فعل یا قبل از آن میآید.'], ['Mein Hobby ist lesen.', 'Mein Hobby ist Lesen.', 'وقتی اسم از فعل ساخته شود و بعد از «ist» بیاید، با حرف بزرگ نوشته میشود.']]
          }
        }
      ]
    },
    {
      id: 'gf2',
      num: '2',
      name: 'German File 2',
      cefr: 'A2.1',
      cefrLabel: 'A2 · Entry',
      color: '#3a8f6a',
      meta: 'A2 – Pre-Intermediate',
      rationale: 'این جلد در سطح A2.1 (ورود به A2) جای میگیرد، زیرا زبانآموز در آن افعال وجهی مانند können و müssen و wollen، حالت داتیو، افعال جداپذیر و زمان گذشته Perfekt با فعلهای کمکی sein و haben را میآموزد. جملات نسبت به جلد پیشین طولانیتر میشوند و توالی کارها و تجربیات ساده گذشته را بیان میکنند، ولی از جملات وابسته پیچیده و افعال شرطی خبری نیست. متون شامل دو تا چهار پاراگراف کوتاهاند و شایستگیها عبارتاند از: بیان توانایی و نیاز، پرسیدن مسیر، تعریف تعطیلات گذشته و خرید لباس.',
      canDo: [
        'میتوانم بگویم چه کاری بلدم، چه کاری باید بکنم و چه میخواهم.',
        'میتوانم مسیر را بپرسم و بگویم یک مکان کجاست.',
        'میتوانم با Perfekt درباره تعطیلات و اتفاقات دیروز صحبت کنم.'
      ],
      topics: [
        {
          t: 'Können, müssen, wollen', tf: 'بلد بودن،مجبور بودن،خواستن', th: 'Modal verbs',
          g: {
            n: 'Die Modalverben können, müssen, wollen',
            fa: 'افعال وجهی können (بلد بودن)، müssen (باید) و wollen (خواستن) الگوی ویژهای دارند: ich kann، du kannst، er/sie/es kann، wir können، ihr könnt، sie können. فعل وجهی در جایگاه دوم میآید و فعل اصلی به شکل مصدر (Infinitiv) در انتهای جمله قرار میگیرد: «Ich kann Deutsch sprechen». «müssen» نیاز یا اجبار را میرساند: «Ich muss heute lernen» و «wollen» خواست را: «Wir wollen ins Kino gehen».',
            f: 'ich kann · du kannst · er kann · wir können · ihr könnt · sie können · Ich muss lernen. · Wir wollen gehen.',
            e: [['Ich kann gut Deutsch sprechen.', 'من آلمانی را خوب حرف میزنم.'], ['Du musst heute Hausaufgaben machen.', 'تو امروز باید تکالیفت را انجام دهی.'], ['Wir wollen ins Kino gehen.', 'ما میخواهیم به سینما برویم.'], ['Kannst du Klavier spielen?', 'تو پیانو مینوازی؟']],
            s: [['Ich ___ Deutsch sprechen.', 'kann'], ['Du ___ heute lernen.', 'musst'], ['Wir ___ ins Kino gehen.', 'wollen']],
            q: ['کدام جمله از نظر جایگاه فعل درست است؟', ['Ich kann Deutsch sprechen.', 'Ich kann sprechen Deutsch.', 'Ich Deutsch kann sprechen.'], 0, 'فعل وجهی در جایگاه دوم و فعل اصلی به شکل مصدر در انتهای جمله میآید.']
          },
          v: {
            s: 'Fähigkeiten & Pflichten',
            w: [
              ['können', '—', '—', 'بلد بودن / توانستن', '/ˈkœnən/', 'Ich kann schwimmen.', 'من شنا بلدم.'],
              ['müssen', '—', '—', 'باید', '/ˈmʏsn̩/', 'Ich muss heute lernen.', 'من امروز باید درس بخوانم.'],
              ['wollen', '—', '—', 'خواستن', '/ˈvɔlən/', 'Ich will Kaffee trinken.', 'من میخواهم قهوه بنوشم.'],
              ['sprechen', '—', '—', 'صحبت کردن', '/ˈʃpʁɛçn̩/', 'Ich spreche Deutsch.', 'من آلمانی صحبت میکنم.'],
              ['schwimmen', '—', '—', 'شنا کردن', '/ˈʃvɪmən/', 'Sie kann schwimmen.', 'او شنا بلد است.'],
              ['lernen', '—', '—', 'یاد گرفتن / درس خواندن', '/ˈlɛʁnən/', 'Ich muss viel lernen.', 'باید خیلی درس بخوانم.'],
              ['die Aufgabe', 'die', 'die Aufgaben', 'تکلیف / وظیفه', '/ˈaʊfɡaːbə/', 'Das ist meine Aufgabe.', 'این وظیفه من است.'],
              ['der Kurs', 'der', 'die Kurse', 'دوره / کلاس', '/kʊʁs/', 'Der Kurs ist heute.', 'کلاس امروز است.']
            ]
          },
          p: {
            f: 'در «können» صدای «ö» با لبهای گرد و «k» محکم است. «ü» در «müssen» شبیه «ی» با لبهای گرد و «sp» در «sprechen» شبیه «شت» بدون «پ» اضافی است.',
            s: [['ö', 'können', '/ˈkœnən/'], ['ü', 'müssen', '/ˈmʏsn̩/'], ['sp', 'sprechen', '/ˈʃpʁɛçn̩/'], ['ch', 'Buch', '/buːx/']],
            st: 'تکیه در «KÖNnen»، «MÜSsen» و «WOLLen» بر هجای اول است.',
            it: 'در پرسش «Kannst du schwimmen؟» آهنگ صعودی و در پاسخ «Ja, ich kann» نزولی است.',
            l: ['Ich kann Deutsch sprechen.', 'Ich muss heute lernen.', 'Wir wollen ins Kino gehen.'],
            m: 'Ich kann Deutsch sprechen, aber ich muss heute lernen.'
          },
          c: {
            s: 'در مکالمات روزمره معمولاً میپرسیم کسی چه کاری بلد است یا چه کاری باید انجام دهد. پاسخها کوتاهاند: «Ja, ich kann» یا «Nein, ich kann nicht».',
            d: [['A', 'Kannst du schwimmen?', 'شنا بلدی؟'], ['B', 'Ja, ich kann gut schwimmen. Und du?', 'بله، خوب شنا بلدم. تو چطور؟'], ['A', 'Ich kann nicht schwimmen, aber ich will lernen.', 'شنا بلد نیستم، ولی میخواهم یاد بگیرم.'], ['B', 'Heute müssen wir nicht lernen.', 'امروز نباید درس بخوانیم.'], ['A', 'Wir wollen ins Kino gehen.', 'ما میخواهیم به سینما برویم.']],
            r: 'نقشآفرینی: بپرسید طرف مقابل چه کاری بلد است و چه کاری باید بکند. از «kannst du …؟»، «ich muss …» و «ich will …» استفاده کنید.',
            x: [['Kannst du …?', 'بلدی …؟'], ['Ich muss …', 'باید …'], ['Ich will …', 'من میخواهم …']]
          },
          l: {
            t: 'Was kannst du?',
            d: [['Anna', 'Jonas, kannst du Klavier spielen?', 'یوناس، پیانو مینوازی؟'], ['Jonas', 'Nein, aber ich kann gut schwimmen.', 'نه، ولی شنا خوب بلدم.'], ['Anna', 'Ich kann Deutsch sprechen und singen.', 'من آلمانی حرف میزنم و آواز میخوانم.'], ['Jonas', 'Musst du heute viel lernen?', 'امروز باید زیاد درس بخوانی؟'], ['Anna', 'Ja, ich muss drei Aufgaben machen.', 'بله، باید سه تکلیف انجام دهم.']],
            q: [['Was kann Jonas?', ['Schwimmen', 'Klavier spielen', 'Singen'], 0], ['Was muss Anna machen?', ['Drei Aufgaben', 'Nichts', 'Nur schwimmen'], 0]]
          },
          sp: {
            p: 'بگویید چه کاری بلدید، امروز باید چه کاری کنید و چه میخواهید.',
            m: 'Ich kann ... Ich muss heute ... Und ich will ...',
            t: ['ich kann …', 'ich muss …', 'ich will …']
          },
          r: {
            t: 'Ein voller Tag',
            x: ['Jonas kann gut schwimmen, aber er kann nicht Klavier spielen. Heute muss er drei Aufgaben machen.', 'Er will am Abend ins Kino gehen. Anna kann Deutsch sprechen und singt gern.'],
            k: [['können', 'بلد بودن'], ['müssen', 'باید'], ['wollen', 'خواستن'], ['die Aufgabe', 'تکلیف']],
            q: [['Was kann Jonas?', ['Schwimmen', 'Singen', 'Klavier spielen'], 0], ['Was will Jonas am Abend?', ['Ins Kino gehen', 'Schwimmen', 'Lernen'], 0]],
            a: ['چرا فعل «spielen» در انتهای جمله «Jonas kann nicht Klavier spielen» آمده است؟', 'زیرا بعد از فعل وجهی، فعل اصلی به شکل مصدر در آخر جمله قرار میگیرد.']
          },
          w: {
            t: 'جملات افعال وجهی را کامل کنید.',
            b: ['Ich kann Deutsch sprechen', ['Ich', 'sprechen', 'kann', 'Deutsch']],
            g: [['Ich ___ Deutsch sprechen.', 'kann', 'فعل können با ich'], ['Du ___ heute lernen.', 'musst', 'فعل müssen با du'], ['Wir ___ ins Kino gehen.', 'wollen', 'فعل wollen با wir']],
            m: ['سه جمله درباره تواناییها و کارهایتان بنویسید.', 'Hallo!\nIch kann Deutsch sprechen.\nIch muss heute lernen.\nIch will ins Kino gehen.\nTschüss!'],
            c: [['Ich kann Deutsch sprechen kann.', 'Ich kann Deutsch sprechen.', 'در جمله تنها یک فعل وجهی صرفشده میآید.'], ['Ich kann sprechen Deutsch.', 'Ich kann Deutsch sprechen.', 'فعل اصلی بعد از فعل وجهی به شکل مصدر و در انتهای جمله میآید.'], ['Ich muss heute lerne.', 'Ich muss heute lernen.', 'بعد از «muss» فعل اصلی به شکل مصدر «lernen» میآید.']]
          }
        },
        {
          t: 'Wo ist der Bahnhof?', tf: 'ایستگاه کجاست؟', th: 'Directions & places',
          g: {
            n: 'Wegbeschreibung: links, rechts, geradeaus',
            fa: 'برای پرسیدن مسیر میگوییم «Wo ist der Bahnhof؟» یا «Wie komme ich zum Bahnhof؟». جهتها عبارتاند از links (چپ)، rechts (راست) و geradeaus (مستقیم). با «zu» و حالت داتیو به مقصد میرسیم: «zum Bahnhof» (zu + dem) و «zur Kirche» (zu + der). فعل «gehen» در این سطح به شکل «ich gehe»، «du gehst» صرف میشود و همراه مقصد میآید: «Ich gehe zum Bahnhof».',
            f: 'links · rechts · geradeaus · Wo ist …? · Wie komme ich zum …? · Ich gehe zur …',
            e: [['Wie komme ich zum Bahnhof?', 'چگونه به ایستگاه بروم؟'], ['Gehen Sie geradeaus, dann links.', 'مستقیم بروید، سپس چپ.'], ['Die Post ist rechts.', 'پستخانه سمت راست است.'], ['Ich gehe zur Kirche.', 'من به کلیسا میروم.']],
            s: [['Wie komme ich ___ Bahnhof?', 'zum'], ['Gehen Sie ___, dann rechts.', 'geradeaus'], ['Die Bank ist ___.', 'links']],
            q: ['عبارت «zum» از ترکیب کدام دو واژه ساخته شده است؟', ['zu + dem', 'zu + der', 'zu + den'], 0, '«Bahnhof» مذکر است و «zu dem» به شکل «zum» کوتاه میشود.']
          },
          v: {
            s: 'Orte in der Stadt',
            w: [
              ['der Bahnhof', 'der', 'die Bahnhöfe', 'ایستگاه قطار', '/ˈbaːnhoːf/', 'Der Bahnhof ist hier.', 'ایستگاه اینجاست.'],
              ['die Post', 'die', '—', 'پستخانه', '/pɔst/', 'Die Post ist links.', 'پستخانه سمت چپ است.'],
              ['die Bank', 'die', 'die Banken', 'بانک', '/baŋk/', 'Ich gehe zur Bank.', 'من به بانک میروم.'],
              ['die Kirche', 'die', 'die Kirchen', 'کلیسا', '/ˈkɪʁçə/', 'Die Kirche ist rechts.', 'کلیسا سمت راست است.'],
              ['der Markt', 'der', 'die Märkte', 'بازار', '/maʁkt/', 'Der Markt ist groß.', 'بازار بزرگ است.'],
              ['geradeaus', '—', '—', 'مستقیم', '/ɡəˈʁaːtɐaʊs/', 'Gehen Sie geradeaus!', 'مستقیم بروید!'],
              ['links', '—', '—', 'چپ', '/lɪŋks/', 'Links ist die Post.', 'سمت چپ پستخانه است.'],
              ['rechts', '—', '—', 'راست', '/ʁɛçts/', 'Rechts ist der Markt.', 'سمت راست بازار است.']
            ]
          },
          p: {
            f: 'در «Bahnhof» صدای «h» خاموش است و «Bahn» با «آ» کشیده خوانده میشود. «ch» در «Kirche» نرم و «g» در «geradeaus» محکم است.',
            s: [['h', 'Bahnhof', '/ˈbaːnhoːf/'], ['ch', 'Kirche', '/ˈkɪʁçə/'], ['g', 'geradeaus', '/ɡəˈʁaːtɐaʊs/'], ['r', 'rechts', '/ʁɛçts/']],
            st: 'تکیه در «BAHNhof» و «KIRche» بر هجای اول و در «geraDEaus» روی «de» است.',
            it: 'در پرسش «Wo ist der Bahnhof؟» آهنگ نزولی و در «Wie komme ich …؟» کمی صعودی میشود.',
            l: ['Wo ist der Bahnhof?', 'Gehen Sie geradeaus!', 'Die Post ist links.'],
            m: 'Gehen Sie geradeaus, dann rechts. Der Bahnhof ist links.'
          },
          c: {
            s: 'در خیابان معمولاً از رهگذران مسیر میپرسند. آلمانیها پرسش را با «Entschuldigung» آغاز میکنند و جهت را با دست نشان میدهند. عبارت «Wie komme ich zum …؟» کاملاً رایج است.',
            d: [['A', 'Entschuldigung, wo ist der Bahnhof?', 'ببخشید، ایستگاه قطار کجاست؟'], ['B', 'Gehen Sie geradeaus, dann links.', 'مستقیم بروید، سپس چپ.'], ['A', 'Ist die Bank auch dort?', 'بانک هم آنجاست؟'], ['B', 'Nein, die Bank ist rechts, neben der Post.', 'نه، بانک سمت راست، کنار پستخانه است.'], ['A', 'Vielen Dank!', 'خیلی ممنون!']],
            r: 'نقشآفرینی: یک نفر مسافر و دیگری رهگذر است. مسیر ایستگاه یا بانک را بپرسید و جهت را با «links»، «rechts» و «geradeaus» توضیح دهید.',
            x: [['Entschuldigung, wo ist …?', 'ببخشید، … کجاست؟'], ['Gehen Sie geradeaus.', 'مستقیم بروید.'], ['Es ist links/rechts.', 'سمت چپ/راست است.']]
          },
          l: {
            t: 'Der Weg zum Bahnhof',
            d: [['Anna', 'Entschuldigung, wie komme ich zum Bahnhof?', 'ببخشید، چگونه به ایستگاه بروم؟'], ['Passant', 'Gehen Sie geradeaus und dann links.', 'مستقیم بروید و سپس چپ.'], ['Anna', 'Ist die Post auch links?', 'پستخانه هم سمت چپ است؟'], ['Passant', 'Nein, die Post ist rechts.', 'نه، پستخانه سمت راست است.'], ['Anna', 'Vielen Dank!', 'خیلی ممنون!']],
            q: [['Wohin will Anna?', ['Zum Bahnhof', 'Zur Bank', 'Zur Kirche'], 0], ['Wo ist die Post?', ['Rechts', 'Links', 'Geradeaus'], 0]]
          },
          sp: {
            p: 'مسیری را از محل فعلیتان تا یک مکان مهم توضیح دهید.',
            m: 'Gehen Sie geradeaus, dann links. Die Bank ist rechts.',
            t: ['gehen Sie …', 'links / rechts', 'zum / zur …']
          },
          r: {
            t: 'In der Stadt',
            x: ['Anna ist in der Stadt. Sie sucht den Bahnhof. Sie geht geradeaus und dann links.', 'Die Post ist rechts, die Bank ist links. Der Bahnhof ist neben der Kirche.'],
            k: [['der Bahnhof', 'ایستگاه قطار'], ['geradeaus', 'مستقیم'], ['neben', 'کنار'], ['suchen', 'جستجو کردن']],
            q: [['Was sucht Anna?', ['Den Bahnhof', 'Die Bank', 'Die Post'], 0], ['Wo ist der Bahnhof?', ['Neben der Kirche', 'Neben der Bank', 'Rechts'], 0]],
            a: ['چرا گفته میشود «neben der Kirche» و نه «neben die Kirche»؟', 'زیرا «neben» در بیان مکان ثابت با حالت داتیو میآید و «der Kirche» شکل داتیو مونث است.']
          },
          w: {
            t: 'دستورالعمل مسیر را بنویسید.',
            b: ['Gehen Sie geradeaus, dann links', ['Gehen', 'dann', 'Sie', 'links', 'geradeaus']],
            g: [['Wie komme ich ___ Bahnhof?', 'zum', 'zu + dem'], ['Gehen Sie ___, dann rechts.', 'geradeaus', 'جهت'], ['Die Post ist ___.', 'links', 'سمت چپ']],
            m: ['چگونه رسیدن به یک مکان را توضیح میدهید؟ بنویسید.', 'Hallo!\nGehen Sie geradeaus, dann links.\nDie Bank ist rechts.\nViele Grüße\nAnna'],
            c: [['Ich gehe zu der Bahnhof.', 'Ich gehe zum Bahnhof.', '«Bahnhof» مذکر است و «zu dem» به «zum» تبدیل میشود.'], ['Die Bank ist link.', 'Die Bank ist links.', 'کلمه جهت «links» شکل ثابتی است و تغییر نمیکند.'], ['Gehen Sie geradeaus, dann links ist die Post.', 'Gehen Sie geradeaus, dann links. Die Post ist dort.', 'بعد از دستور مسیر، جمله مکان باید جداگانه و با فعل بیاید.']]
          }
        },
        {
          t: 'Trennbare Verben', tf: 'افعال جداپذیر', th: 'Separable verbs',
          g: {
            n: 'Trennbare Verben: aufstehen, ankommen, mitkommen',
            fa: 'برخی افعال آلمانی دارای پیشوند جداپذیرند مانند aufstehen (بلند شدن)، ankommen (رسیدن) و mitkommen (همراه آمدن). در جمله ساده، پیشوند به انتهای جمله میرود: «Ich stehe um sieben auf»، «Der Zug kommt um acht an». با فعل وجهی، فعل اصلی به مصدر میماند و پیشوند جدا نمیشود: «Ich muss um sieben aufstehen».',
            f: 'ich stehe … auf · der Zug kommt … an · wir kommen … mit · Ich muss aufstehen.',
            e: [['Ich stehe um sieben Uhr auf.', 'من ساعت هفت بلند میشوم.'], ['Der Zug kommt um acht an.', 'قطار ساعت هشت میرسد.'], ['Kommst du mit?', 'همراه میآیی؟'], ['Wir kommen um neun an.', 'ما ساعت نه میرسیم.']],
            s: [['Ich stehe um sieben Uhr ___.', 'auf'], ['Der Zug ___ um acht an.', 'kommt'], ['Kommst du ___?', 'mit']],
            q: ['کدام جمله با فعل جداپذیر درست است؟', ['Ich stehe um sieben Uhr auf.', 'Ich aufstehe um sieben Uhr.', 'Ich stehe auf um sieben Uhr.'], 0, 'پیشوند «auf» در جمله ساده به انتهای جمله میرود.']
          },
          v: {
            s: 'Tagesablauf & Reise',
            w: [
              ['aufstehen', '—', '—', 'بلند شدن', '/ˈaʊfʃteːən/', 'Ich stehe früh auf.', 'من زود بلند میشوم.'],
              ['ankommen', '—', '—', 'رسیدن', '/ˈankɔmən/', 'Der Zug kommt an.', 'قطار میرسد.'],
              ['mitkommen', '—', '—', 'همراه آمدن', '/ˈmɪtkɔmən/', 'Kommst du mit?', 'همراه میآیی؟'],
              ['abfahren', '—', '—', 'حرکت کردن وسیله نقلیه', '/ˈapfaːʁən/', 'Der Zug fährt um acht ab.', 'قطار ساعت هشت حرکت میکند.'],
              ['die Reise', 'die', 'die Reisen', 'سفر', '/ˈʁaɪzə/', 'Die Reise ist lang.', 'سفر طولانی است.'],
              ['der Bahnhof', 'der', 'die Bahnhöfe', 'ایستگاه', '/ˈbaːnhoːf/', 'Wir kommen am Bahnhof an.', 'ما به ایستگاه میرسیم.'],
              ['der Morgen', 'der', 'die Morgen', 'صبح', '/ˈmɔʁɡn̩/', 'Am Morgen stehe ich auf.', 'صبح بلند میشوم.'],
              ['die Uhrzeit', 'die', 'die Uhrzeiten', 'زمان ساعت', '/ˈuːɐ̯tsaɪt/', 'Die Uhrzeit ist acht.', 'ساعت هشت است.']
            ]
          },
          p: {
            f: 'در «aufstehen» ترکیب «au» مانند «آو» و «st» شبیه «شت» است. در «ankommen» حرف «k» محکم و «o» کشیده است.',
            s: [['au', 'aufstehen', '/ˈaʊfʃteːən/'], ['st', 'aufstehen', '/ˈaʊfʃteːən/'], ['k', 'ankommen', '/ˈankɔmən/'], ['ch', 'Buch', '/buːx/']],
            st: 'در «AUFstehen» تکیه بر «auf» و در «anKOMmen» روی «kom» است.',
            it: 'در پرسش «Kommst du mit؟» آهنگ صعودی و در «Ich stehe um sieben auf» نزولی است.',
            l: ['Ich stehe früh auf.', 'Der Zug kommt an.', 'Kommst du mit?'],
            m: 'Ich stehe um sieben auf und komme um acht an.'
          },
          c: {
            s: 'صبحها وقتی بلند میشویم و به محل کار یا کلاس میرویم، از افعال جداپذیر زیاد استفاده میکنیم. پیشوند در جمله ساده به آخر جمله میرود، پس شنیدن آن در انتهای جمله طبیعی است.',
            d: [['A', 'Wann stehst du auf?', 'کی بلند میشوی؟'], ['B', 'Ich stehe um sechs Uhr auf.', 'ساعت شش بلند میشوم.'], ['A', 'Wann kommt der Zug an?', 'قطار کی میرسد؟'], ['B', 'Er kommt um acht Uhr an.', 'ساعت هشت میرسد.'], ['A', 'Kommst du mit ins Kino?', 'همراه به سینما میآیی؟'], ['B', 'Ja, ich komme gern mit.', 'بله، با علاقه همراه میآیم.']],
            r: 'نقشآفرینی: بگویید کی بلند میشوید و قطار کی میرسد. سپس از کسی بخواهید همراهتان بیاید. از «aufstehen»، «ankommen» و «mitkommen» استفاده کنید.',
            x: [['Wann stehst du auf?', 'کی بلند میشوی؟'], ['Der Zug kommt an.', 'قطار میرسد.'], ['Kommst du mit?', 'همراه میآیی؟']]
          },
          l: {
            t: 'Der Morgen',
            d: [['Anna', 'Wann stehst du auf, Jonas?', 'کی بلند میشوی، یوناس؟'], ['Jonas', 'Um sechs Uhr. Und du?', 'ساعت شش. و تو؟'], ['Anna', 'Ich stehe um sieben auf.', 'من ساعت هفت بلند میشوم.'], ['Jonas', 'Der Zug kommt um acht an.', 'قطار ساعت هشت میرسد.'], ['Anna', 'Kommst du mit zum Bahnhof?', 'همراه به ایستگاه میآیی؟']],
            q: [['Wann steht Jonas auf?', ['Um sechs', 'Um sieben', 'Um acht'], 0], ['Wann kommt der Zug an?', ['Um acht', 'Um sechs', 'Um neun'], 0]]
          },
          sp: {
            p: 'زمان بلند شدن و رسیدنتان را بگویید و بپرسید آیا کسی همراه میآید.',
            m: 'Ich stehe um ... auf. Der Zug kommt um ... an. Kommst du mit?',
            t: ['ich stehe … auf', 'der Zug kommt … an', 'kommst du mit?']
          },
          r: {
            t: 'Ein Morgen in der Stadt',
            x: ['Anna steht um sieben Uhr auf. Sie trinkt einen Kaffee und geht zum Bahnhof.', 'Der Zug kommt um acht Uhr an. Jonas kommt mit zum Kurs. Sie sind froh.'],
            k: [['aufstehen', 'بلند شدن'], ['ankommen', 'رسیدن'], ['mitkommen', 'همراه آمدن'], ['froh', 'خوشحال']],
            q: [['Wann steht Anna auf?', ['Um sieben', 'Um acht', 'Um sechs'], 0], ['Wer kommt mit?', ['Jonas', 'Der Vater', 'Niemand'], 0]],
            a: ['چرا «auf» در جمله «Anna steht um sieben auf» در انتها آمده است؟', 'زیرا «aufstehen» فعل جداپذیر است و پیشوند آن در جمله ساده به آخر جمله میرود.']
          },
          w: {
            t: 'افعال جداپذیر را در جملات کامل کنید.',
            b: ['Ich stehe um sieben Uhr auf', ['Ich', 'auf', 'stehe', 'um', 'sieben', 'Uhr']],
            g: [['Ich stehe um sieben Uhr ___.', 'auf', 'پیشوند جداپذیر'], ['Der Zug ___ um acht an.', 'kommt', 'فعل ankommen'], ['Kommst du ___?', 'mit', 'همراه آمدن']],
            m: ['چهار جمله درباره صبح امروزتان بنویسید.', 'Hallo!\nIch stehe um sieben Uhr auf.\nDer Zug kommt um acht an.\nIch komme mit.\nTschüss!'],
            c: [['Ich stehe auf um sieben Uhr.', 'Ich stehe um sieben Uhr auf.', 'پیشوند «auf» در جمله ساده به انتهای جمله میرود.'], ['Ich aufstehe um sieben Uhr.', 'Ich stehe um sieben Uhr auf.', 'فعل صرفشده «stehe» در جایگاه دوم و پیشوند در انتها میآید.'], ['Der Zug kommt um acht ankommt.', 'Der Zug kommt um acht an.', 'در جمله تنها یک فعل صرفشده به کار میرود.']]
          }
        },
        {
          t: 'Meine Reise im Perfekt', tf: 'سفر من در زمان گذشته', th: 'Travel & Perfekt with sein',
          g: {
            n: 'Das Perfekt mit sein: ich bin gefahren',
            fa: 'زمان Perfekt برای صحبت درباره اتفاقات گذشته به کار میرود و از فعل کمکی haben یا sein و اسم مفعول گذشته ساخته میشود. افعالی که حرکت یا تغییر حالت را نشان میدهند «sein» میخواهند: ich bin gefahren (رفتم)، du bist gekommen (آمدی)، wir sind gegangen (رفتیم). جمله: «Ich bin nach Berlin gefahren» — فعل کمکی در جایگاه دوم و اسم مفعول گذشته در انتهای جمله میآید. نام مکانها با «nach» و بدون حرف تعریف میآیند: nach Berlin، nach Hause.',
            f: 'ich bin gefahren · du bist gekommen · wir sind gegangen · Ich bin nach Berlin gefahren.',
            e: [['Ich bin nach Berlin gefahren.', 'من به برلین رفتم.'], ['Wir sind am Strand gewesen.', 'ما در ساحل بودهایم.'], ['Sie ist angekommen.', 'او رسیده است.'], ['Bist du nach Hause gegangen?', 'به خانه رفتی؟']],
            s: [['Ich ___ nach Berlin gefahren.', 'bin'], ['Wir ___ gegangen.', 'sind'], ['Bist du nach Hause ___?', 'gegangen']],
            q: ['کدام جمله در Perfekt با «sein» درست است؟', ['Ich bin nach Berlin gefahren.', 'Ich habe nach Berlin gefahren.', 'Ich bin fahren nach Berlin.'], 0, 'فعل «fahren» حرکت را نشان میدهد و در Perfekt فعل کمکی «sein» میخواهد.']
          },
          v: {
            s: 'Reise & Urlaub',
            w: [
              ['die Reise', 'die', 'die Reisen', 'سفر', '/ˈʁaɪzə/', 'Die Reise war schön.', 'سفر قشنگ بود.'],
              ['der Urlaub', 'der', 'die Urlaube', 'تعطیلات', '/ˈuːɐ̯laʊp/', 'Wir sind im Urlaub gewesen.', 'ما در تعطیلات بودهایم.'],
              ['fahren', '—', '—', 'رفتن با وسیله نقلیه', '/ˈfaːʁən/', 'Ich bin mit dem Zug gefahren.', 'من با قطار رفتم.'],
              ['gehen', '—', '—', 'رفتن', '/ˈɡeːən/', 'Wir sind nach Hause gegangen.', 'ما به خانه رفتیم.'],
              ['ankommen', '—', '—', 'رسیدن', '/ˈankɔmən/', 'Wir sind um acht angekommen.', 'ما ساعت هشت رسیدیم.'],
              ['das Meer', 'das', 'die Meere', 'دریا', '/meːɐ̯/', 'Das Meer ist blau.', 'دریا آبی است.'],
              ['der Strand', 'der', 'die Strände', 'ساحل', '/ʃtʁant/', 'Wir sind am Strand gewesen.', 'ما در ساحل بودهایم.'],
              ['das Hotel', 'das', 'die Hotels', 'هتل', '/hoˈtɛl/', 'Das Hotel ist klein.', 'هتل کوچک است.']
            ]
          },
          p: {
            f: 'در «Reise» صدای «ei» مانند «آی» و «s» شبیه «ز» است. در «Urlaub» ترکیب «au» مانند «آو» و «ch» در «Buch» صدای «خ» است.',
            s: [['ei', 'Reise', '/ˈʁaɪzə/'], ['au', 'Urlaub', '/ˈuːɐ̯laʊp/'], ['ch', 'Buch', '/buːx/'], ['g', 'gegangen', '/ɡəˈɡaŋən/']],
            st: 'تکیه در «REIse»، «URLaub» و «HOtel» بر هجای اول و در «geGANgen» روی «gan» است.',
            it: 'در «Ich bin nach Berlin gefahren» آهنگ نزولی است و اسم مفعول گذشته در انتها کمی کشیدهتر گفته میشود.',
            l: ['Ich bin nach Berlin gefahren.', 'Wir sind am Strand gewesen.', 'Bist du angekommen?'],
            m: 'Ich bin im Urlaub ans Meer gefahren.'
          },
          c: {
            s: 'وقتی از تعطیلات گذشته صحبت میکنیم، معمولاً میگوییم کجا رفتیم و چه دیدیم. در آلمانی جمله با «Ich bin …» آغاز میشود و فعل گذشته در آخر میآید. پرسش رایج: «Wo warst du im Urlaub؟».',
            d: [['A', 'Wo warst du im Urlaub?', 'در تعطیلات کجا بودی؟'], ['B', 'Ich bin ans Meer gefahren.', 'من به ساحل دریا رفتم.'], ['A', 'Wann bist du angekommen?', 'کی رسیدی؟'], ['B', 'Wir sind am Samstag angekommen.', 'ما شنبه رسیدیم.'], ['A', 'War das Hotel gut?', 'هتل خوب بود؟'], ['B', 'Ja, wir sind zwei Tage am Strand gewesen.', 'بله، ما دو روز در ساحل بودیم.']],
            r: 'نقشآفرینی: درباره تعطیلات گذشتهتان بگویید کجا رفتید، کی رسیدید و چه کردید. حتماً از «ich bin … gefahren» و «wir sind … gewesen» استفاده کنید.',
            x: [['Wo warst du im Urlaub?', 'در تعطیلات کجا بودی؟'], ['Ich bin ans Meer gefahren.', 'به ساحل دریا رفتم.'], ['Wir sind angekommen.', 'ما رسیدیم.']]
          },
          l: {
            t: 'Ein Urlaub am Meer',
            d: [['Anna', 'Hallo Jonas! Wo warst du im Urlaub?', 'سلام یوناس! در تعطیلات کجا بودی؟'], ['Jonas', 'Ich bin mit meiner Familie ans Meer gefahren.', 'من با خانوادهام به ساحل دریا رفتم.'], ['Anna', 'Wann seid ihr angekommen?', 'کی رسیدید؟'], ['Jonas', 'Wir sind am Freitag angekommen.', 'ما جمعه رسیدیم.'], ['Anna', 'Und das Hotel?', 'و هتل؟'], ['Jonas', 'Es war klein, aber wir sind froh gewesen.', 'کوچک بود، ولی ما خوشحال بودیم.']],
            q: [['Wohin ist Jonas gefahren?', ['Ans Meer', 'Nach Berlin', 'In die Berge'], 0], ['Wann sind sie angekommen?', ['Am Freitag', 'Am Samstag', 'Am Sonntag'], 0]]
          },
          sp: {
            p: 'درباره آخرین سفر یا تعطیلاتتان سه جمله بگویید.',
            m: 'Ich bin ... gefahren. Wir sind am ... angekommen. Es war schön.',
            t: ['ich bin … gefahren', 'wir sind … gewesen', 'ich bin … angekommen']
          },
          r: {
            t: 'Der Urlaub',
            x: ['Im Sommer sind Anna und ihre Familie ans Meer gefahren. Sie sind am Freitag angekommen.', 'Das Hotel war klein, aber der Strand war schön. Sie sind drei Tage am Meer gewesen und dann nach Hause gefahren.'],
            k: [['der Urlaub', 'تعطیلات'], ['fahren', 'رفتن'], ['ankommen', 'رسیدن'], ['der Sommer', 'تابستان']],
            q: [['Wohin sind sie gefahren?', ['Ans Meer', 'Nach Berlin', 'Nur nach Hause'], 0], ['Wie lange sind sie am Meer gewesen?', ['Drei Tage', 'Einen Tag', 'Zwei Wochen'], 0]],
            a: ['چرا در جمله «Sie sind am Freitag angekommen» فعل کمکی «sind» آمده است؟', 'زیرا «ankommen» رسیدن و حرکت را بیان میکند و در Perfekt با «sein» صرف میشود.']
          },
          w: {
            t: 'جملات گذشته سفر را بنویسید.',
            b: ['Ich bin nach Berlin gefahren', ['Ich', 'gefahren', 'bin', 'nach', 'Berlin']],
            g: [['Ich ___ nach Berlin gefahren.', 'bin', 'فعل کمکی sein'], ['Wir ___ am Strand gewesen.', 'sind', 'فعل کمکی sein جمع'], ['Bist du nach Hause ___?', 'gegangen', 'اسم مفعول گذشته']],
            m: ['چهار جمله درباره تعطیلاتتان بنویسید.', 'Hallo!\nIch bin ans Meer gefahren.\nWir sind am Samstag angekommen.\nDas Hotel war gut.\nTschüss!'],
            c: [['Ich habe nach Berlin gefahren.', 'Ich bin nach Berlin gefahren.', 'فعل «fahren» در Perfekt فعل کمکی «sein» میخواهد.'], ['Ich bin nach Berlin fahren.', 'Ich bin nach Berlin gefahren.', 'بعد از فعل کمکی باید اسم مفعول گذشته «gefahren» بیاید.'], ['Wir sind am Strand gewesen sind.', 'Wir sind am Strand gewesen.', 'در جمله تنها یک فعل کمکی صرفشده میآید.']]
          }
        },
        {
          t: 'Ein typischer Tag', tf: 'یک روز معمولی', th: 'Daily routine & sequence',
          g: {
            n: 'Zeitangaben und Reihenfolge: zuerst, dann, danach',
            fa: 'برای توالی کارها از قیدهایی مانند zuerst (اول)، dann (سپس)، danach (پس از آن) و am Ende (در پایان) استفاده میکنیم. این کلمات معمولاً در آغاز جمله میآیند و پس از آنها فعل میآید: «Zuerst stehe ich auf, dann frühstücke ich». زمان را با عباراتی مانند um sieben Uhr، am Morgen، am Nachmittag و am Abend بیان میکنیم. وقتی جمله با قید زمان آغاز شود، فعل همچنان در جایگاه دوم میماند.',
            f: 'zuerst · dann · danach · am Ende · am Morgen · am Nachmittag · am Abend',
            e: [['Zuerst stehe ich um sieben Uhr auf.', 'اول ساعت هفت بلند میشوم.'], ['Dann frühstücke ich.', 'سپس صبحانه میخورم.'], ['Danach gehe ich zum Kurs.', 'پس از آن به کلاس میروم.'], ['Am Abend bin ich zu Hause.', 'عصر در خانهام.']],
            s: [['___ stehe ich auf.', 'Zuerst'], ['___ frühstücke ich.', 'Dann'], ['Am ___ bin ich zu Hause.', 'Abend']],
            q: ['کدام کلمه بیانگر «پس از آن» است؟', ['zuerst', 'dann', 'danach'], 2, '«danach» به معنای «پس از آن» و «dann» به معنای «سپس» است.']
          },
          v: {
            s: 'Tageszeiten & Ablauf',
            w: [
              ['zuerst', '—', '—', 'اول', '/tsuˈeːɐ̯st/', 'Zuerst stehe ich auf.', 'اول بلند میشوم.'],
              ['dann', '—', '—', 'سپس', '/dan/', 'Dann frühstücke ich.', 'سپس صبحانه میخورم.'],
              ['danach', '—', '—', 'پس از آن', '/daˈnaːx/', 'Danach gehe ich zum Kurs.', 'پس از آن به کلاس میروم.'],
              ['am Ende', '—', '—', 'در پایان', '/am ˈɛndə/', 'Am Ende bin ich müde.', 'در پایان خستهام.'],
              ['der Nachmittag', 'der', 'die Nachmittage', 'بعدازظهر', '/ˈnaːxmitaːk/', 'Am Nachmittag arbeite ich.', 'بعدازظهر کار میکنم.'],
              ['der Abend', 'der', 'die Abende', 'عصر', '/ˈaːbɛnt/', 'Am Abend lese ich.', 'عصر کتاب میخوانم.'],
              ['der Mittag', 'der', 'die Mittage', 'ظهر', '/ˈmɪtaːk/', 'Am Mittag ist es warm.', 'ظهر هوا گرم است.'],
              ['müde', '—', '—', 'خسته', '/ˈmyːdə/', 'Ich bin müde.', 'من خستهام.']
            ]
          },
          p: {
            f: 'در «zuerst» صدای «z» شبیه «تس» و «r» نرم است. «ch» در «danach» صدای «خ» و «ü» در «müde» با لبهای گرد تلفظ میشود.',
            s: [['z', 'zuerst', '/tsuˈeːɐ̯st/'], ['ch', 'danach', '/daˈnaːx/'], ['ü', 'müde', '/ˈmyːdə/'], ['g', 'Mittag', '/ˈmɪtaːk/']],
            st: 'تکیه در «ZUerst»، «DANach» و «MITtag» بر هجای اول و در «daNACH» روی «nach» است.',
            it: 'در جملاتی که با «zuerst» یا «dann» آغاز میشوند، آهنگ پس از قید کمی بالا و سپس نزولی میشود.',
            l: ['Zuerst stehe ich auf.', 'Dann frühstücke ich.', 'Am Abend bin ich zu Hause.'],
            m: 'Zuerst stehe ich auf, dann frühstücke ich und danach gehe ich zum Kurs.'
          },
          c: {
            s: 'وقتی کسی میپرسد روزتان چگونه گذشت، معمولاً کارها را به ترتیب میگویید. قیدهای توالی جملهها را واضح میکنند و شنونده راحتتر متوجه ترتیب میشود.',
            d: [['A', 'Wie war dein Tag?', 'روزتان چگونه بود؟'], ['B', 'Zuerst bin ich um sechs aufgestanden.', 'اول ساعت شش بلند شدم.'], ['A', 'Und dann?', 'و سپس؟'], ['B', 'Dann habe ich gefrühstückt und bin zum Kurs gegangen.', 'سپس صبحانه خوردم و به کلاس رفتم.'], ['A', 'Und am Abend?', 'و عصر؟'], ['B', 'Am Abend war ich zu Hause und habe gelesen.', 'عصر در خانه بودم و کتاب خواندم.']],
            r: 'نقشآفرینی: یک روز معمولی خودتانرا با ترتیب کارها تعریف کنید. حتماً از «zuerst»، «dann»، «danach» و عبارات زمان استفاده کنید.',
            x: [['Wie war dein Tag?', 'روزت چگونه بود؟'], ['Zuerst …', 'اول …'], ['Am Abend …', 'عصر …']]
          },
          l: {
            t: 'Ein Tag von Anna',
            d: [['Jonas', 'Anna, wie war dein Tag heute?', 'آنا، امروزت چگونه بود؟'], ['Anna', 'Zuerst bin ich um sieben aufgestanden.', 'اول ساعت هفت بلند شدم.'], ['Jonas', 'Und dann?', 'و سپس؟'], ['Anna', 'Dann habe ich gefrühstückt und bin zum Kurs gegangen.', 'سپس صبحانه خوردم و به کلاس رفتم.'], ['Jonas', 'Und am Nachmittag?', 'و بعدازظهر؟'], ['Anna', 'Am Nachmittag habe ich gearbeitet. Am Abend bin ich müde gewesen.', 'بعدازظهر کار کردم. عصر خسته بودم.']],
            q: [['Wann ist Anna aufgestanden?', ['Um sieben', 'Um sechs', 'Um acht'], 0], ['Was hat sie am Nachmittag gemacht?', ['Gearbeitet', 'Geschlafen', 'Gekauft'], 0]]
          },
          sp: {
            p: 'یک روز معمولی خود را با چهار جمله و ترتیب مشخص بگویید.',
            m: 'Zuerst stehe ich um ... auf. Dann ... Danach ... Am Abend ...',
            t: ['zuerst …', 'dann …', 'am Abend …']
          },
          r: {
            t: 'Mein Tag',
            x: ['Zuerst stehe ich um sieben Uhr auf und trinke einen Kaffee. Dann frühstücke ich und lese die Zeitung.', 'Danach gehe ich zum Kurs. Am Nachmittag arbeite ich, und am Abend bin ich zu Hause.'],
            k: [['zuerst', 'اول'], ['danach', 'پس از آن'], ['die Zeitung', 'روزنامه'], ['der Nachmittag', 'بعدازظهر']],
            q: [['Was macht der Autor zuerst?', ['Steht auf und trinkt Kaffee', 'Geht zum Kurs', 'Arbeitet'], 0], ['Wo ist er am Abend?', ['Zu Hause', 'Im Kurs', 'Im Büro'], 0]],
            a: ['چرا جملهها با «Zuerst» و «Dann» آغاز میشوند؟', 'زیرا این کلمات ترتیب کارها را نشان میدهند و خواننده را در درک توالی یاری میکنند.']
          },
          w: {
            t: 'توالی یک روز را بنویسید.',
            b: ['Zuerst stehe ich auf, dann frühstücke ich', ['Zuerst', 'frühstücke', 'stehe', 'ich', 'dann', 'ich', 'auf']],
            g: [['___ stehe ich auf.', 'Zuerst', 'اول'], ['___ frühstücke ich.', 'Dann', 'سپس'], ['Am ___ bin ich zu Hause.', 'Abend', 'زمان عصر']],
            m: ['یک روز معمولی خود را در چهار جمله بنویسید.', 'Hallo!\nZuerst stehe ich um sieben auf.\nDann frühstücke ich.\nDanach gehe ich zum Kurs.\nAm Abend bin ich zu Hause.'],
            c: [['Zuerst ich stehe auf.', 'Zuerst stehe ich auf.', 'وقتی جمله با قید آغاز میشود، فعل باید در جایگاه دوم و قبل از فاعل بیاید.'], ['Dann ich frühstücke.', 'Dann frühstücke ich.', 'پس از «dann» فعل پیش از ضمیر فاعلی میآید.'], ['Am Abend ich bin zu Hause.', 'Am Abend bin ich zu Hause.', 'پس از عبارت زمان فعل «bin» در جایگاه دوم قرار میگیرد.']]
          }
        },
        {
          t: 'Kleidung kaufen', tf: 'خرید لباس', th: 'Clothes & sizes',
          g: {
            n: 'Ich suche … + Größen + Akkusativ',
            fa: 'در فروشگاه لباس معمولاً میگوییم «Ich suche ein Hemd» (من دنبال یک پیراهن میگردم). فعل «suchen» مفعول مستقیم میخواهد و اسم بعد از آن در حالت اکوزاتیو است: den Mantel، die Hose، das Hemd. فروشنده میپرسد «Welche Größe haben Sie؟» و پاسخ «Ich habe Größe vierzig» یا «Größe M» است. عبارت «Passt das؟» و «Das passt nicht» هم رایجاند. حرف تعریف نامعین مذکر در اکوزاتیو «einen» و خنثی «ein» است.',
            f: 'Ich suche einen Mantel. · Welche Größe haben Sie? · Ich habe Größe 40. · Das passt nicht.',
            e: [['Ich suche einen Mantel.', 'من دنبال یک کت میگردم.'], ['Welche Größe haben Sie?', 'سایزتان چقدر است؟'], ['Ich habe Größe vierzig.', 'سایز من چهل است.'], ['Die Hose passt nicht.', 'این شلوار اندازه نیست.']],
            s: [['Ich ___ einen Mantel.', 'suche'], ['Welche ___ haben Sie?', 'Größe'], ['Die Hose ___ nicht.', 'passt']],
            q: ['کدام شکل اکوزاتیو برای «Mantel» درست است؟', ['der Mantel', 'den Mantel', 'dem Mantel'], 1, '«Mantel» مذکر مفرد و مفعول مستقیم «suchen» است، پس «den» میخواهد.']
          },
          v: {
            s: 'Kleidung & Größen',
            w: [
              ['die Kleidung', 'die', '—', 'لباس / پوشاک', '/ˈklaɪdʊŋ/', 'Die Kleidung ist neu.', 'لباسها جدیداند.'],
              ['der Mantel', 'der', 'die Mäntel', 'کت / بالاپوش', '/ˈmantl̩/', 'Ich suche einen Mantel.', 'دنبال یک کت میگردم.'],
              ['die Hose', 'die', 'die Hosen', 'شلوار', '/ˈhoːzə/', 'Die Hose ist zu lang.', 'شلوار خیلی بلند است.'],
              ['das Hemd', 'das', 'die Hemden', 'پیراهن', '/hɛmt/', 'Ich kaufe ein Hemd.', 'من یک پیراهن میخرم.'],
              ['die Größe', 'die', 'die Größen', 'سایز / اندازه', '/ˈɡʁøːsə/', 'Welche Größe haben Sie?', 'سایزتان چقدر است؟'],
              ['passen', '—', '—', 'اندازه بودن', '/ˈpasn̩/', 'Das Hemd passt gut.', 'این پیراهن خوب اندازه است.'],
              ['suchen', '—', '—', 'جستجو کردن', '/ˈzuːxn̩/', 'Ich suche eine Hose.', 'دنبال یک شلوار میگردم.'],
              ['die Farbe', 'die', 'die Farben', 'رنگ', '/ˈfaʁbə/', 'Welche Farbe möchten Sie?', 'چه رنگی میخواهید؟']
            ]
          },
          p: {
            f: 'در «Kleidung» ترکیب «au» و صدای «ch» نرم است. «ö» در «Größe» با لبهای گرد و «ß» مانند «س» تیز خوانده میشود. در «Hose» حرف «s» بین دو واکه شبیه «ز» است.',
            s: [['au', 'Kleidung', '/ˈklaɪdʊŋ/'], ['ö', 'Größe', '/ˈɡʁøːsə/'], ['ß', 'Größe', '/ˈɡʁøːsə/'], ['s', 'Hose', '/ˈhoːzə/']],
            st: 'تکیه در «KLEIdung»، «MANtel»، «HOse» و «GRÖße» بر هجای اول است.',
            it: 'در پرسش «Welche Größe haben Sie؟» آهنگ نزولی و در «Das passt nicht» تاکید روی «nicht» است.',
            l: ['Ich suche einen Mantel.', 'Welche Größe haben Sie?', 'Die Hose passt nicht.'],
            m: 'Ich suche einen Mantel in Größe vierzig.'
          },
          c: {
            s: 'در فروشگاه پوشاک، فروشنده ابتدا مشخصات مورد نظر را میپرسد: سایز، رنگ و نوع لباس. مشتری با «Ich suche …» میگوید دنبال چه چیزی است و اگر اندازه نبود، میگوید «Das passt leider nicht».',
            d: [['A', 'Guten Tag! Kann ich Ihnen helfen?', 'روز بخیر! میتوانم به شما کمک کنم؟'], ['B', 'Ja, ich suche einen Mantel.', 'بله، دنبال یک کت میگردم.'], ['A', 'Welche Größe haben Sie?', 'سایزتان چقدر است؟'], ['B', 'Größe vierzig, bitte.', 'سایز چهل، لطفاً.'], ['A', 'Hier ist ein Mantel. Passt er?', 'این یک کت است. اندازه است؟'], ['B', 'Leider nicht. Haben Sie eine andere Farbe?', 'متأسفانه نه. رنگ دیگری دارید؟']],
            r: 'نقشآفرینی: یک نفر فروشنده و دیگری مشتری است. بگویید دنبال چه لباسی هستید، سایزتان را بدهید و بپرسید آیا رنگ دیگری هست.',
            x: [['Ich suche …', 'دنبال … میگردم.'], ['Welche Größe haben Sie?', 'سایزتان چقدر است؟'], ['Das passt nicht.', 'اندازه نیست.']]
          },
          l: {
            t: 'Im Kleidungsgeschäft',
            d: [['Verkäuferin', 'Guten Tag! Was suchen Sie?', 'روز بخیر! دنبال چه میگردید؟'], ['Anna', 'Ich suche eine Hose.', 'من دنبال یک شلوار میگردم.'], ['Verkäuferin', 'Welche Größe haben Sie?', 'سایزتان چقدر است؟'], ['Anna', 'Größe achtunddreißig.', 'سایز سی و هشت.'], ['Verkäuferin', 'Hier ist eine Hose. Passt sie?', 'این یک شلوار است. اندازه است؟'], ['Anna', 'Ja, sie passt gut. Danke!', 'بله، خوب اندازه است. ممنون!']],
            q: [['Was sucht Anna?', ['Eine Hose', 'Einen Mantel', 'Ein Hemd'], 0], ['Welche Größe hat sie?', ['38', '40', '36'], 0]]
          },
          sp: {
            p: 'بگویید دنبال چه لباسی هستید و سایزتان چقدر است.',
            m: 'Ich suche eine Hose in Größe ... Haben Sie das auch in Blau?',
            t: ['ich suche …', 'welche größe …?', 'das passt …']
          },
          r: {
            t: 'Ein neuer Mantel',
            x: ['Anna sucht einen neuen Mantel. Sie geht in ein Kleidungsgeschäft und sagt: „Ich suche einen Mantel in Größe vierzig.“', 'Der erste Mantel passt nicht. Der zweite Mantel ist blau und passt gut. Anna ist froh.'],
            k: [['suchen', 'جستجو کردن'], ['die Größe', 'سایز'], ['passen', 'مناسب بودن'], ['blau', 'آبی']],
            q: [['Was sucht Anna?', ['Einen Mantel', 'Eine Hose', 'Ein Hemd'], 0], ['Warum ist sie froh?', ['Der zweite Mantel passt', 'Der erste Mantel passt', 'Sie hat kein Geld'], 0]],
            a: ['چرا فروشنده پرسید «Welche Größe haben Sie؟»', 'زیرا برای پیدا کردن لباس مناسب باید سایز مشتری را بداند.']
          },
          w: {
            t: 'جملات خرید لباس را کامل کنید.',
            b: ['Ich suche einen Mantel', ['Ich', 'Mantel', 'suche', 'einen']],
            g: [['Ich ___ einen Mantel.', 'suche', 'فعل suchen'], ['Welche ___ haben Sie?', 'Größe', 'پرسش سایز'], ['Die Hose ___ nicht.', 'passt', 'مناسب نبودن']],
            m: ['یک پیام کوتاه درباره خرید لباس بنویسید.', 'Hallo!\nIch suche einen Mantel in Größe vierzig.\nDie Hose passt nicht.\nBis bald!\nAnna'],
            c: [['Ich suche ein Mantel.', 'Ich suche einen Mantel.', '«Mantel» مذکر است و بعد از «suche» حالت اکوزاتیو «einen» میخواهد.'], ['Welche Größe Sie haben?', 'Welche Größe haben Sie?', 'در پرسش، فعل «haben» پیش از فاعل «Sie» میآید.'], ['Die Hose passen nicht.', 'Die Hose passt nicht.', '«Hose» مفرد مونث است و فعل «passt» میخواهد.']]
          }
        }
      ]
    },
    {
      id: 'gf3',
      num: '3',
      name: 'German File 3',
      cefr: 'A2.2',
      cefrLabel: 'A2 · Secure',
      color: '#c98a2b',
      meta: 'A2 – Pre-Intermediate',
      rationale: 'این جلد در سطح A2.2 (تثبیت A2) جای میگیرد، زیرا زبانآموز اکنون زمان Perfekt افعال منظم را به کار میبرد، جملات وابسته با weil و dass میسازد که در آنها فعل به انتهای جمله میرود، صفتهای مقایسهای و برترین (größer als، am besten) را میشناسد و حروف اضافه همراه حالتهای مختلف (in، mit، nach) را درست انتخاب میکند. متون کمی بلندتر و شامل پیامها و نامههای کوتاه شخصیاند. ساختارهای سطح B1 مانند Präteritum و Konjunktiv II هنوز معرفی نشدهاند.',
      canDo: [
        'میتوانم اتفاقات دیروز را با Perfekt افعال منظم تعریف کنم.',
        'میتوانم دلیل و نظر خود را با جملات weil و dass بیان کنم.',
        'میتوانم اشیا و افراد را مقایسه کنم و یک ایمیل دوستانه بنویسم.'
      ],
      topics: [
        {
          t: 'Gestern habe ich gelernt', tf: 'دیروز درس خواندم', th: 'Perfekt of regular verbs',
          g: {
            n: 'Das Perfekt der regelmäßigen Verben',
            fa: 'زمان Perfekt افعال منظم با فعل کمکی haben و اسم مفعول گذشته ساخته میشود که با پیشوند ge- و پسوند -t تشکیل میشود: lernen → gelernt، machen → gemacht، fragen → gefragt، spielen → gespielt. فعل کمکی در جایگاه دوم و اسم مفعول گذشته در انتهای جمله میآید: «Ich habe gestern Deutsch gelernt». قید زمان «gestern» معمولاً بعد از فعل کمکی میآید. افعال جداپذیر ge- را بعد از پیشوند میگیرند: aufstehen → aufgestanden.',
            f: 'ich habe gelernt · du hast gemacht · wir haben gespielt · Ich habe gestern Deutsch gelernt.',
            e: [['Ich habe gestern Deutsch gelernt.', 'من دیروز آلمانی خواندم.'], ['Wir haben im Park gespielt.', 'ما در پارک بازی کردیم.'], ['Er hat eine Frage gestellt.', 'او یک سؤال پرسید.'], ['Hast du heute gearbeitet?', 'امروز کار کردی؟']],
            s: [['Ich ___ gestern Deutsch gelernt.', 'habe'], ['Wir haben im Park ___.', 'gespielt'], ['Du ___ heute gearbeitet.', 'hast']],
            q: ['شکل درست اسم مفعول گذشته فعل «machen» کدام است؟', ['gemacht', 'machen', 'machte'], 0, 'افعال منظم با ge- و -t به اسم مفعول گذشته تبدیل میشوند: gemacht.']
          },
          v: {
            s: 'Gestern & Aktivitäten',
            w: [
              ['gestern', '—', '—', 'دیروز', '/ˈɡɛstɐn/', 'Gestern habe ich gelernt.', 'دیروز درس خواندم.'],
              ['lernen', '—', '—', 'یاد گرفتن', '/ˈlɛʁnən/', 'Ich habe Deutsch gelernt.', 'آلمانی یاد گرفتم.'],
              ['machen', '—', '—', 'انجام دادن', '/ˈmaxn̩/', 'Ich habe Hausaufgaben gemacht.', 'تکالیfm را انجام دادم.'],
              ['spielen', '—', '—', 'بازی کردن', '/ˈʃpiːlən/', 'Wir haben Fußball gespielt.', 'ما فوتبال بازی کردیم.'],
              ['fragen', '—', '—', 'پرسیدن', '/ˈfʁaːɡn̩/', 'Ich habe den Lehrer gefragt.', 'از معلم پرسیدم.'],
              ['arbeiten', '—', '—', 'کار کردن', '/ˈaʁbaɪtn̩/', 'Er hat viel gearbeitet.', 'او خیلی کار کرد.'],
              ['der Park', 'der', 'die Parks', 'پارک', '/paʁk/', 'Wir sind im Park gewesen.', 'ما در پارک بودیم.'],
              ['das Buch', 'das', 'die Bücher', 'کتاب', '/buːx/', 'Das Buch ist neu.', 'کتاب جدید است.']
            ]
          },
          p: {
            f: 'پیشوند «ge-» معمولاً بدون تکیه خوانده میشود، تکیه روی ریشه فعل است: geLERNt، geMACHT. در «gestern» صدای «g» محکم و «s» شبیه «ز» است.',
            s: [['ge', 'gelernt', '/ɡəˈlɛʁnt/'], ['t', 'gemacht', '/ɡəˈmaxt/'], ['s', 'gestern', '/ˈɡɛstɐn/'], ['ch', 'Buch', '/buːx/']],
            st: 'در اسم مفعول گذشته افعال منظم تکیه بر هجای ریشه است: geLERNt، geSPIELt، geFRAGt.',
            it: 'در «Ich habe gestern Deutsch gelernt» آهنگ نزولی است و «gelernt» در انتها کمی کشیده میشود.',
            l: ['Ich habe gestern gelernt.', 'Wir haben gespielt.', 'Er hat gearbeitet.'],
            m: 'Gestern habe ich Deutsch gelernt und Fußball gespielt.'
          },
          c: {
            s: 'وقتی کسی میپرسد دیروز چه کار کردید، معمولاً با Perfekt پاسخ میدهید. ترتیب جمله «Ich habe gestern … gemacht» است و فعل در انتها میآید.',
            d: [['A', 'Was hast du gestern gemacht?', 'دیروز چه کار کردی؟'], ['B', 'Ich habe Deutsch gelernt und Fußball gespielt.', 'آلمانی خواندم و فوتبال بازی کردم.'], ['A', 'Hast du auch gearbeitet?', 'کار هم کردی؟'], ['B', 'Ja, ich habe zwei Stunden gearbeitet.', 'بله، دو ساعت کار کردم.'], ['A', 'War es schön?', 'قشنگ بود؟'], ['B', 'Ja, der Tag war gut.', 'بله، آن روز خوب بود.']],
            r: 'نقشآفرینی: بپرسید طرف مقابل دیروز چه کرده و پاسخ بدهید. حتماً از «Ich habe … ge- … t» و «gestern» استفاده کنید.',
            x: [['Was hast du gestern gemacht?', 'دیروز چه کار کردی؟'], ['Ich habe gelernt.', 'درس خواندم.'], ['Wir haben gespielt.', 'ما بازی کردیم.']]
          },
          l: {
            t: 'Gestern',
            d: [['Anna', 'Hallo Jonas! Was hast du gestern gemacht?', 'سلام یوناس! دیروز چه کار کردی؟'], ['Jonas', 'Ich habe Hausaufgaben gemacht und Fußball gespielt.', 'تکالیfm را انجام دادم و فوتبال بازی کردم.'], ['Anna', 'Ich habe den ganzen Tag Deutsch gelernt.', 'من تمام روز آلمانی خواندم.'], ['Jonas', 'Hast du auch gearbeitet?', 'کار هم کردی؟'], ['Anna', 'Nein, aber ich habe meine Mutter gefragt.', 'نه، ولی از مادرم پرسیدم.']],
            q: [['Was hat Jonas gestern gemacht?', ['Hausaufgaben und Fußball', 'Nur gelernt', 'Gearbeitet'], 0], ['Was hat Anna gemacht?', ['Deutsch gelernt', 'Gespielt', 'Gearbeitet'], 0]]
          },
          sp: {
            p: 'سه کار را که دیروز انجام دادید بگویید.',
            m: 'Gestern habe ich ... Ich habe auch ... Und ich habe ...',
            t: ['gestern habe ich …', 'ich habe … gemacht', 'ich habe … gespielt']
          },
          r: {
            t: 'Ein Tag gestern',
            x: ['Gestern habe ich viel gearbeitet. Am Nachmittag habe ich im Park Fußball gespielt.', 'Am Abend habe ich meine Freundin gefragt und wir haben zusammen gelernt. Der Tag war schön.'],
            k: [['gestern', 'دیروز'], ['gearbeitet', 'کار کرد'], ['der Park', 'پارک'], ['zusammen', 'با هم']],
            q: [['Was hat der Autor am Nachmittag gemacht?', ['Fußball gespielt', 'Gearbeitet', 'Gelernt'], 0], ['Mit wem hat er gelernt?', ['Mit seiner Freundin', 'Mit dem Lehrer', 'Allein'], 0]],
            a: ['چرا جمله «Gestern habe ich viel gearbeitet» با «Gestern» آغاز شده است؟', 'زیرا میخواهیم زمان مشخصی را بیان کنیم؛ فعل «habe» همچنان در جایگاه دوم قرار دارد.']
          },
          w: {
            t: 'جملات Perfekt را بسازید.',
            b: ['Ich habe gestern Deutsch gelernt', ['Ich', 'gelernt', 'habe', 'gestern', 'Deutsch']],
            g: [['Ich ___ gestern Deutsch gelernt.', 'habe', 'فعل کمکی haben'], ['Wir haben im Park ___.', 'gespielt', 'اسم مفعول گذشته'], ['Du ___ heute gearbeitet.', 'hast', 'فعل کمکی با du']],
            m: ['چهار جمله درباره آنچه دیروز کردید بنویسید.', 'Hallo!\nGestern habe ich Deutsch gelernt.\nIch habe Fußball gespielt.\nIch habe meine Mutter gefragt.\nTschüss!'],
            c: [['Ich habe gestern Deutsch lernen.', 'Ich habe gestern Deutsch gelernt.', 'بعد از فعل کمکی «habe» اسم مفعول گذشته «gelernt» میآید.'], ['Ich gelernt gestern Deutsch.', 'Ich habe gestern Deutsch gelernt.', 'فعل کمکی «habe» در جایگاه دوم لازم است.'], ['Ich habe gestern Deutsch gemacht.', 'Ich habe gestern Deutsch gelernt.', 'برای «Deutsch» فعل «lernen» مناسب است، نه «machen».']]
          }
        },
        {
          t: 'Weil und dass', tf: 'چون و اینکه', th: 'Subordinate clauses',
          g: {
            n: 'Nebensätze mit weil und dass',
            fa: 'حرف ربط «weil» (چون) دلیل را بیان میکند و «dass» (که) جمله پیرو را معرفی میکند. در جملات وابسته، فعل صرفشده به انتهای جمله میرود: «Ich lerne Deutsch, weil ich in Berlin arbeiten will». اگر جمله وابسته پیش از جمله اصلی بیاید، فعل جمله اصلی در جایگاه دوم میآید: «Weil ich krank bin, bleibe ich zu Hause». ویرگول میان دو جمله میآید.',
            f: '…, weil … · … dass … · Weil …, … · Ich bleibe zu Hause, weil ich krank bin.',
            e: [['Ich bleibe zu Hause, weil ich krank bin.', 'من در خانه میمانم، چون مریض هستم.'], ['Sie sagt, dass sie morgen kommt.', 'او میگوید که فردا میآید.'], ['Weil es regnet, bleiben wir hier.', 'چون باران میبارد، ما اینجا میمانیم.'], ['Ich weiß, dass das Haus klein ist.', 'من میدانم که خانه کوچک است.']],
            s: [['Ich bleibe zu Hause, ___ ich krank bin.', 'weil'], ['Sie sagt, ___ sie morgen kommt.', 'dass'], ['___ es regnet, bleiben wir hier.', 'Weil']],
            q: ['در جمله وابسته با «weil» فعل کجا قرار میگیرد؟', ['در جایگاه دوم', 'در انتهای جمله', 'پس از فاعل'], 1, 'در جملات وابسته فعل صرفشده به آخر جمله میرود.']
          },
          v: {
            s: 'Gründe & Meinungen',
            w: [
              ['weil', '—', '—', 'چون', '/vaɪl/', 'Ich bleibe zu Hause, weil ich krank bin.', 'در خانه میمانم، چون مریضم.'],
              ['dass', '—', '—', 'که', '/das/', 'Ich weiß, dass er kommt.', 'میدانم که او میآید.'],
              ['krank', '—', '—', 'مریض', '/kʁaŋk/', 'Mein Bruder ist krank.', 'برادرم مریض است.'],
              ['regnen', '—', '—', 'باریدن', '/ˈʁɛɡnən/', 'Es regnet heute.', 'امروز باران میبارد.'],
              ['bleiben', '—', '—', 'ماندن', '/ˈblaɪbn̩/', 'Wir bleiben zu Hause.', 'ما در خانه میمانیم.'],
              ['wissen', '—', '—', 'دانستن', '/ˈvɪsn̩/', 'Ich weiß das.', 'من آن را میدانم.'],
              ['der Grund', 'der', 'die Gründe', 'دلیل', '/ɡʁʊnt/', 'Das ist der Grund.', 'این دلیل است.'],
              ['sagen', '—', '—', 'گفتن', '/ˈzaːɡn̩/', 'Sie sagt, dass sie kommt.', 'او میگوید که میآید.']
            ]
          },
          p: {
            f: 'در «weil» صدای «w» شبیه «و» و «ei» مانند «آی» است. «dass» با «ss» تیز خوانده میشود. «ch» در «Buch» صدای «خ» و «g» در «regnen» محکم است.',
            s: [['ei', 'weil', '/vaɪl/'], ['ss', 'dass', '/das/'], ['ch', 'Buch', '/buːx/'], ['g', 'regnen', '/ˈʁɛɡnən/']],
            st: 'در جملات وابسته تکیه معمولاً بر آخرین کلمه فعل است: … krank BIN، … morgen KOMMT.',
            it: 'پس از ویرگول قبل از «weil» یا «dass» مکث کوتاهی میشود و آهنگ جمله وابسته به آرامی نزولی میشود.',
            l: ['Ich bleibe zu Hause, weil ich krank bin.', 'Sie sagt, dass sie kommt.', 'Weil es regnet, bleiben wir hier.'],
            m: 'Ich bleibe zu Hause, weil es regnet.'
          },
          c: {
            s: 'وقتی دلیل کاری را میگوییم یا گفته کسی را نقل میکنیم، از جملات وابسته استفاده میکنیم. مهمترین قاعده این است که فعل در آخر جمله میآید؛ بنابراین گوش دادن تا انتهای جمله اهمیت دارد.',
            d: [['A', 'Warum bleibst du zu Hause?', 'چرا در خانه میمانی؟'], ['B', 'Weil ich krank bin.', 'چون مریض هستم.'], ['A', 'Und was sagt deine Schwester?', 'و خواهرت چه میگوید؟'], ['B', 'Sie sagt, dass sie morgen kommt.', 'او میگوید که فردا میآید.'], ['A', 'Ich weiß, dass das Wetter schlecht ist.', 'میدانم که هوا بد است.'], ['B', 'Ja, es regnet heute.', 'بله، امروز باران میبارد.']],
            r: 'نقشآفرینی: دلیل ماندن در خانه یا نیامدن به کلاس را بگویید و سپس گفته یکی از دوستانتان را با «dass» نقل کنید.',
            x: [['Warum …?', 'چرا …؟'], ['…, weil …', '…، چون …'], ['…, dass …', '…، که …']]
          },
          l: {
            t: 'Ein Gespräch am Telefon',
            d: [['Anna', 'Hallo Jonas, warum kommst du heute nicht?', 'سلام یوناس، امروز چرا نمیتوانی بیایی؟'], ['Jonas', 'Ich bleibe zu Hause, weil ich krank bin.', 'در خانه میمانم، چون مریض هستم.'], ['Anna', 'Oh! Und deine Mutter sagt, dass sie zu Hause ist.', 'اوه! و مادرت میگوید که در خانه است.'], ['Jonas', 'Ja, sie ist hier. Es regnet auch.', 'بله، او اینجاست. باران هم میبارد.'], ['Anna', 'Weil das Wetter schlecht ist, bleibe ich auch zu Hause.', 'چون هوا بد است، من هم در خانه میمانم.']],
            q: [['Warum bleibt Jonas zu Hause?', ['Weil er krank ist', 'Weil er arbeitet', 'Weil er reist'], 0], ['Was sagt die Mutter?', ['Dass sie zu Hause ist', 'Dass sie kommt', 'Dass sie krank ist'], 0]]
          },
          sp: {
            p: 'دلیل یکی از کارهایتان را بگویید و جملهای را با «dass» نقل کنید.',
            m: 'Ich bleibe zu Hause, weil ... Mein Freund sagt, dass ...',
            t: ['…, weil …', '…, dass …', 'warum …?']
          },
          r: {
            t: 'Eine Nachricht',
            x: ['Hallo Anna, ich bleibe heute zu Hause, weil ich krank bin. Mein Bruder sagt, dass er morgen zum Kurs kommt.', 'Weil es regnet, bleiben wir zu Hause. Ich weiß, dass du viel lernen musst. Bis morgen!'],
            k: [['weil', 'چون'], ['dass', 'که'], ['krank', 'مریض'], ['regnen', 'باریدن']],
            q: [['Warum bleibt der Autor zu Hause?', ['Weil er krank ist', 'Weil er arbeitet', 'Weil er reist'], 0], ['Was sagt der Bruder?', ['Dass er morgen kommt', 'Dass er krank ist', 'Dass er lernt'], 0]],
            a: ['چرا جمله «Weil es regnet, bleiben wir zu Hause» با فعل «bleiben» ادامه میشود؟', 'زیرا وقتی جمله وابسته پیش از جمله اصلی بیاید، فعل جمله اصلی در جایگاه دوم قرار میگیرد.']
          },
          w: {
            t: 'جملات دلیل و نقل قول را کامل کنید.',
            b: ['Ich bleibe zu Hause, weil ich krank bin', ['Ich', 'krank', 'bleibe', 'bin', 'zu', 'Hause', 'weil', 'ich']],
            g: [['Ich bleibe zu Hause, ___ ich krank bin.', 'weil', 'دلیل'], ['Sie sagt, ___ sie morgen kommt.', 'dass', 'نقل سخن'], ['Weil es regnet, ___ wir hier.', 'bleiben', 'فعل جمله اصلی']],
            m: ['یک پیام کوتاه با دلیل و «dass» بنویسید.', 'Hallo Anna!\nIch bleibe zu Hause, weil ich krank bin.\nIch weiß, dass du morgen kommst.\nBis bald!\nJonas'],
            c: [['Ich bleibe zu Hause, weil ich bin krank.', 'Ich bleibe zu Hause, weil ich krank bin.', 'در جمله وابسته فعل «bin» به انتهای جمله میرود.'], ['Ich weiß, dass er kommt morgen.', 'Ich weiß, dass er morgen kommt.', 'در جمله وابسته قید زمان پیش از فعل آخر میآید.'], ['Weil ich krank bin, ich bleibe zu Hause.', 'Weil ich krank bin, bleibe ich zu Hause.', 'پس از جمله وابسته، فعل جمله اصلی در جایگاه دوم و قبل از فاعل میآید.']]
          }
        },
        {
          t: 'Größer und besser', tf: 'بزرگتر و بهتر', th: 'Comparatives & superlatives',
          g: {
            n: 'Komparativ und Superlativ',
            fa: 'برای مقایسه از صفت با پسوند -er و کلمه als (از) استفاده میکنیم: «Das Haus ist größer als das Auto». صفتهای تکهجایی با واکههای a، o، u معمولاً umlaut میگیرند: groß → größer، alt → älter. برای برترین از «am …-sten» استفاده میکنیم: «Das ist das größte Haus» یا «Anna lernt am besten». مقایسه برابری با «so … wie» بیان میشود: «Er ist so groß wie ich».',
            f: 'größer als · kleiner als · besser als · am besten · am größten · so groß wie',
            e: [['Das Zimmer ist größer als mein Zimmer.', 'این اتاق از اتاق من بزرگتر است.'], ['Anna ist jünger als Jonas.', 'آنا از یوناس جوانتر است.'], ['Dieses Buch ist am besten.', 'این کتاب بهترین است.'], ['Er ist so groß wie sein Bruder.', 'او به اندازه برادرش قد بلند است.']],
            s: [['Das Haus ist ___ als das Auto.', 'größer'], ['Anna lernt am ___.', 'besten'], ['Er ist so groß ___ ich.', 'wie']],
            q: ['شکل مقایسهای «groß» کدام است؟', ['großer', 'größer', 'großesten'], 1, 'صفت «groß» در مقایسه umlaut میگیرد و به شکل «größer» درمیآید.']
          },
          v: {
            s: 'Vergleiche',
            w: [
              ['groß', '—', '—', 'بزرگ / بلند', '/ɡʁoːs/', 'Das Haus ist groß.', 'خانه بزرگ است.'],
              ['größer', '—', '—', 'بزرگتر', '/ˈɡʁøːsɐ/', 'Das Zimmer ist größer.', 'اتاق بزرگتر است.'],
              ['klein', '—', '—', 'کوچک', '/klaɪn/', 'Die Wohnung ist klein.', 'آپارتمان کوچک است.'],
              ['alt', '—', '—', 'پیر / قدیمی', '/alt/', 'Mein Vater ist alt.', 'پدرم پیر است.'],
              ['älter', '—', '—', 'پیرتر', '/ˈɛltɐ/', 'Er ist älter als ich.', 'او از من پیرتر است.'],
              ['gut', '—', '—', 'خوب', '/ɡuːt/', 'Das Essen ist gut.', 'غذا خوب است.'],
              ['besser', '—', '—', 'بهتر', '/ˈbɛsɐ/', 'Dieses Buch ist besser.', 'این کتاب بهتر است.'],
              ['am besten', '—', '—', 'بهترین', '/am ˈbɛstn̩/', 'Anna lernt am besten.', 'آنا بهتر از همه میخواند.']
            ]
          },
          p: {
            f: 'در «größer» صدای «ö» با لبهای گرد و «ß» شبیه «س» تیز است. در «älter» صدای «ä» شبیه «ئه» و در «besser» حرف «ss» تیز خوانده میشود.',
            s: [['ö', 'größer', '/ˈɡʁøːsɐ/'], ['ß', 'größer', '/ˈɡʁøːsɐ/'], ['ä', 'älter', '/ˈɛltɐ/'], ['ss', 'besser', '/ˈbɛsɐ/']],
            st: 'تکیه در مقایسهها معمولاً بر هجای اول صفت است: GRÖßer، ÄLter، BESser.',
            it: 'در جمله مقایسه، روی «als» تکیه نمیشود و آهنگ روی صفت مقایسهای میماند.',
            l: ['Das Zimmer ist größer.', 'Anna ist jünger als Jonas.', 'Anna lernt am besten.'],
            m: 'Mein Zimmer ist größer, aber das Buch ist am besten.'
          },
          c: {
            s: 'وقتی خانه، لباس یا کتابی را مقایسه میکنیم، تفاوتها را با صفت مقایسهای بیان میکنیم. بسیار رایج است که بگویند «Das ist besser als …» یا «Das gefällt mir am besten».',
            d: [['A', 'Dieses Zimmer ist größer als meins.', 'این اتاق از اتاق من بزرگتر است.'], ['B', 'Ja, aber mein Zimmer ist heller.', 'بله، ولی اتاق من روشنتر است.'], ['A', 'Welches Buch ist am besten?', 'کدام کتاب بهترین است؟'], ['B', 'Dieses hier. Es ist besser als das andere.', 'این یکی. از آن دیگر بهتر است.'], ['A', 'Und dein Bruder?', 'و برادرت؟'], ['B', 'Er ist jünger, aber er lernt am besten.', 'او جوانتر است، ولی بهتر از همه درس میخواند.']],
            r: 'نقشآفرینی: دو اتاق یا دو کتاب را مقایسه کنید و بگویید کدام یک بزرگتر یا بهتر است.',
            x: [['… ist größer als …', '… از … بزرگتر است.'], ['… ist besser als …', '… از … بهتر است.'], ['Am besten!', 'بهترین!']]
          },
          l: {
            t: 'Welches Zimmer?',
            d: [['Anna', 'Mein Zimmer ist klein. Dein Zimmer ist größer.', 'اتاق من کوچک است. اتاق تو بزرگتر است.'], ['Jonas', 'Ja, aber dein Zimmer ist heller.', 'بله، ولی اتاق تو روشنتر است.'], ['Anna', 'Stimmt. Und dein Buch ist auch besser.', 'درست است. و کتاب تو هم بهتر است.'], ['Jonas', 'Welches Buch liest du am liebsten?', 'کدام کتاب را بیشتر از همه میخوانی؟'], ['Anna', 'Dieses hier. Es ist am besten.', 'این یکی. آن بهترین است.']],
            q: [['Wessen Zimmer ist größer?', ['Jonas’ Zimmer', 'Annas Zimmer', 'Beide gleich'], 0], ['Welches Buch ist am besten?', ['Dieses hier', 'Das andere', 'Keines'], 0]]
          },
          sp: {
            p: 'دو چیز را مقایسه کنید و بگویید کدام یک برتر است.',
            m: 'Mein Zimmer ist ... als ... Aber ... ist am besten.',
            t: ['… als …', 'am besten', 'so … wie …']
          },
          r: {
            t: 'Ein Vergleich',
            x: ['Anna und Jonas wohnen in kleinen Zimmern. Annas Zimmer ist heller, aber Jonas’ Zimmer ist größer.', 'Beide lesen gern. Annas Buch ist am besten, und Jonas sagt, dass es besser als sein Buch ist.'],
            k: [['größer', 'بزرگتر'], ['heller', 'روشنتر'], ['am besten', 'بهترین'], ['beide', 'هر دو']],
            q: [['Wessen Zimmer ist größer?', ['Jonas’ Zimmer', 'Annas Zimmer', 'Keines'], 0], ['Wessen Buch ist am besten?', ['Annas Buch', 'Jonas’ Buch', 'Beide'], 0]],
            a: ['چرا گفته میشود «größer als» و نه «größer wie»؟', 'زیرا در مقایسه برتری از «als» (از) و در مقایسه برابری از «wie» (مانند) استفاده میشود.']
          },
          w: {
            t: 'جملات مقایسه را بنویسید.',
            b: ['Das Zimmer ist größer als mein Zimmer', ['Das', 'größer', 'ist', 'als', 'Zimmer', 'mein', 'Zimmer']],
            g: [['Das Haus ist ___ als das Auto.', 'größer', 'مقایسه'], ['Anna lernt am ___.', 'besten', 'برترین'], ['Er ist so groß ___ ich.', 'wie', 'برابری']],
            m: ['دو چیز را در چهار جمله مقایسه کنید.', 'Hallo!\nMein Zimmer ist kleiner als deins.\nAber es ist heller.\nDein Buch ist am besten.\nTschüss!'],
            c: [['Das Haus ist größer wie das Auto.', 'Das Haus ist größer als das Auto.', 'برای مقایسه برتری از «als» استفاده میشود، نه «wie».'], ['Anna ist älter als ich bin.', 'Anna ist älter als ich.', 'بعد از «als» معمولاً ضمیر بدون فعل اضافی میآید.'], ['Das ist am bestesten.', 'Das ist am besten.', 'شکل برترین «am besten» است و پسوند دیگری نمیپذیرد.']]
          }
        },
        {
          t: 'Mit dem Zug fahren', tf: 'سفر با قطار', th: 'Train travel & timetable',
          g: {
            n: 'Fahrkarten, Zugverbindungen + Präpositionen mit Dativ/Akkusativ',
            fa: 'در ایستگاه قطار بلیت میخریم: «Ich möchte eine Fahrkarte nach Berlin». حرف اضافه «nach» با نام شهرها و بدون حرف تعریف میآید: nach Berlin، nach Hause. «mit» همیشه با داتیو است: mit dem Zug، mit der Bahn. «in» بسته به معنا دو حالت میپذیرد: «in den Zug einsteigen» (حرکت به داخل، اکوزاتیو) و «im Zug sein» (داخل بودن، داتیو). ساعات حرکت را از تابلوی زمانبندی میخوانیم: «Der Zug fährt um acht Uhr ab».',
            f: 'eine Fahrkarte nach Berlin · mit dem Zug · im Zug · in den Zug einsteigen · Der Zug fährt um acht ab.',
            e: [['Ich möchte eine Fahrkarte nach Berlin.', 'من بلیتی به مقصد برلین میخواهم.'], ['Der Zug fährt um acht Uhr ab.', 'قطار ساعت هشت حرکت میکند.'], ['Wir fahren mit dem Zug.', 'ما با قطار سفر میکنیم.'], ['Der Zug kommt um zehn an.', 'قطار ساعت ده میرسد.']],
            s: [['Ich fahre ___ Zug.', 'mit dem'], ['Der Zug fährt um acht ___.', 'ab'], ['Eine Fahrkarte ___ Berlin, bitte.', 'nach']],
            q: ['کدام عبارت درست است؟', ['mit dem Zug', 'mit den Zug', 'mit der Zug'], 0, 'حرف اضافه «mit» همیشه حالت داتیو میخواهد و «Zug» مذکر است: dem.']
          },
          v: {
            s: 'Bahn & Fahrkarten',
            w: [
              ['der Zug', 'der', 'die Züge', 'قطار', '/tsuːk/', 'Der Zug ist pünktlich.', 'قطار سر وقت است.'],
              ['die Fahrkarte', 'die', 'die Fahrkarten', 'بلیت', '/ˈfaːɐ̯kaʁtə/', 'Ich kaufe eine Fahrkarte.', 'من بلیت میخرم.'],
              ['der Bahnhof', 'der', 'die Bahnhöfe', 'ایستگاه', '/ˈbaːnhoːf/', 'Wir sind am Bahnhof.', 'ما در ایستگاه هستیم.'],
              ['der Bahnsteig', 'der', 'die Bahnsteige', 'سکو', '/ˈbaːnʃtaɪk/', 'Der Bahnsteig ist drei.', 'سکو شماره سه است.'],
              ['einsteigen', '—', '—', 'سوار شدن', '/ˈaɪnʃtaɪɡn̩/', 'Wir steigen in den Zug ein.', 'ما سوار قطار میشویم.'],
              ['pünktlich', '—', '—', 'سر وقت', '/ˈpʏntlɪç/', 'Der Zug ist pünktlich.', 'قطار سر وقت است.'],
              ['die Verbindung', 'die', 'die Verbindungen', 'مسیر قطار', '/fɛʁˈbɪndʊŋ/', 'Die Verbindung ist gut.', 'مسیر قطار خوب است.'],
              ['der Fahrplan', 'der', 'die Fahrpläne', 'زمانبندی حرکت', '/ˈfaːɐ̯plaːn/', 'Der Fahrplan ist hier.', 'زمانبندی اینجاست.']
            ]
          },
          p: {
            f: 'در «Fahrkarte» صدای «f» و «r» واضح و «k» محکم است. «ei» در «einsteigen» مانند «آی» و «ü» در «pünktlich» با لبهای گرد تلفظ میشود.',
            s: [['f', 'Fahrkarte', '/ˈfaːɐ̯kaʁtə/'], ['ei', 'einsteigen', '/ˈaɪnʃtaɪɡn̩/'], ['ü', 'pünktlich', '/ˈpʏntlɪç/'], ['ch', 'Buch', '/buːx/']],
            st: 'تکیه در «FAHRkarte»، «BAHNsteig» و «PÜNKtlich» بر هجای اول و در «einsteiGEN» آخر است.',
            it: 'در اعلام ایستگاه «Der Zug fährt um acht Uhr ab» آهنگ نزولی و لحن رسمی است.',
            l: ['Eine Fahrkarte nach Berlin, bitte.', 'Der Zug fährt um acht ab.', 'Wir steigen in den Zug ein.'],
            m: 'Ich möchte eine Fahrkarte nach Berlin. Der Zug fährt um acht Uhr.'
          },
          c: {
            s: 'در ایستگاه ابتدا زمانبندی را نگاه میکنید، بلیت میخرید و سپس وارد سکو میشوید. عبارت «Eine Fahrkarte nach …، bitte» سادهترین شکل خرید بلیت است.',
            d: [['A', 'Guten Tag! Eine Fahrkarte nach Berlin, bitte.', 'روز بخیر! بلیتی به مقصد برلین، لطفاً.'], ['B', 'Einfach oder hin und zurück?', 'یکطرفه یا رفت و برگشت؟'], ['A', 'Hin und zurück, bitte.', 'رفت و برگشت، لطفاً.'], ['B', 'Das macht vierzig Euro.', 'جمعاً چهل یورو میشود.'], ['A', 'Wann fährt der Zug ab?', 'قطار کی حرکت میکند؟'], ['B', 'Um zehn Uhr, von Bahnsteig drei.', 'ساعت ده، از سکوی شماره سه.']],
            r: 'نقشآفرینی: یکی مسافر و دیگری کارمند ایستگاه است. بلیت بخرید، ساعت حرکت و سکو را بپرسید. از «nach»، «mit dem Zug» و «um … Uhr» استفاده کنید.',
            x: [['Eine Fahrkarte nach …, bitte.', 'بلیتی به مقصد …، لطفاً.'], ['Wann fährt der Zug ab?', 'قطار کی حرکت میکند؟'], ['Von Bahnsteig drei.', 'از سکوی شماره سه.']]
          },
          l: {
            t: 'Am Bahnhof',
            d: [['Anna', 'Guten Tag! Eine Fahrkarte nach Berlin, bitte.', 'روز بخیر! بلیتی به مقصد برلین، لطفاً.'], ['Angestellter', 'Hin und zurück?', 'رفت و برگشت؟'], ['Anna', 'Ja, bitte. Wann fährt der Zug ab?', 'بله، لطفاً. قطار کی حرکت میکند؟'], ['Angestellter', 'Um neun Uhr von Bahnsteig zwei.', 'ساعت نه از سکوی شماره دو.'], ['Anna', 'Und wann kommt er an?', 'و کی میرسد؟'], ['Angestellter', 'Um zwölf Uhr. Der Zug ist pünktlich.', 'ساعت دوازده. قطار سر وقت است.']],
            q: [['Wohin möchte Anna fahren?', ['Nach Berlin', 'Nach Wien', 'Nach Hamburg'], 0], ['Wann fährt der Zug ab?', ['Um neun', 'Um zehn', 'Um zwölf'], 0]]
          },
          sp: {
            p: 'بگویید کجا بلیت میخواهید و قطار کی حرکت میکند.',
            m: 'Eine Fahrkarte nach ..., bitte. Der Zug fährt um ... Uhr ab.',
            t: ['eine Fahrkarte nach …', 'mit dem Zug', 'um … Uhr abfahren']
          },
          r: {
            t: 'Die Zugreise',
            x: ['Anna ist am Bahnhof. Sie kauft eine Fahrkarte nach Berlin und steigt in den Zug ein.', 'Der Zug fährt um neun Uhr ab und kommt um zwölf Uhr an. Anna sitzt im Zug und liest ein Buch.'],
            k: [['die Fahrkarte', 'بلیت'], ['der Bahnsteig', 'سکو'], ['einsteigen', 'سوار شدن'], ['pünktlich', 'سر وقت']],
            q: [['Was kauft Anna?', ['Eine Fahrkarte', 'Ein Buch', 'Eine Zeitung'], 0], ['Wann kommt der Zug an?', ['Um zwölf', 'Um neun', 'Um zehn'], 0]],
            a: ['چرا گفته میشود «in den Zug einsteigen» ولی «im Zug sein»؟', 'زیرا «einsteigen» حرکت به داخل را میرساند و اکوزاتیو میخواهد، در حالی که «sein» مکان ثابت و داتیو میخواهد.']
          },
          w: {
            t: 'جملات سفر با قطار را کامل کنید.',
            b: ['Der Zug fährt um neun Uhr ab', ['Der', 'ab', 'fährt', 'neun', 'um', 'Uhr']],
            g: [['Ich fahre ___ Zug.', 'mit dem', 'داتیو بعد از mit'], ['Eine Fahrkarte ___ Berlin, bitte.', 'nach', 'مقصد'], ['Der Zug fährt um acht ___.', 'ab', 'حرکت']],
            m: ['یک پیام کوتاه درباره سفر با قطار بنویسید.', 'Hallo!\nIch fahre mit dem Zug nach Berlin.\nDer Zug fährt um neun Uhr ab.\nBis bald!\nAnna'],
            c: [['Ich fahre mit den Zug.', 'Ich fahre mit dem Zug.', '«mit» همیشه داتیو میخواهد: dem Zug.'], ['Eine Fahrkarte zu Berlin, bitte.', 'Eine Fahrkarte nach Berlin, bitte.', 'برای مقصد شهرها از «nach» استفاده میشود.'], ['Der Zug fährt um neun an.', 'Der Zug fährt um neun ab.', '«abfahren» حرکت و «ankommen» رسیدن است.']]
          }
        },
        {
          t: 'Beim Arzt', tf: 'نزد پزشک', th: 'Health & body',
          g: {
            n: 'Mir tut … weh + Körperteile',
            fa: 'برای گفتن اینکه جایی از بدن درد میکند، از الگوی ثابت «Mir tut der Kopf weh» (سرم درد میکند) استفاده میکنیم. «mir» شکل داتیو «ich» است و «weh» در انتهای جمله میآید: «Mir tut der Bauch weh». الگوی مشابه «Ich habe Kopfschmerzen» (سردرد دارم) هم رایج است. پزشک میپرسد «Was fehlt Ihnen؟» یا «Wo tut es weh؟» و بیمار پاسخ میدهد «Hier tut es weh». عبارات «Mir ist kalt» و «Mir ist schlecht» هم کاربرد زیادی دارند.',
            f: 'Mir tut der Kopf weh. · Mir tut der Bauch weh. · Wo tut es weh? · Ich habe Kopfschmerzen.',
            e: [['Mir tut der Kopf weh.', 'سرم درد میکند.'], ['Wo tut es weh?', 'کجایت درد میکند؟'], ['Ich habe Halsschmerzen.', 'گلودرد دارم.'], ['Mir ist kalt.', 'سردم است.']],
            s: [['Mir ___ der Kopf weh.', 'tut'], ['Wo tut ___ weh?', 'es'], ['Ich ___ Kopfschmerzen.', 'habe']],
            q: ['کدام جمله شکل درست الگوی درد است؟', ['Mir tut der Kopf weh.', 'Ich tut der Kopf weh.', 'Mir tue der Kopf weh.'], 0, 'بعد از «mir» فعل «tut» میآید و «weh» در انتهای جمله قرار میگیرد.']
          },
          v: {
            s: 'Körper & Gesundheit',
            w: [
              ['der Arzt', 'der', 'die Ärzte', 'پزشک', '/aʁtst/', 'Der Arzt ist freundlich.', 'پزشک مهربان است.'],
              ['der Kopf', 'der', 'die Köpfe', 'سر', '/kɔpf/', 'Mein Kopf tut weh.', 'سرم درد میکند.'],
              ['der Bauch', 'der', 'die Bäuche', 'شکم', '/baʊx/', 'Mir tut der Bauch weh.', 'شکمم درد میکند.'],
              ['der Hals', 'der', 'die Hälse', 'گردن / گلو', '/hals/', 'Ich habe Halsschmerzen.', 'گلودرد دارم.'],
              ['die Hand', 'die', 'die Hände', 'دست', '/hant/', 'Die Hand tut weh.', 'دستم درد میکند.'],
              ['die Schmerzen', 'die', '—', 'دردها', '/ˈʃmɛʁtsn̩/', 'Ich habe Kopfschmerzen.', 'سردرد دارم.'],
              ['gesund', '—', '—', 'سالم', '/ɡəˈzʊnt/', 'Ich bin wieder gesund.', 'من دوباره سالم هستم.'],
              ['die Medizin', 'die', 'die Medizinen', 'دارو', '/mediˈtsiːn/', 'Die Medizin hilft.', 'دارو کمک میکند.']
            ]
          },
          p: {
            f: 'در «Arzt» صدای «z» شبیه «تس» و «r» نرم است. «ch» در «Bauch» صدای «خ» ضخیم و در «ich» نرم است. «sch» در «Schmerzen» شبیه «ش» است.',
            s: [['z', 'Arzt', '/aʁtst/'], ['ch', 'Bauch', '/baʊx/'], ['sch', 'Schmerzen', '/ˈʃmɛʁtsn̩/'], ['g', 'gesund', '/ɡəˈzʊnt/']],
            st: 'تکیه در «ARZT»، «KOPF»، «BAUCH» و «HALS» بر هجای اول و در «MeDIzin» روی «di» است.',
            it: 'در «Mir tut der Kopf weh» تاکید روی «Kopf» است و «weh» به آرامی در انتها گفته میشود.',
            l: ['Mir tut der Kopf weh.', 'Wo tut es weh?', 'Ich habe Halsschmerzen.'],
            m: 'Guten Tag, mir tut der Hals weh.'
          },
          c: {
            s: 'وقتی به مطب میرویم، ابتدا سلام میکنیم و محل درد را میگوییم. الگوی «Mir tut … weh» حفظی است و نیازی به ترجمه واژه به واژه ندارد. پزشک معمولاً میپرسد «Was fehlt Ihnen؟».',
            d: [['A', 'Guten Tag! Was fehlt Ihnen?', 'روز بخیر! مشکلتان چیست؟'], ['B', 'Guten Tag. Mir tut der Kopf weh.', 'روز بخیر. سرم درد میکند.'], ['A', 'Wo tut es weh? Genau hier?', 'کجایتان درد میکند؟ دقیقاً اینجا؟'], ['B', 'Ja, hier. Ich habe auch Halsschmerzen.', 'بله، اینجا. گلودرد هم دارم.'], ['A', 'Sie sind krank. Nehmen Sie diese Medizin.', 'شما مریض هستید. این دارو را بخورید.'], ['B', 'Danke, Herr Doktor.', 'ممنون، آقای دکتر.']],
            r: 'نقشآفرینی: یک نفر پزشک و دیگری بیمار است. بگویید کجایتان درد میکند و پزشک بپرسد «Wo tut es weh؟». حتماً از «Mir tut … weh» استفاده کنید.',
            x: [['Mir tut … weh.', '… درد میکند.'], ['Wo tut es weh?', 'کجا درد میکند؟'], ['Ich habe …schmerzen.', '… درد دارم.']]
          },
          l: {
            t: 'Beim Arzt',
            d: [['Arzt', 'Guten Tag! Was fehlt Ihnen?', 'روز بخیر! مشکلتان چیست؟'], ['Anna', 'Mir tut der Kopf weh.', 'سرم درد میکند.'], ['Arzt', 'Wo tut es weh?', 'کجا درد میکند؟'], ['Anna', 'Hier. Und der Hals tut auch weh.', 'اینجا. و گلو هم درد میکند.'], ['Arzt', 'Sie haben Kopfschmerzen. Nehmen Sie bitte diese Medizin.', 'سردرد دارید. لطفاً این دارو را بخورید.'], ['Anna', 'Danke schön!', 'خیلی ممنون!']],
            q: [['Was fehlt Anna?', ['Der Kopf tut weh', 'Der Bauch tut weh', 'Die Hand tut weh'], 0], ['Was gibt der Arzt?', ['Medizin', 'Wasser', 'Ein Buch'], 0]]
          },
          sp: {
            p: 'بگویید کجایتان درد میکند و از پزشک بپرسید چه باید بکنید.',
            m: 'Guten Tag, mir tut der ... weh. Was mache ich jetzt?',
            t: ['mir tut … weh', 'wo tut es weh?', 'ich habe …schmerzen']
          },
          r: {
            t: 'Ein Besuch beim Arzt',
            x: ['Anna ist heute krank. Sie sagt zum Arzt: „Mir tut der Kopf weh.“ Der Arzt fragt: „Wo tut es weh?“', 'Anna zeigt den Hals. Sie hat auch Halsschmerzen. Der Arzt gibt ihr Medizin.'],
            k: [['der Arzt', 'پزشک'], ['der Kopf', 'سر'], ['die Schmerzen', 'درد'], ['gesund', 'سالم']],
            q: [['Wo hat Anna Schmerzen?', ['Am Kopf', 'Am Bauch', 'An der Hand'], 0], ['Was gibt der Arzt?', ['Medizin', 'Wasser', 'Ein Buch'], 0]],
            a: ['چرا آنا میگوید «Mir tut der Kopf weh» و نه «Ich tut der Kopf weh»؟', 'زیرا الگوی درد با ضمیر داتیو «mir» ساخته میشود؛ «mir» یعنی «برای من».']
          },
          w: {
            t: 'عبارات درد و سلامت را کامل کنید.',
            b: ['Mir tut der Kopf weh', ['Mir', 'Kopf', 'tut', 'der', 'weh']],
            g: [['Mir ___ der Kopf weh.', 'tut', 'الگوی درد'], ['Wo tut ___ weh?', 'es', 'پرسش پزشک'], ['Ich ___ Halsschmerzen.', 'habe', 'درد داشتن']],
            m: ['یک پیام کوتاه به پزشک بنویسید.', 'Guten Tag!\nMir tut der Kopf weh.\nIch habe auch Halsschmerzen.\nBis bald!\nAnna'],
            c: [['Ich tut der Kopf weh.', 'Mir tut der Kopf weh.', 'در الگوی درد از ضمیر داتیو «mir» استفاده میشود.'], ['Mir tut der Kopf weh ist.', 'Mir tut der Kopf weh.', 'در جمله تنها یک فعل صرفشده میآید.'], ['Mir tut weh der Kopf.', 'Mir tut der Kopf weh.', 'کلمه «weh» در انتهای جمله قرار میگیرد.']]
          }
        },
        {
          t: 'Ein Brief an eine Freundin', tf: 'نامهای برای دوستم', th: 'Informal writing',
          g: {
            n: 'Brief und E-Mail: Anrede, Schlussformel, Satzbau',
            fa: 'در نامه یا ایمیل غیررسمی آلمانی، با «Hallo + نام» آغاز میکنیم و با «Viele Grüße» یا «Bis bald» تمام میکنیم. جملهها معمولاً کوتاهاند و ترتیب فعل در جایگاه دوم رعایت میشود: «Heute bin ich zu Hause». وقتی جملهای را با «Weil» آغاز میکنیم، فعل جمله اصلی در جایگاه دوم میآید: «Weil ich krank bin, bleibe ich zu Hause». در ایمیل غیررسمی از «du» استفاده میشود و نیازی به «Sie» نیست.',
            f: 'Hallo Anna, · Viele Grüße · Bis bald! · Heute bin ich zu Hause. · Weil ich krank bin, bleibe ich zu Hause.',
            e: [['Hallo Anna, wie geht es dir?', 'سلام آنا، حالت چطوره؟'], ['Heute bin ich zu Hause.', 'امروز در خانهام.'], ['Ich habe gestern Fußball gespielt.', 'دیروز فوتبال بازی کردم.'], ['Viele Grüße, Jonas', 'با آرزوی بهترینها، یوناس']],
            s: [['Hallo Anna, wie geht es ___?', 'dir'], ['Heute ___ ich zu Hause.', 'bin'], ['___ Grüße, Jonas', 'Viele']],
            q: ['کدام پایاننامه برای ایمیل غیررسمی مناسب است؟', ['Viele Grüße', 'Mit freundlichen Grüßen', 'Gehorsamst'], 0, '«Viele Grüße» مخصوص نامهها و ایمیلهای دوستانه و غیررسمی است.']
          },
          v: {
            s: 'Briefe & E-Mails',
            w: [
              ['der Brief', 'der', 'die Briefe', 'نامه', '/bʁiːf/', 'Ich schreibe einen Brief.', 'من نامه مینویسم.'],
              ['die E-Mail', 'die', 'die E-Mails', 'ایمیل', '/ˈiːmeɪl/', 'Die E-Mail ist kurz.', 'ایمیل کوتاه است.'],
              ['schreiben', '—', '—', 'نوشتن', '/ˈʃʁaɪbn̩/', 'Ich schreibe dir eine E-Mail.', 'برایت ایمیل مینویسم.'],
              ['die Grüße', 'die', '—', 'درودها / سلامها', '/ɡʁyːsə/', 'Viele Grüße, Anna', 'درودهای فراوان، آنا'],
              ['bis bald', '—', '—', 'تا به زودی', '/bɪs balt/', 'Bis bald, Anna!', 'تا به زودی، آنا!'],
              ['wie geht es dir', '—', '—', 'حالت چطوره؟', '/viː ɡeːt ɛs diːɐ̯/', 'Hallo, wie geht es dir?', 'سلام، حالت چطوره؟'],
              ['der Freund', 'der', 'die Freunde', 'دوست', '/fʁɔʏnt/', 'Er ist mein Freund.', 'او دوست من است.'],
              ['die Nachricht', 'die', 'die Nachrichten', 'پیام', '/ˈnaːxʁɪçt/', 'Ich bekomme eine Nachricht.', 'من پیامی دریافت میکنم.']
            ]
          },
          p: {
            f: 'در «Brief» صدای «r» نرم و «i» کشیده است. «sch» در «schreiben» شبیه «ش» و «ü» در «Grüße» با لبهای گرد تلفظ میشود.',
            s: [['r', 'Brief', '/bʁiːf/'], ['sch', 'schreiben', '/ˈʃʁaɪbn̩/'], ['ü', 'Grüße', '/ˈɡʁyːsə/'], ['ch', 'Nachricht', '/ˈnaːxʁɪçt/']],
            st: 'تکیه در «BRIEF» و «GRÜße» بر هجای اول و در «schreiBEN» روی «ben» است.',
            it: 'در آغاز ایمیل «Hallo Anna» آهنگ صعودی و در پایان «Viele Grüße» نزولی است.',
            l: ['Hallo Anna, wie geht es dir?', 'Ich schreibe dir eine E-Mail.', 'Viele Grüße, Jonas'],
            m: 'Hallo Anna, heute bin ich zu Hause. Viele Grüße, Jonas'
          },
          c: {
            s: 'ایمیلهای غیررسمی به دوستان با «Hallo» یا «Hi» آغاز میشوند و با «Viele Grüße» یا «Bis bald» به پایان میرسند. در میان پیام معمولاً از اتفاقات روزانه و احساسات ساده نوشته میشود.',
            d: [['A', 'Hallo Anna, wie geht es dir?', 'سلام آنا، حالت چطوره؟'], ['B', 'Hallo Jonas! Mir geht es gut, danke.', 'سلام یوناس! من خوبم، ممنون.'], ['A', 'Ich habe gestern Fußball gespielt. Warst du auch da?', 'دیروز فوتبال بازی کردم. تو هم آنجا بودی؟'], ['B', 'Nein, ich war krank und ich bin zu Hause geblieben.', 'نه، مریض بودم و در خانه ماندم.'], ['A', 'Oh, das tut mir leid. Bis bald!', 'اوه، متأسفم. تا به زودی!'], ['B', 'Viele Grüße, Anna', 'درود فراوان، آنا']],
            r: 'نقشآفرینی: یک ایمیل کوتاه به دوستتان بنویسید و در آن بگویید دیروز چه کردید و امروز چگونهاند. از «Hallo»، «Viele Grüße» و یک جمله Perfekt استفاده کنید.',
            x: [['Hallo …!', 'سلام …!'], ['Wie geht es dir?', 'حالت چطوره؟'], ['Viele Grüße', 'درود فراوان']]
          },
          l: {
            t: 'Eine E-Mail von Jonas',
            d: [['Jonas', 'Hallo Anna, wie geht es dir?', 'سلام آنا، حالت چطوره؟'], ['Jonas', 'Heute bin ich zu Hause, weil ich krank bin.', 'امروز در خانهام، چون مریض هستم.'], ['Jonas', 'Gestern habe ich mit meinem Bruder Fußball gespielt.', 'دیروز با برادرم فوتبال بازی کردم.'], ['Jonas', 'Mein Bruder ist größer als ich, aber ich spiele besser.', 'برادرم از من بلندتر است، ولی من بهتر بازی میکنم.'], ['Jonas', 'Schreib mir bald! Viele Grüße, Jonas', 'زود به من بنویس! درود فراوان، یوناس']],
            q: [['Warum ist Jonas zu Hause?', ['Weil er krank ist', 'Weil er arbeitet', 'Weil er reist'], 0], ['Wer spielt besser?', ['Jonas', 'Sein Bruder', 'Beide gleich'], 0]]
          },
          sp: {
            p: 'یک پیام کوتاه شفاهی به دوستتان بگویید که شامل سلام، یک اتفاق دیروز و خداحافظی باشد.',
            m: 'Hallo ..., heute ... Gestern habe ich ... Viele Grüße!',
            t: ['hallo …', 'gestern habe ich …', 'viele grüße']
          },
          r: {
            t: 'Eine E-Mail',
            x: ['Hallo Anna, wie geht es dir? Ich bin heute zu Hause, weil ich krank bin. Gestern habe ich zwei Stunden gelernt.', 'Mein Bruder sagt, dass er morgen kommt. Wir wollen zusammen Fußball spielen. Schreib mir bald! Viele Grüße, Jonas'],
            k: [['die E-Mail', 'ایمیل'], ['schreiben', 'نوشتن'], ['weil', 'چون'], ['bald', 'به زودی']],
            q: [['Warum ist Jonas zu Hause?', ['Weil er krank ist', 'Weil er lernt', 'Weil er spielt'], 0], ['Was wollen sie morgen machen?', ['Fußball spielen', 'Lernen', 'Reisen'], 0]],
            a: ['چرا ایمیل با «Hallo Anna» و با «Viele Grüße» تمام میشود؟', 'زیرا در ایمیل غیررسمی آلمانی از آغاز و پایان دوستانه استفاده میشود.']
          },
          w: {
            t: 'یک ایمیل دوستانه کامل کنید و جملات را درست بنویسید.',
            b: ['Hallo Anna, heute bin ich zu Hause', ['Hallo', 'zu', 'Anna', 'bin', 'heute', 'ich', 'Hause']],
            g: [['Hallo Anna, wie geht es ___?', 'dir', 'پرسش احوال'], ['Heute ___ ich zu Hause.', 'bin', 'فعل sein'], ['Gestern ___ ich gelernt.', 'habe', 'Perfekt']],
            m: ['یک ایمیل کوتاه به دوستتان بنویسید.', 'Hallo Anna!\nHeute bin ich zu Hause, weil ich krank bin.\nGestern habe ich Deutsch gelernt.\nViele Grüße\nJonas'],
            c: [['Hallo Anna, wie geht es Sie?', 'Hallo Anna, wie geht es dir?', 'در ایمیل دوستانه از ضمیر «dir» (غیررسمی) استفاده میشود.'], ['Heute ich bin zu Hause.', 'Heute bin ich zu Hause.', 'وقتی جمله با «Heute» آغاز میشود، فعل پیش از فاعل میآید.'], ['Viele Grüße, Jonas schreibt.', 'Viele Grüße, Jonas', 'در پایان ایمیل تنها نام نویسنده میآید و فعل اضافه نمیشود.']]
          }
        }
      ]
    }
  );
})();
