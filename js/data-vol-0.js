/* GERMAN FILE — Volume: Starter (A1.1). Reference implementation of the data contract. */
(function () {
  const GF = (window.GF = window.GF || {});
  GF.rawVolumes = GF.rawVolumes || [];
  GF.rawVolumes.push({
    id: 'starter',
    num: 'Starter',
    name: 'German File Starter',
    cefr: 'A1.1',
    cefrLabel: 'A1 · Entry',
    color: '#e2603f',
    meta: 'Pre-A1 → A1',
    rationale: 'این جلد در سطح A1.1 (ورود به A1) قرار میگیرد زیرا زبانآموز تنها با الگوهای کوتاه و تمرینشدهی روزمره سر و کار دارد: فعل sein، ضمایر فاعلی، اعداد ۰ تا ۲۰ و پاسخهای کوتاه درباره هویت. متون حداکثر سه جملهاند، واژگان محدود به نیازهای فوری کلاس و معرفی است و هیچ ساختار پیچیدهای (زمان گذشته، جملات وابسته، حالتهای غیرمستقیم) معرفی نمیشود. شایستگیها مطابق چارچوب CEFR عبارتاند از: تشخیص و استفاده از عبارات روتین، معرفی خود و پرسیدن نام و محل تولد.',
    canDo: [
      'میتوانم سلام و خداحافظی کنم و خودم را معرفی کنم.',
      'میتوانم نام، سن و شهرم را با جملات کوتاه بگویم.',
      'میتوانم پرسشهای سادهای مانند «Wie heißt du?» را بفهمم و پاسخ دهم.'
    ],
    topics: [
      {
        t: 'Hallo! Guten Tag!', tf: 'سلام! روز بخیر!', th: 'Greetings & identity',
        g: {
          n: 'Das Verb sein + Personalpronomen',
          fa: 'فعل «sein» (بودن) در آلمانی یکی از مهمترین فعلها است و صرف آن حفظی است: ich bin (من هستم)، du bist (تو هستی)، er/sie/es ist (او/او/آن است)، wir sind (ما هستیم)، ihr seid (شما هستید)، sie/Sie sind (آنها/شما هستید). ضمایر فاعلی همیشه قبل از فعل میآیند و در جمله ساده فعل در جایگاه دوم قرار میگیرد. برای معرفی نام از «heißen» استفاده میکنیم: «Ich heiße Anna» یعنی «من آنا نام دارم».',
          f: 'ich bin · du bist · er/sie/es ist · wir sind · ihr seid · sie/Sie sind · ich heiße …',
          e: [['Ich bin Anna.', 'من آنا هستم.'], ['Du bist mein Freund.', 'تو دوست من هستی.'], ['Er ist Lehrer.', 'او معلم است.'], ['Wir sind im Kurs.', 'ما در کلاس هستیم.']],
          s: [['Ich ___ Anna.', 'bin'], ['Du ___ mein Freund.', 'bist'], ['Sie ___ im Kurs.', 'ist']],
          q: ['کدام شکل درست است: «Ich … Anna»؟', ['bin', 'bist', 'ist'], 0, 'برای ضمیر «ich» فعل sein به شکل «bin» صرف میشود.']
        },
        v: {
          s: 'Begrüßungen',
          w: [
            ['Hallo', '—', '—', 'سلام', '/ˈhaloː/', 'Hallo, Anna!', 'سلام، آنا!'],
            ['Guten Tag', '—', '—', 'روز بخیر', '/ˈɡuːtn̩ taːk/', 'Guten Tag, Herr Mayer!', 'روز بخیر، آقای مایر!'],
            ['Guten Morgen', '—', '—', 'صبح بخیر', '/ˈɡuːtn̩ ˈmɔʁɡn̩/', 'Guten Morgen, alle!', 'صبح بخیر، همه!'],
            ['Auf Wiedersehen', '—', '—', 'خداحافظ', '/aʊf ˈviːɐ̯zeːən/', 'Auf Wiedersehen, Frau Klein!', 'خداحافظ، خانم کلاین!'],
            ['Tschüss', '—', '—', 'خداحافظ (غیررسمی)', '/tʃʏs/', 'Tschüss, bis morgen!', 'خداحافظ، تا فردا!'],
            ['Bitte', '—', '—', 'لطفاً / خواهش میکنم', '/ˈbɪtə/', 'Bitte, setzen Sie sich.', 'لطفاً بنشینید.'],
            ['Danke', '—', '—', 'ممنون', '/ˈdaŋkə/', 'Danke, das ist nett.', 'ممنون، خیلی خوب است.'],
            ['Entschuldigung', '—', '—', 'ببخشید', '/ɛntˈʃʊldɪɡʊŋ/', 'Entschuldigung, wie heißen Sie?', 'ببخشید، اسمتان چیست؟']
          ]
        },
        p: {
          f: 'در این واحد روی صدای «h» و آوازهای کشیده «a» و «o» تمرکز میکنیم. حرف h در آغاز هجا خوانده میشود (Hallo) اما در میان کلمه معمولاً خاموش است (Stadt, Uhr). همچنین ترکیب ch در Buch صدای «خ» نرمی است که در فارسی معادلی ندارد.',
          s: [['h', 'Hallo', '/ˈhaloː/'], ['ch', 'Buch', '/buːx/'], ['a', 'Tag', '/taːk/'], ['o', 'Guten', '/ˈɡuːtn̩/']],
          st: 'تکیه در اسمها معمولاً بر هجای اول است: HALlo, GUten, DAuke. در «Auf Wiedersehen» تکیه روی «wie» است.',
          it: 'در سلام و احوالپرسی آهنگ جمله کمی نزولی است؛ در پرسش بله/خیر («Bist du Anna?») آهنگ در پایان صعودی میشود.',
          l: ['Hallo', 'Guten Tag', 'Auf Wiedersehen', 'Buch'],
          m: 'Guten Tag, ich heiße Anna.'
        },
        c: {
          s: 'اولین برخورد در کلاس آلمانی: به همکلاسیها سلام میکنید، نام خود را میگویید و نام طرف مقابل را میپرسید. در آلمانی هنگام معرفی، دست تکان دادن و تماس چشمی معمول است.',
          d: [
            ['A', 'Hallo! Ich heiße Anna.', 'سلام! من آنا هستم.'],
            ['B', 'Hi Anna, ich bin Jonas. Freut mich!', 'سلام آنا، من یوناس هستم. خوشحالم!'],
            ['A', 'Freut mich auch. Wie heißt du?', 'من هم خوشحالم. اسمت چیست؟'],
            ['B', 'Ich heiße Jonas. Bis später!', 'من یوناس هستم. تا بعد!']
          ],
          r: 'نقشآفرینی: شما و همکلاسیتان برای بار اول همدیگر را میبینید. سلام کنید، نام بگویید و بپرسید طرف مقابل کیست. از «Freut mich» استفاده کنید.',
          x: [['Freut mich!', 'خوشحالم!'], ['Wie heißt du?', 'اسمت چیست؟'], ['Bis später!', 'تا بعد!']]
        },
        l: {
          t: 'Im Deutschkurs',
          d: [
            ['Lehrer', 'Guten Tag! Ich heiße Herr Weber.', 'روز بخیر! من آقای وبر هستم.'],
            ['Anna', 'Hallo, ich bin Anna.', 'سلام، من آنا هستم.'],
            ['Lehrer', 'Wie heißen Sie, bitte?', 'اسمتان چیست، لطفاً؟'],
            ['Jonas', 'Ich heiße Jonas.', 'من یوناس هستم.'],
            ['Lehrer', 'Freut mich. Wir sind jetzt im Kurs.', 'خوشحالم. ما الان در کلاس هستیم.']
          ],
          q: [
            ['Wie heißt der Lehrer?', ['Herr Weber', 'Jonas', 'Anna'], 0],
            ['Wer ist im Kurs?', ['Anna und Jonas', 'Nur Anna', 'Nur der Lehrer'], 0]
          ]
        },
        sp: {
          p: 'با استفاده از الگوی بالا، خودتان را معرفی کنید: نام بگویید و بپرسید طرف مقابل کیست.',
          m: 'Hallo, ich heiße ... Freut mich! Wie heißt du?',
          t: ['ich heiße …', 'freut mich', 'wie heißt du?']
        },
        r: {
          t: 'Der erste Tag',
          x: [
            'Heute ist der erste Tag im Deutschkurs. Anna ist im Kurs. Sie sagt: „Hallo, ich heiße Anna.“',
            'Jonas ist auch im Kurs. Er sagt: „Freut mich!“ Die Studenten sind froh.'
          ],
          k: [['der Kurs', 'کلاس / دوره'], ['heute', 'امروز'], ['froh', 'خوشحال'], ['auch', 'همچنین']],
          q: [
            ['Wo ist Anna?', ['Im Deutschkurs', 'Im Café', 'Zu Hause'], 0],
            ['Was sagt Jonas?', ['Freut mich!', 'Auf Wiedersehen!', 'Guten Morgen!'], 0]
          ],
          a: ['چرا خوشحالی همکلاسیها در متن مهم است؟', 'جمله «Anna ist im Kurs» نشان میدهد Anna کجاست. به «ist» و مکان بعد از آن توجه کنید.']
        },
        w: {
          t: 'با کلمات بههمریخته یک جمله معرفی بسازید، سپس جملات را کامل کنید.',
          b: ['Ich heiße Anna', ['Ich', 'bin', 'Anna', 'heiße']],
          g: [['Ich ___ Anna.', 'bin', 'ضمیر «ich» با فعل bin'], ['Du ___ Jonas.', 'bist', 'ضمیر «du» با فعل bist']],
          m: ['یک پیام کوتاه برای معرفی خود بنویسید.', 'Hallo,\nich heiße Anna.\nFreut mich!\nViele Grüße\nAnna'],
          c: [
            ['Ich bin heiße Anna.', 'Ich heiße Anna.', 'نمیتوان دو فعل صرفشده «bin» و «heiße» را پشت سر هم آورد؛ برای نام فقط «heißen» به کار میرود.'],
            ['Ich heißen Anna.', 'Ich heiße Anna.', 'فعل «heißen» با «ich» به شکل «heiße» صرف میشود.']
          ]
        }
      },
      {
        t: 'Ich heiße …', tf: 'من … نام دارم', th: 'Names & questions',
        g: {
          n: 'Fragen mit „wie“ und „aus“',
          fa: 'برای پرسیدن نام از «Wie heißt du?» (غیررسمی) یا «Wie heißen Sie?» (رسمی) استفاده میکنیم. برای پرسیدن محل تولد یا اصل، «Woher kommst du?» را به کار میبریم و پاسخ «Ich komme aus …» است. حرف اضافه «aus» همیشه با حالت Dativ میآید و به معنای «از» است. «du» برای دوستان و همسنها و «Sie» برای افراد بزرگتر یا رسمی است.',
          f: 'Wie heißt du? – Ich heiße … · Woher kommst du? – Ich komme aus …',
          e: [['Wie heißt du?', 'اسمت چیست؟'], ['Ich heiße Maria.', 'من ماریا هستم.'], ['Woher kommst du?', 'اهل کجایی؟'], ['Ich komme aus Wien.', 'من اهل وین هستم.']],
          s: [['Wie ___ du?', 'heißt'], ['Ich ___ aus Berlin.', 'komme'], ['___ heißen Sie?', 'Wie']],
          q: ['کدام پرسش رسمیتر است؟', ['Wie heißt du?', 'Wie heißen Sie?', 'Wer bist du?'], 1, '«Sie» و شکل «heißen» برای مخاطب رسمی به کار میرود.']
        },
        v: {
          s: 'Namen & Länder',
          w: [
            ['der Name', 'der', 'die Namen', 'نام', '/ˈnaːmə/', 'Mein Name ist Anna.', 'نام من آنا است.'],
            ['heißen', '—', '—', 'نام داشتن', '/ˈhaɪsn̩/', 'Ich heiße Maria.', 'من ماریا نام دارم.'],
            ['Deutschland', '—', '—', 'آلمانی', '/ˈdɔʏtʃlant/', 'Ich komme aus Deutschland.', 'من اهل آلمان هستم.'],
            ['Österreich', '—', '—', 'اتریش', '/ˈøːstɐʁaɪç/', 'Wien ist in Österreich.', 'وین در اتریش است.'],
            ['die Schweiz', 'die', '—', 'سوئیس', '/ˈʃvaɪts/', 'Sie kommt aus der Schweiz.', 'او اهل سوئیس است.'],
            ['der Iran', 'der', '—', 'ایران', '/iˈʁaːn/', 'Ich komme aus dem Iran.', 'من اهل ایران هستم.'],
            ['kommen', '—', '—', 'آمدن / اهل بودن', '/ˈkɔmən/', 'Ich komme aus Tehran.', 'من اهل تهران هستم.'],
            ['woher', '—', '—', 'از کجا', '/voˈheːɐ̯/', 'Woher kommst du?', 'اهل کجایی؟']
          ]
        },
        p: {
          f: 'تلفظ «ei» در «heißen» و «ie» در «Lieferung» و «ch» در «ich» را تمرین میکنیم. «ei» مانند «آی» و «ie» مانند «یی» خوانده میشود. «ch» بعد از «i» و «e» نرم و شبیه «یش» است.',
          s: [['ei', 'heiße', '/ˈhaɪsə/'], ['ie', 'Wien', '/viːn/'], ['ch', 'ich', '/ɪç/'], ['sch', 'Schweiz', '/ˈʃvaɪts/']],
          st: 'در «Deutschland» تکیه بر هجای اول (DOYtschland) و در «Österreich» روی «Ö» است.',
          it: 'در پرسش «Woher kommst du?» آهنگ در پایان صعودی و در پاسخ «Ich komme aus Wien.» نزولی است.',
          l: ['Ich heiße Anna.', 'Woher kommst du?', 'Ich komme aus Wien.'],
          m: 'Ich heiße Anna und komme aus Wien.'
        },
        c: {
          s: 'در یک مهمانی یا کلاس تازه، نام و شهر خود را میپرسید. آلمانیها در پرسش رسمی از «Sie» و در غیررسمی از «du» استفاده میکنند.',
          d: [
            ['A', 'Hallo, ich bin Paul. Wie heißt du?', 'سلام، من پل هستم. اسمت چیست؟'],
            ['B', 'Ich heiße Leila. Freut mich!', 'من لیلا هستم. خوشحالم!'],
            ['A', 'Woher kommst du, Leila?', 'اهل کجایی، لیلا؟'],
            ['B', 'Ich komme aus dem Iran. Und du?', 'من اهل ایران هستم. و تو؟'],
            ['A', 'Ich bin aus Berlin.', 'من اهل برلین هستم.']
          ],
          r: 'نقشآفرینی: یک دانشجوی تبادلی هستید. نام و شهر خود را بگویید و از طرف مقابل بپرسید. حتماً از «aus» و «Woher kommst du?» استفاده کنید.',
          x: [['Und du?', 'و تو؟'], ['Freut mich!', 'خوشحالم!'], ['Ich bin aus …', 'من اهل … هستم.']]
        },
        l: {
          t: 'Zwei neue Studenten',
          d: [
            ['Paul', 'Hallo! Ich heiße Paul.', 'سلام! من پل هستم.'],
            ['Leila', 'Hi, ich bin Leila.', 'سلام، من لیلا هستم.'],
            ['Paul', 'Woher kommst du?', 'اهل کجایی؟'],
            ['Leila', 'Ich komme aus dem Iran.', 'من اهل ایران هستم.'],
            ['Paul', 'Ich bin aus Berlin. Herzlich willkommen!', 'من اهل برلین هستم. خوش آمدید!']
          ],
          q: [
            ['Woher kommt Leila?', ['Aus dem Iran', 'Aus Berlin', 'Aus Wien'], 0],
            ['Woher ist Paul?', ['Aus Berlin', 'Aus dem Iran', 'Aus der Schweiz'], 0]
          ]
        },
        sp: {
          p: 'نام، شهر و شغل خود را با سه جمله کوتاه بگویید.',
          m: 'Ich heiße ... Ich komme aus ... Ich bin Student(in).',
          t: ['ich heiße …', 'ich komme aus …', 'ich bin …']
        },
        r: {
          t: 'Ein Brief von Leila',
          x: [
            'Hallo! Ich heiße Leila und ich komme aus dem Iran. Jetzt bin ich in Berlin im Deutschkurs.',
            'Paul ist auch im Kurs. Er ist aus Berlin. Wir sind Freunde.'
          ],
          k: [['der Brief', 'نامه'], ['jetzt', 'الان'], ['der Freund', 'دوست'], ['auch', 'همچنین']],
          q: [
            ['Wer schreibt den Brief?', ['Leila', 'Paul', 'Der Lehrer'], 0],
            ['Wo ist der Deutschkurs?', ['In Berlin', 'Im Iran', 'In Wien'], 0]
          ],
          a: ['چرا Leila دوستانی در برلین دارد؟', 'جمله «Wir sind Freunde» نشان میدهد که Leila و Paul با هم دوستاند.']
        },
        w: {
          t: 'جملات پرسشی و پاسخها را کامل کنید.',
          b: ['Ich komme aus Berlin', ['Ich', 'komme', 'aus', 'Bin', 'Berlin']],
          g: [['Wie ___ du?', 'heißt', 'پرسش نام'], ['Ich ___ aus Tehran.', 'komme', 'پاسخ اصل'], ['Woher ___ Sie?', 'kommen', 'شکل رسمی']],
          m: ['یک کارت معرفی کوتاه بنویسید.', 'Hallo!\nIch heiße Leila.\nIch komme aus dem Iran.\nBis bald!'],
          c: [
            ['Ich komme aus von Iran.', 'Ich komme aus dem Iran.', 'پس از «aus» حرف اضافه دیگری مانند «von» نمیآید؛ «aus dem» کافی است.'],
            ['Wie heißen du?', 'Wie heißt du?', 'با ضمیر «du» فعل «heißen» به شکل «heißt» صرف میشود.']
          ]
        }
      },
      {
        t: 'Zahlen und Alter', tf: 'اعداد و سن', th: 'Numbers & age',
        g: {
          n: 'Zahlen 0–100 und „wie alt“',
          fa: 'اعداد آلمانی ۰ تا ۱۲ حفظیاند (null, eins, zwei, drei, vier, fünf, sechs, sieben, acht, neun, zehn, elf, zwölf). از ۱۳ به بعد الگوی «سه + zehn» است: dreizehn (۱۳)، vierzehn (۱۴). اعداد دهگانه zwanzig (۲۰)، dreißig (۳۰)، vierzig (۴۰) و غیرهاند. عدد ۲۱ به شکل «einundzwanzig» گفته میشود (یک و بیست) — برعکس فارسی. برای پرسیدن سن: «Wie alt bist du?» و پاسخ «Ich bin zwanzig Jahre alt».',
          f: 'null · eins · zwei · drei · … · zwölf · dreizehn · zwanzig · dreißig · einundzwanzig · Wie alt bist du? – Ich bin … Jahre alt.',
          e: [['Ich bin zwanzig Jahre alt.', 'من بیست ساله هستم.'], ['Wie alt bist du?', 'چند سالت هست؟'], ['Er ist dreißig.', 'او سی ساله است.'], ['Sie ist einundzwanzig.', 'او بیست و یک ساله است.']],
          s: [['Ich bin ___ Jahre alt. (20)', 'zwanzig'], ['Wie ___ bist du?', 'alt'], ['Er ist ___. (30)', 'dreißig']],
          q: ['عدد ۲۱ در آلمانی چگونه گفته میشود؟', ['einundzwanzig', 'zwanzigeins', 'zweiundzwanzig'], 0, 'در آلمانی عدد کوچکتر 먼저 میآید: ein + und + zwanzig.']
        },
        v: {
          s: 'Zahlen & Alter',
          w: [
            ['null', '—', '—', 'صفر', '/nuːl/', 'Null ist keine Zahl zum Alter.', 'صفر عدد سن نیست.'],
            ['elf', '—', '—', 'یازده', '/ɛlf/', 'Mein Bruder ist elf.', 'برادرم یازده ساله است.'],
            ['zwölf', '—', '—', 'دوازده', '/tsvœlf/', 'Sie ist zwölf Jahre alt.', 'او دوازده ساله است.'],
            ['zwanzig', '—', '—', 'بیست', '/ˈtsvaɪntsɪç/', 'Ich bin zwanzig.', 'من بیست سالهام.'],
            ['dreißig', '—', '—', 'سی', '/ˈdʁaɪsɪç/', 'Er ist dreißig Jahre alt.', 'او سی ساله است.'],
            ['das Jahr', 'das', 'die Jahre', 'سال', '/jaːɐ̯/', 'Ich bin zwanzig Jahre alt.', 'من بیست ساله هستم.'],
            ['wie alt', '—', '—', 'چند ساله', '/viː alt/', 'Wie alt bist du?', 'چند سالت هست؟'],
            ['der Geburtstag', 'der', 'die Geburtstage', 'تولد', '/ɡəˈbuːɐ̯tstaːk/', 'Mein Geburtstag ist morgen.', 'تولدم فرداست.'],
          ]
        },
        p: {
          f: 'اعداد آلمانی دو صدای دشوار دارند: «z» در zwölf و zwanzig شبیه «تس» است و «ß» مانند «س» تیز خوانده میشود. همچنین «zwei» با «ts» آغاز میشود not with «z» فارسی.',
          s: [['z', 'zwei', '/tsvaɪ/'], ['ß', 'dreißig', '/ˈdʁaɪsɪç/'], ['w', 'zwanzig', '/ˈtsvaɪntsɪç/'], ['j', 'Jahr', '/jaːɐ̯/']],
          st: 'در اعداد مرکب مانند «einundzwanzig» تکیه بر «ein» است و «und» سریع و بدون تکیه خوانده میشود.',
          it: 'در «Wie alt bist du?» آهنگ صعودی و در «Ich bin zwanzig» نزولی است.',
          l: ['zwölf', 'zwanzig', 'dreißig', 'einundzwanzig'],
          m: 'Ich bin einundzwanzig Jahre alt.'
        },
        c: {
          s: 'در کلاس، سن همکلاسیها را میپرسید و درباره تولد صحبت میکنید. در آلمانی معمولاً سن را با «Jahre alt» کامل میگویند، گرچه «Ich bin zwanzig» هم رایج است.',
          d: [
            ['A', 'Wie alt bist du?', 'چند سالت هست؟'],
            ['B', 'Ich bin neunzehn. Und du?', 'من نوزده سالهام. و تو؟'],
            ['A', 'Ich bin zwanzig Jahre alt.', 'من بیست ساله هستم.'],
            ['B', 'Wann ist dein Geburtstag?', 'تولدت کی است؟']
          ],
          r: 'نقشآفرینی: سن سه نفر را بپرسید و پاسخها را یادداشت کنید. از «Wie alt …؟» و «Jahre alt» استفاده کنید.',
          x: [['Wie alt bist du?', 'چند سالت هست؟'], ['Wann ist dein Geburtstag?', 'تولدت کی است؟'], ['Alles Gute zum Geburtstag!', 'تولدت مبارک!']]
        },
        l: {
          t: 'Im Geburtstagscafé',
          d: [
            ['Anna', 'Heute ist mein Geburtstag.', 'امروز تولدم است.'],
            ['Jonas', 'Wie alt bist du jetzt?', 'الان چند سالت هست؟'],
            ['Anna', 'Ich bin zwanzig Jahre alt.', 'من بیست ساله هستم.'],
            ['Jonas', 'Alles Gute! Und ich bin einundzwanzig.', 'تولدمبارک! و من بیست و یک سالهام.'],
            ['Anna', 'Danke schön!', 'خیلی ممنون!']
          ],
          q: [
            ['Wie alt ist Anna?', ['20', '19', '21'], 0],
            ['Wie alt ist Jonas?', ['21', '20', '19'], 0]
          ]
        },
        sp: {
          p: 'سن خود و یکی از دوستانتان را بگویید.',
          m: 'Ich bin ... Jahre alt. Mein Freund ist ... Jahre alt.',
          t: ['ich bin … Jahre alt', 'mein Freund ist …', 'wie alt …?']
        },
        r: {
          t: 'Ein Geburtstag',
          x: [
            'Heute ist Annas Geburtstag. Sie ist zwanzig Jahre alt. Jonas ist einundzwanzig.',
            'Sie sind im Café. Anna sagt: „Danke schön!“ Alle sind froh.'
          ],
          k: [['der Geburtstag', 'تولد'], ['heute', 'امروز'], ['alle', 'همه'], ['das Café', 'کافه']],
          q: [
            ['Wessen Geburtstag ist heute?', ['Annas', 'Jonas', 'Keiner'], 0],
            ['Wo sind sie?', ['Im Café', 'Im Kurs', 'Zu Hause'], 0]
          ],
          a: ['چرا Anna از Jonas تشکر میکند؟', 'Jonas به او «Alles Gute» گفته است؛ در آلمانی برای تولد چنین عبارتی رایج است.']
        },
        w: {
          t: 'اعداد و سن را در جملات کامل کنید.',
          b: ['Ich bin zwanzig Jahre alt', ['Ich', 'alt', 'bin', 'Jahre', 'zwanzig']],
          g: [['Ich bin ___ Jahre alt. (20)', 'zwanzig', 'عدد بیست'], ['Wie ___ bist du?', 'alt', 'پرسش سن'], ['Er ist ___. (30)', 'dreißig', 'عدد سی']],
          m: ['یک یادداشت کوتاه درباره سن خود بنویسید.', 'Hallo!\nIch heiße Anna.\nIch bin zwanzig Jahre alt.\nTschüss!'],
          c: [
            ['Ich bin zwanzig Jahr alt.', 'Ich bin zwanzig Jahre alt.', 'بعد از عدد بیشتر از یک، اسم «Jahr» با «-e» جمع بسته میشود.'],
            ['Ich habe zwanzig Jahre alt.', 'Ich bin zwanzig Jahre alt.', 'برای بیان سن از فعل «sein» (bin) استفاده میشود، نه «haben».'],
            ['Ich bin zwanzig und ein Jahr.', 'Ich bin einundzwanzig Jahre alt.', 'در آلمانی عدد مرکب به شکل «einundzwanzig» نوشته میشود.']
          ]
        }
      },
      {
        t: 'Meine Familie', tf: 'خانواده من', th: 'Family',
        g: {
          n: 'Possessivartikel mein / dein + sein und haben',
          fa: 'برای بیان مالکیت از «mein» (من) و «dein» (تو) استفاده میکنیم. شکل آنها بستگی به جنسیت و تعداد اسم بعدی دارد: mein Vater (پدرم، مذکر)، meine Mutter (مادرم، مونث)، mein Kind (فرزندم، خنثی)، meine Eltern (والدینم، جمع). فعل «haben» (داشتن) نیز صرف میشود: ich habe, du hast, er/sie hat, wir haben.',
          f: 'mein/meine · dein/deine · ich habe · du hast · er/sie hat · wir haben',
          e: [['Das ist mein Vater.', 'این پدر من است.'], ['Meine Mutter ist Lehrerin.', 'مادرم معلم است.'], ['Ich habe zwei Schwestern.', 'من دو خواهر دارم.'], ['Hast du Kinder?', 'تو بچه داری؟']],
          s: [['Das ist ___ Vater. (من)', 'mein'], ['Ich ___ zwei Brüder.', 'habe'], ['___ du Kinder?', 'Hast']],
          q: ['کدام شکل درست است؟', ['meine Vater', 'mein Vater', 'meins Vater'], 1, '«Vater» مذکر است و با «mein» میآید.']
        },
        v: {
          s: 'Die Familie',
          w: [
            ['der Vater', 'der', 'die Väter', 'پدر', '/ˈfaːtɐ/', 'Mein Vater ist Arzt.', 'پدرم پزشک است.'],
            ['die Mutter', 'die', 'die Mütter', 'مادر', '/ˈmʊtɐ/', 'Meine Mutter kocht gut.', 'مادرم خوب آشپزی میکند.'],
            ['der Bruder', 'der', 'die Brüder', 'برادر', '/ˈbʁuːdɐ/', 'Ich habe einen Bruder.', 'من یک برادر دارم.'],
            ['die Schwester', 'die', 'die Schwestern', 'خواهر', '/ˈʃvɛstɐ/', 'Sie ist meine Schwester.', 'او خواهر من است.'],
            ['die Eltern', 'die', '—', 'والدین', '/ˈɛltɐn/', 'Meine Eltern sind in Tehran.', 'والدینم در تهراناند.'],
            ['das Kind', 'das', 'die Kinder', 'کودک / فرزند', '/kɪnt/', 'Das Kind ist klein.', 'کودک کوچک است.'],
            ['der Großvater', 'der', 'die Großväter', 'پدربزرگ', '/ˈɡʁoːsfaːtɐ/', 'Mein Großvater ist alt.', 'پدربزرگم پیر است.'],
            ['die Familie', 'die', 'die Familien', 'خانواده', '/faˈmiːliə/', 'Meine Familie ist groß.', 'خانواده من بزرگ است.'],
          ]
        },
        p: {
          f: 'در «Vater» و «Mutter» صدای «t» و «r» نرم و سریع است. «ü» در «Brüder» و «Mütter» مانند «ی» با لبهای گرد است و در فارسی معادلی ندارد. «ch» در «Kinder» صدای «خ» نرم است.',
          s: [['ü', 'Brüder', '/ˈbʁyːdɐ/'], ['t', 'Vater', '/ˈfaːtɐ/'], ['ch', 'Kinder', '/ˈkɪndɐ/'], ['r', 'Mutter', '/ˈmʊtɐ/']],
          st: 'تکیه در «VATER», «MUTTER», «BRUDER», «SCHWESTER» روی هجای اول است؛ در «Familie» روی «mi» است.',
          it: 'در «Hast du Kinder?» آهنگ صعودی و در «Ich habe zwei Schwestern» نزولی است.',
          l: ['Mein Vater', 'Meine Mutter', 'Ich habe zwei Schwestern.'],
          m: 'Das ist meine Familie: mein Vater, meine Mutter und mein Bruder.'
        },
        c: {
          s: 'هنگام صحبت درباره خانواده، آلمانیها معمولاً میپرسند «Hast du Geschwister?» (خواهر یا برادر داری؟). پاسخ کوتاه «Ja, ich habe einen Bruder» یا «Nein, ich bin Einzelkind» است.',
          d: [
            ['A', 'Hast du Geschwister?', 'خواهر یا برادری داری؟'],
            ['B', 'Ja, ich habe einen Bruder und eine Schwester.', 'بله، یک برادر و یک خواهر دارم.'],
            ['A', 'Wie alt ist dein Bruder?', 'برادرت چند ساله است؟'],
            ['B', 'Er ist achtzehn. Und deine Familie?', 'او هجده ساله است. خانواده تو چطور؟']
          ],
          r: 'نقشآفرینی: عکس خانوادهتان را نشان دهید و اعضای آن را معرفی کنید. از «mein/meine» و «das ist …» استفاده کنید.',
          x: [['Hast du Geschwister?', 'خواهر یا برادری داری؟'], ['Das ist meine Mutter.', 'این مادرم است.'], ['Wir sind vier.', 'ما چهار نفر هستیم.']]
        },
        l: {
          t: 'Ein Familienfoto',
          d: [
            ['Anna', 'Das ist meine Familie.', 'این خانواده من است.'],
            ['Jonas', 'Wer ist das?', 'این کیست؟'],
            ['Anna', 'Das ist mein Vater. Er ist Arzt.', 'این پدرم است. او پزشک است.'],
            ['Jonas', 'Und das?', 'و این؟'],
            ['Anna', 'Meine Mutter. Sie ist Lehrerin.', 'مادرم. او معلم است.']
          ],
          q: [
            ['Was macht Annas Vater?', ['Er ist Arzt', 'Er ist Lehrer', 'Er ist Student'], 0],
            ['Was macht Annas Mutter?', ['Sie ist Lehrerin', 'Sie ist Ärztin', 'Sie ist zu Hause'], 0]
          ]
        },
        sp: {
          p: 'خانواده خود را معرفی کنید و بگویید هر کدام چه کاری میکنند.',
          m: 'Das ist mein Vater. Er ist ... Das ist meine Mutter. Sie ist ...',
          t: ['das ist mein …', 'er/sie ist …', 'ich habe …']
        },
        r: {
          t: 'Meine Familie',
          x: [
            'Ich heiße Leila und ich habe eine große Familie. Mein Vater ist Arzt und meine Mutter ist Lehrerin.',
            'Ich habe einen Bruder und eine Schwester. Mein Bruder ist zwölf und meine Schwester ist acht.'
          ],
          k: [['groß', 'بزرگ'], ['der Arzt', 'پزشک'], ['die Lehrerin', 'معلم (زن)'], ['der Bruder', 'برادر']],
          q: [
            ['Wie viele Geschwister hat Leila?', ['Zwei', 'Eins', 'Drei'], 0],
            ['Was ist der Vater von Leila?', ['Arzt', 'Lehrer', 'Student'], 0]
          ],
          a: ['چرا Leila میگوید خانوادهاش بزرگ است؟', 'زیرا او einen Bruder, eine Schwester und die Eltern hat — به تعداد اعضا توجه کنید.']
        },
        w: {
          t: 'جملات مالکیت و «haben» را کامل کنید.',
          b: ['Das ist mein Vater', ['Das', 'mein', 'ist', 'Vater', 'meine']],
          g: [['Das ist ___ Mutter. (من)', 'meine', 'مونث'], ['Ich ___ einen Bruder.', 'habe', 'فعل haben'], ['___ du Schwestern?', 'Hast', 'پرسش']],
          m: ['چهار جمله درباره خانوادهتان بنویسید.', 'Das ist mein Vater.\nEr ist Arzt.\nMeine Mutter ist Lehrerin.\nIch habe einen Bruder.'],
          c: [
            ['Das ist meine Vater.', 'Das ist mein Vater.', '«Vater» مذکر است و صفت مالکیتی شکل «mein» میگیرد.'],
            ['Ich hab einen Bruder.', 'Ich habe einen Bruder.', 'در نوشتار رسمی فعل «haben» با «ich» به شکل «habe» است.'],
            ['Meine Eltern ist in Tehran.', 'Meine Eltern sind in Tehran.', '«Eltern» جمع است و فعل «sind» میخواهد.']
          ]
        }
      },
      {
        t: 'Wo wohnst du?', tf: 'کجا زندگی میکنی؟', th: 'Places & where',
        g: {
          n: 'Wohnen, in + Dativ, questions with wo',
          fa: 'فعل «wohnen» به معنای «زندگی کردن / ساکن بودن» است: «Ich wohne in Berlin». حرف اضافه «in» وقتی به معنای «در» (مکان ثابت) باشد با Dativ میآید: in Berlin، in der Schweiz، im Iran (in + dem = im). برای پرسش مکان از «Wo wohnst du?» استفاده میکنیم. «where» در آلمانی «wo» و «from where» «woher» است.',
          f: 'ich wohne in … · Wo wohnst du? · in + Dativ: in Berlin / in der Schweiz / im Iran',
          e: [['Ich wohne in Berlin.', 'من در برلین زندگی میکنم.'], ['Wo wohnst du?', 'کجا زندگی میکنی؟'], ['Sie wohnt in der Schweiz.', 'او در سوئیس زندگی میکند.'], ['Wir wohnen im Iran.', 'ما در ایران زندگی میکنیم.']],
          s: [['Ich ___ in Berlin.', 'wohne'], ['___ wohnst du?', 'Wo'], ['Sie wohnt ___ der Schweiz.', 'in']],
          q: ['کدام جمله درست است؟', ['Ich wohne in dem Iran.', 'Ich wohne im Iran.', 'Ich wohne zu Iran.'], 1, '«in dem» به صورت «im» کوتاه میشود.']
        },
        v: {
          s: 'Orte & Wohnen',
          w: [
            ['wohnen', '—', '—', 'زندگی کردن', '/ˈvoːnən/', 'Ich wohne in Berlin.', 'من در برلین زندگی میکنم.'],
            ['die Stadt', 'die', 'die Städte', 'شهر', '/ʃtat/', 'Berlin ist eine große Stadt.', 'برلین شهر bigی است.'],
            ['das Land', 'das', 'die Länder', 'کشور', '/lant/', 'Deutschland ist ein Land.', 'آلمان یک کشور است.'],
            ['die Adresse', 'die', 'die Adressen', 'آدرس', '/aˈdʁɛsə/', 'Das ist meine Adresse.', 'این آدرس من است.'],
            ['die Straße', 'die', 'die Straßen', 'خیابان', '/ˈʃtʁaːsə/', 'Ich wohne in der Goethestraße.', 'من در خیابان گوته زندگی میکنم.'],
            ['die Wohnung', 'die', 'die Wohnungen', 'آپارتمان', '/ˈvoːnʊŋ/', 'Meine Wohnung ist klein.', 'آپارتمان من کوچک است.'],
            ['hier', '—', '—', 'اینجا', '/hiːɐ̯/', 'Ich wohne hier.', 'من اینجا زندگی میکنم.'],
            ['wo', '—', '—', 'کجا', '/voː/', 'Wo wohnst du?', 'کجا زندگی میکنی؟']
          ]
        },
        p: {
          f: 'صدای «w» در «wohnen» و «wo» شبیه «و» انگلیسی است، نه «و» فارسی. «ß» در «Straße» مانند «س» تیز است. «st» در «Stadt» در آغاز کلمه «شت» خوانده میشود.',
          s: [['w', 'wohnen', '/ˈvoːnən/'], ['ß', 'Straße', '/ˈʃtʁaːsə/'], ['st', 'Stadt', '/ʃtat/'], ['a', 'Land', '/lant/']],
          st: 'در «WOHNUNG» و «STRASSE» تکیه بر هجای اول است؛ در «Adresse» روی «dres» است.',
          it: 'در «Wo wohnst du?» آهنگ صعودی و در «Ich wohne in Berlin» نزولی است.',
          l: ['Wo wohnst du?', 'Ich wohne in Berlin.', 'die Straße'],
          m: 'Ich wohne in der Goethestraße in Berlin.'
        },
        c: {
          s: 'وقتی کسی را تازه میشناسید، معمولاً میپرسید کجا زندگی میکند. پاسخها معمولاً کوتاهاند: «In Berlin» یا «Im Iran». اگر آدرس کامل بدهید، شماره خانه را هم میگویید.',
          d: [
            ['A', 'Wo wohnst du?', 'کجا زندگی میکنی؟'],
            ['B', 'Ich wohne in Berlin.', 'من در برلین زندگی میکنم.'],
            ['A', 'In welcher Straße?', 'در کدام خیابان؟'],
            ['B', 'In der Goethestraße. Und du?', 'در خیابان گوته. و تو؟']
          ],
          r: 'نقشآفرینی: شهر و خیابان محل زندگی yourself را بگویید و از طرف مقابل بپرسید. از «in» و «Wo wohnst du?» استفاده کنید.',
          x: [['Wo wohnst du?', 'کجا زندگی میکنی؟'], ['Ich wohne in …', 'من در … زندگی میکنم.'], ['In welcher Straße?', 'در کدام خیابان؟']]
        },
        l: {
          t: 'Die neue Adresse',
          d: [
            ['Paul', 'Wo wohnst du jetzt?', 'الان کجا زندگی میکنی؟'],
            ['Leila', 'Ich wohne in Berlin, in der Goethestraße.', 'من در برلین، خیابان گوته زندگی میکنم.'],
            ['Paul', 'Wie ist die Hausnummer?', 'شماره خانه چیست؟'],
            ['Leila', 'Nummer zwölf.', 'شماره دوازده.'],
            ['Paul', 'Danke! Ich komme morgen.', 'ممنون! فردا میآیم.']
          ],
          q: [
            ['In welcher Straße wohnt Leila?', ['In der Goethestraße', 'In der Berliner Straße', 'In der Schillerstraße'], 0],
            ['Wie ist die Hausnummer?', ['12', '20', '21'], 0]
          ]
        },
        sp: {
          p: 'بگویید کجا زندگی میکنید و نام خیابانتان چیست.',
          m: 'Ich wohne in ... in der ...straße.',
          t: ['ich wohne in …', 'in der …straße', 'wo wohnst du?']
        },
        r: {
          t: 'Ein Umzug',
          x: [
            'Leila wohnt jetzt in Berlin. Früher war sie im Iran. Ihre Wohnung ist in der Goethestraße.',
            'Die Hausnummer ist zwölf. Paul kommt morgen und hilft ihr.'
          ],
          k: [['der Umzug', 'اسبابکشی'], ['früher', 'پیشتر'], ['jetzt', 'الان'], ['helfen', 'کمک کردن']],
          q: [
            ['Wo wohnt Leila jetzt?', ['In Berlin', 'Im Iran', 'In Wien'], 0],
            ['Wer kommt morgen?', ['Paul', 'Der Vater', 'Die Mutter'], 0]
          ],
          a: ['چرا Leila به کمک نیاز دارد؟', 'زیرا او تازه اسبابکشی کرده است؛ «Umzug» به معنای جابهجایی محل زندگی است.']
        },
        w: {
          t: 'جملات مکان و آدرس را کامل کنید.',
          b: ['Ich wohne in Berlin', ['Ich', 'Berlin', 'in', 'wohne', 'zu']],
          g: [['Ich ___ in Berlin.', 'wohne', 'فعل wohnen'], ['___ wohnst du?', 'Wo', 'پرسش مکان'], ['Sie wohnt ___ der Schweiz.', 'in', 'حرف اضافه']],
          m: ['آدرس خود را بنویسید.', 'Hallo,\nich wohne in Berlin.\nMeine Straße ist die Goethestraße.\nNummer zwölf.\nTschüss!'],
          c: [
            ['Ich wohne in Iran.', 'Ich wohne im Iran.', '«Iran» مذکر است و «in dem» به «im» کوتاه میشود.'],
            ['Wo wohnen du?', 'Wo wohnst du?', 'با ضمیر «du» فعل «wohnen» به شکل «wohnst» صرف میشود.'],
            ['Ich wohne in der Berlin.', 'Ich wohne in Berlin.', 'نام شهرها معمولاً بدون حرف تعریف میآیند.']
          ]
        }
      },
      {
        t: 'Im Café', tf: 'در کافه', th: 'Café & polite requests',
        g: {
          n: '„ich möchte“ + Satzbau mit und',
          fa: 'برای درخواست مؤدبانه از «ich möchte» (من میخواهم) استفاده میکنیم: «Ich möchte einen Kaffee, bitte». این ساختار حفظی است و در سطح A1.1 به عنوان یک عباره کامل یاد گرفته میشود. حرف ربط «und» (و) دو جمله یا دو اسم را به هم وصل میکند و تغییری در ترتیب ایجاد نمیکند: «Ich möchte einen Kaffee und ein Brot».',
          f: 'Ich möchte … bitte. · Ich möchte einen Kaffee und ein Brot. · Bitte / Danke',
          e: [['Ich möchte einen Kaffee, bitte.', 'من یک قهوه میخواهم، لطفاً.'], ['Ich möchte ein Brot.', 'من یک نان میخواهم.'], ['Danke schön!', 'خیلی ممنون!'], ['Ein Kaffee und ein Stück Kuchen.', 'یک قهوه و یک تکه کیک.']],
          s: [['Ich ___ einen Kaffee.', 'möchte'], ['Ein Kaffee ___ ein Brot.', 'und'], ['___, bitte.', 'Danke']],
          q: ['کدام جمله مؤدبانهتر است؟', ['Ich will Kaffee.', 'Ich möchte einen Kaffee, bitte.', 'Kaffee!'], 1, '«möchte» همراه «bitte» ساختار مؤدبانه استاندارد است.']
        },
        v: {
          s: 'Im Café',
          w: [
            ['der Kaffee', 'der', '—', 'قهوه', '/ˈkafeː/', 'Ich möchte einen Kaffee.', 'من یک قهوه میخواهم.'],
            ['der Tee', 'der', '—', 'چای', '/teː/', 'Ein Tee, bitte.', 'یک چای، لطفاً.'],
            ['das Wasser', 'das', '—', 'آب', '/ˈvasɐ/', 'Wasser, bitte.', 'آب، لطفاً.'],
            ['das Brot', 'das', 'die Brote', 'نان', '/bʁoːt/', 'Ich möchte ein Brot.', 'من یک نان میخواهم.'],
            ['der Kuchen', 'der', '—', 'کیک', '/ˈkuːxn̩/', 'Ein Stück Kuchen, bitte.', 'یک تکه کیک، لطفاً.'],
            ['die Rechnung', 'die', 'die Rechnungen', 'صورت حساب', '/ˈʁɛçnʊŋ/', 'Die Rechnung, bitte.', 'صورت حساب، لطفاً.'],
            ['bestellen', '—', '—', 'سفارش دادن', '/bəˈʃtɛlən/', 'Ich möchte bestellen.', 'من میخواهم سفارش بدهم.'],
            ['die Bedienung', 'die', '—', 'کارمند پذیرایی', '/bəˈdiːnʊŋ/', 'Die Bedienung kommt.', 'کارمند پذیرایی میآید.'],
          ]
        },
        p: {
          f: 'در «Kaffee» و «Tee» آواز «ee» کشیده است. «ch» در «Kuchen» و «Rechnung» صدای «خ» نرم و «sch» در «Tasse» صدای «ش» است. «ö» در «bestellen» مانند «ئو» با لبهای گرد است.',
          s: [['ee', 'Kaffee', '/ˈkafeː/'], ['ch', 'Kuchen', '/ˈkuːxn̩/'], ['sch', 'Tasse', '/ˈtasə/'], ['ö', 'bestellen', '/bəˈʃtɛlən/']],
          st: 'تکیه در «KAFFEE», «KUCHEN», «RECHNUNG» بر هجای اول است.',
          it: 'در سفارش «Ich möchte einen Kaffee, bitte» آهنگ نزولی است و «bitte» با لحن نرمتر گفته میشود.',
          l: ['Ich möchte einen Kaffee.', 'Ein Stück Kuchen, bitte.', 'Die Rechnung, bitte.'],
          m: 'Ich möchte einen Kaffee und ein Stück Kuchen, bitte.'
        },
        c: {
          s: 'در کافه آلمانی، ابتدا سلام میکنید، سفارشتان را با «ich möchte» میگویید و با «bitte» مؤدب میشوید. صورت حساب معمولاً درخواست میشود («Die Rechnung, bitte»).',
          d: [
            ['A', 'Guten Tag! Ich möchte einen Kaffee, bitte.', 'روز بخیر! من یک قهوه میخواهم، لطفاً.'],
            ['B', 'Möchten Sie auch etwas essen?', 'میخواهید چیزی هم بخورید؟'],
            ['A', 'Ja, ein Stück Kuchen, bitte.', 'بله، یک تکه کیک، لطفاً.'],
            ['B', 'Das macht zusammen acht Euro.', 'جمعاً هشت یورو میشود.'],
            ['A', 'Danke schön! Die Rechnung, bitte.', 'خیلی ممنون! صورت حساب، لطفاً.']
          ],
          r: 'نقشآفرینی: یکی از مشتریها و دیگری کارمند کافه است. سفارش بدهید، بخواهید و صورت حساب بگیرید. حتماً از «bitte» و «danke» استفاده کنید.',
          x: [['Ich möchte …, bitte.', 'من … میخواهم، لطفاً.'], ['Möchten Sie …?', 'میخواهید …؟'], ['Die Rechnung, bitte.', 'صورت حساب، لطفاً.']]
        },
        l: {
          t: 'Ein Kaffee im Café',
          d: [
            ['Bedienung', 'Guten Tag! Was möchten Sie?', 'روز بخیر! چه میخواهید؟'],
            ['Anna', 'Ich möchte einen Kaffee, bitte.', 'من یک قهوه میخواهم، لطفاً.'],
            ['Bedienung', 'Und ein Stück Kuchen?', 'و یک تکه کیک؟'],
            ['Anna', 'Ja, danke.', 'بله، ممنون.'],
            ['Bedienung', 'Das ist sieben Euro.', 'این هفت یورو است.']
          ],
          q: [
            ['Was möchte Anna trinken?', ['Kaffee', 'Tee', 'Wasser'], 0],
            ['Wie viel ist es?', ['7 Euro', '8 Euro', '17 Euro'], 0]
          ]
        },
        sp: {
          p: 'سفارش ساده خود را در کافه بگویید.',
          m: 'Guten Tag, ich möchte einen Kaffee und ein Brot, bitte.',
          t: ['ich möchte …', 'bitte', 'danke schön']
        },
        r: {
          t: 'Mittag im Café',
          x: [
            'Anna ist im Café. Sie möchte einen Kaffee und ein Stück Kuchen. Die Bedienung ist freundlich.',
            'Das kostet sieben Euro. Anna sagt „Danke schön!“ und geht nach Hause.'
          ],
          k: [['bestellen', 'سفارش دادن'], ['freundlich', 'مهربان'], ['kosten', 'قیمت داشتن'], ['gehen', 'رفتن']],
          q: [
            ['Wo ist Anna?', ['Im Café', 'Im Kurs', 'Bei Freunden'], 0],
            ['Was kostet das?', ['7 Euro', '8 Euro', '6 Euro'], 0]
          ],
          a: ['چرا Anna میگوید «Danke schön»؟', 'زیرا کارمند کافه سفارش او را آورده است؛ تشکر در آلمانی معمول است.']
        },
        w: {
          t: 'سفارشها و عبارات مؤدبانه را کامل کنید.',
          b: ['Ich möchte einen Kaffee', ['Ich', 'Kaffee', 'einen', 'möchte', 'will']],
          g: [['Ich ___ einen Tee, bitte.', 'möchte', 'درخواست مؤدبانه'], ['Ein Kaffee ___ ein Brot.', 'und', 'حرف ربط'], ['___ schön!', 'Danke', 'تشکر']],
          m: ['یک سفارش کوتاه از کافه بنویسید.', 'Guten Tag,\nich möchte einen Tee und ein Brot, bitte.\nDanke schön!\nAnna'],
          c: [
            ['Ich will einen Kaffee.', 'Ich möchte einen Kaffee.', '«will» خیلی مستقیم است؛ «möchte» شکل مؤدبانه و مناسب است.'],
            ['Ich möchte Kaffee bitte.', 'Ich möchte einen Kaffee, bitte.', 'قبل از «bitte» معمولاً ویرگول میآید و حرف تعریف «einen» لازم است.'],
            ['Die Rechnung bitte ich.', 'Die Rechnung, bitte.', 'عبارت درخواست صورت حساب الگوی ثابتی است و فعل نمیکپذیرد.']
          ]
        }
      }
    ]
  });
})();
