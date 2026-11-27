/* GERMAN FILE — Volumes 7–9 (B2.2, C1.1, C1.2). Original pedagogical content. */
(function () {
  const GF = (window.GF = window.GF || {});
  GF.rawVolumes = GF.rawVolumes || [];
  GF.rawVolumes.push({
    id: 'gf7',
    num: '7',
    name: 'German File 7',
    cefr: 'B2.2',
    cefrLabel: 'B2 · Secure',
    color: '#c0562f',
    meta: 'B2 – Upper-Intermediate',
    rationale: 'این جلد در سطح B2.2 (تثبیت B2) جای میگیرد، زیرا زبانآموز الگوهای مشخصه این سطح را بهطور منظم و قابلاعتماد به کار میبندد: Konjunktiv I برای نقل قول غیرمستقیم و تمایز آن از Konjunktiv II، ساختارهای مصدری با zu، ohne zu و um … zu، وصفهای Partizip I و Partizip II بهجای جملات موصولی، و اصطلاحات ثابت زبان روزمره و رسانهها. متون خواندن حدود ۱۵۰ تا ۲۰۰ واژهاند و علاوه بر درک مطلب، ارزیابی و مقایسه دیدگاهها را میطلبند. زبانآموز میتواند با ساختارهای استدلالی مانند These، Einwand و Folgerung متنی منسجم بنویسد، دلایل موافق و مخالف را بسنجند و نظر خود را با مثال پشتیبانی کند. این ویژگیها دقیقاً با توصیفگرهای سطح B2.2 چارچوب اروپایی مطابقت دارند.',
    canDo: [
      'میتوانم گفتههای دیگران را با Konjunktiv I دقیق و بدون تغییر معنی نقل کنم.',
      'میتوانم هدف، شیوه و عدم انجام کارها را با ساختارهای um … zu و ohne zu بیان کنم.',
      'میتوانم یک متن تحلیلی کوتاه بنویسم و دلایل موافق و مخالف را ساختارمند ارائه دهم.'
    ],
    topics: [
      {
        t: 'Konjunktiv I in der indirekten Rede', tf: 'نقل قول غیرمستقیم با Konjunktiv I', th: 'Reported speech · Konjunktiv I',
        g: {
          n: 'Der Konjunktiv I in der indirekten Rede',
          fa: 'Konjunktiv I از تنه مصدر ساخته میشود و پایانههای آن منظماند: ich -e، du -est، er/sie/es -e، wir -en، ihr -et، sie -en. این حالت پس از فعلهای نقل قولی مانند sagen، behaupten، meinen، berichten و vermuten به کار میرود و زمان جمله اصلی را حفظ میکند: «Er sagt, er sei krank». هنگامی که شکل Konjunktiv I با شکل Indikativ برابر باشد (مثلاً «wir machen»)، از Konjunktiv II («wir hätten» یا «wir würden machen») استفاده میشود تا غیرمستقیم بودن آشکار بماند. در آلمانی محاورهای گاهی بهجای آن از Indikativ همراه dass استفاده میشود، ولی در نوشتار رسمی Konjunktiv I معیار است. در نقل قول، ضمایر و قیدها نیز تغییر میکنند: mein میشود sein، hier میشود dort و heute میشود an jenem Tag.',
          f: 'er sagt, er sei … · sie behauptet, sie habe … · er fragte, ob er kommen könne · Konjunktiv II als Ersatz: er wäre, er könnte',
          e: [['Er sagt, er sei heute nicht im Büro.', 'او میگوید امروز در دفتر نیست.'], ['Sie behauptete, sie habe den Bericht schon gelesen.', 'او ادعا کرد که گزارش را قبلاً خوانده است.'], ['Die Zeitung schreibt, die Regierung wolle das Gesetz ändern.', 'روزنامه مینویسد دولت میخواهد قانون را تغییر دهد.'], ['Er fragte, ob wir morgen kommen könnten.', 'او پرسید که آیا فردا میتوانیم بیاییم.']],
          s: [['Er sagt, er ___ krank. (sein)', 'sei'], ['Sie meinte, sie ___ den Brief geschrieben. (haben)', 'habe'], ['Die Frau behauptet, sie ___ die Wahrheit. (sagen)', 'sage']],
          q: ['کدام شکل نقل قول غیرمستقیم در نوشتار رسمی درست است؟', ['Er sagt, er ist krank.', 'Er sagt, er sei krank.', 'Er sagt, er wäre krank.', 'Er sagt, er war krank.'], 1, 'پس از فعل نقل قول، Konjunktiv I یعنی «sei» معیار نوشتار رسمی است؛ «wäre» تنها زمانی جایگزین میشود که شکل Konjunktiv I با Indikativ برابر باشد.']
        },
        v: {
          s: 'Verben der indirekten Rede',
          w: [
            ['behaupten', '—', '—', 'ادعا کردن', '/bəˈhaʊptn̩/', 'Er behauptet, er habe recht.', 'او ادعا میکند حق با اوست.'],
            ['berichten', '—', '—', 'گزارش دادن', '/bəˈʁɪçtn̩/', 'Die Zeitung berichtet über das Ereignis.', 'روزنامه درباره آن رویداد گزارش میدهد.'],
            ['meinen', '—', '—', 'عقیده داشتن', '/ˈmaɪnən/', 'Sie meint, das sei zu früh.', 'او معتقد است این خیلی زود است.'],
            ['vermuten', '—', '—', 'گمان بردن', '/fɛʁˈmuːtn̩/', 'Wir vermuten, dass er schon alles weiß.', 'ما گمان میکنیم او از قبل همه چیز را میداند.'],
            ['bestätigen', '—', '—', 'تأیید کردن', '/bəˈʃtɛːtɪɡn̩/', 'Er bestätigte, er sei dort gewesen.', 'او تأیید کرد که آنجا بوده است.'],
            ['widersprechen', '—', '—', 'مخالفت کردن', '/viːdɐˈʃpʁɛçn̩/', 'Sie widersprach seiner Aussage.', 'او با گفته او مخالفت کرد.'],
            ['die Aussage', 'die', 'die Aussagen', 'گفته / اظهار', '/ˈaʊsaːɡə/', 'Seine Aussage war widersprüchlich.', 'گشته او متناقض بود.']
          ]
        },
        p: {
          f: 'در Konjunktiv I پایانههای بی تکیه «-e» و «-en» اهمیت دارند: «sei» تکیه میپذیرد، ولی «habe» و «sage» هجای آخر کوتاه و بی تکیهاند. صدای «ei» در «sei» و «mein» کشیده و صدای «ch» در «möchte» نرم است.',
          s: [['ei', 'sei', '/zaɪ/'], ['e', 'habe', '/ˈhaːbə/'], ['ch', 'möchte', '/ˈmœçtə/'], ['ie', 'hier', '/hiːɐ̯/']],
          st: 'تکیه در فعلهای صرفشده بر هجای ریشه است: SEI، HABE، SAGE. پایانههای «-est» و «-et» همواره بی تکیهاند.',
          it: 'در نقل قول پس از فعل نقل قولی مکث کوتاهی میشود و آهنگ جمله غیرمستقیم نزولی است؛ با «ob» آهنگ درون جمله اندکی صعودی و سپس نزولی میشود.',
          l: ['Er sagt, er sei krank.', 'Sie behauptet, sie habe recht.', 'Er fragte, ob er kommen könne.'],
          m: 'Die Zeitung berichtet, der Minister sei zurückgetreten, doch die Partei bestreitet das.'
        },
        c: {
          s: 'در جلسه کاری یا مصاحبه باید گفتههای دیگران را دقیق نقل کنید، بدون آنکه مسئولیت آنها را بپذیرید. Konjunktiv I نشان میدهد که مطلب از کسی دیگر شنیده شده و راوی آن را تأیید نمیکند.',
          d: [
            ['A', 'Was hat die Kollegin gerade gesagt?', 'همکار تازه چه گفت؟'],
            ['B', 'Sie sagte, sie habe die Unterlagen schon geschickt.', 'او گفت که مدارک را قبلاً فرستاده است.'],
            ['A', 'Und Herr Braun?', 'و آقای براون؟'],
            ['B', 'Er meinte, er sei erst morgen im Büro. Er könne uns aber telefonisch erreichen.', 'او معتقد بود فردا تازه در دفتر است، ولی میتوانیم تلفنی با او تماس بگیریم.'],
            ['A', 'Gut, dann notiere ich das so.', 'خب، پس من آن را اینطور یادداشت میکنم.']
          ],
          r: 'نقشآفرینی: خبر کوتاهی را درباره یک همکار سه بار نقل کنید: نخست با «er/sie sagt»، سپس با «behaupten» و سرانجام با «vermuten». از Konjunktiv I استفاده کنید و ضمایر را درست تغییر دهید.',
          x: [['Er sagte, er sei …', 'او گفت که … است.'], ['Sie behauptet, sie habe …', 'او ادعا میکند که … داشته است.'], ['Laut Bericht sei …', 'طبق گزارش، … است.']]
        },
        l: {
          t: 'Ein Interview im Radio',
          d: [
            ['Moderatorin', 'Frau Keller, Sie haben das Projekt geleitet. Was sagen Sie jetzt?', 'خانم کلر، شما پروژه را هدایت کردید. الان چه میگویید؟'],
            ['Keller', 'Ich sagte bereits, wir hätten die Ziele erreicht.', 'من قبلاً گفتم که ما به اهدافمان رسیده بودیم.'],
            ['Moderatorin', 'Die Zeitung schreibt jedoch, das Budget sei überschritten worden.', 'اما روزنامه مینویسد که بودجه از حد تجاوز کرده است.'],
            ['Keller', 'Das stimmt nicht. Ich bestreite, dass wir die Grenze überschritten hätten.', 'این درست نیست. من انکار میکنم که از حد تجاوز کرده باشیم.'],
            ['Moderatorin', 'Und Ihr Kollege?', 'و همکارتان؟'],
            ['Keller', 'Er meint, die Zahlen seien falsch interpretiert worden.', 'او معتقد است اعداد نادرست تفسیر شدهاند.']
          ],
          q: [
            ['Was hat Frau Keller nach eigener Aussage erreicht?', ['Die Ziele', 'Ein neues Budget', 'Eine Zeitung'], 0],
            ['Was schreibt die Zeitung?', ['Das Budget sei überschritten worden', 'Das Projekt sei zu Ende', 'Die Zahlen seien perfekt'], 0]
          ]
        },
        sp: {
          p: 'جملهای از یک دوست را نقل کنید و بگویید چه کسی آن را گفته است. سپس جمله را با «vermuten» یا «bestreiten» تغییر دهید.',
          m: 'Mein Freund sagt, er sei morgen nicht da. Er meint, das Treffen finde erst nächste Woche statt.',
          t: ['er sagt, er sei …', 'sie behauptet, sie habe …', 'laut … sei …']
        },
        r: {
          t: 'Was die Zeitung berichtet',
          x: [
            'Die Zeitung berichtete gestern, die Stadtverwaltung habe einen neuen Verkehrsplan vorgelegt. Der Plan sehe vor, dass die Innenstadt in zwei Jahren weitgehend autofrei werde. Die Verwaltung begründe dies mit den hohen Schadstoffwerten und der wachsenden Zahl von Radfahrern. Laut der Pressemitteilung seien bereits dreißig Prozent der Straßen umgebaut worden. Ein Sprecher sagte, man wolle die Maßnahmen schrittweise umsetzen und die Anwohner frühzeitig informieren. Die Bürgerinitiative hingegen meint, die Planung sei zu knapp bemessen und die Anwohner hätten nicht rechtzeitig gefragt worden.',
            'Interessant ist, dass beide Seiten dieselben Zahlen anders deuten. Die Verwaltung argumentiert, die Luftqualität habe sich bereits deutlich verbessert; die Initiative verweist darauf, dass die Messpunkte an ungünstigen Stellen lägen. Wer den Artikel aufmerksam liest, erkennt, dass die Zeitung zwar beide Positionen nennt, aber die der Verwaltung ausführlicher darstellt. Das ist kein Zufall: Die Redaktion hatte vorher ein langes Interview mit dem Bürgermeister geführt. Für eine eigene Meinung ist es daher sinnvoll, die Aussagen nicht nur zu wiederholen, sondern sie miteinander zu vergleichen und die Quellen zu prüfen.'
          ],
          k: [['die Stadtverwaltung', 'شهرداری'], ['die Schadstoffwerte', 'مقادیر آلایندهها'], ['die Pressemitteilung', 'بیانیه مطبوعاتی'], ['die Bürgerinitiative', 'انجمن شهروندان'], ['deuten', 'تفسیر کردن']],
          q: [
            ['Was habe die Stadtverwaltung laut Zeitung vorgelegt?', ['Einen neuen Verkehrsplan', 'Ein neues Budget', 'Ein Interview'], 0],
            ['Warum nennt die Zeitung die Position der Verwaltung ausführlicher?', ['Weil sie vorher ein Interview mit dem Bürgermeister führte', 'Weil die Initiative keine Zahlen hatte', 'Weil der Artikel sehr kurz war'], 0]
          ],
          a: ['چرا نقل قول غیرمستقیم در این متن اهمیت دارد؟', 'شکلهایی مانند «habe vorgelegt» و «sei» نشان میدهند که اطلاعات از منابع دیگر آمدهاند و نویسنده مسئولیت صحت آنها را بر عهده نمیگیرد. با مقایسه دو دیدگاه میتوان ارزیابی دقیقتری بهدست آورد.']
        },
        w: {
          t: 'جملات نقل قول را مرتب کنید، جاهای خالی را پر کنید و سپس پاراگراف کوتاهی درباره یک خبر بنویسید.',
          b: ['Die Zeitung berichtet, der Plan sei schon fertig', ['Die', 'sei', 'Zeitung', 'schon', 'berichtet', 'der', 'fertig', 'Plan']],
          g: [['Er sagt, er ___ nicht kommen. (können)', 'könne', 'Konjunktiv I از فعل «können»'], ['Sie behauptete, sie ___ das schon gewusst. (haben)', 'habe', 'Konjunktiv I از فعل «haben»'], ['Der Sprecher meinte, man ___ die Zahlen prüfen. (wollen)', 'wolle', 'Konjunktiv I از فعل «wollen»']],
          m: ['پاراگراف کوتاهی بنویسید که در آن دو نظر مختلف را با Konjunktiv I نقل کنید و سپس نظر خود را بیان نمایید.', 'Laut einem Bericht sei das Projekt erfolgreich gewesen. Die Leitung behauptet, die Ziele seien erreicht worden. Kritiker meinen jedoch, die Daten seien unvollständig. Meiner Ansicht nach sollte man beide Positionen prüfen, bevor man ein Urteil fällt.'],
          c: [
            ['Er sagt, er ist krank.', 'Er sagt, er sei krank.', 'در نقل قول رسمی از Konjunktiv I یعنی «sei» استفاده میشود، نه از Indikativ «ist».'],
            ['Sie behauptet, sie wäre im Büro.', 'Sie behauptet, sie sei im Büro.', 'Konjunktiv II «wäre» تنها زمانی جایگزین میشود که شکل Konjunktiv I با Indikativ برابر باشد؛ در اینجا «sei» درست است.'],
            ['Er fragte, ob ich komme könne.', 'Er fragte, ob ich kommen könne.', 'پس از «ob» و فاعل، فعل صرفشده «könne» به انتهای جمله میرود و مصدر «kommen» پیش از آن قرار میگیرد.']
          ]
        }
      },
      {
        t: 'Infinitivkonstruktionen: zu, ohne zu, um … zu', tf: 'ساختارهای مصدری: zu، ohne zu، um … zu', th: 'Infinitive constructions',
        g: {
          n: 'Erweiterte Infinitivsätze mit zu, um … zu und ohne … zu',
          fa: 'مصدر در آلمانی معمولاً با «zu» به کار میرود: «zu machen، zu gehen». «um … zu» هدف و منظور را بیان میکند و معادل «برای اینکه / بهمنظور» است: «Ich lerne, um die Prüfung zu bestehen». «ohne … zu» نشان میدهد که کاری انجام نشده است: «Er ging, ohne sich zu verabschieden». «statt … zu» و «anstatt … zu» جانشین شدن را میرسانند. اگر فاعل مصدر با فاعل جمله اصلی یکسان باشد، از مصدر استفاده میشود؛ در غیر این صورت باید جمله کامل با dass یا ohne dass بیاید. نکته مهم آن است که «ohne zu» تنها زمانی به کار میرود که فاعل هر دو بخش یکی باشد: «Sie antwortete nicht, ohne zu überlegen» یعنی او بدون آنکه فکر کند پاسخ نداد.',
          f: 'um … zu + Infinitiv · ohne … zu + Infinitiv · statt … zu + Infinitiv · zu + Infinitiv nach Nomen und Adjektiven',
          e: [['Wir üben täglich, um schneller zu sprechen.', 'ما هر روز تمرین میکنیم تا سریعتر صحبت کنیم.'], ['Sie verließ das Büro, ohne ein Wort zu sagen.', 'او دفتر را ترک کرد بدون اینکه حرفی بزند.'], ['Statt zu klagen, suchte er eine Lösung.', 'او بهجای شکایت، بهدنبال راهحل رفت.'], ['Es ist wichtig, die Frist rechtzeitig zu melden.', 'مهم است که مهلت را بهموقع اعلام کنیم.']],
          s: [['Ich lerne Deutsch, ___ die Prüfung ___ bestehen.', 'um … zu'], ['Er ging, ___ sich ___ verabschieden.', 'ohne … zu'], ['Es ist schwer, pünktlich ___ sein.', 'zu']],
          q: ['کدام جمله هدف کار را بیان میکند؟', ['Er kam, um zu helfen.', 'Er kam, ohne zu helfen.', 'Er kam, statt zu helfen.', 'Er kam, zu Hause zu bleiben.'], 0, '«um … zu» هدف و انگیزه را بیان میکند؛ «ohne zu» و «statt zu» به ترتیب عدم انجام و جانشینی را میرسانند.']
        },
        v: {
          s: 'Zweck, Absicht und Verzicht',
          w: [
            ['die Absicht', 'die', 'die Absichten', 'قصد / نیت', '/ˈapzɪçt/', 'Er hat die Absicht, morgen abzureisen.', 'او قصد دارد فردا سفر کند.'],
            ['der Zweck', 'der', 'die Zwecke', 'هدف / منظور', '/tsvɛk/', 'Der Zweck der Übung ist klar.', 'هدف این تمرین روشن است.'],
            ['erreichen', '—', '—', 'رسیدن به / بهدست آوردن', '/ɛʁˈʁaɪçn̩/', 'Wir wollen das Ziel erreichen.', 'ما میخواهیم به هدف برسیم.'],
            ['vermeiden', '—', '—', 'اجتناب کردن', '/fɛʁˈmaɪdn̩/', 'Er versucht, Fehler zu vermeiden.', 'او سعی میکند از اشتباه اجتناب کند.'],
            ['verzichten', '—', '—', 'صرفنظر کردن', '/fɛʁˈtsɪçtn̩/', 'Sie verzichtete auf das Auto.', 'او از ماشین صرفنظر کرد.'],
            ['die Maßnahme', 'die', 'die Maßnahmen', 'اقدام / تدبیر', '/ˈmaːsnaːmə/', 'Die Maßnahmen wurden schnell umgesetzt.', 'اقدامها بهسرعت اجرا شدند.'],
            ['statt', '—', '—', 'بهجای', '/ʃtat/', 'Statt zu warten, ging er los.', 'او بهجای صبر کردن، راه افتاد.']
          ]
        },
        p: {
          f: 'در ساختارهای مصدری، «zu» و «um» بی تکیهاند و بهسرعت خوانده میشوند، در حالی که فعل مصدر تکیه میگیرد: um zu HELFEN، ohne zu WARten. صدای «z» مانند «تس» و صدای «ch» در «möchte» نرم است.',
          s: [['z', 'zu', '/tsuː/'], ['um', 'um', '/ʊm/'], ['ch', 'möchte', '/ˈmœçtə/'], ['ei', 'vermeiden', '/fɛʁˈmaɪdn̩/']],
          st: 'تکیه بر فعل مصدر است: zu HELFEN، zu ANTWORTEN. حرفهای اضافه پیش از آن بی تکیهاند و ریتم جمله را تشکیل میدهند.',
          it: 'جملهای که با «um … zu» آغاز میشود معمولاً آهنگ صعودی و سپس نزولی دارد؛ در «ohne … zu» بخش دوم با لحن کمی پایینتر گفته میشود.',
          l: ['Ich lerne, um die Prüfung zu bestehen.', 'Er ging, ohne ein Wort zu sagen.', 'Statt zu klagen, suchte er eine Lösung.'],
          m: 'Um Zeit zu sparen, haben wir den Bericht kurz gefasst, ohne die wichtigsten Daten zu streichen.'
        },
        c: {
          s: 'در یک جلسه کاری، وقتی درباره هدف یک اقدام صحبت میکنید، از «um … zu» استفاده میکنید؛ وقتی میگویید کاری بدون انجام کار دیگری رخ داده، از «ohne … zu» بهره میگیرید. این ساختارها جملهها را فشرده و حرفهایتر میکنند.',
          d: [
            ['A', 'Warum machen wir die Umfrage?', 'چرا نظرسنجی میکنیم؟'],
            ['B', 'Um herauszufinden, was die Kunden wirklich wollen.', 'تا بفهمیم مشتریها واقعاً چه میخواهند.'],
            ['A', 'Und warum nicht einfach im Team entscheiden?', 'و چرا سادهای در تیم تصمیم نگیریم؟'],
            ['B', 'Weil wir ohne diese Daten keine fundierte Entscheidung treffen können.', 'زیرا بدون این دادهها نمیتوانیم تصمیم مستدلی بگیریم.'],
            ['A', 'Verstanden. Wir starten morgen, ohne Zeit zu verlieren.', 'متوجه شدم. فردا شروع میکنیم، بدون اینکه وقت را تلف کنیم.']
          ],
          r: 'نقشآفرینی: سه هدف برای یک پروژه پیشنهاد دهید و بگویید کدام کارها نباید انجام شوند. حتماً از «um … zu» و «ohne … zu» استفاده کنید.',
          x: [['Um das zu erreichen, …', 'برای رسیدن به این هدف، …'], ['Ohne weitere Fragen zu stellen, …', 'بدون پرسیدن سؤال بیشتر، …'], ['Statt zu warten, …', 'بهجای انتظار، …']]
        },
        l: {
          t: 'Ein Projekt wird geplant',
          d: [
            ['Leiterin', 'Wir brauchen einen klaren Plan, um die Frist zu halten.', 'برای رعایت مهلت به یک برنامه روشن نیاز داریم.'],
            ['Jonas', 'Ich schlage vor, die Aufgaben zu verteilen und täglich zu kontrollieren.', 'پیشنهاد میکنم وظایف تقسیم شوند و هر روز بررسی گردند.'],
            ['Leiterin', 'Gut. Wir arbeiten weiter, ohne auf die offenen Daten zu warten.', 'خب. ما بدون انتظار برای دادههای ناقص، کار را ادامه میدهیم.'],
            ['Anna', 'Aber wir sollten die Zahlen prüfen, um Fehler zu vermeiden.', 'اما باید اعداد را بررسی کنیم تا از اشتباه جلوگیری شود.'],
            ['Leiterin', 'Einverstanden. Wir entscheiden heute Abend, statt morgen zu diskutieren.', 'موافقم. امروز عصر تصمیم میگیریم، بهجای اینکه فردا بحث کنیم.']
          ],
          q: [
            ['Warum brauchen sie einen klaren Plan?', ['Um die Frist zu halten', 'Um mehr Geld zu bekommen', 'Um weniger zu arbeiten'], 0],
            ['Was schlägt Anna vor?', ['Die Zahlen zu prüfen', 'Die Frist zu ändern', 'Das Projekt zu beenden'], 0]
          ]
        },
        sp: {
          p: 'بگویید چرا یک زبان میآموزید و کدام کارها را بدون آنها نمیتوانید انجام دهید. سپس بگویید بهجای چه کاری چه میکنید.',
          m: 'Ich lerne Deutsch, um im Berufsleben besser zu kommunizieren. Ich reise oft, ohne viel zu sprechen, und lerne lieber, statt nur zu lesen.',
          t: ['um … zu', 'ohne … zu', 'statt … zu']
        },
        r: {
          t: 'Kleine Schritte, große Wirkung',
          x: [
            'Viele Firmen investieren heute in Weiterbildung, um auf schnelle Veränderungen zu reagieren. Ein Weiterbildungsprogramm wird jedoch nur dann wirksam, wenn die Mitarbeiter die neuen Kenntnisse auch anwenden. Deshalb ist es sinnvoll, die Teilnehmer frühzeitig einzubeziehen und ihre Erfahrungen auszuwerten. Wer Schulungen nur organisiert, ohne die Ergebnisse zu messen, verliert schnell den Überblick. Ebenso wichtig ist es, Fehler offen anzusprechen, statt sie zu vertuschen; nur so entsteht eine Kultur, in der Lernen möglich ist.',
            'Ein Beispiel ist die Stadtwerke GmbH. Sie führte vor zwei Jahren ein Projekt ein, um den Energieverbrauch ihrer Gebäude zu senken. Statt neue Technik sofort flächendeckend zu installieren, wurden zunächst drei Gebäude genau untersucht. Die Verantwortlichen verzichteten auf große Versprechen und veröffentlichten die Zahlen jeden Monat. Ohne diese transparente Dokumentation hätte das Projekt kaum Vertrauen gewonnen. Am Ende wurden nicht nur die Kosten gesenkt, sondern auch die Zusammenarbeit zwischen den Abteilungen verbessert. Das zeigt: Wer langsam und sorgfältig vorgeht, erreicht oft mehr als mit einer großen Kampagne.'
          ],
          k: [['die Weiterbildung', 'آموزش ضمن خدمت'], ['die Teilnehmer', 'شرکتکنندگان'], ['auswerten', 'ارزیابی کردن'], ['die Versprechen', 'وعدهها'], ['die Dokumentation', 'مستندسازی']],
          q: [
            ['Warum werden die Teilnehmer frühzeitig einbezogen?', ['Damit sie die Kenntnisse anwenden', 'Damit sie weniger arbeiten', 'Damit sie mehr Geld bekommen'], 0],
            ['Was wurde zuerst untersucht?', ['Drei Gebäude', 'Alle Gebäude', 'Nur ein Büro'], 0]
          ],
          a: ['چرا نویسنده استفاده از «ohne» و «statt» را مهم میداند؟', 'زیرا این ساختارها نشان میدهند کدام اقدامات انجام نشدهاند یا جایگزین شدهاند. این تمایز به خواننده کمک میکند تا علت موفقیت یا شکست یک پروژه را بهتر درک کند.']
        },
        w: {
          t: 'جملات را مرتب و کامل کنید، سپس توضیح کوتاهی درباره هدف یک اقدام بنویسید.',
          b: ['Wir üben täglich, um schneller zu sprechen', ['Wir', 'schneller', 'täglich', 'um', 'üben', 'zu', 'sprechen']],
          g: [['Sie verließ das Haus, ___ ein Wort ___ sagen.', 'ohne … zu', 'عدم انجام کار'], ['Wir arbeiten hart, ___ das Ziel ___ erreichen.', 'um … zu', 'بیان هدف'], ['Er half uns, ___ etwas ___ verlangen.', 'ohne … zu', 'بدون انتظار']],
          m: ['چند جمله درباره هدف و شیوه کار خود بنویسید.', 'Ich lerne jeden Tag, um meine Deutschkenntnisse zu verbessern. Ich lese Texte, ohne jedes Wort zu übersetzen. Statt nur Regeln zu lernen, wende ich sie im Gespräch an. So hoffe ich, bald sicher zu sprechen.'],
          c: [
            ['Ich lerne Deutsch, für die Prüfung bestehen.', 'Ich lerne Deutsch, um die Prüfung zu bestehen.', 'برای بیان هدف از ساختار «um … zu + Infinitiv» استفاده میشود، نه از حرف اضافه «für» با فعل صرفشده.'],
            ['Er ging, ohne sich verabschieden.', 'Er ging, ohne sich zu verabschieden.', 'پس از «ohne» فعل حتماً با «zu» همراه است: «ohne sich zu verabschieden».'],
            ['Um Zeit zu sparen, haben wir den Bericht gekürzt.', 'Um Zeit sparen zu, haben wir den Bericht gekürzt.', 'پس از «um» فاعل و سپس «zu + Infinitiv» میآید؛ شکل درست «um Zeit zu sparen» است.'],
          ]
        }
      },
      {
        t: 'Partizipien als Attribute', tf: 'وصفهای Partizip', th: 'Participle constructions',
        g: {
          n: 'Partizip I und Partizip II als attributive Ergänzungen',
          fa: 'Partizip II (مانند gemacht، geschrieben) و Partizip I (مانند machend، schreibend) میتوانند مانند صفت قبل از اسم قرار گیرند و مانند صفت صرف شوند: «die veröffentlichte Studie»، «die laufende Diskussion». این ساختار جایگزین فشردهای برای جمله موصولی است: «die Studie, die veröffentlicht wurde» → «die veröffentlichte Studie». Partizip II معنای passive یا کاملشده دارد و Partizip I معنای active و در جریان بودن میرساند. ترکیب با «zu» نیز رایج است: «die zu erfüllenden Aufgaben» یعنی وظایفی که باید انجام شوند. Partizip II با «ge-» آغاز میشود مگر اینکه فعل پیشوند جدانشدنی داشته باشد: «die besprochene Frage».',
          f: 'die verabschiedete Resolution · die sich abzeichnende Krise · die zu prüfenden Angaben · das bereits veröffentlichte Ergebnis',
          e: [['Die gestern verabschiedete Resolution wurde kontrovers diskutiert.', 'قطعنامهای که دیروز تصویب شد، بحثانگیز بود.'], ['Die sich abzeichnende Krise verlangt schnelle Entscheidungen.', 'بحرانی که در حال شکلگیری است، تصمیمات سریع میطلبد.'], ['Die zu prüfenden Angaben waren unvollständig.', 'اطلاعاتی که باید بررسی میشدند ناقص بودند.'], ['Ein von Experten verfasstes Gutachten lag vor.', 'گزارشی که کارشناسان نوشته بودند در دسترس بود.']],
          s: [['Die ___ Studie ist heute erschienen. (veröffentlichen)', 'veröffentlichte'], ['Die ___ Aufgaben sind klar. (zu erfüllen)', 'zu erfüllenden'], ['Das ___ Problem betrifft alle. (sich abzeichnen)', 'sich abzeichnende']],
          q: ['کدام شکل وصفی قبل از اسم درست است؟', ['die verabschiedete Resolution', 'die verabschieden Resolution', 'die verabschiedet Resolution', 'die wurde verabschiedete Resolution'], 0, 'Partizip II قبل از اسم مانند صرف میشود و پایانه «-e» میگیرد: «die verabschiedete Resolution».']
        },
        v: {
          s: 'Beschreibende Partizipien',
          w: [
            ['verabschieden', '—', '—', 'تصویب کردن / بدرقه کردن', '/fɛʁˈapʃiːdn̩/', 'Der Rat verabschiedete den Antrag.', 'شورا درخواست را تصویب کرد.'],
            ['veröffentlichen', '—', '—', 'منتشر کردن', '/fɛʁˈœfntlɪçn̩/', 'Die Studie wurde im Mai veröffentlicht.', 'مطالعه در ماه مه منتشر شد.'],
            ['erkennbar', '—', '—', 'قابل تشخیص', '/ɛʁˈkɛnbaːɐ̯/', 'Der Unterschied ist deutlich erkennbar.', 'تفاوت بهوضوح قابل تشخیص است.'],
            ['andauernd', '—', '—', 'مداوم / در حال ادامه', '/ˈandaʊɐ̯nt/', 'Die andauernden Diskussionen ermüdeten alle.', 'بحثهای مداوم همه را خسته کرد.'],
            ['betroffen', '—', '—', 'تحت تأثیر قرارگرفته', '/bəˈtrɔfn̩/', 'Die betroffenen Familien erhielten Hilfe.', 'خانوادههای آسیbdیده کمک دریافت کردند.'],
            ['zuverlässig', '—', '—', 'قابل اعتماد', '/ˈtsuːfɛʁlɛsɪç/', 'Er ist ein zuverlässiger Partner.', 'او شریک قابل اعتمادی است.'],
            ['die Entwicklung', 'die', 'die Entwicklungen', 'تحول / روند', '/ɛntˈvɪklʊŋ/', 'Die Entwicklung bleibt dynamisch.', 'روند تحول پویاست.']
          ]
        },
        p: {
          f: 'در Partizip I پایانه «-end» و در Partizip II پایانه «-ete» و «-en» بی تکیهاند؛ تکیه بر هجای ریشه باقی میماند: verABschiedete، sich abZEICHnende. پیشوند «ge-» همیشه بی تکیه است.',
          s: [['end', 'laufend', '/ˈlaʊfnt/'], ['ge', 'gemacht', '/ɡəˈmaxt/'], ['ete', 'verabschiedete', '/fɛʁˈapʃiːdətə/'], ['ie', 'verabschieden', '/fɛʁˈapʃiːdn̩/']],
          st: 'تکیه بر ریشه فعل است: verABschiedete، verÖFFENTlichte. پیشوندهای جدانشدنی مانند «ver-» و «be-» تکیه نمیپذیرند.',
          it: 'وصفها معمولاً بدون مکث خوانده میشوند؛ اگر توصیف طولانی باشد، پس از اسم مکث کوتاهی ایجاد میشود تا تأکید بیشتر شود.',
          l: ['Die verabschiedete Resolution', 'Die sich abzeichnende Krise', 'Die zu prüfenden Angaben'],
          m: 'Die kürzlich veröffentlichte Studie zeigt eine deutliche, langsam wachsende Tendenz.'
        },
        c: {
          s: 'هنگام توصیف عکس، نمایشگاه یا گزارشی در آلمانی رسمی، از وصفهای Partizip استفاده میشود تا جملهها فشردهتر و دقیقتر شوند. این ساختارها در نوشتارهای تحلیلی و روزنامهها فراواناند.',
          d: [
            ['A', 'Was ist dir an der Ausstellung aufgefallen?', 'در نمایشگاه چه چیزی توجهت را جلب کرد؟'],
            ['B', 'Die von einer Künstlerin gestaltete Wand hat mich beeindruckt.', 'دیواری که یک هنرمند طراحی کرده بود مرا تحت تأثیر قرار داد.'],
            ['A', 'Und der Text im Katalog?', 'و متن کاتالوگ؟'],
            ['B', 'Der sorgfältig formulierte Text erklärt die Idee gut, aber die letzten Sätze sind zu allgemein.', 'متن با دقت نوشته شده و ایده را خوب توضیح میدهد، هرچند جملات پایانی بیش از حد کلیاند.'],
            ['A', 'Dann schreiben wir eine kurze Besprechung.', 'پس یک بررسی کوتاه مینویسیم.']
          ],
          r: 'نقشآفرینی: یک شیء یا عکس را با چهار وصف Partizip توصیف کنید. سپس بگویید کدام یک از آنها با Partizip I و کدام با Partizip II ساخته شده است.',
          x: [['die sorgfältig gestaltete …', '… که با دقت طراحی شده است'], ['die sich entwickelnde …', '… که در حال تحول است'], ['die zu lösende Aufgabe', 'وظیهای که باید حل شود']]
        },
        l: {
          t: 'Im Ausstellungsraum',
          d: [
            ['Führerin', 'Hier sehen Sie eine 1930 entstandene Zeichnung.', 'در اینجا یک طراحی مربوط به سال ۱۹۳۰ میبینید.'],
            ['Besucher', 'Und die farbig gestaltete Fläche dahinter?', 'و سطح رنگآمیزی شده پشت آن؟'],
            ['Führerin', 'Sie wurde von einer lokalen Künstlerin gemalt.', 'آن توسط یک هنرمند محلی نقاشی شد.'],
            ['Besucher', 'Die sich ständig verändernde Beleuchtung ist überraschend.', 'نورپردازی دائماً در حال تغییر، تعجبآور است.'],
            ['Führerin', 'Ja, sie ist Teil des Konzepts. Die geplanten Effekte wechseln alle zehn Minuten.', 'بله، بخشی از مفهوم اثر است. جلوههای پیشبینی شده هر ده دقیقه تغییر میکنند.']
          ],
          q: [
            ['Wer hat die farbige Fläche gemalt?', ['Eine lokale Künstlerin', 'Die Führerin', 'Ein Besucher'], 0],
            ['Wie oft wechseln die Effekte?', ['Alle zehn Minuten', 'Jede Stunde', 'Jeden Tag'], 0]
          ]
        },
        sp: {
          p: 'یک رویداد یا شیء را با سه وصف Partizip توصیف کنید و بگویید آیا توصیفها حالت کاملشده یا در جریان را میرسانند.',
          m: 'Das gestern eröffnete Museum zeigt eine sorgfältig kuratierte Sammlung. Die sich ständig verändernde Ausstellung lohnt einen zweiten Besuch.',
          t: ['die … gestaltete …', 'die sich …ende …', 'die zu …ende …']
        },
        r: {
          t: 'Die ausgestellte Sammlung',
          x: [
            'Das kürzlich eröffnete Museum in der Altstadt zeigt eine ungewöhnliche Sammlung. Die von privaten Sammlern zusammengetragenen Objekte stammen aus drei Jahrzehnten. Besonders beeindruckend ist ein durchscheinendes Papier, das in monatelanger Arbeit restauriert wurde. Die sorgfältig dokumentierten Fundstellen machen die Herkunft jedes Stücks nachvollziehbar. Wer den Katalog aufmerksam liest, erkennt schnell, dass hier nicht nur Objekte, sondern auch Geschichten ausgestellt werden.',
            'Die sich abzeichnende Bedeutung des Hauses geht jedoch über die Stadt hinaus. Bereits im ersten Monat kamen über zehntausend Besucher, und die geplanten Führungen waren oft ausgebucht. Ein von der Leitung veröffentlichtes Programm sieht Vorträge und Workshops vor, um das Interesse weiter zu fördern. Kritiker weisen zwar darauf hin, dass die erklärenden Texte manchmal zu knapp sind, doch die klar strukturierte Dauerausstellung macht den Besuch trotzdem lohnenswert. Wer neugierig ist, sollte sich die nicht immer offensichtlichen Verbindungen zwischen den Stücken selbst erschließen.'
          ],
          k: [['die Sammlung', 'مجموعه'], ['restaurieren', 'مرمت کردن'], ['die Herkunft', 'منشأ / خاستگاه'], ['nachvollziehbar', 'قابل پیگیری'], ['ausgebucht', 'کاملاً رزروشده']],
          q: [
            ['Woher stammen die Objekte der Sammlung?', ['Von privaten Sammlern', 'Aus einem einzigen Jahr', 'Vom Museum selbst'], 0],
            ['Was kritisieren die Kritiker?', ['Die erklärenden Texte seien manchmal zu knapp', 'Es gebe zu viele Objekte', 'Das Museum sei zu klein'], 0]
          ],
          a: ['چرا نویسنده از وصفهای Partizip فراوان استفاده میکند؟', 'زیرا این وصفها اطلاعات زیادی را در جملات کوتاه جای میدهند و متن را فشرده و رسمیتر میکنند. خواننده میتواند با یک نگاه بفهمد که کدام اقدام انجام شده و کدام روند هنوز در جریان است.'],
        },
        w: {
          t: 'جملات موصولی را به وصف Partizip تبدیل کنید و سپس توضیح کوتاهی بنویسید.',
          b: ['Die veröffentlichte Studie überzeugt', ['Die', 'überzeugt', 'veröffentlichte', 'Studie']],
          g: [['Die ___ Resolution wurde diskutiert. (verabschieden)', 'verabschiedete', 'Partizip II با پایانه «-e»'], ['Die ___ Diskussion dauerte lang. (sich abzeichnen)', 'sich abzeichnende', 'Partizip I با «sich»'], ['Die ___ Fragen sind einfach. (zu beantworten)', 'zu beantwortenden', 'Partizip I با «zu»']],
          m: ['یک پاراگراف کوتاه درباره یک رویداد فرهنگی بنویسید و از وصفهای Partizip بهره بگیرید.', 'Das Neue Theater hat gestern eröffnet. Die von jungen Regisseuren entwickelte Inszenierung überzeugte das Publikum. Die sorgfältig gewählten Bilder und die langsam wirkende Musik schufen eine dichte Atmosphäre. Ein in der Presse veröffentlichter Bericht lobt besonders die klare Sprache des Stücks.'],
          c: [
            ['Die verabschieden Resolution war kurz.', 'Die verabschiedete Resolution war kurz.', 'قبل از اسم باید Partizip II صرفشده «verabschiedete» قرار گیرد، نه مصدر.'],
            ['Die Studie, veröffentlicht im Mai, ist wichtig.', 'Die im Mai veröffentlichte Studie ist wichtig.', 'هنگام تبدیل جمله موصولی به وصف، Partizip بین حرف اضافه و اسم قرار میگیرد.'],
            ['Die zu erfüllende Aufgaben sind klar.', 'Die zu erfüllenden Aufgaben sind klar.', 'وصف پیش از اسم جمع پایانه «-en» میگیرد: «die zu erfüllenden Aufgaben».']
          ]
        }
      },
      {
        t: 'Kultur, Medien und Redewendungen', tf: 'فرهنگ، رسانهها و اصطلاحات', th: 'Culture & media · idioms',
        g: {
          n: 'Idiome und feste Wendungen in Kultur und Medien',
          fa: 'اصطلاحات (Idiome) و عبارات ثابت، معنایی فراتر از تک تک واژهها دارند و درک آنها مستلزم آشنایی با فرهنگ زبان است. نمونهها: «den Nagel auf den Kopf treffen» (درست هدف را زدن)، «die Katze im Sack kaufen» (خریدن چیزی بدون بررسی)، «ins Fettnäpfchen treten» (مرتکب اشتباهی اجتماعی شدن)، «auf den Punkt kommen» (مختصر و دقیق صحبت کردن)، «ein Buch mit sieben Siegeln sein» (چیزی نفهمیدنی بودن). این عبارات در متون فرهنگی و رسانهای رایجاند و لحن متن را صمیمیتر یا طنزآمیزتر میکنند. هنگام نوشتن رسمی باید میان اصطلاح محاورهای و بیان standardsprachlich تمایز قائل شد؛ مثلاً بهجای «die Katze im Sack kaufen» میتوان گفت «etwas ungeprüft übernehmen».',
          f: 'den Nagel auf den Kopf treffen · die Katze im Sack kaufen · ins Fettnäpfchen treten · auf den Punkt kommen · ein Buch mit sieben Siegeln sein',
          e: [['Mit dieser Bemerkung hast du den Nagel auf den Kopf getroffen.', 'با این اظهارنظر دقیقاً به هدف زدی.'], ['Wer den Vertrag ohne Prüfung unterschreibt, kauft die Katze im Sack.', 'هرکس قرارداد را بدون بررسی امضا کند، چیزی نادیده خریده است.'], ['Er ist mit seiner Bemerkung ins Fettnäpfchen getreten.', 'او با اظهارنظرش مرتکب اشتباهی اجتماعی شد.'], ['Komm bitte auf den Punkt: Was ist deine Meinung?', 'لطفاً مختصر و دقیق بگو: نظرت چیست؟']],
          s: [['Du hast den ___ auf den Kopf getroffen.', 'Nagel'], ['Er hat das Buch ohne Prüfung gekauft – er hat die ___ im Sack gekauft.', 'Katze'], ['Bitte komm auf den ___.', 'Punkt']],
          q: ['عبارت «ins Fettnäpfchen treten» چه معنایی دارد؟', ['اشتباهی اجتماعی مرتکب شدن', 'خیلی سریع رفتن', 'پول زیادی خرج کردن', 'کاری را کامل کردن'], 0, 'این اصطلاح به معنای گفتن یا انجام دادن کاری نامناسب در یک موقعیت اجتماعی است.']
        },
        v: {
          s: 'Medien und Kultur',
          w: [
            ['die Schlagzeile', 'die', 'die Schlagzeilen', 'تیتر روزنامه', '/ˈʃlaːktsaɪlə/', 'Die Schlagzeile war überraschend.', 'تیتر روزنامه تعجبآور بود.'],
            ['die Berichterstattung', 'die', 'die Berichterstattungen', 'گزارشدهی / پوشش خبری', '/bəˈʁɪçtɛʁʃtatʊŋ/', 'Die Berichterstattung war einseitig.', 'پوشش خبری یکسویه بود.'],
            ['die Kritik', 'die', 'die Kritiken', 'نقد / انتقاد', '/kʁiˈtiːk/', 'Seine Kritik war treffend.', 'نقد او بهجا بود.'],
            ['das Feuilleton', 'das', 'die Feuilletons', 'بخش فرهنگی روزنامه', '/føjəˈtoː/', 'Das Feuilleton erscheint am Samstag.', 'بخش فرهنگی روزنامه شنبهها منتشر میشود.'],
            ['der Journalist', 'der', 'die Journalisten', 'روزنامهنگار', '/ʒʊʁnaˈlɪst/', 'Der Journalist interviewte den Autor.', 'روزنامهنگار با نویسنده مصاحبه کرد.'],
            ['die Auflage', 'die', 'die Auflagen', 'تیراژ / شماره چاپ', '/ˈaʊflaːɡə/', 'Die Zeitung hat eine hohe Auflage.', 'این روزنامه تیراژ بالایی دارد.'],
            ['die Zensur', 'die', 'die Zensuren', 'سانسور', '/tsɛnˈzuːɐ̯/', 'Die Zensur verhinderte die Veröffentlichung.', 'سانسور مانع انتشار شد.'],
            ['die Reportage', 'die', 'die Reportagen', 'گزارشی تحقیقی', '/ʁepoʁˈtaːʒə/', 'Die Reportage erschien letzte Woche.', 'این گزارش تحقیقی هفته پیش منتشر شد.']
          ]
        },
        p: {
          f: 'در واژههای رسانهای، صدای «sch» در «Schlagzeile» و «schön»، صدای «z» در «Zeitung» و آواز «ö» در «Feuilleton» و «möchte» تمرین میشود. «g» در «Journalist» چون واژه فرانسویاست به شکل «ژ» خوانده میشود.',
          s: [['sch', 'Schlagzeile', '/ˈʃlaːktsaɪlə/'], ['z', 'Zeitung', '/ˈtsaɪtʊŋ/'], ['ö', 'Feuilleton', '/føjəˈtoː/'], ['j', 'Journalist', '/ʒʊʁnaˈlɪst/']],
          st: 'تکیه در «Schlagzeile» و «Bericht» بر هجای نخست است، ولی در «Reportage» و «Journalist» بر هجای آخر قرار میگیرد، چون واژههای فرانسویاند.',
          it: 'در یک مصاحبه، پرسشها آهنگ صعودی و پاسخها نزولی دارند؛ اصطلاحات معمولاً با لحن کمی متفاوت و تأکید بر کلمه کلیدی گفته میشوند.',
          l: ['Die Schlagzeile', 'Das Feuilleton', 'Den Nagel auf den Kopf treffen'],
          m: 'Der Journalist traf mit seiner Kritik den Nagel auf den Kopf.'
        },
        c: {
          s: 'وقتی درباره یک مقاله یا نمایش بحث میکنید، آلمانیها از اصطلاحات ثابت استفاده میکنند تا نظر خود را کوتاه و تصویری بیان کنند. این عبارات بیشتر در محاوره و متون روزنامهایاند تا در متون علمی.',
          d: [
            ['A', 'Hast du den Artikel im Feuilleton gelesen?', 'مقاله بخش فرهنگی را خواندی؟'],
            ['B', 'Ja, die Kritik hat den Nagel auf den Kopf getroffen.', 'بله، نقد دقیقاً به هدف زد.'],
            ['A', 'Ich finde, er hat einige Details einfach übergangen.', 'من معتقدم او برخی جزئیات را سادهای نادیده گرفته است.'],
            ['B', 'Stimmt, aber er kommt in seinem Fazit auf den Punkt.', 'درست است، ولی در نتیجهگیریاش مختصر و دقیق صحبت میکند.'],
            ['A', 'Dann ist die Reportage für uns doch lesenswert.', 'پس آن گزارش تحقیقی برای ما ارزش خواندن دارد.']
          ],
          r: 'نقشآفرینی: درباره یک فیلم یا مقاله گفتوگو کنید. از دو اصطلاح ثابت استفاده کنید و سپس همان منظور را با عبارت رسمیتر بیان نمایید.',
          x: [['Den Nagel auf den Kopf treffen', 'دقیقاً به هدف زدن'], ['Auf den Punkt kommen', 'مختصر و دقیق صحبت کردن'], ['Lesenswert sein', 'ارزش خواندن داشتن']]
        },
        l: {
          t: 'Ein Gespräch über eine Premiere',
          d: [
            ['Anna', 'Die Premiere gestern war ein voller Erfolg.', 'پریمیر دیروز کاملاً موفق بود.'],
            ['Jonas', 'Die Kritik in der Zeitung hat den Nagel auf den Kopf getroffen.', 'نقد روزنامه دقیقاً به هدف زد.'],
            ['Anna', 'Findest du? Ich hatte das Gefühl, der zweite Akt zieht sich.', 'فکر میکنی؟ من احساس کردم پرده دوم کشدار است.'],
            ['Jonas', 'Ein bisschen, aber die schauspielerische Leistung war überzeugend.', 'کمی، ولی بازی بازیگران قانعکننده بود.'],
            ['Anna', 'Dann stimme ich dir zu. Es lohnt sich, das Stück zu sehen.', 'پس با تو موافقم. دیدن این نمایش ارزش دارد.'],
            ['Jonas', 'Und keine Sorge: Du trittst nicht ins Fettnäpfchen, wenn du das sagst.', 'و نگران نباش: با گفتن این حرف مرتکب اشتباهی اجتماعی نمیشوی.']
          ],
          q: [
            ['Wie war die Premiere?', ['Ein voller Erfolg', 'Ein Misserfolg', 'Ganz normal'], 0],
            ['Was findet Jonas überzeugend?', ['Die schauspielerische Leistung', 'Den zweiten Akt', 'Die Schlagzeile'], 0]
          ]
        },
        sp: {
          p: 'درباره نمایش یا فیلمی که دیدید صحبت کنید و از دو اصطلاح ثابت آلمانی استفاده نمایید.',
          m: 'Der Film war überraschend gut. Die Kritik hat den Nagel auf den Kopf getroffen, und das Ende bringt den Punkt auf den Punkt. Ich kann ihn nur empfehlen.',
          t: ['den Nagel auf den Kopf treffen', 'auf den Punkt kommen', 'lesenswert sein']
        },
        r: {
          t: 'Zwischen Schlagzeile und Wirklichkeit',
          x: [
            'Wer heute die Zeitungen liest, begegnet täglich festen Wendungen. Sie machen einen Text lebendiger, können aber auch die Grenze zwischen Information und Bewertung verwischen. Wenn eine Redaktion schreibt, ein Minister habe „die Katze im Sack gekauft“, ist das keine sachliche Meldung, sondern ein Urteil. Der Leser erkennt das zwar intuitiv, doch in einer seriösen Berichterstattung sollte deutlich sein, wer spricht und wer bewertet. Deshalb ist es wichtig, zwischen der Meldung und dem Kommentar zu unterscheiden.',
            'Im Feuilleton wird der Umgang mit solchen Bildern besonders deutlich. Ein Kritiker, der eine Inszenierung „ein Buch mit sieben Siegeln“ nennt, meint damit, dass sie für ihn schwer verständlich war, selbst wenn er den Rest des Textes lobt. Solche Formulierungen sind keine Fehler; sie gehören zur Sprache der Kulturberichterstattung. Problematisch wird es erst, wenn ein Text nur noch aus solchen Floskeln besteht und keine Begründung mehr liefert. Wer auf den Punkt kommen will, muss auch sagen, worauf er sich stützt. Genau darin liegt die Kunst einer guten Kritik: Sie gibt ein Bild und liefert zugleich ein Argument.',
          ],
          k: [['die Meldung', 'خبر / پیام'], ['verwischen', 'محو کردن / تار کردن'], ['sachlich', 'موضوعی / عینی'], ['die Floskel', 'عبارت کلیشهای'], ['die Begründung', 'دلیلآوری']],
          q: [
            ['Was bedeutet die Wendung „die Katze im Sack kaufen“ im Text?', ['Etwas ungeprüft übernehmen', 'Etwas sehr teuer kaufen', 'Ein Tier kaufen'], 0],
            ['Wann werden solche Formulierungen problematisch?', ['Wenn keine Begründung folgt', 'Wenn sie zu kurz sind', 'Wenn sie im Feuilleton stehen'], 0]
          ],
          a: ['چرا بین خبر و نظر باید تمایز قائل شد؟', 'زیرا اصطلاحات تصویری حاوی قضاوتاند. خواننده باید بداند کدام بخش گزارش واقعیت و کدام بخش ارزیابی نویسنده است تا بتواند بهطور مستقل قضاوت کند.'],
        },
        w: {
          t: 'عبارات محاورهای را به بیان رسمی تبدیل کنید و سپس یک نظر کوتاه بنویسید.',
          b: ['Die Kritik hat den Nagel auf den Kopf getroffen', ['Die', 'auf', 'Kritik', 'den', 'hat', 'Nagel', 'den', 'Kopf', 'getroffen']],
          g: [['Du hast den ___ auf den Kopf getroffen.', 'Nagel', 'اصطلاح مربوط به درست بودن نظر'], ['Bitte komm auf den ___.', 'Punkt', 'مختصرصحبت کردن'], ['Das ist ein Buch mit sieben ___.', 'Siegeln', 'چیزی نفهمیدنی']],
          m: ['نظر کوتاهی درباره یک مقاله بنویسید و از یک اصطلاح ثابت و یک بیان رسمی استفاده کنید.', 'Der Artikel ist lesenswert. Die Kritik der Redakteurin hat den Nagel auf den Kopf getroffen: Sie beschreibt die Lage klar, ohne zu urteilen. Meiner Ansicht nach hätte sie jedoch einige Beispiele näher erläutern sollen.'],
          c: [
            ['Er hat die Katze im Sack gekauft. (formell)', 'Er hat etwas ungeprüft übernommen.', 'در نوشتار رسمی بهجای اصطلاح محاورهای از بیان دقیق «etwas ungeprüft übernehmen» استفاده میشود.'],
            ['Komm bitte auf den Punkt.', 'Komm bitte auf den Punkt.', 'شکل درست اصطلاح «auf den Punkt kommen» است و حرف تعریف «den» حذف نمیشود.'],
            ['Das war ins Fettnäpfchen.', 'Das war ein Fettnäpfchen. / Er ist ins Fettnäpfchen getreten.', 'اصطلاح معمولاً همراه فعل «treten» به کار میرود.'],
          ]
        }
      },
      {
        t: 'Für und Wider: strukturiert argumentieren', tf: 'موافق و مخالف: استدلال ساختارمند', th: 'Argumentation · pros & cons',
        g: {
          n: 'Argumentationsstrukturen: These, Einwand, Folgerung',
          fa: 'یک استدلال ساختارمند معمولاً شامل These (ادعای اصلی)، Begründung (دلیل)، Beispiel (مثال)، Einwand (اعتراض)، Entgegnung (پاسخ به اعتراض) und Fazit (نتیجه) است. برای پیوند دادن این بخشها از حروف ربط و قیدهایی استفاده میشود: einerseits … andererseits، zwar … aber/doch، trotzdem، dennoch، folglich، demzufolge، aus diesem Grund، hinzukommt, dass …, überdies. برای مطرح کردن اعتراض میگوییم «Man könnte einwenden, dass …» و برای رد آن «Diesem Einwand ist jedoch entgegenzuhalten, dass …». پرهیز از تکرار و استفاده از کلمات ربط متنوع، نشانه نوشتار سطح B2.2 است.',
          f: 'einerseits … andererseits · zwar … aber · trotzdem · folglich · man könnte einwenden, dass … · diesem Einwand ist entgegenzuhalten, dass … · unterm Strich',
          e: [['Einerseits spart die Maßnahme Zeit, andererseits kostet sie viel Geld.', 'از یک سو این اقدام وقت را ذخیره میکند، از سوی دیگر هزینه زیادی دارد.'], ['Zwar ist die Idee interessant, doch sie ist kaum umsetzbar.', 'اگرچه ایده جالب است، ولی تقریباً قابل اجرا نیست.'], ['Man könnte einwenden, dass die Daten nicht aktuell sind.', 'میتوان اعتراض کرد که دادهها بهروز نیستند.'], ['Folglich ist eine Entscheidung erst nach weiterer Prüfung sinnvoll.', 'بنابراین تصمیمگیری تنها پس از بررسی بیشتر منطقی است.']],
          s: [['___ spart es Zeit, ___ kostet es Geld.', 'Einerseits … andererseits'], ['___ ist die Idee gut, ___ sie ist teuer.', 'Zwar … aber'], ['Man könnte ___, dass es zu früh ist.', 'einwenden']],
          q: ['کدام عبارت یک اعتراض را معرفی میکند؟', ['Folglich', 'Man könnte einwenden, dass …', 'Aus diesem Grund', 'Unterm Strich'], 1, '«Man könnte einwenden, dass …» ساختار استانداردی برای مطرح کردن اعتراض پیش از پاسخ به آن است.']
        },
        v: {
          s: 'Wörter der Argumentation',
          w: [
            ['die These', 'die', 'die Thesen', 'ادعا / تز', '/ˈteːzə/', 'Seine These ist gut begründet.', 'ادعای او بهخوبی دلیلآوری شده است.'],
            ['das Argument', 'das', 'die Argumente', 'استدلال / دلیل', '/aʁɡuˈment/', 'Das Argument überzeugt nicht.', 'این دلیل قانعکننده نیست.'],
            ['der Einwand', 'der', 'die Einwände', 'اعتراض', '/ˈaɪnvant/', 'Sie hatte einen wichtigen Einwand.', 'او یک اعتراض مهم داشت.'],
            ['die Folgerung', 'die', 'die Folgerungen', 'نتیجهگیری', '/ˈfɔlɡərʊŋ/', 'Die Folgerung liegt auf der Hand.', 'نتیجهگیری آشکار است.'],
            ['entgegenhalten', '—', '—', 'در مقابل بیان کردن', '/ɛntˈɡeːɡn̩haltn̩/', 'Er hielt ihr einen anderen Standpunkt entgegen.', 'او دیدگاه دیگری را در برابر دیدگاه او مطرح کرد.'],
            ['überdies', '—', '—', 'علاوه بر این', '/ˈyːbɐdiːs/', 'Überdies ist das Risiko gering.', 'علاوه بر این، خطر کم است.'],
            ['die Gegenmeinung', 'die', 'die Gegenmeinungen', 'نظر مخالف', '/ˈɡeːɡn̩maɪnʊŋ/', 'Die Gegenmeinung wird oft übersehen.', 'نظر مخالف اغلب نادیده گرفته میشود.']
          ]
        },
        p: {
          f: 'در استدلال، تکیه بر واژههای کلیدی معنا را مشخص میکند: EINERSEITS … ANDERERSEITS، FOLGLICH، DENNOCH. قیدهای «zwar» و «aber» معمولاً بی تکیهاند و جمله با آهنگ متفاوتی خوانده میشود.',
          s: [['ei', 'einerseits', '/ˈaɪnɐzaɪts/'], ['ie', 'widersprechen', '/viːdɐˈʃpʁɛçn̩/'], ['ch', 'doch', '/dɔx/'], ['g', 'Folgerung', '/ˈfɔlɡərʊŋ/']],
          st: 'تکیه بر هجای نخست واژگان ربط است: FOLGlich، DENnoch، ÜBERdies. در ترکیب «einerseits … andererseits» هربار تکیه بر هجای نخست است.',
          it: 'در ساختار «zwar … aber» آهنگ در بخش نخست نزولی و در بخش دوم با تأکید بیشتر ادامه مییابد؛ «folglich» معمولاً با مکث کوتاهی همراه است.',
          l: ['Einerseits … andererseits', 'Zwar ist das wahr, aber …', 'Folglich ist die Antwort klar.'],
          m: 'Zwar ist die Idee überzeugend, doch die Kosten sind hoch. Folglich sollte man zunächst eine Pilotphase prüfen.'
        },
        c: {
          s: 'در بحثهای شهری یا کاری، مهم است که نظر خود را منظم بیان کنید و اعتراض طرف مقابل را جدی بگیرید. آلمانیها برای این کار از ساختارهای مشخصی استفاده میکنند که بحث را متمدن و نتیجهگیر میکند.',
          d: [
            ['A', 'Ich bin für die neue Fußgängerzone.', 'من طرف منطقه پیادرهوهای جدید هستم.'],
            ['B', 'Einerseits ist sie schön, andererseits leidet der Handel darunter.', 'از این رو زیباست، ولی بازرگانی آسیب میبیند.'],
            ['A', 'Man könnte einwenden, dass die Läden weniger Kunden haben. Aber die Erfahrung anderer Städte zeigt etwas anderes.', 'میتوان اعتراض کرد که فروشگاهها مشتری کمتری دارند، ولی تجربه شهرهای دیگر چیز دیگری نشان میدهد.'],
            ['B', 'Diesem Einwand ist entgegenzuhalten, dass die Mieten hier sehr hoch sind.', 'در برابر این اعتراض باید گفت که اجارهها در اینجا خیلی بالاست.'],
            ['A', 'Einverstanden. Lassen Sie uns zuerst eine Pilotschaft beschließen.', 'موافقم. بیایید نخست یک مرحله آزمایشی تصویب کنیم.']
          ],
          r: 'نقشآفرینی: درباره یک تصمیم محلی بحث کنید. هر شرکتکننده یک دلیل موافق و یک دلیل مخالف میآورد و سپس به اعتراض طرف مقابل پاسخ میدهد.',
          x: [['Man könnte einwenden, dass …', 'میتوان اعتراض کرد که …'], ['Dem ist entgegenzuhalten, dass …', 'در مقابل آن باید گفت که …'], ['Unterm Strich …', 'در نهایت …']]
        },
        l: {
          t: 'Die Debatte im Stadtrat',
          d: [
            ['Bürgermeisterin', 'Wir diskutieren heute über die neue Fußgängerzone.', 'امروز درباره منطقه پیادرهوهای جدید بحث میکنیم.'],
            ['Ratsherr', 'Zwar begrüße ich die Idee, doch die Kosten sind erheblich.', 'اگرچه از ایده استقبال میکنم، ولی هزینهها قابلتوجهاند.'],
            ['Ratsfrau', 'Man könnte einwenden, dass der Verkehr ausweicht. Doch mit gutem öffentlichen Verkehr lässt sich das Problem kontrollieren.', 'میتوان اعتراض کرد که ترافیک به مناطق دیگر منتقل میشود، ولی با حملونقل عمومی مناسب میتوان آن را کنترل کرد.'],
            ['Ratsherr', 'Überdies fehlen Parkplätze für die Anwohner.', 'علاوه بر این، پارکینگ برای ساکنان کم است.'],
            ['Bürgermeisterin', 'Folglich schlage ich eine Pilotphase von sechs Monaten vor.', 'بنابراین پیشنهاد میکنم یک مرحله آزمایشی ششماهه داشته باشیم.']
          ],
          q: [
            ['Was schlägt die Bürgermeisterin vor?', ['Eine Pilotphase von sechs Monaten', 'Mehr Parkplätze', 'Keine Veränderung'], 0],
            ['Wer nennt die hohen Kosten?', ['Der Ratsherr', 'Die Ratsfrau', 'Die Bürgermeisterin'], 0]
          ]
        },
        sp: {
          p: 'نظر خود را درباره یک موضوع بحثبرانگیز بگویید: یک دلیل موافق، یک اعتراض و پاسخ خود را به آن اعتراض ارائه دهید.',
          m: 'Meiner Meinung nach ist die Fußgängerzone sinnvoll. Einerseits ist sie ruhiger, andererseits kostet sie Geld. Man könnte einwenden, dass der Handel leidet, doch andere Städte zeigen positive Ergebnisse.',
          t: ['einerseits … andererseits', 'man könnte einwenden, dass …', 'folglich']
        },
        r: {
          t: 'Ein Argument für und gegen die Reform',
          x: [
            'Die geplante Reform des Nahverkehrs wird seit Wochen diskutiert. Befürworter argumentieren, dass ein einheitliches Ticket die Nutzung erleichtert und die Verwaltungskosten senkt. Kritiker weisen jedoch darauf hin, dass die Umstellung gerade für Gelegenheitsnutzer teurer werde. Sie verlangen eine Übergangsregelung, damit niemand benachteiligt ist. Beide Seiten berufen sich auf Zahlen, deuten diese aber unterschiedlich.',
            'Ein genauerer Blick zeigt, dass die Reform nicht nur eine Preisfrage ist. Sie betrifft auch die Qualität des Angebots, die Zuständigkeiten der Länder und die Frage, wie Verluste ausgeglichen werden sollen. Wer nur über den Preis spricht, übersieht diese Zusammenhänge. Andererseits ist es verständlich, dass Nutzer zuerst an ihre eigenen Kosten denken. Eine überzeugende Lösung muss deshalb beide Ebenen berücksichtigen: faire Preise und ein verlässliches Netz. Unterm Strich ist die Reform sinnvoll, wenn sie schrittweise und mit guter Information umgesetzt wird.'
          ],
          k: [['die Reform', 'اصلاحات'], ['das Ticket', 'بلیت'], ['die Umstellung', 'تغییر سیستم'], ['benachteiligen', 'محروم کردن / زیان رساندن'], ['der Zusammenhang', 'ارتباط / پیوند']],
          q: [
            ['Was verlangen die Kritiker der Reform?', ['Eine Übergangsregelung', 'Mehr Tickets', 'Keine Reform'], 0],
            ['Wann ist die Reform laut Text sinnvoll?', ['Wenn sie schrittweise umgesetzt wird', 'Wenn sie sofort beginnt', 'Wenn nur über Preise gesprochen wird'], 0]
          ],
          a: ['چرا نویسنده هر دو دیدگاه را جدی میگیرد؟', 'زیرا یک ارزیابی منصفانه مستلزم آن است که اعتراضها شنیده و سپس پاسخ داده شوند. تنها در این صورت میتوان به نتیجهای پایدار رسید.']
        },
        w: {
          t: 'جملات استدلالی را کامل و مرتب کنید، سپس یک پاراگراف موافق و مخالف بنویسید.',
          b: ['Zwar ist die Idee gut, doch sie ist teuer', ['Zwar', 'sie', 'ist', 'die', 'teuer', 'Idee', 'gut', 'doch']],
          g: [['___ spart es Zeit, ___ kostet es Geld.', 'Einerseits … andererseits', 'دو جنبه یک موضوع'], ['Man könnte ___, dass die Daten alt sind.', 'einwenden', 'طرح اعتراض'], ['___ ist eine Entscheidung sinnvoll.', 'Folglich', 'نتیجهگیری']],
          m: ['یک پاراگراف کوتاه با دلیل موافق، اعتراض و پاسخ بنویسید.', 'Meiner Ansicht nach lohnt sich die Investition. Einerseits verbessert sie die Qualität, andererseits ist sie teuer. Man könnte einwenden, dass das Geld woanders fehlt. Diesem Einwand ist jedoch entgegenzuhalten, dass die langfristigen Einsparungen höher sind. Unterm Strich ist die Maßnahme sinnvoll.'],
          c: [
            ['Zwar ist die Idee gut, aber sie ist teuer.', 'Zwar ist die Idee gut, doch sie ist teuer.', 'پس از «zwar» میتوان «aber» یا «doch» آورد، ولی «doch» در نوشتار کمی رسمیتر است.'],
            ['Man könnte einwanden, dass es zu früh ist.', 'Man könnte einwenden, dass es zu früh ist.', 'اسم «der Einwand» است، ولی فعل «einwenden» به شکل «einwenden» صرف میشود: «könnte einwenden».'],
            ['Folglich man sollte warten.', 'Folglich sollte man warten.', 'پس از قید «folglich» فعل صرفشده در جایگاه دوم قرار میگیرد و فاعل بعد از آن میآید.']
          ]
        }
      },
      {
        t: 'Eine Rezension schreiben', tf: 'نوشتن نقد و بررسی', th: 'Writing a review',
        g: {
          n: 'Aufbau und Sprache der Rezension',
          fa: 'Rezension گونهای متن ارزیابی است که معمولاً چهار بخش دارد: معرفی کوتاه اثر و زمینه آن، خلاصهای عینی از محتوا، ارزیابی بر اساس معیارهای مشخص و سرانجام نتیجه یا توصیه. برخلاف Bericht، در Rezension قضاوت نویسنده آشکار است، ولی باید با دلیل همراه باشد. برای خلاصه کردن از Konjunktiv I و ساختارهای مصدری استفاده میشود: «Der Autor behauptet, die Stadt sei …». برای ارزیابی از عباراتی مانند «überzeugt durch»، «hinterlässt einen gemischten Eindruck»، «hervorheben»، «lohnt sich»، «abzusehen ist» بهره میگیریم. مهم است که بین توصیف و قضاوت تمایز وجود داشته باشد و هر حکم با مثال تأیید شود.',
          f: 'Der Autor beschreibt … · Die Inszenierung überzeugt durch … · Der Text hinterlässt einen gemischten Eindruck · Die Lektüre lohnt sich · Es ist abzusehen, dass …',
          e: [['Das Buch erzählt die Geschichte einer Familie im Exil.', 'کتاب داستان خانوادهای در تبعید را روایت میکند.'], ['Die Inszenierung überzeugt vor allem durch ihre klare Bildsprache.', 'اجرا بیشتر بهخاطر زبان تصویری روشنش قانعکننده است.'], ['Der Schluss hinterlässt einen gemischten Eindruck.', 'پایان احساس دوگانهای بهجای میگذارد.'], ['Die Lektüre lohnt sich für alle, die Geschichte interessiert.', 'خواندن این کتاب برای علاقهمندان به تاریخ ارزش دارد.']],
          s: [['Der Autor ___ , die Stadt sei verändert. (behaupten)', 'behauptet'], ['Die Musik ___ durch ihre Klarheit. (überzeugen)', 'überzeugt'], ['Das Ende ___ einen gemischten Eindruck. (hinterlassen)', 'hinterlässt']],
          q: ['کدام جمله یک ارزیابی مناسب در نقد است؟', ['Das Buch hat 320 Seiten.', 'Die Sprache überzeugt durch ihre Präzision.', 'Das Buch ist 2020 erschienen.', 'Der Autor lebt in Berlin.'], 1, 'جمله دوم علاوه بر قضاوت، معیار ارزیابی (دقت زبان) را هم بیان میکند؛ سه جمله دیگر فقط اطلاعاتاند.']
        },
        v: {
          s: 'Bewertende Sprache',
          w: [
            ['die Rezension', 'die', 'die Rezensionen', 'نقد / بررسی', '/ʁɛtsɛnˈzi̯oːn/', 'Die Rezension erschien am Sonntag.', 'نقد روز یکشنبه منتشر شد.'],
            ['beeindruckend', '—', '—', 'تحت تأثیرگذار', '/bəˈʔɪndʁʊknt/', 'Das Schlussbild ist beeindruckend.', 'تصویر پایانی تحت تأثیرگذار است.'],
            ['überzeugen', '—', '—', 'قانع کردن', '/yːbɐˈtsɔʏɡn̩/', 'Die Argumente überzeugen nicht.', 'دلیلها قانعکننده نیستند.'],
            ['der Eindruck', 'der', 'die Eindrücke', 'احساس / برداشت', '/ˈaɪndʁʊk/', 'Der Film hinterlässt einen starken Eindruck.', 'فیلم برداشت قوهای بهجای میگذارد.'],
            ['das Werk', 'das', 'die Werke', 'اثر', '/vɛʁk/', 'Dieses Werk ist ungewöhnlich.', 'این اثر غیرمعمول است.'],
            ['die Inszenierung', 'die', 'die Inszenierungen', 'اجرا / کارگردانی', '/ɪnzɛˈniːrʊŋ/', 'Die Inszenierung war mutig.', 'اجرا جسورانه بود.'],
            ['empfehlenswert', '—', '—', 'توصیهشدنی', '/ɛmˈpfeːln̩sveːɐ̯t/', 'Das Buch ist empfehlenswert.', 'خواندن این کتاب توصیه میشود.']
          ]
        },
        p: {
          f: 'در واژگان ارزیابی، تکیه بر هجای اصلی است: beINdru cknd، überzeuGEN، EMPfehlenswert. صدای «ü» در «überzeugen» و «g» در «beeindruckend» نیاز به تمرین دارد.',
          s: [['ü', 'überzeugen', '/yːbɐˈtsɔʏɡn̩/'], ['ei', 'beeindruckend', '/bəˈʔɪndʁʊknt/'], ['g', 'Eindruck', '/ˈaɪndʁʊk/'], ['ch', 'Buch', '/buːx/']],
          st: 'تکیه در «empfehlenswert» بر «emp» و در «überzeugen» بر «zeug» است. پیشوند «be-» و «er-» همیشه بی تکیهاند.',
          it: 'در توصیه نهایی آهنگ نزولی و لحن مطمئن است؛ جملاتی که حاوی انتقاداند معمولاً با مکث کوتاهی قبل از «doch» یا «jedoch» گفته میشوند.',
          l: ['Die Inszenierung überzeugt.', 'Der Schluss ist empfehlenswert.', 'Das Werk hinterlässt einen Eindruck.'],
          m: 'Das Buch überzeugt durch seine klare Sprache, doch der Schluss ist etwas zu kurz geraten.'
        },
        c: {
          s: 'وقتی کتاب یا فیلمی را به دوستان پیشنهاد میکنید، بهتر است علاوه بر نظر کلی، یک دلیل مشخص هم بیاورید. در آلمانی معمولاً با «Ich kann es empfehlen, weil …» یا «Es lohnt sich, weil …» صحبت میشود.',
          d: [
            ['A', 'Ich habe gestern ein Buch über die Stadtgeschichte gelesen.', 'دیروز کتابی درباره تاریخ شهر خواندم.'],
            ['B', 'Und? Loht es sich?', 'و؟ ارزش دارد؟'],
            ['A', 'Ja, die Beschreibungen sind sehr lebendig. Nur die letzten Seiten sind etwas schwach.', 'بله، توصیفها خیلی زندهاند. فقط صفحات آخر کمی ضعیفاند.'],
            ['B', 'Dann kann ich es empfehlen, trotz des schwachen Schlusses.', 'پس میتوانم آن را توصیه کنم، باوجود پایان ضعیفش.'],
            ['A', 'Genau das wollte ich sagen.', 'دقیقاً منظور من همین بود.']
          ],
          r: 'نقشآفرینی: یک کتاب یا فیلم را معرفی کنید. بگویید درباره چیست، کدام بخش آن قانعکننده است و کدام بخش ضعیف است، سپس نتیجه بگیرید.',
          x: [['Es lohnt sich, … zu lesen.', 'خواندن … ارزش دارد.'], ['Es überzeugt durch …', 'این اثر بهخاطر … قانعکننده است.'], ['Ich kann es nur empfehlen.', 'من آن را قطعاً توصیه میکنم.']]
        },
        l: {
          t: 'Über ein Buch gesprochen',
          d: [
            ['Anna', 'Ich habe „Die Stadt der Brücken“ gelesen.', 'کتاب «شهر پلها» را خواندم.'],
            ['Jonas', 'Worum geht es?', 'درباره چیست؟'],
            ['Anna', 'Der Autor beschreibt eine Familie, die vor sechzig Jahren ausgewandert ist.', 'نویسنده خانوادهای را توصیف میکند که شصت سال پیش مهاجرت کرد.'],
            ['Jonas', 'Und die Sprache?', 'و زبان؟'],
            ['Anna', 'Sie überzeugt durch ihre Genauigkeit, aber manche Kapitel sind sehr lang.', 'زبان بهخاطر دقتش قانعکننده است، ولی برخی فصلها خیلی طولانیاند.'],
            ['Jonas', 'Trotzdem klingt es nach einer lesenswerten Rezension.', 'با اینهمه به نظر میرسد ارزش نقد و بررسی را دارد.']
          ],
          q: [
            ['Worum geht es in dem Buch?', ['Um eine ausgewanderte Familie', 'Um eine Reise nach Berlin', 'Um ein Museum'], 0],
            ['Was kritisiert Anna?', ['Manche Kapitel seien sehr lang', 'Die Sprache sei zu einfach', 'Das Buch sei zu kurz'], 0]
          ]
        },
        sp: {
          p: 'یک اثر فرهنگی را در پنج جمله معرفی و ارزیابی کنید: زمینه، محتوا، نقطه قوت، نقطه ضعف و توصیه.',
          m: 'Das Buch „Die Stadt der Brücken“ erschien vor zwei Jahren. Es erzählt von einer Familie im Exil. Besonders gelungen ist die genaue Beobachtung des Alltags. Der Schluss wirkt jedoch etwas eilig. Trotzdem kann ich die Lektüre empfehlen.',
          t: ['Das Buch erzählt von …', 'Es überzeugt durch …', 'Die Lektüre lohnt sich']
        },
        r: {
          t: 'Rezension: Die Stadt der Brücken',
          x: [
            'Der Roman „Die Stadt der Brücken“ ist vor zwei Jahren im Frühling veröffentlicht worden. Er erzählt die Geschichte einer Familie, die in den sechziger Jahren ausgewandert ist und heute in mehreren Ländern lebt. Der Autor verknüpft drei Generationen miteinander und zeigt, wie Erinnerungen weitergegeben werden. Bemerkenswert ist, dass er keine großen Urteile fällt, sondern alltägliche Szenen genau beobachtet. Dadurch entsteht ein dichtes Bild, das den Leser lange begleitet.',
            'Stilistisch überzeugt das Werk vor allem durch seine zurückhaltende Sprache. Sie ist klar, ohne einfach zu sein. Manche Kapitel wirken jedoch etwas gedehnt, und einige Dialoge sind konstruiert. Auch der Schluss hinterlässt einen gemischten Eindruck: Er fasst die Fäden zusammen, lässt aber die letzte Frage unbeantwortet. Wer einen spannenden Krimi erwartet, wird enttäuscht sein. Wer sich für Familiengeschichten und für die Feinheiten des Erinnerns interessiert, findet hier jedoch eine lohnenswerte Lektüre. Die Rezension endet daher mit einer klaren Empfehlung.'
          ],
          k: [['der Roman', 'رمان'], ['verknüpfen', 'پیوند دادن'], ['zurückhaltend', 'محتاطانه / کمحرف'], ['gedehnt', 'کشدار'], ['die Empfehlung', 'توصیه']],
          q: [
            ['Was wird in dem Roman erzählt?', ['Die Geschichte einer ausgewanderten Familie', 'Ein Krimi in Berlin', 'Die Geschichte einer Stadt im Winter'], 0],
            ['Wer wird enttäuscht sein?', ['Wer einen spannenden Krimi erwartet', 'Wer Familiengeschichten mag', 'Wer kurze Kapitel liebt'], 0]
          ],
          a: ['چرا نقد نسبت به کتاب منصفانه است؟', 'زیرا نویسنده نقد هم نقاط قوت (زبان دقیق و مشاهدههای روزمره) و هم نقاط ضعف (کاپیتلهای کشدار و پایان مبهم) را با مثال بیان میکند و در نهایت توصیه خود را مشخص میسازد.']
        },
        w: {
          t: 'جملات نقد را کامل کنید و سپس نقد کوتاهی بنویسید.',
          b: ['Das Buch überzeugt durch seine klare Sprache', ['Das', 'seine', 'Buch', 'klare', 'überzeugt', 'durch', 'Sprache']],
          g: [['Der Autor ___ , die Stadt sei verändert. (behaupten)', 'behauptet', 'نقل قول غیرمستقیم'], ['Der Film ___ durch seine Bilder. (überzeugen)', 'überzeugt', 'ارزیابی مثبت'], ['Die Lektüre ___. (lohnen)', 'lohnt sich', 'توصیه نهایی']],
          m: ['یک نقد کوتاه در پنج جمله بنویسید.', 'Der Film „Licht im November“ kam letztes Jahr in die Kinos. Er erzählt von einer jungen Frau, die in eine fremde Stadt zieht. Die ruhigen Bilder überzeugen durch ihre Genauigkeit. Der Schluss ist allerdings etwas zu kurz geraten. Trotzdem ist der Film empfehlenswert.'],
          c: [
            ['Der Autor behauptet, die Stadt ist verändert.', 'Der Autor behauptet, die Stadt sei verändert.', 'پس از فعل نقل قولی در نقد، Konjunktiv I «sei» به کار میرود.'],
            ['Das Buch überzeugt durch seine klar Sprache.', 'Das Buch überzeugt durch seine klare Sprache.', 'صفت پیش از اسم خنثی «Sprache»؟ «Sprache» مونث است و صفت «klare» میگیرد: «die klare Sprache»، پس از «seine» میشود «seine klare Sprache».'],
            ['Die Rezension lohnt sich lesen.', 'Die Lektüre lohnt sich. / Das Buch lohnt sich zu lesen.', 'فعل «lohnen» با «sich» به کار میرود و ساختار «lohnt sich zu lesen» نیاز به «zu» دارد.']
          ]
        }
      }
    ]
  },
  {
    id: 'gf8',
    num: '8',
    name: 'German File 8',
    cefr: 'C1.1',
    cefrLabel: 'C1 · Entry',
    color: '#2b6f72',
    meta: 'C1 – Advanced',
    rationale: 'این جلد در سطح C1.1 (ورود به C1) جای میگیرد، زیرا زبانآموز با پدیدههایی روبهرو است که از سطح B2 فراتر میروند: سبک اسمی (Nominalstil) و مصدرهای گسترده، Passiv با lassen و جایگزینهایی چون «sich lassen» و «man»، تمایز میان ثبتهای umgangssprachlich، standardsprachlich und fachsprachlich، صناعات بلاغی، ضربالمثلها و اصطلاحات، و واژگان انتزاعی و تخصصی. متون خواندن حدود ۲۰۰ تا ۲۶۰ واژهاند و دارای لایههای معنایی ضمنیاند؛ خواننده باید آنچه بهصراحت نوشته نشده است را دریابد و لحن نویسنده را بسنجد. زبانآموز قادر است متون رسمی و تحلیلی بنویسد، میان شیوههای بیان تمایز قائل شود و در بحثهای انتزاعی با دقت و تمایز شرکت کند.',
    canDo: [
      'میتوانم متون اداری و علمی را با ساختارهای اسمی و مصدری گسترده بخوانم و بازنویسی کنم.',
      'میتوانم بهجای Passiv ساده از «sich lassen»، «man» و «zu + Infinitiv» استفاده کنم.',
      'میتوانم یک کامنت یا متن تحلیلی بنویسم و لحن خود را متناسب با مخاطب انتخاب کنم.',
    ],
    topics: [
      {
        t: 'Nominalstil und erweiterte Infinitive', tf: 'سبک اسمی و مصدرهای گسترده', th: 'Nominal style',
        g: {
          n: 'Nominalstil und erweiterte Infinitive',
          fa: 'سبک اسمی (Nominalstil) ویژه زبان علمی، اداری و روزنامهای است و در آن فعلها به اسم بدل میشوند: «entscheiden» به «die Entscheidung» و «durchführen» به «die Durchführung». بهجای جملات وابسته، ترکیب حرف اضافه و اسم میآید: «aufgrund der Verzögerung» بهجای «weil sich die Arbeit verzögert hat». زنجیرههای اضافه و صفات پیشین از ویژگیهای این سبکاند: «die fristgerechte Einreichung der vollständigen Dokumentation». مصدرهای گسترده با «zu» پس از اسم یا صفت میآیند: «die Absicht, das Projekt abzuschließen» و «in der Lage sein, den Bericht zu prüfen». ساختار «sein + zu + Infinitiv» معنای لزوم یا امکان میدهد: «Die Frist ist zu beachten» یعنی رعایت مهلت لازم است. این سبک متن را فشردهتر و رسمیتر میسازد، ولی بکارگیری بیش از حد آن خواندن را دشوار میکند.',
          f: 'die Durchführung · die Entscheidung · aufgrund + Genitiv · im Hinblick auf + Akkusativ · die Absicht, … zu … · ist zu beachten · hat sich zu entschuldigen',
          e: [['Die fristgerechte Einreichung der Anträge setzt eine vollständige Dokumentation voraus.', 'ارسال بهموقع درخواستها مستلزم مستندسازی کامل است.'], ['Er hat sich für die Verspätung zu entschuldigen.', 'او باید بابت تأخیر عذرخواهی کند.'], ['Die Kommission ist in der Lage, den Bericht selbst zu prüfen.', 'کمیسیون قادر است خود گزارش را بررسی کند.'], ['Im Hinblick auf die Kosten ist die Lösung fragwürdig.', 'از نظر هزینه، این راهحل قابلتردید است.']],
          s: [['Die ___ der Anträge war verspätet. (einreichen)', 'Einreichung'], ['Der Bericht ist noch ___ . (prüfen)', 'zu prüfen'], ['Er hat sich ___ . (entschuldigen)', 'zu entschuldigen']],
          q: ['کدام جمله نمونه سبک اسمی رسمی است؟', ['Weil wir uns verspätet haben, war die Prüfung kurz.', 'Die fristgerechte Einreichung der Anträge setzt eine vollständige Dokumentation voraus.', 'Wir haben die Anträge schnell eingereicht.', 'Es war schwer, die Anträge rechtzeitig zu schicken.'], 1, 'جمله دوم با اسمهای مشتق، زنجیره اضافه و ترکیب حرف اضافهای، الگوی معمول سبک اسمی در نوشتار رسمی است.']
        },
        v: {
          s: 'Nominalisierte Begriffe',
          w: [
            ['die Durchführung', 'die', 'die Durchführungen', 'اجرا / برگزاری', '/ˈduːʁçfyːʁʊŋ/', 'Die Durchführung des Projekts verzögerte sich.', 'اجرای پروژه به تأخیر افتاد.'],
            ['die Umsetzung', 'die', 'die Umsetzungen', 'پیادهسازی', '/ˈʊmzɛtsʊŋ/', 'Die Umsetzung der Pläne begann im Mai.', 'پیادهسازی نقشهها در ماه مه آغاز شد.'],
            ['die Entscheidung', 'die', 'die Entscheidungen', 'تصمیم', '/ɛntˈʃaɪdʊŋ/', 'Die Entscheidung wurde begründet.', 'تصمیم دلیلآوری شد.'],
            ['die Voraussetzung', 'die', 'die Voraussetzungen', 'پیششرط', '/ˈfoːʁaʊszɛtsʊŋ/', 'Gute Kenntnisse sind die wichtigste Voraussetzung.', 'دانش خوب مهمترین پیششرط است.'],
            ['die Anwendung', 'die', 'die Anwendungen', 'کاربرد', '/ˈanvɛndʊŋ/', 'Die Anwendung der Methode ist einfach.', 'کاربرد این روش آسان است.'],
            ['die Auswertung', 'die', 'die Auswertungen', 'ارزیابی / تجزیهوتحلیل', '/ˈaʊsvɛʁtʊŋ/', 'Die Auswertung der Daten dauerte lange.', 'تجزیهوتحلیل دادهها زمان زیادی برد.'],
            ['der Nachweis', 'der', 'die Nachweise', 'مدرک / اثبات', '/ˈnaːxvaɪs/', 'Er lieferte den Nachweis seiner Arbeit.', 'او مدرک کارش را ارائه داد.']
          ]
        },
        p: {
          f: 'اسمهای پایانه «-ung» بی تکیهاند و تکیه بر هجای پیش از آنها قرار میگیرد: EntSCHEDidung، DURCHführung. در ترکیبهای اسمی، تکیه بر جزء نخست است: FRISTgerecht، DOKUMENTation. «zu» در مصدر همواره بی تکیه خوانده میشود.',
          s: [['ung', 'Entscheidung', '/ɛntˈʃaɪdʊŋ/'], ['ung', 'Durchführung', '/ˈduːʁçfyːʁʊŋ/'], ['ei', 'Einreichung', '/ˈaɪnʁaɪçʊŋ/'], ['z', 'zu', '/tsuː/']],
          st: 'در اسمهای مرکب، تکیه بر هجای نخست جزء اول است: FRISTgerechte EINreichung. تنها در واژههای فرانسوی مانند «Dokumentation» تکیه بر هجای آخر است.',
          it: 'جملههای اسمی و رسمی معمولاً با آهنگی یکنواخت و نزولی خوانده میشوند؛ مکث کوتاهی پیش از ترکیب اضافه، فهم زنجیره اسمی را آسانتر میکند.',
          l: ['Die fristgerechte Einreichung', 'Im Hinblick auf die Kosten', 'Die Frist ist zu beachten.'],
          m: 'Die vollständige Auswertung der Daten setzt eine genaue Dokumentation voraus.'
        },
        c: {
          s: 'در مکاتبات اداری و گزارشها، جملههای کوتاه و اسمی رایجاند. بهجای «ما تصمیم گرفتیم» معمولاً نوشته میشود «die Entscheidung wurde getroffen». این شیوه بیان، نویسنده را از صحنه دور و متن را عینیتر میکند.',
          d: [
            ['A', 'Wie lautet die offizielle Mitteilung?', 'اعلامیه رسمی چگونه است؟'],
            ['B', 'Die Genehmigung des Antrags erfolgte am Montag.', 'تأیید درخواست دوشنبه صورت گرفت.'],
            ['A', 'Und die Begründung?', 'و دلیلش؟'],
            ['B', 'Sie ist der beigefügten Dokumentation zu entnehmen.', 'دلیل را میتوان از مستندات پیوست مشاهده کرد.'],
            ['A', 'Gut, dann können wir die Umsetzung einleiten.', 'خب، پس میتوانیم اجرا را آغاز کنیم.']
          ],
          r: 'نقشآفرینی: یک جمله محاورهای را به سبک اسمی رسمی تبدیل کنید. سپس بگویید چه اطلاعاتی در این تبدیل حذف یا پنهان شده است.',
          x: [['Die Entscheidung wurde getroffen.', 'تصمیم اتخاذ شد.'], ['Aufgrund der Verzögerung …', 'بهعلت تأخیر …'], ['Die Frist ist zu beachten.', 'رعایت مهلت لازم است.']]
        },
        l: {
          t: 'Eine Besprechung im Amt',
          d: [
            ['Leiterin', 'Die Durchführung des Projekts war mit erheblichen Verzögerungen verbunden.', 'اجرای پروژه با تأخیرهای قابلتوجهی همراه بود.'],
            ['Mitarbeiter', 'Lag die Ursache in der unvollständigen Dokumentation?', 'آیا علت، ناقص بودن مستندات بود؟'],
            ['Leiterin', 'Ja. Die fristgerechte Einreichung der Unterlagen war nicht sichergestellt.', 'بله. ارسال بهموقع مدارک تضمین نشده بود.'],
            ['Mitarbeiter', 'Dann ist eine Überprüfung der Abläufe erforderlich.', 'پس بررسی روندها ضروری است.'],
            ['Leiterin', 'Genau. Wir werden die Auswertung bis Ende des Monats vorlegen.', 'دقیقاً. ما ارزیابی را تا پایان ماه ارائه میدهیم.'],
            ['Mitarbeiter', 'Und die Verantwortlichkeiten?', 'و مسئولیتها؟']
          ],
          q: [
            ['Was war mit der Durchführung verbunden?', ['Erhebliche Verzögerungen', 'Ein neues Budget', 'Eine gute Bewertung'], 0],
            ['Was wird bis Ende des Monats vorgelegt?', ['Die Auswertung', 'Der Antrag', 'Die Genehmigung'], 0]
          ]
        },
        sp: {
          p: 'دو جمله محاورهای را به سبک اسمی رسمی بازنویسی کنید و بگویید کدام شیوه برای یک گزارش اداری مناسبتر است.',
          m: 'Wir haben die Daten geprüft. → Die Auswertung der Daten wurde durchgeführt. Meiner Ansicht nach wirkt die zweite Version sachlicher, aber auch schwerer.',
          t: ['die Auswertung …', 'aufgrund + Genitiv', 'ist zu + Infinitiv']
        },
        r: {
          t: 'Verwaltung in Nominalsprache',
          x: [
            'متون اداری آلمانی بهدلیل تمایل به عینیت و فشردگی، از سبک اسمی فراوان بهره میگیرند. در یک نامه رسمی میخوانیم: «Die Beantragung der Genehmigung setzt die vollständige Einreichung der Unterlagen voraus.» این جمله معادل آن است که بگوییم: «Wer eine Genehmigung beantragen will, muss alle Unterlagen vollständig einreichen.» نسخه نخست کوتاهتر، رسمیتر و کمشخصتر است. چنین ترجیحی ریشه در سنت اداری دارد: تصمیم باید بهعنوان یک واقعیت ارائه شود، نه بهعنوان عمل یک فرد.',
            'Allerdings hat diese Sparsamkeit ihren Preis. Eine Kette wie «die fristgerechte Einreichung der vollständigen Dokumentation der beantragenden Institution» ist zwar präzise, aber für Leser ohne Erfahrung schwer zu verstehen. Deshalb empfehlen viele Stellen heute, lange Nominalketten aufzulösen und wieder zu Verben zurückzukehren. Ein guter Verwaltungstext verbindet beide Möglichkeiten: Er nutzt die Kürze der Nominalform, wo sie Klarheit schafft, und greift zum Verb, wo er eine Handlung verständlich machen will. Wer diese Balance beherrscht, schreibt nicht nur korrekt, sondern auch leserfreundlich.'
          ],
          k: [['die Genehmigung', 'مجوز / تأیید'], ['die Beantragung', 'درخواست کردن'], ['die Institution', 'نهاد'], ['die Kürze', 'کوتاهی / فشردگی'], ['die Balance', 'تعادل']],
          q: [
            ['Was bedeutet die Nominalform im ersten Absatz?', ['Dass man alle Unterlagen vollständig einreichen muss', 'Dass man keine Genehmigung braucht', 'Dass die Frist kurz ist'], 0],
            ['Was empfehlen viele Stellen heute?', ['Lange Nominalketten aufzulösen', 'Nur noch Verben zu verwenden', 'Alle Texte zu kürzen'], 0]
          ],
          a: ['چرا سبک اسمی در متون اداری محبوب است؟', 'زیرا اقدامها را عینی و فشرده نشان میدهد و از ذکر فاعل مشخص پرهیز میکند. با اینحال، زیادهروی در آن، فهم متن را برای خواننده عادی دشوار میسازد.']
        },
        w: {
          t: 'جملات فعلیرا به سبک اسمی تبدیل کنید و سپس یک بند اداری بنویسید.',
          b: ['Die Auswertung der Daten wurde durchgeführt', ['Die', 'der', 'wurde', 'Auswertung', 'Daten', 'durchgeführt']],
          g: [['Die ___ des Antrags war verspätet. (einreichen)', 'Einreichung', 'اسم مشتق از فعل'], ['Die Frist ist ___ . (beachten)', 'zu beachten', 'لزوم با «zu»'], ['Er hat sich ___ . (entschuldigen)', 'zu entschuldigen', 'ساختار با «haben»']],
          m: ['یک بند کوتاه اداری بنویسید.', 'Die vollständige Auswertung der Daten wurde im Juni abgeschlossen. Aufgrund der Verzögerung ist eine erneute Prüfung erforderlich. Die fristgerechte Einreichung des Berichts ist zu beachten. Die Verantwortlichen haben sich für die Verspätung zu entschuldigen.'],
          c: [
            ['Wir haben die Entscheidung getroffen.', 'Die Entscheidung wurde getroffen.', 'در سبک اسمی رسمی، فاعل حذف و Passiv با «werden» به کار میرود.'],
            ['Aufgrund der Verzögerung wegen Daten.', 'Aufgrund der Verzögerung bei den Daten.', 'پس از «aufgrund» تنها Genitiv میآید؛ «wegen» حرف اضافه دیگری است و نمیتواند با «aufgrund» ترکیب شود.'],
            ['Die Frist ist beachten.', 'Die Frist ist zu beachten.', 'پس از «sein» در معنای لزوم، فعل با «zu + Infinitiv» میآید.']
          ]
        }
      },
      {
        t: 'Das lassen-Passiv und Passivalternativen', tf: 'Passiv با lassen و جایگزینهای آن', th: 'Passive alternatives',
        g: {
          n: 'Passiv mit lassen, sich lassen und man',
          fa: 'ساختار «lassen + Infinitiv» با فاعل تحت تأثیر، معنای Passiv میدهد: «Das lässt sich leicht erklären» یعنی این بهسادگی قابل توضیح است. «sich lassen» معمولاً با فعلهایی چون erklären، beheben، lesen und öffnen میآید و امکان را بیان میکند: «Die Tür ließ sich nicht öffnen». «Er lässt sich nicht überzeugen» یعنی او قانع نمیشود. «man» جایگزین رایج دیگری است: «Man hat den Fehler bemerkt» در Passiv میشود «Der Fehler wurde bemerkt». ساختار «sich + Verb» مانند «Das Buch verkauft sich gut» و «ist + zu + Infinitiv» مانند «Das ist zu beachten» از جایگزینهای دیگریاند. این الگوها عامل کار را پنهان میسازند و متن را طبیعیتر و کلیتر میکنند.',
          f: 'Das lässt sich erklären · Er lässt sich nicht überzeugen · Man hat es bemerkt → Es wurde bemerkt · Das Buch verkauft sich gut · Das ist zu beachten',
          e: [['Der Fehler lässt sich leicht beheben.', 'این اشتباه بهسادگی قابل برطرف شدن است.'], ['Er ließ sich trotz aller Argumente nicht überzeugen.', 'او باوجود تمام دلیلها قانع نشد.'], ['Man hat die Unterlagen längst geprüft.', 'مدارک مدتهاست بررسی شدهاند.'], ['Diese Regel ist besonders zu beachten.', 'رعایت این قاعده بهویژه لازم است.']],
          s: [['Das Problem ___ sich easily?', 'lässt'], ['DerFehler wurde von einem Kunden ___. (bemerken)', 'bemerkt'], ['Die Regel ist ___ . (beachten)', 'zu beachten']],
          q: ['کدام جمله معنای Passiv دارد؟', ['Er öffnet die Tür.', 'Die Tür lässt sich nicht öffnen.', 'Er will die Tür öffnen.', 'Die Tur ist offen.'], 1, '«lässt sich … öffnen» بیانگر امکان انجام شدن کار است و معنایی Passiv دارد، بدون آنکه عامل مشخصی ذکر شود.']
        },
        v: {
          s: 'Passiv und Modalität',
          w: [
            ['sich erklären', '—', '—', 'توضیحپذیر بودن', '/zaɪç ɛʁˈklɛːʁn̩/', 'Das lässt sich leicht erklären.', 'این بهسادگی قابل توضیح است.'],
            ['sich beheben', '—', '—', 'برطرف شدن', '/zaɪç bəˈheːbn̩/', 'Der Mangel ließ sich schnell beheben.', 'نقص بهسرعت برطرف شد.'],
            ['sich rechtfertigen', '—', '—', 'توجیهپذیر بودن', '/zaɪç ˈʁɛçtʃɛʁtɪɡn̩/', 'Sein Verhalten lässt sich kaum rechtfertigen.', 'رفتار او بهسختی قابل توجیه است.'],
            ['zugänglich', '—', '—', 'قابل دسترس', '/ˈtsuːɡɛŋlɪç/', 'Die Dateien sind nur intern zugänglich.', 'فایلها فقط در داخل سازمان قابل دسترساند.'],
            ['erforderlich', '—', '—', 'لازم / ضروری', '/ɛʁˈfɔʁdɐlɪç/', 'Eine erneute Prüfung ist erforderlich.', 'بررسی مجدد لازم است.'],
            ['durchführbar', '—', '—', 'قابل اجرا', '/ˈduʁçfyːɐ̯baːɐ̯/', 'Der Plan ist technisch durchführbar.', 'این نقشه از نظر فنی قابل اجراست.'],
            ['die Umstellung', 'die', 'die Umstellungen', 'تغییر سیستم', '/ˈʊmʃtɛlʊŋ/', 'Die Umstellung wurde ohne Probleme vorgenommen.', 'تغییر سیستم بدون مشکل انجام شد.']
          ]
        },
        p: {
          f: 'در «lässt sich»، «sich» بی تکیه و معمولاً کوتاه خوانده میشود: LÄSST sich ERklären. صدای «ä» در «lässt» شبیه «ئه» و صدای «ch» در «sich» نرم است. «sp» در «sparen» و «st» در «Stunde» در آغاز کلمه «شت» و «اسپ» خوانده میشوند.',
          s: [['ä', 'lässt', '/lɛst/'], ['ch', 'sich', '/zɪç/'], ['st', 'Stunde', '/ˈʃtʊndə/'], ['g', 'beheben', '/bəˈheːbn̩/']],
          st: 'تکیه بر فعل ریشه است: LÄSST sich ERklären، BEMERKT werden. «sich» و «werden» بی تکیهاند.',
          it: 'در جملاتی که امکان یا لزوم را میرسانند، آهنگ نزولی است و بر فعل ریشه تأکید بیشتری میشود.',
          l: ['Das lässt sich leicht erklären.', 'Der Fehler wurde bemerkt.', 'Die Regel ist zu beachten.'],
          m: 'Der Mangel lässt sich beheben, doch die Ursache muss zuerst geklärt werden.'
        },
        c: {
          s: 'وقتی مشکلی فنی را توضیح میدهید، مهم است که بگویید آیا قابل حل هست یا نه. آلمانیها معمولاً میگویند «Das lässt sich beheben» یا «Das ist nicht ohne Weiteres möglich» تا بدون ذکر نام کسی، وضعیت را توصیف کنند.',
          d: [
            ['A', 'Das Gerät reagiert nicht mehr. Was ist passiert?', 'دستگاه دیگر واکنش نشان نمیدهد. چه اتفاقی افتاد؟'],
            ['B', 'Der Fehler lässt sich wahrscheinlich beheben.', 'احتمالاً اشتباه قابل برطرف شدن است.'],
            ['A', 'Wurde schon jemand informiert?', 'کسی قبلاً مطلع شده؟'],
            ['B', 'Ja, man hat die Technikerverteilung angerufen.', 'بله، با واحد فنی تماس گرفتهاند.'],
            ['A', 'Dann ist nur noch Geduld erforderlich.', 'پس فقط صبر لازم است.']
          ],
          r: 'نقشآفرینی: سه مشکل فنی را توصیف کنید و بگویید کدامیک قابل حل است و کدامیک نیاز به بررسی بیشتر دارد. از «sich lassen» و «man» استفاده کنید.',
          x: [['Das lässt sich erklären.', 'این قابل توضیح است.'], ['Man hat es schon bemerkt.', 'کسی قبلاً آن را متوجه شده است.'], ['Das ist erforderlich.', 'این لازم است.']]
        },
        l: {
          t: 'Eine Störung im Büro',
          d: [
            ['Anna', 'Der Drucker lässt sich seit heute Morgen nicht mehr anschalten.', 'چاپگر از صبح امروز دیگر روشن نمیشود.'],
            ['Techniker', 'Wurde das Kabel schon geprüft?', 'کابل بررسی شده؟'],
            ['Anna', 'Ja, man hat alles kontrolliert.', 'بله، همه چیز را بررسی کردهاند.'],
            ['Techniker', 'Dann lässt sich das Problem wahrscheinlich durch einen Neustart beheben.', 'پس احتمالاً مشکل با راهاندازی مجدد قابل حل است.'],
            ['Anna', 'Gut. Und die alten Dateien?', 'خب. و فایلهای قدیمی؟'],
            ['Techniker', 'Sie sind weiterhin zugänglich, keine Sorge.', 'آنها همچنان قابل دسترساند، نگران نباشید.']
          ],
          q: [
            ['Seit wann funktioniert der Drucker nicht?', ['Seit heute Morgen', 'Seit gestern Abend', 'Seit einer Woche'], 0],
            ['Was schlägt der Techniker vor?', ['Einen Neustart', 'Ein neues Gerät', 'Ein neues Kabel'], 0]
          ]
        },
        sp: {
          p: 'یک مشکل روزمره را بدون ذکر نام افراد توصیف کنید و بگویيد چه راهحلی ممکن است.',
          m: 'Der Fehler lässt sich erklären: Man hat die Einstellung nicht gespeichert. Er lässt sich beheben, indem man die Datei erneut öffnet und die Einstellung kontrolliert.',
          t: ['lässt sich …', 'man hat …', 'ist zu …']
        },
        r: {
          t: 'Wie man Probleme beschreibt',
          x: [
            'In technischen Berichten wird selten gesagt, wer einen Fehler verursacht hat. Stattdessen heißt es: „Die Ursache lässt sich nicht eindeutig feststellen.“ Diese Form ist bewusst gewählt. Sie lenkt die Aufmerksamkeit auf das Problem, nicht auf eine Person. Ebenso häufig ist die Konstruktion mit „man“: „Man hat die Meldung erst am Nachmittag erhalten.“ Der Leser versteht, dass jemand die Meldung bekommen hat, aber die Identität bleibt unwichtig. In vielen Fällen wirkt das sachlicher als ein Passiv mit „werden“, weil die Handlung weniger schwerfällig klingt.',
            'Natürlich hat diese Zurückhaltung auch Grenzen. Wenn Verantwortlichkeiten geklärt werden müssen, ist ein undeutliches „man“ nicht ausreichend. Ein guter Bericht unterscheidet deshalb zwischen der technischen Beschreibung und der Festlegung von Zuständigkeiten. Im ersten Teil genügt „Das lässt sich beheben“; im zweiten Teil sollte klar stehen, wer welche Aufgabe übernimmt. Wer beide Ebenen sauber trennt, vermeidet Missverständnisse und wirkt zugleich professionell. Genau diese Fähigkeit unterscheidet einen erfahrenen Berichterstatter von einem Anfänger.',
          ],
          k: [['die Ursache', 'علت'], ['feststellen', 'تشخیص دادن / تعیین کردن'], ['die Meldung', 'پیام / اطلاعیه'], ['die Verantwortlichkeit', 'مسئولیت'], ['schwerfällig', 'سنگین / دستوپاگیر']],
          q: [
            ['Warum wird im Bericht selten eine Person genannt?', ['Weil die Aufmerksamkeit auf dem Problem liegt', 'Weil niemand gearbeitet hat', 'Weil die Technik unmöglich ist'], 0],
            ['Wann reicht ein undeutliches „man“ nicht aus?', ['Wenn Verantwortlichkeiten geklärt werden müssen', 'Wenn man einen Fehler beschreibt', 'Wenn eine Meldung eintrifft'], 0]
          ],
          a: ['چرا «man» گاهی طبیعیتر از Passiv با «werden» است؟', 'زیرا جمله کوتاهتر و روانتر است و شنونده را درگیر میکند، بدون آنکه فاعل مشخصی را برجسته سازد. بااینحال، در مواردی که مسئولیت مهم است، باید فاعل روشن بیان شود.'],
        },
        w: {
          t: 'جملات را بازنویسی کنید و سپس پاسخ رسمی کوتاهی بنویسید.',
          b: ['Der Fehler lässt sich beheben', ['Der', 'sich', 'Fehler', 'lässt', 'beheben']],
          g: [['Das Problem ___ sich lösen.', 'lässt', 'ساختار امکان'], ['Der Fehler ___ bemerkt.', 'wurde', 'Passiv ساده'], ['Die Anleitung ist ___. (lesen)', 'zu lesen', 'لزوم با «zu»']],
          m: ['یک پاسخ کوتاه رسمی درباره یک مشکل بنویسید.', 'Sehr geehrte Damen und Herren,\nder gemeldete Fehler lässt sich nach unserer Prüfung beheben. Man hat die Ursache in einer falschen Einstellung gefunden. Die Anleitung ist zu beachten, bevor das Gerät erneut gestartet wird. Weitere Fragen beantworten wir gerne.\nMit freundlichen Grüßen'],
          c: [
            ['Das lässt sich erklären von den Technikern.', 'Das lässt sich erklären.', 'در ساختار «sich lassen» عامل ذکر نمیشود؛ «von den Technikern» اضافه است.'],
            ['Man hat den Fehler wurde bemerkt.', 'Der Fehler wurde bemerkt. / Man hat den Fehler bemerkt.', 'نمیتوان «man» و Passiv با «werden» را در یک جمله ترکیب کرد؛ باید یکی را انتخاب نمود.'],
            ['Die Anleitung ist lesen.', 'Die Anleitung ist zu lesen.', 'پس از «ist» در معنای لزوم، مصدر حتماً با «zu» میآید.']
          ]
        }
      },
      {
        t: 'Stil und Register: umgangssprachlich bis fachsprachlich', tf: 'سبک و ثبت: از محاوره تا تخصصی', th: 'Style & register',
        g: {
          n: 'Sprachregister und stilistische Mittel',
          fa: 'تمایز سه ثبت زبانی در سطح C1 ضروری است: umgangssprachlich (محاورهای، نزدیک به گفتار روزمره)، standardsprachlich (معیار، مناسب نوشتار رسمی و آموزش) und fachsprachlich (تخصصی، با اصطلاحات حرفهای). همان منظور را میتوان چنین بیان کرد: «Ich hab keine Ahnung» / «Ich weiß es nicht» / «Es liegen keine Erkenntnisse vor». صناعات بلاغی نیاز به تشخیص دارند: Metapher (استعاره)، Metonymie (مجاز)، Ironie (طنز)، Hyperbel (اغراق)، Litotes (کمگویی تأکیدی)، Parallelismus (موازات) und Anapher (تکرار آغازین). انتخاب ثبت بستگی به مخاطب، رسانه و هدف دارد. آمیختن ناخواسته ثبتها، متن را ناهمگن میسازد؛ مثلاً نباید در یک مقاله علمی ناگهان از عبارت محاورهای «keine Ahnung» استفاده کرد.',
          f: 'umgangssprachlich · standardsprachlich · fachsprachlich · Metapher · Ironie · Litotes · Parallelismus · Anapher',
          e: [['Umgangssprachlich: „Das ist mir völlig egal.“', 'محاورهای: «برای من کاملاً مهم نیست.»'], ['Standardsprachlich: „Das ist mir gleichgültig.“', 'معیار: «برای من تفاوتی ندارد.»'], ['Fachsprachlich: „Die Variable bleibt unberücksichtigt.“', 'تخصصی: «متغیر در نظر گرفته نشده است.»'], ['Die Anapher „Wir wollen … wir hören … wir handeln …“ verstärkt den Appell.', 'تکرار آغازین «ما میخواهیم … ما میشنویم … ما عمل میکنیم …» پیام را تقویت میکند.']],
          s: [['„Ich hab keine Ahnung“ ist ___.', 'umgangssprachlich'], ['„Es liegen keine Daten vor“ ist ___.', 'fachsprachlich'], ['„Die Zeit ist ein Dieb“ ist eine ___.', 'Metapher']],
          q: ['کدام جمله دارای ثبت standardsprachlich است؟', ['Ich hab das schon gewusst.', 'Ich habe es bereits gewusst.', 'Keine Ahnung, ehrlich.', 'Das war total klar.'], 1, '«Ich habe es bereits gewusst» شکل معیار و کامل است، در حالی که گزینههای دیگر محاورهایاند.']
        },
        v: {
          s: 'Stilbegriffe',
          w: [
            ['das Register', 'das', 'die Register', 'ثبت / شیوه زبان', '/ʁɛˈɡɪstɐ/', 'Das Register muss zum Text passen.', 'ثبت زبان باید با متن هماهنگ باشد.'],
            ['die Metapher', 'die', 'die Metaphern', 'استعاره', '/meˈtaːfɐ/', 'Die Metapher „Zeit ist Geld“ ist geläufig.', 'استعاره «زمان پول است» رایج است.'],
            ['die Metonymie', 'die', 'die Metonymien', 'مجاز', '/metoˈniːmiə/', '„Die Feder schreibt“ ist eine Metonymie.', '«قلم مینویسد» نمونهای از مجاز است.'],
            ['die Ironie', 'die', 'die Ironien', 'طنز', '/iˈʁoːniə/', 'Seine Ironie war schwer zu verstehen.', 'طنز او بهسختی قابل فهم بود.'],
            ['die Hyperbel', 'die', 'die Hyperbeln', 'اغراق', '/hyˈpɛʁbl̩/', '„Ich warte schon eine Ewigkeit“ ist eine Hyperbel.', '«من مدتهاست منتظرم» یک اغراق است.'],
            ['die Litotes', 'die', 'die Litotes', 'کمگویی تأکیدی', '/liˈtoːtɛs/', '„Nicht schlecht“ ist eine Litotes.', '«بد نیست» نمونهای از کمگویی تأکیدی است.'],
            ['der Parallelismus', 'der', 'die Parallelismen', 'موازات', '/paʁaleˈlɪsmʊs/', 'Der Parallelismus macht den Text rhythmisch.', 'موازات، متن را موزون میکند.'],
            ['die Anapher', 'die', 'die Anaphern', 'تکرار آغازین', '/ˈanafɐ/', 'Die Anapher betont den gemeinsamen Anfang.', 'تکرار آغازین بر آغاز مشترک تأکید میکند.']
          ]
        },
        p: {
          f: 'واژههای مربوط به سبک از تلفظ دشواری برخورداند: «Metapher» با «ph» به شکل «ف»، «Hyperbel» با «y» و «Ironie» با تکیه بر هجای سوم. «ch» در «Ich» نرم و «g» در «geläufig» به شکل «گ» است.',
          s: [['ph', 'Metapher', '/meˈtaːfɐ/'], ['y', 'Hyperbel', '/hyˈpɛʁbl̩/'], ['ie', 'Ironie', '/iˈʁoːniə/'], ['g', 'geläufig', '/ɡəˈlɔʏfɪç/']],
          st: 'تکیه بر «MeTApher»، «HyperBEL» و «IroNIE» است. واژههای فرانسوی و یونانی الاصل الگوی تکیه متفاوتی دارند و باید جداگانه حفظ شوند.',
          it: 'متنهای با ثبت رسمی با آهنگ آرامتر و مکثهای منظمتر خوانده میشوند؛ صناعات بلاغی معمولاً با کمی تأکید بر واژه کلیدی همراهاند.',
          l: ['Standardsprachlich formulieren', 'Eine Metapher verwenden', 'Der Parallelismus'],
          m: 'Umgangssprachlich sagt man „Das geht nicht“; fachsprachlich heißt es „Die Umsetzung ist nicht durchführbar“.'
        },
        c: {
          s: 'در مصاحبه شغلی یا نامه رسمی، نباید همان عباراتی را به کار ببرید که در گفتوگو با دوستان میگویید. تمرین خوب آن است که یک جمله محاورهای را به ثبت معیار و سپس به ثبت تخصصی تبدیل کنید.',
          d: [
            ['A', 'Erzählen Sie bitte von Ihrer Arbeit.', 'لطفاً درباره کارتان بگویید.'],
            ['B', 'Na ja, ich hab halt viel gemacht.', 'خب، من خیلی کار کردم.'],
            ['A', 'Können Sie das bitte etwas förmlicher sagen?', 'میتوانید کمی رسمیتر بگویید؟'],
            ['B', 'Ich habe umfangreiche Aufgaben übernommen und diese fristgerecht abgeschlossen.', 'من وظایف گستردهای را بر عهده گرفتم و آنها را بهموقع به اتمام رساندم.'],
            ['A', 'Sehr gut. Und im Fachjargon?', 'بسیار خب. و در زبان تخصصی؟']
          ],
          r: 'نقشآفرینی: پنج جمله محاورهای را به ثبت معیار تبدیل کنید و بگویید در کدام موقعیتها از ثبت تخصصی استفاده میشود.',
          x: [['Ich weiß es nicht.', 'من نمیدانم.'], ['Es liegen keine Erkenntnisse vor.', 'هیچ یافتهای در دسترس نیست.'], ['Das ist mir egal.', 'برای من تفاوتی ندارد.']]
        },
        l: {
          t: 'Ein Vorstellungsgespräch',
          d: [
            ['Personalleiterin', 'Wie beschreiben Sie Ihre Arbeitsweise?', 'شیوه کار خود را چگونه توصیف میکنید؟'],
            ['Bewerberin', 'Ich bin schnell und mache alles gut.', 'من سریع هستم و همه چیز را خوب انجام میدهم.'],
            ['Personalleiterin', 'Das ist sehr umgangssprachlich. Versuchen Sie es konkreter.', 'این خیلی محاورهای است. سعی کنید دقیقتر بگویید.'],
            ['Bewerberin', 'Ich arbeite strukturiert und kontrolliere Ergebnisse frühzeitig.', 'من ساختارمند کار میکنم و نتایج را زود بررسی میکنم.'],
            ['Personalleiterin', 'Gut. Und wie reagieren Sie auf Kritik?', 'خب. و چگونه به انتقاد واکنش نشان میدهید؟'],
            ['Bewerberin', 'Ich sehe sie als Chance, meine Methoden zu überprüfen.', 'من آن را فرصتی برای بررسی روشهایم میبینم.']
          ],
          q: [
            ['Was kritisiert die Personalleiterin?', ['Die Antwort sei zu umgangssprachlich', 'Die Antwort sei zu lang', 'Die Bewerberin habe keine Erfahrung'], 0],
            ['Wie reagiert die Bewerberin auf Kritik?', ['Als Chance zur Überprüfung', 'Mit Ironie', 'Mit einer Hyperbel'], 0]
          ]
        },
        sp: {
          p: 'یک پاراگراف کوتاه محاورهای را به ثبت معیار بازنویسی کنید و بگویید کدام صناعات بلاغی در آن به کار رفته است.',
          m: 'Umgangssprachlich: „Ich hab total viel gelesen und das war echt cool.“ Standardsprachlich: „Ich habe umfangreiche Literatur gelesen und empfand sie als sehr anregend.“ Die erste Version nutzt eine Hyperbel, die zweite ist sachlich.',
          t: ['umgangssprachlich', 'standardsprachlich', 'fachsprachlich']
        },
        r: {
          t: 'Zwei Versionen desselben Gedankens',
          x: [
            'Betrachten wir zwei Sätze über dieselbe Situation. Version A lautet: „Der Chef war echt sauer, weil nichts geklappt hat.“ Version B lautet: „Die Leitung reagierte unzufrieden, da die geplanten Maßnahmen nicht greifen.“ Beide Sätze enthalten dieselbe Information, aber sie unterscheiden sich deutlich im Register. Version A gehört zur Alltagssprache; sie ist lebendig und unmittelbar. Version B gehört zur Standardsprache; sie eignet sich für ein Protokoll oder eine E-Mail an mehrere Abteilungen.',
            'Ein dritter, fachsprachlicher Satz wäre: „Die Nichtumsetzung der Maßnahmen führte zu einer kritischen Bewertung durch die Leitung.“ Er klingt distanziert und verwendet ein nominalisiertes Verb. Keine Version ist grundsätzlich falsch; entscheidend ist die Passung zur Situation. Ein Brief an einen Freund wirkt mit Version B steif, ein Gutachten mit Version A unprofessionell. Wer die Unterschiede kennt, kann bewusst wählen. Genau darin besteht sprachliche Sicherheit auf dem Niveau C1: nicht nur richtige Sätze zu bilden, sondern den passenden Ton zu treffen.',
          ],
          k: [['die Leitung', 'مدیریت'], ['greifen', 'اثرگذار بودن'], ['das Protokoll', 'صورتجلسه'], ['die Passung', 'تناسب / هماهنگی'], ['distanziert', 'فاصلهگیرانه']],
          q: [
            ['Welche Version passt zu einem Protokoll?', ['Version B', 'Version A', 'Die fachsprachliche Version mit Hyperbel'], 0],
            ['Woran erkennt man die Sicherheit auf C1-Niveau?', ['Am bewussten Wählen des Tons', 'An möglichst langen Sätzen', 'An vielen Fremdwörtern'], 0]
          ],
          a: ['چرا هیچکدام از نسخهها بهطور مطلق نادرست نیست؟', 'زیرا درستی تنها به دستور زبان مربوط نمیشود، بلکه به تناسب متن با موقعیت و مخاطب بستگی دارد.'],
        },
        w: {
          t: 'جملات محاورهای را به ثبت معیار تبدیل کنید و سپس نامه کوتاهی بنویسید.',
          b: ['Ich habe die Unterlagen fristgerecht eingereicht', ['Ich', 'die', 'fristgerecht', 'habe', 'Unterlagen', 'eingereicht']],
          g: [['„Ich hab keine Ahnung“ → „Ich ___ es nicht.“', 'weiß', 'تبدیل به ثبت معیار'], ['„Das geht nicht“ → „Das ist nicht ___.“', 'durchführbar', 'تبدیل به ثبت تخصصی'], ['„Echt cool“ → „Sehr ___“.', 'anregend', 'حذف اغراق']],
          m: ['یک نامه کوتاه رسمی بنویسید.', 'Sehr geehrte Frau Kollegin,\nich habe die Unterlagen fristgerecht eingereicht. Leider liegen noch keine Rückmeldungen vor. Ich wäre Ihnen dankbar, wenn Sie den Stand der Prüfung kurz mitteilen könnten.\nMit freundlichen Grüßen'],
          c: [
            ['Ich hab die Daten schon gecheckt.', 'Ich habe die Daten bereits geprüft.', '«gecheckt» محاورهای است؛ در ثبت معیار از «geprüft» استفاده میشود.'],
            ['Das ist mir völlig egal.', 'Das ist mir gleichgültig.', '«egal» محاورهای است و در نوشتار رسمی «gleichgültig» مناسبتر است.'],
            ['Ich warte eine Ewigkeit.', 'Ich warte schon sehr lange.', '«eine Ewigkeit» اغراق محاورهای است؛ در متن رسمی باید آن را به بیان دقیق تبدیل کرد.']
          ]
        }
      },
      {
        t: 'Philosophie und abstraktes Denken', tf: 'فلسفه و اندیشه انتزاعی', th: 'Abstract thinking',
        g: {
          n: 'Begriffe und Strukturen abstrakten Denkens',
          fa: 'برای بحث درباره مفاهیم انتزاعی به واژگان دقیقی نیاز است: die Prämisse (پیشفرض)، die Kausalität (علیت)، die Evidenz (شاهد)، das Phänomen (پدیده)، die Widersprüchlichkeit (تناقض) und die Folgerung (نتیجهگیری). فعلهای کلیدی عبارتاند از implizieren (بهطور ضمنی مستلزم بودن)، relativieren (نسبی کردن)، substantiieren (اسناد دادن / ملموس کردن) und voraussetzen (پیشفرض گرفتن). ساختارهای رایج: «Sofern man diese Prämisse annimmt, folgt daraus, dass …» و «Daraus lässt sich ableiten, dass …». در سطح C1 مهم است که بین آنچه ثابت شده، آنچه محتمل است و آنچه فقط فرض شده تمایز قائل شویم. جملههایی مانند «Dies ist zwar plausibel, jedoch nicht zwingend» نشاندهنده همین دقتاند.',
          f: 'die Prämisse · die Kausalität · implizieren · relativieren · voraussetzen · Sofern man … annimmt, folgt daraus, dass … · Dies ist plausibel, jedoch nicht zwingend',
          e: [['Seine Argumentation setzt eine Prämisse voraus, die nicht belegt ist.', 'استدلال او پیشفرضی را در نظر میگیرد که اثبات نشده است.'], ['Die Kausalität zwischen den beiden Ereignissen ist umstritten.', 'علیت میان دو رویداد محل اختلاف است.'], ['Sofern man dies annimmt, folgt daraus eine andere Bewertung.', 'با فرض پذیرش این مطلب، نتیجهگیری دیگری بهدست میآید.'], ['Der Befund ist plausibel, aber nicht zwingend.', 'یافته قابلقبول است، ولی قطعی نیست.']],
          s: [['Seine These ___ eine klare Prämisse. (voraussetzen)', 'setzt voraus'], ['Daraus lässt sich die ___ ableiten. (folgern)', 'Folgerung'], ['Der Zusammenhang ist ___, nicht bewiesen. (plausibel)', 'plausibel']],
          q: ['کدام فعل به معنای «بهطور ضمنی مستلزم بودن» است؟', ['implizieren', 'verzieren', 'kippen', 'packen'], 0, '«implizieren» بیان میکند که یک گفته بهطور ضمنی چیز دیگری را مستلزم است، حتی اگر صریحاً ننوشته شده باشد.']
        },
        v: {
          s: 'Begriffe der Philosophie',
          w: [
            ['die Prämisse', 'die', 'die Prämissen', 'پیشفرض', '/ˈpʁɛmɪsə/', 'Die Prämisse muss zuerst geklärt werden.', 'پیشفرض باید نخست روشن شود.'],
            ['die Kausalität', 'die', 'die Kausalitäten', 'علیت / رابطه علتی', '/kauzaˈliːtɛːt/', 'Die Kausalität ist hier nicht bewiesen.', 'علیت در اینجا اثبات نشده است.'],
            ['die Widersprüchlichkeit', 'die', 'die Widersprüchlichkeiten', 'تناقض', '/viːdɐˈʃpʁʏçlɪçkaɪt/', 'Die Widersprüchlichkeit fiel sofort auf.', 'تناقض بلافاصله به چشم آمد.'],
            ['das Phänomen', 'das', 'die Phänomene', 'پدیده', '/fenoˈmeːn/', 'Dieses Phänomen ist schwer zu erklären.', 'این پدیده بهسختی قابل توضیح است.'],
            ['die Evidenz', 'die', 'die Evidenzen', 'شاهد / قرینه', '/eviˈdɛnts/', 'Es gibt keine eindeutige Evidenz dafür.', 'برای آن شاهد روشنی وجود ندارد.'],
            ['implizieren', '—', '—', 'بهطور ضمنی مستلزم بودن', '/ɪmplitsiːʁn̩/', 'Das Wort impliziert eine Wertung.', 'این واژه بهطور ضمنی یک قضاوت را مستلزم است.'],
            ['relativieren', '—', '—', 'نسبی کردن', '/ʁelatiˈviːʁn̩/', 'Er relativierte seine eigene These.', 'او ادعای خود را نسبی کرد.'],
            ['die Folgerung', 'die', 'die Folgerungen', 'نتیجهگیری', '/ˈfɔlɡərʊŋ/', 'Die Folgerung ist nicht zwingend.', 'نتیجهگیری قطعی نیست.']
          ]
        },
        p: {
          f: 'واژههای فلسفی بیشتر ریشه لاتین و یونانی دارند و تکیه آنها اغلب بر هجای آخر یا پیشآخر است: KausaliTÄT، EviDENZ، PhänoMEN. صدای «z» در «Prämisse» و «ä» در «Widersprüchlichkeit» نیاز به تمرین دارد.',
          s: [['ä', 'Prämisse', '/ˈpʁɛmɪsə/'], ['z', 'Evidenz', '/eviˈdɛnts/'], ['ie', 'Widerspruch', '/ˈviːdɐʃpʁʊx/'], ['ph', 'Phänomen', '/fenoˈmeːn/']],
          st: 'تکیه بر هجای آخر است: KausaliTÄT، PhänoMEN، EviDENZ. تنها «Prämisse» تکیه بر هجای نخست دارد.',
          it: 'در جملات شرطی و نتیجهگیرانه، مکث کوتاهی پس از «Sofern …» و پیش از «folgt daraus» رایج است؛ آهنگ کلی نزولی و تأکید بر واژگان کلیدی است.',
          l: ['Die Prämisse ist unklar.', 'Die Kausalität ist umstritten.', 'Daraus folgt eine andere Bewertung.'],
          m: 'Sofern man die Prämisse akzeptiert, ist die Folgerung plausibel, aber nicht zwingend.'
        },
        c: {
          s: 'در یک سمینار فلسفی، بحث درباره یک دوراهی اخلاقی مستلزم آن است که پیشفرضها را آشکار کنید و میان یقین و احتمال تمایز بگذارید. آلمانیها برای این کار از عباراتی مانند «Ich möchte das einmal anders formulieren» و «Daraus folgt noch nicht zwingend» بهره میگیرند.',
          d: [
            ['A', 'Wenn wir nur die Folgen betrachten, wird die Entscheidung einfach.', 'اگر تنها پیامدها را در نظر بگیریم، تصمیم ساده میشود.'],
            ['B', 'Aber das setzt eine Prämisse voraus: dass alle Folgen messbar sind.', 'اما این یک پیشفرض را مطرح میکند: اینکه همه پیامدها قابلاندازگیریاند.'],
            ['A', 'Das ist plausibel, jedoch nicht zwingend.', 'این قابلقبول است، ولی قطعی نیست.'],
            ['B', 'Ich möchte das einmal anders formulieren: Die Evidenz ist unvollständig.', 'من میخواهم این را بهگونهای دیگر بیان کنم: شاهد ناقص است.'],
            ['A', 'Einverstanden. Dann relativieren wir unsere These.', 'موافقم. پس ادعایمان را نسبی میکنیم.']
          ],
          r: 'نقشآفرینی: یک دوراهی اخلاقی را پیشفرضها و پیامدهایش توصیف کنید. بگویید کدام بخش یقینی و کدام بخش تنها محتمل است.',
          x: [['Das setzt eine Prämisse voraus.', 'این یک پیشفرض را مطرح میکند.'], ['Daraus folgt noch nicht zwingend, dass …', 'از این بهطور قطعی نتیجه نمیشود که …'], ['Ich möchte das relativieren.', 'من میخواهم این را نسبی کنم.']]
        },
        l: {
          t: 'Im Seminar: Ein ethisches Dilemma',
          d: [
            ['Dozent', 'Welche Prämisse liegt Ihrer Überlegung zugrunde?', 'پیشفرض اندیشه شما چیست؟'],
            ['Studentin', 'Ich gehe davon aus, dass die Absicht wichtiger ist als das Ergebnis.', 'من فرض میکنم نیت مهمتر از نتیجه است.'],
            ['Dozent', 'Impliziert das nicht, dass Ergebnisse völlig unwichtig sind?', 'آیا این بهطور ضمنی مستلزم آن نیست که نتایج کاملاً بیاهمیتاند؟'],
            ['Studentin', 'Nein, ich würde das relativieren. Ergebnisse zählen, aber sie sind nicht alles.', 'نه، من آن را نسبی میکنم. نتایج اهمیت دارند، ولی همه چیز نیستند.'],
            ['Dozent', 'Gut. Welche Evidenz stützt Ihre Position?', 'خب. چه شاهدی از موضع شما حمایت میکند؟'],
            ['Studentin', 'Die Aussagen der Beteiligten sind zwar widersprüchlich, aber aufschlussreich.', 'گفتههای طرفها اگرچه متناقضاند، ولی روشنگرند.']
          ],
          q: [
            ['Welche Prämisse nennt die Studentin?', ['Die Absicht sei wichtiger als das Ergebnis', 'Ergebnisse seien alles', 'Evidenz sei unnötig'], 0],
            ['Wie reagiert sie auf die Frage des Dozenten?', ['Sie relativiert ihre Position', 'Sie wiederholt sie wörtlich', 'Sie bricht das Gespräch ab'], 0]
          ]
        },
        sp: {
          p: 'یک باور رایج را بگیرید، پیشفرض آن را آشکار کنید و بگویید کدام نتیجه بهطور قطعی و کدام تنها محتمل بهدست میآید.',
          m: 'Viele glauben, dass mehr Information automatisch bessere Entscheidungen bringt. Das setzt die Prämisse voraus, dass Information richtig verarbeitet wird. Daraus folgt nicht zwingend bessere Qualität; es ist jedoch plausibel, dass die Chance steigt.',
          t: ['Das setzt voraus, dass …', 'Daraus folgt nicht zwingend, dass …', 'Ich möchte das relativieren.']
        },
        r: {
          t: 'Über die Grenzen des Wissens',
          x: [
            'Wer über philosophische Fragen nachdenkt, muss sich zuerst klarmachen, welche Prämissen er akzeptiert. Eine einfache Beobachtung wie „Der Himmel ist grau“ scheint unproblematisch, doch sie setzt bereits voraus, dass die Sinne zuverlässig berichten und dass es einen gemeinsamen Begriff von „grau“ gibt. Solche stillschweigenden Annahmen werden oft erst sichtbar, wenn jemand widerspricht. Die Widersprüchlichkeit ist dabei kein Zeichen von Schwäche, sondern ein Werkzeug: Sie zwingt uns, die eigenen Voraussetzungen zu prüfen.',
            'Ebenso wichtig ist die Unterscheidung zwischen Kausalität und bloßer Abfolge. Wenn nach einer Maßnahme etwas eintritt, folgt daraus noch nicht, dass die Maßnahme die Ursache war. Die Evidenz mag dafür sprechen, aber sie muss geprüft werden. Ein vorsichtiger Satz lautet daher: „Es ist plausibel, dass ein Zusammenhang besteht; zwingend ist er nicht.“ Diese Zurückhaltung ist kein Zögern, sondern Ausdruck von Genauigkeit. Wer sie beherrscht, kann auch komplexe Sachverhalte beschreiben, ohne mehr zu behaupten, als er weiß.'
          ],
          k: [['die Annahme', 'فرض'], ['stillschweigend', 'ضمنی / بیصدا'], ['die Abfolge', 'توالی'], ['die Zurückhaltung', 'احتیاط'], ['die Genauigkeit', 'دقت']],
          q: [
            ['Was wird durch eine Widersprüchlichkeit sichtbar?', ['Die eigenen Voraussetzungen', 'Die Farbe des Himmels', 'Die Unwichtigkeit von Evidenz'], 0],
            ['Warum ist ein vorsichtiger Satz kein Zeichen von Schwäche?', ['Weil er Genauigkeit ausdrückt', 'Weil er keine Beispiele enthält', 'Weil er immer kurz ist'], 0]
          ],
          a: ['چرا نویسنده میان علیت و توالی زمانی تمایز قائل میشود؟', 'زیرا رخ دادن یک رویداد پس از رویداد دیگر، دلیل بر علتی بودن آن نیست. تنها بررسی شواهد میتواند چنین ادعایی را تأیید یا رد کند.']
        },
        w: {
          t: 'جملات را کامل کنید و سپس یک تأمل کوتاه انتزاعی بنویسید.',
          b: ['Daraus folgt nicht zwingend eine andere Bewertung', ['Daraus', 'andere', 'folgt', 'nicht', 'zwingend', 'Bewertung', 'eine']],
          g: [['Seine These ___ eine Prämisse voraus.', 'setzt', 'فعل «voraussetzen»'], ['Die ___ zwischen den Ereignissen ist umstritten.', 'Kausalität', 'مفهوم علیت'], ['Das ist plausibel, aber nicht ___.', 'zwingend', 'تمایز احتمال و یقین']],
          m: ['یک پاراگراف کوتاه درباره یک مفهوم انتزاعی بنویسید.', 'Viele Menschen gehen davon aus, dass Klugheit mit schnellen Antworten zusammenhängt. Das setzt die Prämisse voraus, dass Geschwindigkeit ein Zeichen von Einsicht ist. Daraus folgt jedoch nicht zwingend, dass eine schnelle Antwort besser ist. Es ist plausibel, dass Nachdenken die Qualität einer Entscheidung erhöht, auch wenn es länger dauert.'],
          c: [
            ['Das impliziert eine andere Prämisse.', 'Das impliziert eine andere Prämisse.', 'جمله درست است؛ «implizieren» با حالت فاعلی و مفعولی بهکار میرود.'],
            ['Daraus folgt eine andere Bewertung.', 'Daraus folgt eine andere Bewertung.', 'جمله درست است؛ «folgen» با «aus» و سپس نتیجه میآید.'],
            ['Ich relativiere meine These nicht.', 'Ich relativiere meine These.', 'برای حذف «nicht» دلیلی وجود ندارد؛ اگر منظور نسبی کردن است، نباید نفی به کار رود.']
          ]
        }
      },
      {
        t: 'Redewendungen und Sprichwörter', tf: 'اصطلاحات و ضربالمثلها', th: 'Idioms & proverbs',
        g: {
          n: 'Idiome und Sprichwörter im anspruchsvollen Diskurs',
          fa: 'ضربالمثلها و اصطلاحات در گفتار و نوشتار سطح C1 ابزاری بلاغیاند، نه صرفاً تزئین کلام. برخی نمونهها: «Wer A sagt, muss auch B sagen» (هرکس الف گفت، ب هم بگوید)، «den Wald vor lauter Bäumen nicht sehen» (کلیت را بهخاطر جزئیات از دست دادن)، «das Kind mit dem Bade ausschütten» (چیزهای خوب را همراه با بد دور انداختن)، «in den sauren Apfel beißen» (ناچار پذیرفتن امری ناخوشایند)، «die Weichen stellen» (مسیر را تعیین کردن). استفاده درست آنها مستلزم شناخت موقعیت است؛ یک ضربالمثل در یک متن علمی یا قرارداد رسمی ممکن است نامناسب باشد، در حالی که در یک سرمقاله یا بحث سیاسی کاملاً طبیعی است. نکته مهم آن است که ضربالمثل باید بهجای توضیح طولانی، نکتهای کوتاه و تصویری برساند وگرنه متن را مملو از کلیشه میسازد.',
          f: 'Wer A sagt, muss auch B sagen · den Wald vor lauter Bäumen nicht sehen · das Kind mit dem Bade ausschütten · in den sauren Apfel beißen · die Weichen stellen',
          e: [['Wer A sagt, muss auch B sagen – wir können die Reform jetzt nicht abbrechen.', 'هرکس الف گفته، ب هم بگوید − اکنون نمیتوانیم اصلاحات را متوقف کنیم.'], ['Bei der Analyse der Details hat er den Wald vor lauter Bäumen nicht gesehen.', 'در تحلیل جزئیات، او کلیت ماجرا را از دست داد.'], ['Wir sollten das Kind nicht mit dem Bade ausschütten und die ganze Methode verwerfen.', 'نباید بهخاطر یک نقص، همه روش را دور بریزیم.'], ['Die Regierung hat die Weichen für eine neue Energiepolitik gestellt.', 'دولت مسیر سیاست انرژی جدید را تعیین کرده است.']],
          s: [['Wer A sagt, muss auch ___ sagen.', 'B'], ['Er sah den Wald vor lauter ___ nicht.', 'Bäumen'], ['Wir müssen in den sauren ___ beißen.', 'Apfel']],
          q: ['عبارت «das Kind mit dem Bade ausschütten» چه هشداری میدهد؟', ['که نباید همراه با رفع یک مشکل، چیزهای خوب را هم از دست داد', 'که باید کودکان را شست', 'که حمام کردن خطرناک است', 'که باید سریع تصمیم گرفت'], 0, 'این ضربالمثل هشدار میدهد هنگام حذف جنبه منفی، نباید جنبههای مثبت را نیز نابود کرد.']
        },
        v: {
          s: 'Redewendungen',
          w: [
            ['das Sprichwort', 'das', 'die Sprichwörter', 'ضربالمثل', '/ˈʃpʁɪçvɔʁt/', 'Das Sprichwort ist allen bekannt.', 'این ضربالمثل برای همه شناخته شده است.'],
            ['die Redewendung', 'die', 'die Redewendungen', 'اصطلاح / عبارت ثابت', '/ˈʁeːdəvɛndʊŋ/', 'Die Redewendung klingt etwas altmodisch.', 'این اصطلاح کمی قدیمی بهنظر میرسد.'],
            ['die Weichen stellen', 'die', '—', 'مسیر تعیین کردن', '/ˈvaɪçn̩ ˈʃtɛlən/', 'Die Weichen sind für die Zukunft gestellt.', 'مسیر آینده مشخص شده است.'],
            ['den Wald vor lauter Bäumen nicht sehen', '—', '—', 'کلیت را بهخاطر جزئیات از دست دادن', '/deːn valt foːɐ̯ ˈlaʊtɐ ˈbɔʏmn̩ nɪçt ˈzeːən/', 'Er sieht den Wald vor lauter Bäumen nicht.', 'او بهخاطر جزئیات، کلیت ماجرا را از دست داده است.'],
            ['das Kind mit dem Bade ausschütten', '—', '—', 'چیزهای خوب را همراه با بد دور انداختن', '/das kɪnt mɪt deːm ˈbaːdə ˈaʊsʃʏtn̩/', 'Das wäre das Kind mit dem Bade ausgeschüttet.', 'این دور انداختن چیزهای خوب همراه با بد است.'],
            ['in den sauren Apfel beißen', '—', '—', 'ناچار چیزی ناخوشایند را پذیرفتن', '/ɪn deːn ˈzaʊʁən ˈapfl̩ ˈbaɪsn̩/', 'Wir müssen in den sauren Apfel beißen.', 'ما ناچاریم آن را بپذیریم.'],
            ['die Konsequenz ziehen', 'die', '—', 'نتیجه گرفتن / پیامد پذیرفتن', '/diː kɔnˈzeːkvɛnts ˈtsiːən/', 'Er hat die Konsequenzen gezogen.', 'او پیامدها را پذیرفت.']
          ]
        },
        p: {
          f: 'در ضربالمثلها، تکیه بر واژگان تصویری است: der WALD، die BÄUmen، der APfel. «ei» در «Weichen» و «beißen» و «au» در «Bade» و «sauren» آوازهای کشیدهایاند که باید بهخوبی تمرین شوند.',
          s: [['ei', 'Weichen', '/ˈvaɪçn̩/'], ['au', 'sauren', '/ˈzaʊʁən/'], ['ä', 'Bäumen', '/ˈbɔʏmn̩/'], ['sch', 'ausschütten', '/ˈaʊsʃʏtn̩/']],
          st: 'تکیه بر هجای نخست واژه تصویر است: WALD، APfel، WEIchen. در ضربالمثل کوتاه، تقریباً هر واژه مهم تکیه جداگانه میگیرد.',
          it: 'ضربالمثلها معمولاً با آهنگ نزولی و تأکید بر آخرین واژه کلیدی گفته میشوند و اغلب با مکثی کوتاه از جمله بعد جدا میگردند.',
          l: ['Wer A sagt, muss auch B sagen.', 'Den Wald vor lauter Bäumen nicht sehen.', 'Die Weichen stellen.'],
          m: 'Wer A sagt, muss auch B sagen: Wenn wir die Reform begonnen haben, müssen wir sie auch zu Ende führen.'
        },
        c: {
          s: 'در بحثهای سیاسی و اجتماعی آلمانی، ضربالمثلها نقش مهمی ایفا میکنند: یک عبارت کوتاه میتواند جای یک پاراگراف توضیح را بگیرد. البته باید دقت کرد که مخاطب با آن آشنا باشد و استفاده از آن با لحن گفتوگو هماهنگ باشد.',
          d: [
            ['A', 'Die Stadt will das Projekt jetzt stoppen.', 'شهر اکنون میخواهد پروژه را متوقف کند.'],
            ['B', 'Wer A sagt, muss auch B sagen. Das wäre ein Fehler.', 'هرکس الف گفته، ب هم بگوید. این اشتباه است.'],
            ['A', 'Aber die Kosten sind inzwischen zu hoch.', 'اما هزینهها اکنون خیلی بالا رفتهاند.'],
            ['B', 'Dann sollten wir die Weichen neu stellen, nicht alles abbrechen.', 'پس باید مسیر را دوباره تعیین کنیم، نه اینکه همه چیز را متوقف نماییم.'],
            ['A', 'Einverstanden. Wir dürfen das Kind nicht mit dem Bade ausschütten.', 'موافقم. نباید چیزهای خوب را همراه با بد دور بریزیم.'],
          ],
          r: 'نقشآفرینی: درباره یک تصمیم بحثبرانگیز گفتوگو کنید و از دو ضربالمثل مناسب استفاده نمایید. سپس همان منظور را بدون ضربالمثل بیان کنید.',
          x: [['Wer A sagt, muss auch B sagen.', 'هرکس الف گفته، ب هم بگوید.'], ['Die Weichen sind gestellt.', 'مسیر مشخص شده است.'], ['In den sauren Apfel beißen.', 'ناچار پذیرفتن یک امر ناخوشایند.']]
        },
        l: {
          t: 'Eine Diskussion im Verein',
          d: [
            ['Vorsitzender', 'Wir haben das neue Konzept schon angekündigt.', 'ما مفهوم جدید را قبلاً اعلام کردیم.'],
            ['Mitglied', 'Dann gilt: Wer A sagt, muss auch B sagen.', 'پس صادق است: هرکس الف گفته، ب هم بگوید.'],
            ['Vorsitzender', 'Genau deshalb müssen wir jetzt in den sauren Apfel beißen und die Kosten erhöhen.', 'بههمین دلیل است که اکنون ناچاریم هزینهها را افزایش دهیم.'],
            ['Mitglied', 'Ich fürchte, wir sehen den Wald vor lauter Bäumen nicht mehr.', 'من میترسم کلیت ماجرا را بهخاطر جزئیات از دست بدهیم.'],
            ['Vorsitzender', 'Das ist eine berechtigte Kritik. Lassen Sie uns die Zahlen noch einmal ansehen.', 'این انتقاد بهجایی است. بیایید اعداد را دوباره بررسی کنیم.'],
            ['Mitglied', 'Ein guter Anfang. Wir dürfen nur nicht das Kind mit dem Bade ausschütten.', 'آغاز خوبی است. فقط نباید چیزهای خوب را همراه با بد دور بریزیم.']
          ],
          q: [
            ['Was müssen sie laut Vorsitzendem tun?', ['Die Kosten erhöhen', 'Das Konzept vergessen', 'Die Zahlen ignorieren'], 0],
            ['Welche Sorge äußert das Mitglied?', ['Sie sähen den Wald vor lauter Bäumen nicht', 'Die Zahlen seien zu niedrig', 'Der Verein sei zu groß'], 0]
          ]
        },
        sp: {
          p: 'درباره یک موضوع مورد اختلاف نظر بدهید و از دو ضربالمثل آلمانی استفاده کنید، سپس بگویید چرا آنها مناسباند.',
          m: 'Die Stadt hat die Sanierung angekündigt; wer A sagt, muss auch B sagen. Natürlich müssen wir in den sauren Apfel beißen und Geld ausgeben. Aber wir dürfen das Kind nicht mit dem Bade ausschütten und die alten Gebäude ganz aufgeben.',
          t: ['Wer A sagt, muss auch B sagen.', 'in den sauren Apfel beißen', 'das Kind nicht mit dem Bade ausschütten']
        },
        r: {
          t: 'Sprichwörter in der öffentlichen Rede',
          x: [
            'Politische Reden ohne Bilder wären schwer erträglich. Sprichwörter und Redewendungen fassen komplizierte Sachverhalte in eine prägnante Form und schaffen Nähe zum Publikum. Wenn ein Bürgermeister sagt „Wir haben die Weichen gestellt“, meint er damit nicht eine technische Einrichtung, sondern eine grundsätzliche Entscheidung. Das Bild ist sofort verständlich und bleibt im Gedächtnis. Allerdings verbirgt eine solche Formulierung auch Details: Wer die Weichen stellt, bestimmt die Richtung, aber nicht jede Kurve.',
            'Deshalb ist der kritische Umgang mit solchen Wendungen Teil der Bildung. Ein Sprichwort kann eine Argumentation stützen, es kann sie aber auch ersetzen und damit eine Prüfung verhindern. Wer „Wer A sagt, muss auch B sagen“ zitiert, sollte zusätzlich erklären, warum die erste Entscheidung überhaupt richtig war. In einem guten Kommentar steht das Bild am Anfang oder am Ende, niemals anstelle der Begründung. So bleibt die Sprache lebendig, ohne ungenau zu werden. Genau diese Verbindung von Bild und Argument zeichnet überzeugende öffentliche Rede aus.'
          ],
          k: [['prägnant', 'مختصر و گویا'], ['die Einrichtung', 'تأسیسات / تجهیزات'], ['die Richtung', 'جهت'], ['die Prüfung', 'بررسی'], ['die Begründung', 'دلیلآوری']],
          q: [
            ['Was bewirkt ein Sprichwort in einer Rede?', ['Es fasst Sachverhalte prägnant zusammen', 'Es ersetzt immer die Begründung', 'Es macht die Rede länger'], 0],
            ['Wo sollte ein Sprichwort in einem guten Kommentar stehen?', ['Am Anfang oder am Ende, nicht statt der Begründung', 'Nur in der Mitte', 'An jeder Stelle beliebig'], 0]
          ],
          a: ['چرا نباید ضربالمثل جای استدلال را بگیرد؟', 'زیرا تصویر میتواند پیامی نزدیک و بهیادماندنی بسازد، ولی بهتنهایی نشان نمیدهد که چرا یک تصمیم درست است. بدون دلیلآوری، سخن زیبا ولی نامعتبر میماند.']
        },
        w: {
          t: 'جملات ضربالمثلها را کامل کنید و سپس یک نظر کوتاه بنویسید.',
          b: ['Wer A sagt, muss auch B sagen', ['Wer', 'B', 'A', 'sagt', 'sagen', 'muss', 'auch']],
          g: [['Er sieht den Wald vor lauter ___ nicht.', 'Bäumen', 'از دست دادن کلیت'], ['Wir müssen in den sauren ___ beißen.', 'Apfel', 'پذیرش ناخوشایند'], ['Die Weichen sind ___.', 'gestellt', 'تعیین مسیر']],
          m: ['نظر کوتاهی درباره یک تصمیم عمومی بنویسید و از یک ضربالمثل بهره بگیرید.', 'Die Stadt hat die Sanierung beschlossen. Wer A sagt, muss auch B sagen, jetzt darf das Projekt nicht einfach aufgegeben werden. Zwar müssen die Bürger in den sauren Apfel beißen und höhere Abgaben zahlen, doch das Kind darf nicht mit dem Bade ausgeschüttet werden: Die alten Gebäude sind erhaltenswert.'],
          c: [
            ['Wer A sagt, muss B sagen.', 'Wer A sagt, muss auch B sagen.', 'در ضربالمثل حرف «auch» حذف نمیشود: «muss auch B sagen».'],
            ['Er sieht den Wald von lauter Bäumen nicht.', 'Er sieht den Wald vor lauter Bäumen nicht.', 'حرف اضافه درست «vor» است، نه «von».'],
            ['Das Kind mit dem Bad ausschütten.', 'Das Kind mit dem Bade ausschütten.', 'پس از «mit» حرف اضافه، «Bade» با «-e» میآید: «mit dem Bade».']
          ]
        }
      },
      {
        t: 'Einen Kommentar schreiben', tf: 'نوشتن کامنت و نظر تحلیلی', th: 'Writing a commentary',
        g: {
          n: 'Aufbau und Sprache eines Kommentars',
          fa: 'کامنت (Kommentar) گونهای متن روزنامهای است که برخلاف خبر، موضع نویسنده در آن آشکار است. ساختار معمول: آغاز با یک مشاهده یا پرسش بلاغی، These روشن، دلیلها و مثالها، پرداختن به یک اعتراض، و نتیجهگیری یا توصیه. زبان کامنت عمدتاً standardsprachlich است، ولی میتواند با صناعات بلاغی و عبارات ثابت جان بدهد. برخلاف Rezension که یک اثر را ارزیابی میکند، کامنت به یک رویداد یا تصمیم اجتماعی میپردازد. عبارات رایج: «Dies wirft die Frage auf, ob …»، «Man darf nicht übersehen, dass …»، «Genau hier liegt das Problem»، «Unterm Strich bleibt …». مهم آن است که هر قضاوت با دلیل همراه باشد و نویسنده موضع مخالف را بهطور منصفانه بازنمایی کند.',
          f: 'Dies wirft die Frage auf, ob … · Man darf nicht übersehen, dass … · Genau hier liegt das Problem · Man könnte meinen, dass … · Unterm Strich bleibt …',
          e: [['Dies wirft die Frage auf, ob die Entscheidung wirklich alternativlos war.', 'این پرسش را مطرح میکند که آیا تصمیم واقعاً اجباری بوده است.'], ['Man darf nicht übersehen, dass die Kosten von den Bürgern getragen werden.', 'نباید از نظر دور داشت که هزینهها بر عهده شهرونداند.'], ['Genau hier liegt das Problem: Die Verwaltung hat die Anwohner nicht gehört.', 'دقیقاً مشکل اینجاست: شهرداری به ساکنان گوش نداد.'], ['Unterm Strich bleibt eine Chance, die man nutzen sollte.', 'در نهایت فرصتی باقی میماند که باید از آن بهره گرفت.']],
          s: [['Dies ___ die Frage auf, ob …', 'wirft'], ['Man darf nicht ___, dass …', 'übersehen'], ['___ hier liegt das Problem.', 'Genau']],
          q: ['کدام جمله آغاز مناسبی برای یک کامنت است؟', ['Am Montag um acht Uhr begann die Sitzung.', 'Dies wirft die Frage auf, ob die Entscheidung alternativlos war.', 'Das Buch hat 240 Seiten.', 'Der Zug kam um neun an.'], 1, 'پرسش بلاغی «Dies wirft die Frage auf …» معمولاً آغاز کامنت است و موضع بحث را مشخص میکند.']
        },
        v: {
          s: 'Kommentatorische Sprache',
          w: [
            ['die Haltung', 'die', 'die Haltungen', 'موضع / نگرش', '/ˈhaltʊŋ/', 'Seine Haltung ist deutlich.', 'موضع او روشن است.'],
            ['die Stellungnahme', 'die', 'die Stellungnahmen', 'اظهارنظر رسمی', '/ˈʃtɛlʊŋnaːmə/', 'Die Stellungnahme kam zu spät.', 'اظهارنظر دیر رسید.'],
            ['der Standpunkt', 'der', 'die Standpunkte', 'دیدگاه', '/ˈʃtantpʊŋkt/', 'Ich vertrete einen anderen Standpunkt.', 'من دیدگاه دیگری دارم.'],
            ['überzeugen', '—', '—', 'قانع کردن', '/yːbɐˈtsɔʏɡn̩/', 'Das Argument überzeugte die Leser.', 'این دلیل خوانندگان را قانع کرد.'],
            ['kritisieren', '—', '—', 'انتقاد کردن', '/kʁitiˈziːʁn̩/', 'Er kritisierte die Entscheidung scharf.', 'او بهشدت از تصمیم انتقاد کرد.'],
            ['die Konsequenz', 'die', 'die Konsequenzen', 'پیامد', '/kɔnˈzeːkvɛnts/', 'Die Konsequenzen sind absehbar.', 'پیامدها قابل پیشبینیاند.'],
            ['einseitig', '—', '—', 'یکسویه', '/ˈaɪnzaɪtɪç/', 'Die Berichterstattung war einseitig.', 'پوشش خبری یکسویه بود.'],
            ['die Relativierung', 'die', 'die Relativierungen', 'نسبیسازی', '/ʁelatiˈviːrʊŋ/', 'Eine gewisse Relativierung ist angebracht.', 'تاحدی نسبیسازی مناسب است.']
          ]
        },
        p: {
          f: 'کامنتها معمولاً با لحن مطمئن خوانده میشوند. تکیه بر واژگان ارزیابی است: ÜberZEUGEN，KRITisieren، KonseQUENZ. صدای «z» در «Zeitung» و «ei» در «einseitig» نیاز به تمرین است.',
          s: [['ei', 'einseitig', '/ˈaɪnzaɪtɪç/'], ['z', 'Zeitung', '/ˈtsaɪtʊŋ/'], ['g', 'Haltung', '/ˈhaltʊŋ/'], ['ie', 'Stellungnahme', '/ˈʃtɛlʊŋnaːmə/']],
          st: 'تکیه بر هجای ریشه است: ÜberZEUGEN، beWERTEN، KRITisieren. واژههای مشتق با «-ung» تکیه بر هجای پیشآخر دارند.',
          it: 'پرسش بلاغی در آغاز با آهنگ صعودی و نتیجهگیری پایانی با آهنگ نزولی و لحن قاطع گفته میشود.',
          l: ['Dies wirft die Frage auf, ob …', 'Genau hier liegt das Problem.', 'Unterm Strich bleibt …'],
          m: 'Dies wirft die Frage auf, ob die Entscheidung wirklich alternativlos war. Unterm Strich bleibt eine Chance, die man nutzen sollte.'
        },
        c: {
          s: 'در یک نشست تحریریه، روزنامهنگاران درباره موضوعی بحث میکنند و سپس یکی از آنها موضعی روشن میگیرد. مهم است که موضع با حقایق پشتیبانی شود و لحن متناسب با مخاطب باشد.',
          d: [
            ['A', 'Worüber schreiben wir heute?', 'امروز درباره چه مینویسیم؟'],
            ['B', 'Über die Entscheidung, die Innenstadt zu sperren.', 'درباره تصمیم به بستن مرکز شهر.'],
            ['A', 'Welche Haltung sollen wir einnehmen?', 'چه موضعی بگیریم؟'],
            ['B', 'Ich finde, wir sollten sie kritisieren, aber die Gründe der Verwaltung auch nennen.', 'من معتقدم باید انتقاد کنیم، ولی دلایل شهرداری را هم بیاوریم.'],
            ['A', 'Einverstanden. Und als Schluss?', 'موافقم. و بهعنوان نتیجه؟'],
            ['B', 'Unterm Strich bleibt die Forderung nach mehr Bürgerbeteiligung.', 'در نهایت، خواسته مشارکت بیشتر شهروندان باقی میماند.']
          ],
          r: 'نقشآفرینی: موضع خود را درباره یک تصمیم شهری بگویید. یک پرسش بلاغی، دو دلیل و یک نتیجهگیری ارائه دهید.',
          x: [['Dies wirft die Frage auf, ob …', 'این پرسش را مطرح میکند که آیا …'], ['Man darf nicht übersehen, dass …', 'نباید از نظر دور داشت که …'], ['Unterm Strich …', 'در نهایت …']]
        },
        l: {
          t: 'In der Redaktion',
          d: [
            ['Chefredakteur', 'Wir brauchen heute einen Kommentar zur Sperrung der Innenstadt.', 'امروز به یک کامنت درباره بسته شدن مرکز شهر نیاز داریم.'],
            ['Redakteurin', 'Meiner Ansicht nach ist die Entscheidung zu einseitig begründet.', 'بهنظر من، تصمیم با دلیلی یکسویه توجیه شده است.'],
            ['Chefredakteur', 'Welches Argument steht im Mittelpunkt?', 'کدام دلیل در مرکز بحث است؟'],
            ['Redakteurin', 'Die Verwaltung nennt nur die Sicherheit, nicht die Folgen für den Handel.', 'شهرداری تنها ایمنی را ذکر میکند، نه پیامدها را برای بازرگانی.'],
            ['Chefredakteur', 'Gut. Schreiben Sie das mit einem klaren Standpunkt.', 'خب. این را با موضعی روشن بنویسید.'],
            ['Redakteurin', 'Ich beginne mit einer Frage und ende mit einer Forderung.', 'من با یک پرسش آغاز میکنم و با یک خواسته به پایان میبرم.']
          ],
          q: [
            ['Was kritisiert die Redakteurin?', ['Die Begründung sei einseitig', 'Der Text sei zu lang', 'Die Stadt habe keine Entscheidung getroffen'], 0],
            ['Wie beginnt sie ihren Kommentar?', ['Mit einer Frage', 'Mit einer Statistik', 'Mit einem Sprichwort'], 0]
          ]
        },
        sp: {
          p: 'درباره یک تصمیم مخالف نظر خود، یک کامنت کوتاه بگویید: پرسش، موضع، دلیل و نتیجه.',
          m: 'Dies wirft die Frage auf, ob die Sperrung wirklich nötig war. Meiner Ansicht nach hat die Stadt zu schnell entschieden. Man darf nicht übersehen, dass viele Läden ihre Kunden verlieren. Unterm Strich wünsche ich mehr Gespräche mit den Anwohnern.',
          t: ['Dies wirft die Frage auf …', 'Man darf nicht übersehen, dass …', 'Unterm Strich …']
        },
        r: {
          t: 'Kommentar: Mehr Mut zur Beteiligung',
          x: [
            'Die Stadt hat beschlossen, die Innenstadt für Autos zu sperren. Dies wirft die Frage auf, ob eine so weit reichende Entscheidung ohne breite Diskussion getroffen werden darf. Die Begründung der Verwaltung klingt vernünftig: weniger Verkehr, sauberere Luft, mehr Platz für Fußgänger. Man darf jedoch nicht übersehen, dass die Anwohner und die Geschäftsleute erst sehr spät gehört wurden. Genau hier liegt das Problem. Wer Maßnahmen plant, die das Alltagsleben verändern, braucht nicht nur ein gutes Konzept, sondern auch Vertrauen.',
            'Natürlich wäre es falsch, die Entscheidung einfach abzulehnen. Die Luftqualität ist tatsächlich ein ernstes Problem, und andere Städte haben ähnliche Erfahrungen gemacht. Einseitig wäre jedoch die Behauptung, es gebe keine Alternativen. Eine Pilotphase, begleitet von Gesprächen mit den Betroffenen, hätte viele Sorgen ernst genommen. Wer A sagt, muss auch B sagen: Wenn die Stadt den Wandel will, muss sie ihn gemeinsam mit den Bürgern gestalten. Unterm Strich bleibt die Sperrung eine mutige Idee, aber ihre Umsetzung war zu übereilt. Mehr Beteiligung hätte nicht alles leichter gemacht − sie hätte es ehrlicher gemacht.'
          ],
          k: [['die Sperrung', 'بسته شدن / مسدودسازی'], ['vernünftig', 'معقول'], ['das Vertrauen', 'اعتماد'], ['die Pilotphase', 'مرحله آزمایشی'], ['übereilt', 'شتابزده']],
          q: [
            ['Was kritisiert der Autor?', ['Die Anwohner seien zu spät gehört worden', 'Die Luftqualität sei zu gut', 'Es gebe keine Autos mehr'], 0],
            ['Was schlägt er vor?', ['Eine Pilotphase mit Gesprächen', 'Keine Veränderung', 'Mehr Autos in der Stadt'], 0]
          ],
          a: ['چرا نویسنده از ضربالمثل «Wer A sagt, muss auch B sagen» استفاده میکند؟', 'زیرا میخواهد نشان دهد کسی که یک تغییر را آغاز کرده، باید مسئولیت پیامدهای آن را هم بپذیرد و آن را با مشارکت مردم پیش ببرد.'],
        },
        w: {
          t: 'جملات کامنت را کامل کنید و سپس یک کامنت کوتاه بنویسید.',
          b: ['Unterm Strich bleibt eine wichtige Forderung', ['Unterm', 'wichtige', 'Strich', 'eine', 'bleibt', 'Forderung']],
          g: [['Dies ___ die Frage auf, ob …', 'wirft', 'آغاز با پرسش'], ['Man darf nicht ___, dass …', 'übersehen', 'یادآوری یک نکته'], ['___ hier liegt das Problem.', 'Genau', 'تأکید بر مرکز مشکل']],
          m: ['یک کامنت کوتاه در چهار جمله بنویسید.', 'Dies wirft die Frage auf, ob die Stadt schnell genug reagiert hat. Meiner Ansicht nach war die Entscheidung zu übereilt. Man darf nicht übersehen, dass die Betroffenen kaum gefragt wurden. Unterm Strich wünsche ich mir mehr Beteiligung und eine Pilotphase.'],
          c: [
            ['Dies wirft die Frage auf, ob es Alternativen gibt.', 'Dies wirft die Frage auf, ob es Alternativen gibt.', 'جمله درست است؛ «die Frage aufwerfen» الگوی ثابتی است.'],
            ['Man darf nicht übersehen das Problem.', 'Man darf nicht übersehen, dass das Problem besteht.', 'پس از «übersehen» باید جمله وابسته با «dass» بیاید، نه یک گروه اسمی مستقیم.'],
            ['Genau hier liegt das Problem.', 'Genau hier liegt das Problem.', 'جمله درست است و «hier» جایگاه «liegen» را مشخص میکند.']
          ]
        }
      }
    ]
  },
  {
    id: 'gf9',
    num: '9',
    name: 'German File 9',
    cefr: 'C1.2',
    cefrLabel: 'C1 · Secure / C2 bridge',
    color: '#4a4f6b',
    meta: 'C1.2 – Advanced Completion',
    rationale: 'این جلد مرحله نهایی تکمیلی است: تثبیت C1.2 و پلی بهسوی C2. زبانآموز با ثبتهای دانشگاهی و حرفهای (Fachsprache)، ساختارهای اقناعی و بلاغی، ظرافتهای Konjunktiv در نوشتار علمی شامل فاصلهگیری و احتیاط، pragmatik بینفرهنگی و ترکیبهای نزدیک به زبان مادری روبهرو میشود. متون خواندن حدود ۲۵۰ واژهاند و حاوی معانی ضمنی، تناقضهای ظریف و موقعیتهای پیچیدهایاند که نیاز به تفسیر دارند. شایستگیها عبارتاند از نوشتن متون علمی و حرفهای دقیق، ایراد سخنرانی متقاعدکننده و تناسب دادن زبان با موقعیتهای حساس بینفرهنگی. بدین ترتیب این جلد، هم تکمیلکننده C1 و هم مقدمهای برای سطح C2 است.',
    canDo: [
      'میتوانم یک متن علمی یا حرفهای را با اصطلاحات دقیق و ساختارهای اسمی مناسب بنویسم.',
      'میتوانم با صناعات بلاغی و ترتیب استدلال، یک سخنرانی متقاعدکننده ارائه دهم.',
      'میتوانم در موقعیتهای بینفرهنگی حساس، زبان خود را از نظر لحن و مؤدبانه بودن تنظیم کنم.'
    ],
    topics: [
      {
        t: 'Fachsprache in Studium und Beruf', tf: 'زبان تخصصی در تحصیل و شغل', th: 'Academic & professional register',
        g: {
          n: 'Fachsprachliche Register und Terminologie',
          fa: 'زبان تخصصی دانشگاهی و حرفهای با تعریفهای دقیق، اصطلاحات تکواژهای و ساختارهای اسمی شناخته میشود. متن علمی معمولاً شامل die Terminologie (مجموعه اصطلاحات)، die Definition (تعریف)، die Methodik (روششناسی)، die Hypothese (فرضیه)، die Validität (اعتبار) und der Befund (یافته) است. ویژگیهای نحوی آن عبارتاند از Passiv، Nominalstil، حروف اضافه دقیق مانند im Rahmen von، aufgrund von und im Hinblick auf، و واژههای احتیاطآمیز مانند dürfte und lässt sich annehmen. کوتاهسازیهایی چون „bzw.“ und „vgl.“ نیاز به آشنایی با قراردادهای نوشتاری دارند. در سطح C1.2 زبانآموز باید بتواند میان زبان علمی و زبان عمومی جابهجا شود و بسنجد که کدام ثبت برای کدام مخاطب مناسب است.',
          f: 'im Rahmen von · aufgrund von · im Hinblick auf · die Validität der Messung · es ist anzunehmen, dass … · die Ergebnisse dürften … · vgl.',
          e: [['Im Rahmen der Studie wurden 240 Datensätze ausgewertet.', 'در چارچوب این مطالعه، ۲۴۰ مجموعه داده ارزیابی شد.'], ['Die Validität der Messung ist mehrfach geprüft worden.', 'اعتبار اندازهگیری چندین بار بررسی شده است.'], ['Aufgrund der Ergebnisse lässt sich annehmen, dass der Effekt stabil ist.', 'براساس نتایج میتوان فرض کرد که اثر پایدار است.'], ['Die Autoren kommen zu dem Schluss, dass weitere Analysen nötig sind.', 'نویسندگان به این نتیجه میرسند که تحلیلهای بیشتری لازم است.']],
          s: [['___ Rahmen der Studie wurden Daten gesammelt. (Im)', 'Im'], ['Die ___ der Messung wurde geprüft. (Validität)', 'Validität'], ['Die Ergebnisse ___ übertragbar sein. (dürfen)', 'dürften']],
          q: ['کدام عبارت یک ارزیابی محتاطانه علمی است؟', ['Die Ergebnisse sind zu hundert Prozent sicher.', 'Die Ergebnisse dürften übertragbar sein.', 'Alle Daten sind perfekt.', 'Es gibt keine Zweifel.'], 1, '«dürften» بیانگر احتمال و احتیاط است و از ادعای قطعی پرهیز میکند، که ویژه نوشتار علمی است.']
        },
        v: {
          s: 'Akademische Fachbegriffe',
          w: [
            ['die Terminologie', 'die', 'die Terminologien', 'اصطلاحشناسی', '/tɛʁminoˈloːɡiə/', 'Die Terminologie des Fachs ist komplex.', 'اصطلاحشناسی این رشته پیچیده است.'],
            ['die Definition', 'die', 'die Definitionen', 'تعریف', '/definiˈtsi̯oːn/', 'Die Definition muss eindeutig sein.', 'تعریف باید روشن باشد.'],
            ['die Methodik', 'die', 'die Methodiken', 'روششناسی', '/metoˈdiːk/', 'Die Methodik wird im zweiten Kapitel erläutert.', 'روششناسی در فصل دوم توضیح داده شده است.'],
            ['die Hypothese', 'die', 'die Hypothesen', 'فرضیه', '/hypoˈteːzə/', 'Die Hypothese wurde nicht bestätigt.', 'فرضیه تأیید نشد.'],
            ['die Validität', 'die', '—', 'اعتبار / روایی', '/validiˈtɛːt/', 'Die Validität der Studie ist hoch.', 'اعتبار مطالعه بالاست.'],
            ['die Replikation', 'die', 'die Replikationen', 'تکرارپذیری / نسخهبرداری', '/ʁeplikatiˈoːn/', 'Eine Replikation der Studie steht noch aus.', 'تکرارپذیری مطالعه هنوز انجام نشده است.'],
            ['der Befund', 'der', 'die Befunde', 'یافته / نتیجه آزمایش', '/bəˈfʊnt/', 'Der Befund überraschte die Forscher.', 'یافته، محققان را شگفتزده کرد.'],
            ['die Evidenz', 'die', 'die Evidenzen', 'شاهد / مدرک', '/eviˈdɛnts/', 'Die Evidenz für diese These ist schwach.', 'شاهد برای این ادعا ضعیف است.']
          ]
        },
        p: {
          f: 'واژههای علمی اغلب به شکل „-tion“، „-ik“ und „-ität“ پایان مییابند و تکیه بر هجای آخر یا پیشآخر است: DefiniTION، MethodIK، ValidiTÄT. صدای «z» در «Hypothese» و «v» در «Validität» نیاز به تمریناند.',
          s: [['tion', 'Definition', '/definiˈtsi̯oːn/'], ['ik', 'Methodik', '/metoˈdiːk/'], ['ät', 'Validität', '/validiˈtɛːt/'], ['z', 'Hypothese', '/hypoˈteːzə/']],
          st: 'تکیه بر هجای آخر است: DefiniTION، ReplikaTION، EviDENZ. در «Methodik» تکیه بر هجای آخر «ik» است.',
          it: 'در ارائه علمی، جملهها با مکثهای کوتاه و آهنگ نزولی خوانده میشوند تا حس عینیت و فاصلهگیری ایجاد شود.',
          l: ['Die Validität der Messung', 'Im Rahmen der Studie', 'Es ist anzunehmen, dass …'],
          m: 'Im Rahmen der Analyse wurde die Validität der Messung geprüft und die Befunde wurden mit früheren Studien verglichen.'
        },
        c: {
          s: 'در یک کنفرانس دانشگاهی، نتایج تحقیق با جملههای اسمی و Passiv ارائه میشود تا شخصیتر نشود. گوینده با عباراتی مانند «Im Rahmen unserer Untersuchung» و «Es lässt sich annehmen, dass …» فاصله خود را از ادعاهای قطعی حفظ میکند.',
          d: [
            ['A', 'Welche Methode haben Sie verwendet?', 'از چه روشی استفاده کردید؟'],
            ['B', 'Im Rahmen der Arbeit wurde eine quantitative Analyse durchgeführt.', 'در چارچوب کار، یک تحلیل کمی انجام شد.'],
            ['A', 'Und die Validität der Daten?', 'و اعتبار دادهها؟'],
            ['B', 'Sie wurde mehrfach überprüft; dennoch sind Einschränkungen zu beachten.', 'چندین بار بررسی شد، بااینحال محدودیتهایی باید مدنظر قرار گیرند.'],
            ['A', 'Können Sie die Befunde kurz zusammenfassen?', 'میتوانید یافتهها را بهاختصار خلاصه کنید؟']
          ],
          r: 'نقشآفرینی: یافتههای یک تحقیق فرضی را ارائه کنید. از سه اصطلاح تخصصی، یک Passiv و یک عبارت احتیاطآمیز استفاده نمایید.',
          x: [['Im Rahmen der Studie …', 'در چارچوب مطالعه …'], ['Es lässt sich annehmen, dass …', 'میتوان فرض کرد که …'], ['Die Befunde deuten darauf hin, dass …', 'یافتهها نشان میدهد که …']]
        },
        l: {
          t: 'Auf der Fachkonferenz',
          d: [
            ['Moderatorin', 'Frau Dr. Weber, bitte stellen Sie Ihre Hypothese vor.', 'دکتر وبر، لطفاً فرضیه خود را مطرح کنید.'],
            ['Weber', 'Wir gingen von der Annahme aus, dass die Methode verzerrt misst.', 'ما از این فرض آغاز کردیم که روش، اندازهگیری را مغرب میسازد.'],
            ['Moderatorin', 'Wie wurde die Validität geprüft?', 'اعتبار چگونه بررسی شد؟'],
            ['Weber', 'Durch eine Replikation mit einer anderen Stichprobe.', 'با تکرار مطالعه بر روی نمونه دیگری.'],
            ['Moderatorin', 'Und was sagen die Befunde?', 'و یافتهها چه میگویند؟'],
            ['Weber', 'Sie deuten darauf hin, dass der Effekt kleiner ist als angenommen.', 'آنها نشان میدهند اثر کوچکتر از آن است که فرض شده بود.']
          ],
          q: [
            ['Wovon ging Frau Weber aus?', ['Von einer verzerrten Messmethode', 'Von einer perfekten Stichprobe', 'Von fehlenden Daten'], 0],
            ['Wie wurde die Validität geprüft?', ['Durch eine Replikation', 'Durch eine Umfrage', 'Durch ein Interview'], 0]
          ]
        },
        sp: {
          p: 'نتایج یک تحقیق کوتاه را با سه جمله ارائه کنید و بگویید تا چه اندازه به یافتهها اطمینان دارید.',
          m: 'Im Rahmen einer kleinen Studie wurden 60 Personen befragt. Die Befunde deuten darauf hin, dass die Methode wirkt. Es lässt sich annehmen, dass der Effekt stabil ist, doch die Stichprobe war begrenzt.',
          t: ['im Rahmen von …', 'die Befunde deuten darauf hin', 'es lässt sich annehmen, dass …']
        },
        r: {
          t: 'Ein Abstract lesen',
          x: [
            'Wissenschaftliche Abstracts folgen einer strengen Logik. Zuerst wird das Problem benannt, dann die Forschungsfrage formuliert und anschließend die Methodik beschrieben. Die Ergebnisse werden nicht als persönliche Meinung, sondern als Befunde dargestellt: „Die Analyse ergab, dass …“ oder „Es zeigt sich eine signifikante Abweichung.“ Diese Form der Darstellung schafft Distanz und erlaubt es anderen Forschenden, die Arbeit nachzuvollziehen oder zu replizieren. Begriffe wie Validität und Reliabilität gehören zur festen Terminologie; werden sie benutzt, müssen sie genau definiert werden.',
            'Ein weiteres Merkmal ist die vorsichtige Formulierung von Aussagen. Statt „Die Methode ist perfekt“ heißt es „Die Methode liefert im untersuchten Bereich zuverlässige Werte“. Diese Zurückhaltung ist kein Mangel, sondern Teil der wissenschaftlichen Redlichkeit: Sie macht deutlich, wo die Grenzen der Aussage liegen. Im Hinblick auf die Übertragbarkeit weisen viele Autorinnen und Autoren ausdrücklich darauf hin, dass die Stichprobe begrenzt war. Wer einen Abstract schreibt, sollte daher nicht nur die Ergebnisse nennen, sondern auch die Bedingungen, unter denen sie gewonnen wurden. Genau diese Kombination von Präzision und Bescheidenheit unterscheidet einen reifen wissenschaftlichen Text von einer bloßen Behauptung.'
          ],
          k: [['das Abstract', 'چکیده'], ['die Stichprobe', 'نمونه'], ['die Reliabilität', 'پایداری / قابلیت اطمینان'], ['die Abweichung', 'انحراف'], ['die Redlichkeit', 'صداقت / درستکاری']],
          q: [
            ['Was wird zuerst in einem Abstract benannt?', ['Das Problem', 'Die Ergebnisse', 'Die Literatur'], 0],
            ['Warum werden Aussagen vorsichtig formuliert?', ['Um die Grenzen der Aussage zu zeigen', 'Um die Arbeit zu verlängern', 'Um Fachbegriffe zu vermeiden'], 0]
          ],
          a: ['چرا ذکر محدودیتهای مطالعه اهمیت دارد؟', 'زیرا اعتبار علمی تنها با بیان دقیق شرایط و مرزهای نتایج حفظ میشود. خواننده میتواند با آگاهی از محدودیتها، درباره قابل تعمیم بودن یافتهها قضاوت کند.']
        },
        w: {
          t: 'جملات را تبدیل کنید و سپس چکیده کوتاهی بنویسید.',
          b: ['Die Validität der Messung wurde geprüft', ['Die', 'wurde', 'Validität', 'geprüft', 'der', 'Messung']],
          g: [['___ Rahmen der Studie wurden Daten gesammelt.', 'Im', 'حرف اضافه تخصصی'], ['Die Ergebnisse ___ übertragbar sein.', 'dürften', 'احتیاط علمی'], ['Die ___ deuten darauf hin, dass …', 'Befunde', 'واژه یافته']],
          m: ['چکیدهای کوتاه در چهار جمله بنویسید.', 'Im Rahmen einer Untersuchung wurde die Wirkung einer neuen Methode geprüft. Die Validität der Messung wurde mehrfach überprüft. Die Befunde deuten darauf hin, dass die Wirkung stabil ist. Es ist jedoch anzunehmen, dass die begrenzte Stichprobe die Übertragbarkeit einschränkt.'],
          c: [
            ['Die Studie hat bewiesen, dass alle Fälle gleich sind.', 'Die Studie deutet darauf hin, dass ähnliche Fälle vorliegen.', 'در نوشتار علمی نباید ادعای قطعی «bewiesen» بدون شواهد کافی مطرح شود؛ «deutet darauf hin» محتاطانهتر است.'],
            ['Aufgrund von den Daten', 'Aufgrund der Daten', 'پس از «aufgrund» تنها Genitiv میآید: «aufgrund der Daten».'],
            ['Es ist anzunehmen das Ergebnis stimmt.', 'Es ist anzunehmen, dass das Ergebnis stimmt.', 'پس از «anzunehmen» جمله وابسته با «dass» و ویرگول میآید.']
          ]
        }
      },
      {
        t: 'Rhetorische Mittel und überzeugende Strukturen', tf: 'صناعات بلاغی و ساختارهای اقناعی', th: 'Rhetoric & persuasion',
        g: {
          n: 'Rhetorische Figuren und Argumentationsführung',
          fa: 'در سطح C1.2 صناعات بلاغی تنها شناخته نمیشوند، بلکه هدفمند به کار میروند: die Anapher (تکرار آغاز جملات)، die Epistrophe (تکرار پایان)، der Chiasmus (جابجایی متقارن اجزا)، die Antithese (تضاد)، die Klimax (تشدید تدریجی)، die rhetorische Frage (پرسشی که پاسخ صریحی انتظار نمیرود) und die Metapher (استعاره). ساختار اقناع را میتوان با الگوی These – Begründung – Beispiel – Einwand – Entgegnung – Appell سازماندهی کرد. سه محور اقناع عبارتاند از Glaubwürdigkeit (اعتبار گوینده)، Emotion (احساس مخاطب) und Vernunft (استدلال عقلی). پرهیز از تکرار، تناسب صنعت با لحن و جایگذاری درست آن، نشانه تسلط است. زیادهروی در صناعات، سخن را تصنعی میسازد.',
          f: 'Anapher · Epistrophe · Chiasmus · Antithese · Klimax · rhetorische Frage · Metapher · Glaubwürdigkeit',
          e: [['Wir hören zu. Wir verstehen. Wir handeln.', 'ما میشنویم. ما میفهمیم. ما عمل میکنیم.'], ['Nicht fragen, sondern handeln; nicht zögern, sondern entscheiden.', 'نپرسیدن، بلکه عمل کردن؛ تردید نکردن، بلکه تصمیم گرفتن.'], ['Erst Zweifel, dann Kritik, schließlich Empörung.', 'نخست تردید، سپس انتقاد، در نهایت خشم.'], ['Wollen wir wirklich so weitermachen?', 'آیا واقعاً میخواهیم اینگونه ادامه دهیم؟']],
          s: [['„Wir hören … wir verstehen …“ ist eine ___.', 'Anapher'], ['„Zweifel – Kritik – Empörung“ ist eine ___.', 'Klimax'], ['„Nicht fragen, sondern handeln“ ist eine ___.', 'Antithese']],
          q: ['کدام صنعت بلاغی بر تکرار آغاز جملات مبتنی است؟', ['Die Epistrophe', 'Die Anapher', 'Der Chiasmus', 'Die Litotes'], 1, '«Anapher» به معنای تکرار واژه یا عبارت در آغاز جملات متوالی است.'],
        },
        v: {
          s: 'Rhetorische Mittel',
          w: [
            ['die Anapher', 'die', 'die Anaphern', 'تکرار آغازین', '/ˈanafɐ/', 'Die Anapher verstärkt den Appell.', 'تکرار آغازین، فراخوان را تقویت میکند.'],
            ['die Epistrophe', 'die', 'die Epistrophen', 'تکرار پایانی', '/epiˈstʁoːfə/', 'Die Epistrophe bleibt im Gedächtnis.', 'تکرار پایانی در خاطر میماند.'],
            ['der Chiasmus', 'der', 'die Chiasmen', 'جابجایی متقارن', '/çiˈasmʊs/', 'Der Chiasmus ist elegant, aber anspruchsvoll.', 'جابجایی متقارن زیباست، ولی دشوار است.'],
            ['die Antithese', 'die', 'die Antithesen', 'تضاد', '/antiˈteːzə/', 'Die Antithese macht den Unterschied sichtbar.', 'تضاد تفاوت را آشکار میسازد.'],
            ['die Klimax', 'die', 'die Klimaxen', 'تشدید تدریجی', '/ˈklimaks/', 'Die Klimax führt zum Höhepunkt.', 'تشدید تدریجی به اوج میرسد.'],
            ['die rhetorische Frage', 'die', 'die rhetorischen Fragen', 'پرسش بلاغی', '/ʁeˈtoːʁɪʃə ˈfʁaːɡə/', 'Die rhetorische Frage regt zum Nachdenken an.', 'پرسش بلاغی به تفکر وادار میکند.'],
            ['die Metapher', 'die', 'die Metaphern', 'استعاره', '/meˈtaːfɐ/', 'Die Metapher „Brücke“ verbindet zwei Welten.', 'استعاره «پل» دو جهان را پیوند میدهد.'],
            ['die Überzeugungskraft', 'die', '—', 'نیروی اقناع', '/yːbɐˈtsɔʏɡʊŋskʁaft/', 'Seine Überzeugungskraft ist groß.', 'نیروی اقناع او زیاد است.']
          ]
        },
        p: {
          f: 'واژههای بلاغی ریشه یونانی و لاتین دارند و تکیه آنها گاه بر هجای آخر است: EpiSTROphe، AntiTHEse، ChiasMUS. صدای «ch» در «Chiasmus» و «r» در «rhetorisch» نیاز به تمرین است.',
          s: [['ch', 'Chiasmus', '/çiˈasmʊs/'], ['ph', 'Epistrophe', '/epiˈstʁoːfə/'], ['ie', 'rhetorisch', '/ʁeˈtoːʁɪʃ/'], ['x', 'Klimax', '/ˈklimaks/']],
          st: 'تکیه بر «ANApher»، «EpiSTROphe» و «AntiTHEse» است. الگوی تکیه در واژههای کلاسیک را میتوان با حفظ خود واژهها آموخت.',
          it: 'در سخنرانی اقناعی، صناعات با مکث و تأکید همراهاند؛ پرسش بلاغی با آهنگ صعودی و پاسخ نگفته، با مکث طولانیتر مشخص میشود.',
          l: ['Wir hören zu. Wir verstehen.', 'Nicht fragen, sondern handeln.', 'Wollen wir wirklich so weitermachen?'],
          m: 'Wir hören zu. Wir verstehen. Wir handeln. Nicht fragen, sondern entscheiden: Darum geht es heute.'
        },
        c: {
          s: 'در تهیه یک سخنرانی متقاعدکننده، مهم است که صناعات بلاغی در خدمت پیام باشند، نه برجستهتر از آن. یک سخنران خوب میان دلیل، احساس و اعتبار شخصی تعادل برقرار میکند و مخاطب را به مشارکت دعوت مینماید.',
          d: [
            ['A', 'Wie beginne ich die Rede am besten?', 'سخنرانی را چگونه آغاز کنم؟'],
            ['B', 'Mit einer rhetorischen Frage, zum Beispiel: „Wollen wir so weitermachen?“', 'با یک پرسش بلاغی، مثلاً: «آیا میخواهیم اینگونه ادامه دهیم؟»'],
            ['A', 'Und dann?', 'سپس؟'],
            ['B', 'Dann eine Anapher: „Wir hören, wir verstehen, wir handeln.“ Das schafft Rhythmus.', 'سپس تکرار آغازین: «ما میشنویم، میفهمیم، عمل میکنیم.» این ریتم ایجاد میکند.'],
            ['A', 'Aber zu viele Bilder wirken gekünstelt.', 'اما تصاویر بیش از حد، تصنعی بهنظر میرسند.']
          ],
          r: 'نقشآفرینی: یک سخنرانی کوتاه در سه جمله بسازید که حاوی یک Anapher، یک Antithese und eine rhetorische Frage باشد. سپس بگویید کدام محور اقناع را تقویت میکند.',
          x: [['Wir …, wir …, wir …', 'ما …، ما …، ما …'], ['Nicht …, sondern …', 'نه …، بلکه …'], ['Wollen wir wirklich …?', 'آیا واقعاً میخواهیم …؟']]
        },
        l: {
          t: 'Eine Rede wird vorbereitet',
          d: [
            ['Trainerin', 'Deine Rede überzeugt, aber sie hat noch keinen Rhythmus.', 'سخنرانت قانعکننده است، ولی هنوز ریتمی ندارد.'],
            ['Sprecher', 'Ich habe viele Beispiele, aber vielleicht zu viele.', 'مثالهای زیادی دارم، شاید خیلی زیاد.'],
            ['Trainerin', 'Versuche eine Anapher am Anfang: „Wir hören zu, wir verstehen, wir handeln.“', 'در آغاز سعی کنید تکرار آغازین داشته باشید: «ما میشنویم، میفهمیم، عمل میکنیم.»'],
            ['Sprecher', 'Und am Ende eine rhetorische Frage?', 'و در پایان یک پرسش بلاغی؟'],
            ['Trainerin', 'Genau. Aber sprich sie langsam und mach eine Pause danach.', 'دقیقاً. ولی آن را آرام بگو و بعد از آن مکث کن.'],
            ['Sprecher', 'Verstanden. Weniger Wörter, mehr Wirkung.', 'متوجه شدم. کلمات کمتر، تأثیر بیشتر.']
          ],
          q: [
            ['Was empfiehlt die Trainerin am Anfang?', ['Eine Anapher', 'Eine Klimax', 'Ein Sprichwort'], 0],
            ['Wie soll die rhetorische Frage gesprochen werden?', ['Langsam mit einer Pause danach', 'Sehr schnell', 'Mit einem Schrei'], 0]
          ]
        },
        sp: {
          p: 'یک پیام کوتاه اقناعی خطاب به همکلاسیها بدهید و از یک صنعت بلاغی و یک پرسش بلاغی بهره بگیرید.',
          m: 'Wir lernen nicht nur Wörter, wir lernen eine neue Art zu denken. Nicht auswendig lernen, sondern verstehen: Das ist unser Ziel. Wollen wir wirklich aufhören, bevor wir angekommen sind?',
          t: ['eine Anapher verwenden', 'nicht … sondern …', 'eine rhetorische Frage stellen']
        },
        r: {
          t: 'Die Kunst der Überzeugung',
          x: [
            'Wer andere überzeugen will, braucht mehr als richtige Argumente. Eine überzeugende Rede verbindet Glaubwürdigkeit, Emotion und Vernunft. Die Glaubwürdigkeit entsteht dadurch, dass die sprechende Person selbst hinter ihren Worten steht. Emotion wird nicht durch laute Worte erzeugt, sondern durch Bilder, die der Zuhörer sofort versteht. Eine Metapher wie „die Brücke zwischen zwei Welten“ ist wirkungsvoller als eine lange Erklärung. Die Vernunft schließlich verlangt nach Beispielen und nach einer klaren Reihenfolge: These, Begründung, Einwand, Entgegnung.',
            'Rhetorische Figuren sind das Werkzeug dieser Verbindung. Eine Anapher schafft Rhythmus, eine Antithese macht Gegensätze sichtbar, eine Klimax führt den Zuhörer schrittweise zu einem Höhepunkt. Doch jedes Werkzeug kann zu viel gebraucht werden. Wer jeden Satz mit einer Metapher schmückt, verliert die Aufmerksamkeit des Publikums. Deshalb gilt: Das Mittel muss zur Botschaft passen. Eine kurze rhetorische Frage am Ende einer Rede kann mehr bewirken als drei Seiten Statistik. Wer diese Balance beherrscht, überzeugt nicht durch Kunst um der Kunst willen, sondern durch Klarheit, die im Gedächtnis bleibt.'
          ],
          k: [['die Glaubwürdigkeit', 'اعتبار / باورپذیری'], ['die Botschaft', 'پیام'], ['das Werkzeug', 'ابزار'], ['die Aufmerksamkeit', 'توجه'], ['die Balance', 'تعادل']],
          q: [
            ['Welche drei Säulen nennt der Text?', ['Glaubwürdigkeit, Emotion, Vernunft', 'Statistik, Zahlen, Tabellen', 'Metapher, Ironie, Satire'], 0],
            ['Wann verliert eine Rede die Aufmerksamkeit?', ['Wenn zu viele Bilder verwendet werden', 'Wenn sie kurz ist', 'Wenn sie Beispiele enthält'], 0]
          ],
          a: ['چرا صناعات بلاغی نباید بر پیام غلبه کنند؟', 'زیرا وسیله اقناع زمانی مؤثر است که پیام را روشنتر کند. تزئین بیش از حد، حواس شنونده را از مطلب اصلی منحرف میسازد.'],
        },
        w: {
          t: 'جملات را بازنویسی کنید و سپس یک پاراگراف اقناعی بنویسید.',
          b: ['Wir hören zu, wir verstehen, wir handeln', ['Wir', 'wir', 'handeln', 'zu', 'wir', 'verstehen', 'hören']],
          g: [['„Wir hören … wir verstehen …“ ist eine ___.', 'Anapher', 'تکرار آغازین'], ['„Nicht fragen, sondern handeln“ ist eine ___.', 'Antithese', 'تضاد'], ['„Wollen wir wirklich …?“ ist eine ___.', 'rhetorische Frage', 'پرسش بلاغی']],
          m: ['یک پاراگراف کوتاه با سه صنعت بلاغی بنویسید.', 'Wir hören zu, wir verstehen, wir handeln. Nicht warten, sondern gestalten: Das ist die Aufgabe dieser Stunde. Wollen wir wirklich die Chance verpassen, etwas zu verändern? Die Antwort liegt in unserer nächsten Entscheidung.'],
          c: [
            ['Wir hören zu, wir verstehen wir handeln.', 'Wir hören zu, wir verstehen, wir handeln.', 'بین دو جمله با «wir» باید ویرگول قرار گیرد: «wir verstehen, wir handeln».'],
            ['Nicht fragen und handeln.', 'Nicht fragen, sondern handeln.', 'در Antithese از الگوی «nicht … sondern …» استفاده میشود، نه «und».'],
            ['Wollen wir wirklich so weitermachen?', 'Wollen wir wirklich so weitermachen?', 'جمله درست است و آهنگ آن در گفتار صعودی است.']
          ]
        }
      },
      {
        t: 'Feinheiten des Konjunktiv in der Wissenschaftssprache', tf: 'ظرافتهای Konjunktiv در زبان علمی', th: 'Subjunctive nuance',
        g: {
          n: 'Konjunktiv I und II in der wissenschaftlichen Argumentation',
          fa: 'در نوشتار علمی، Konjunktiv I برای نسبت دادن گفتهها به منابع و Konjunktiv II برای گزارههای فرضی و محتاطانه به کار میرود: «Die Autorin behauptet, die Werte seien verzerrt» در برابر «Die Werte wären verzerrt, wenn die Stichprobe kleiner wäre».واژه «dürfte» und «lässt sich annehmen» احتیاط را میرسانند: «Die Ergebnisse dürften übertragbar sein». ساختار «als dass» معمولاً با Konjunktiv II میآید: «Der Unterschied ist zu gering, als dass er ins Gewicht fiele». خطای رایج آن است که در همه جا Konjunktiv I به کار رود، درحالی که فرضیهها به Konjunktiv II نیاز دارند. تمایز «sei» und «wäre» دقت معنایی ایجاد میکند: نخست نقل قول، دوم حالت فرضی. همین تمایز، نوشته را از سطح B2 به سطح C1.2 میرساند.',
          f: 'Die Autorin behauptet, die Werte seien … · Es wäre denkbar, dass … · Die Ergebnisse dürften … · zu gering, als dass er ins Gewicht fiele · lässt sich annehmen, dass …',
          e: [['Die Studie kommt zu dem Schluss, dass der Effekt überschätzt wurde.', 'مطالعه به نتیجه میرسد که اثر بیش از حد برآورد شده است.'], ['Es wäre denkbar, dass andere Faktoren eine Rolle spielen.', 'ممکن است عوامل دیگری نیز نقش داشته باشند.'], ['Der Unterschied ist zu klein, als dass er statistisch relevant wäre.', 'تفاوت آنقدر کوچک است که از نظر آماری اهمیتی ندارد.'], ['Die Autorin meint, die Daten seien unvollständig.', 'نویسنده معتقد است دادهها ناقصاند.']],
          s: [['Die Forscherin meint, die Werte ___ verzerrt. (sein)', 'seien'], ['Es ___ denkbar, dass … (sein)', 'wäre'], ['Der Effekt ___ überschätzt worden sein. (dürfen)', 'dürfte']],
          q: ['کدام شکل یک گزاره فرضی و محتاطانه است؟', ['Die Werte seien verzerrt.', 'Die Werte wären verzerrt, wenn …', 'Die Werte sind verzerrt.', 'Die Werte waren verzerrt.'], 1, 'Konjunktiv II «wären» همراه با شرط، حالت فرضی را میرساند، در حالی که «seien» برای نقل قول به کار میرود.']
        },
        v: {
          s: 'Vorsichtige Aussagen',
          w: [
            ['die Annahme', 'die', 'die Annahmen', 'فرض / پنداشته', '/ˈanmaːmə/', 'Die Annahme wurde nicht bestätigt.', 'فرض تأیید نشد.'],
            ['die Wahrscheinlichkeit', 'die', 'die Wahrscheinlichkeiten', 'احتمال', '/ˈvaːɐ̯ʃaɪnlɪçkaɪt/', 'Die Wahrscheinlichkeit ist gering.', 'احتمال کم است.'],
            ['voraussichtlich', '—', '—', 'احتمالاً / طبق پیشبینی', '/ˈfoːʁaʊsziːçtlɪç/', 'Die Ergebnisse sind voraussichtlich stabil.', 'نتایج احتمالاً پایداراند.'],
            ['vermutlich', '—', '—', 'گمانهزنانه', '/fɛʁˈmuːtlɪç/', 'Die Ursache liegt vermutlich im Design.', 'علت احتمالاً در طراحی است.'],
            ['die Einschränkung', 'die', 'die Einschränkungen', 'محدودیت', '/ˈaɪnʃʁɛŋkʊŋ/', 'Diese Einschränkung muss genannt werden.', 'این محدودیت باید ذکر شود.'],
            ['bedingt', '—', '—', 'مشروط / وابسته', '/bəˈdɪŋt/', 'Das Ergebnis ist bedingt gültig.', 'نتیجه بهطور مشروط معتبر است.'],
            ['hypothetisch', '—', '—', 'فرضی', '/hypoˈteːtɪʃ/', 'Wir betrachten ein hypothetisches Szenario.', 'ما یک سناریوی فرضی را در نظر میگیریم.'],
            ['die Zurückhaltung', 'die', '—', 'احتیاط / خودداری', '/tsuːˈʁʊkhaltʊŋ/', 'Die Zurückhaltung bei Aussagen ist angebracht.', 'احتیاط در بیان گفتهها مناسب است.']
          ]
        },
        p: {
          f: 'شکلهای Konjunktiv معمولاً با پایانه «-e» و «-en» بی تکیه خوانده میشوند: SEIen، WÄRen، DÜRfte. تأکید بر ریشه فعل است، نه بر پایانه. صدای «ä» در «wäre» و «ü» در «dürfte» نیاز به تمرین دارد.',
          s: [['ä', 'wäre', '/ˈvɛːrə/'], ['ü', 'dürfte', '/ˈdʏʁftə/'], ['e', 'seien', '/ˈzaɪən/'], ['ch', 'möchte', '/ˈmœçtə/']],
          st: 'تکیه بر ریشه است: WÄRe، DÜRfte، KÖNNte. پایانهها بی تکیهاند و سریع خوانده میشوند.',
          it: 'جملات فرضی معمولاً با مکث کوتاهی پیش از «wenn» یا «als dass» گفته میشوند و آهنگ کلی نزولی است.',
          l: ['Es wäre denkbar, dass …', 'Die Ergebnisse dürften …', 'zu gering, als dass …'],
          m: 'Es wäre denkbar, dass die Werte verzerrt seien; die Autorin selbst äußert sich jedoch zurückhaltend.'
        },
        c: {
          s: 'در یک هیئت داوری علمی، باید میان آنچه یک منبع گفته و آنچه خودمان فرض میکنیم تمایز قائل شد. همین تمایز، اعتبار بحث را حفظ میکند.',
          d: [
            ['A', 'Die Autorin schreibt, die Daten seien verzerrt.', 'نویسنده مینویسد دادهها مغرباند.'],
            ['B', 'Das ist ihre Einschätzung. Unsere eigene Analyse deutet darauf hin, dass die Ursache anderswo liegt.', 'این ارزیابی اوست. تحلیل ما نشان میدهد علت جای دیگری است.'],
            ['A', 'Wäre es nicht denkbar, dass beide Faktoren wirken?', 'آیا ممکن نیست هر دو عامل اثرگذار باشند؟'],
            ['B', 'Genau das können wir hypothetisch formulieren.', 'دقیقاً همان را میتوانیم بهطور فرضی مطرح کنیم.'],
            ['A', 'Dann formulieren wir es vorsichtig: Es dürfte eine Kombination sein.', 'پس محتاطانه بیان میکنیم: احتمالاً ترکیبی از عوامل است.']
          ],
          r: 'نقشآفرینی: نتیجه یک مطالعه را نقل کنید، سپس یک فرضیه جایگزین مطرح نمایید و در نهایت با «dürfte» ارزیابی محتاطانهای بدهید.',
          x: [['Die Autorin meint, die Daten seien …', 'نویسنده معتقد است دادهها …اند.'], ['Es wäre denkbar, dass …', 'ممکن است که …'], ['Es dürfte sich um … handeln.', 'احتمالاً … مطرح است.']]
        },
        l: {
          t: 'In der Prüfungskommission',
          d: [
            ['Vorsitzender', 'Wie bewerten Sie die Hypothese der Autorin?', 'فرضیه نویسنده را چگونه ارزیابی میکنید؟'],
            ['Gutachterin', 'Sie behauptet, die Werte seien verfälscht, liefert aber keinen Beleg.', 'او ادعا میکند اعداد تحریف شدهاند، ولی مدرکی ارائه نمیدهد.'],
            ['Vorsitzender', 'Könnte es auch an der Methode liegen?', 'آیا مشکل میتواند از روش باشد؟'],
            ['Gutachterin', 'Das wäre durchaus denkbar. Die Stichprobe war jedenfalls klein.', 'این کاملاً ممکن است. نمونه در هر حال کوچک بود.'],
            ['Vorsitzender', 'Und Ihre Empfehlung?', 'و پیشنهاد شما؟'],
            ['Gutachterin', 'Eine Replikation wäre sinnvoll, bevor man die These veröffentlicht.', 'قبل از انتشار ادعا، تکرار مطالعه منطقی است.']
          ],
          q: [
            ['Was behauptet die Autorin laut Gutachterin?', ['Die Werte seien verfälscht', 'Die Methode sei perfekt', 'Die Stichprobe sei groß'], 0],
            ['Was wird empfohlen?', ['Eine Replikation', 'Eine schnelle Veröffentlichung', 'Keine weiteren Prüfungen'], 0]
          ]
        },
        sp: {
          p: 'یک ادعای علمی را نقل کنید و سپس با Konjunktiv II و «dürfte» یک فرضیه جایگزین پیشنهاد دهید.',
          m: 'Die Forscherin meint, der Effekt sei gesichert. Es wäre jedoch denkbar, dass die Stichprobe zu klein war. Der Effekt dürfte daher kleiner sein, als angenommen wurde.',
          t: ['sie meint, … sei …', 'es wäre denkbar, dass …', 'dürfte']
        },
        r: {
          t: 'Über die Sprache der Vorsicht',
          x: [
            'Wissenschaftliche Texte vermeiden unberechtigte Gewissheit. Wenn eine Forscherin schreibt „Die Daten seien unvollständig“, gibt sie eine Aussage wieder, ohne sie sich zu eigen zu machen. Schreibt sie dagegen „Die Daten wären unvollständig, wenn …“, öffnet sie einen hypothetischen Raum. Beide Formen sind korrekt, aber sie bedeuten nicht dasselbe. Der Unterschied liegt in der Haltung zur Aussage: dort Distanz zum Berichteten, hier Vorsicht gegenüber einer Möglichkeit.',
            'Hinzu kommen Wörter wie „dürfte“, „vermutlich“ und „es lässt sich annehmen“. Sie sind keine Zeichen von Unsicherheit, sondern von Verantwortung. Ein Text, der jede Vermutung als Tatsache ausgibt, verliert seine Glaubwürdigkeit. Besonders deutlich wird das bei Konstruktionen mit „als dass“: „Der Unterschied ist zu gering, als dass er ins Gewicht fiele.“ Hier verlangt die Grammatik den Konjunktiv II, weil etwas Gedachtes formuliert wird. Wer diese Feinheiten beherrscht, kann komplexe Sachverhalte darstellen, ohne mehr zu behaupten, als die Evidenz zulässt. Genau das ist die Sprache reifer wissenschaftlicher Argumentation.'
          ],
          k: [['die Distanz', 'فاصله / فاصلهگیری'], ['die Möglichkeit', 'امکان'], ['die Verantwortung', 'مسئولیت'], ['ins Gewicht fallen', 'اهمیت داشتن'], ['die Evidenz', 'شاهد']],
          q: [
            ['Was bedeutet „Die Daten seien unvollständig“?', ['Eine Aussage wird wiedergegeben', 'Eine hypothetische Möglichkeit wird eröffnet', 'Die Daten sind bewiesenermaßen falsch'], 0],
            ['Warum verlangt „als dass“ den Konjunktiv II?', ['Weil etwas Gedachtes formuliert wird', 'Weil es eine Tatsache beschreibt', 'Weil kein Verb vorhanden ist'], 0]
          ],
          a: ['چرا احتیاط در بیان علمی نشانه ضعف نیست؟', 'زیرا نشان میدهد نویسنده مرزهای دانش خود را میشناسد و تنها به اندازهای که شواهد اجازه میدهند، ادعا میکند. این رویکرد اعتبار متن را افزایش میدهد.'],
        },
        w: {
          t: 'جملات را کامل کنید و سپس یک بند علمی محتاطانه بنویسید.',
          b: ['Es wäre denkbar, dass der Effekt überschätzt wurde', ['Es', 'der', 'wäre', 'überschätzt', 'denkbar', 'dass', 'Effekt', 'wurde']],
          g: [['Die Autorin meint, die Werte ___ verzerrt. (sein)', 'seien', 'Konjunktiv I در نقل قول'], ['Es ___ sinnvoll, eine Replikation durchzuführen. (sein)', 'wäre', 'Konjunktiv II در فرض'], ['Die Ergebnisse ___ übertragbar sein. (dürfen)', 'dürften', 'احتیاط علمی']],
          m: ['یک بند کوتاه علمی بنویسید.', 'Die Autorin meint, die Werte seien verzerrt. Es wäre jedoch denkbar, dass die Stichprobe zu klein war. Die Ergebnisse dürften daher nur bedingt übertragbar sein. Eine Replikation wäre sinnvoll, bevor man die These veröffentlicht.'],
          c: [
            ['Die Autorin meint, die Werte sind verzerrt.', 'Die Autorin meint, die Werte seien verzerrt.', 'در نقل قول علمی از Konjunktiv I «seien» استفاده میشود، نه Indikativ «sind».'],
            ['Es ist denkbar, dass …', 'Es wäre denkbar, dass …', 'برای بیان حالت فرضی از Konjunktiv II «wäre» بهره میگیریم.'],
            ['Zu klein, als dass es relevant ist.', 'Zu klein, als dass es relevant wäre.', 'پس از «als dass» معمولاً Konjunktiv II میآید: «wäre».',]
          ]
        }
      },
      {
        t: 'Internationale Zusammenarbeit und globale Themen', tf: 'همکاری بینالمللی و موضوعات جهانی', th: 'Global issues',
        g: {
          n: 'Wortschatz zu Globalisierung und Zusammenarbeit',
          fa: 'برای بحث درباره همکاری بینالمللی به واژگان و ساختارهای دقیقی نیاز است: die Übereinkunft (توافق)، das Abkommen (قرارداد), die Nachhaltigkeit (پایداری), die Ressourcenknappheit (کمبود منابع), der Klimawandel (تغییر اقلیم), die Verpflichtung (تعهد) und die Umsetzung (اجرا). فعلهای مهم عبارتاند از sich verpflichten (متعهد شدن), abstimmen (هماهنگ کردن) und fördern (ترویج کردن). ترکیبهای رایج: im Rahmen von, aufgrund von, im Hinblick auf und in Abstimmung mit. در سطح C1.2 مهم است که بتوان میان پیشنهاد، تعهد و اقدام واقعی تمایز قائل شد و از عبارات مبهم پرهیز کرد.',
          f: 'die Übereinkunft · das Abkommen · im Rahmen von · in Abstimmung mit · sich verpflichten · die Umsetzung · im Hinblick auf',
          e: [['Die Länder haben sich verpflichtet, die Emissionen zu senken.', 'کشورها متعهد شدهاند انتشار گازها را کاهش دهند.'], ['Das Abkommen wurde im Rahmen einer internationalen Konferenz unterzeichnet.', 'قرارداد در چارچوب یک کنفرانس بینالمللی امضا شد.'], ['In Abstimmung mit den Partnern wurde ein Zeitplan erstellt.', 'با هماهنگی شرکا، یک جدول زمانی تهیه شد.'], ['Im Hinblick auf die Ressourcenknappheit sind neue Modelle nötig.', 'با توجه به کمبود منابع، الگوهای جدیدی لازم است.']],
          s: [['Die Staaten haben sich ___, Emissionen zu senken. (verpflichten)', 'verpflichtet'], ['Das ___ wurde letztes Jahr unterzeichnet. (Abkommen)', 'Abkommen'], ['___ Abstimmung mit den Partnern', 'In']],
          q: ['کدام عبارت بیانگر هماهنگی با شرکا است؟', ['Im Hinblick auf die Partner', 'In Abstimmung mit den Partnern', 'Aufgrund der Partner', 'Ohne die Partner'], 1, '«in Abstimmung mit» بهمعنای هماهنگی با کسی یا نهادی است و برای توصیف همکاری به کار میرود.']
        },
        v: {
          s: 'Globale Themen',
          w: [
            ['die Übereinkunft', 'die', 'die Übereinkünfte', 'توافق', '/yːbɐˈkʏnft/', 'Nach langen Gesprächen kam eine Übereinkunft zustande.', 'پس از مذاکرات طولانی، توافقی حاصل شد.'],
            ['das Abkommen', 'das', 'die Abkommen', 'قرارداد / موافقتنامه', '/apˈkoːmn̩/', 'Das Abkommen trat im Januar in Kraft.', 'قرارداد از ژانویه لازمالاجرا شد.'],
            ['die Nachhaltigkeit', 'die', '—', 'پایداری', '/ˈnaːxhaltɪçkaɪt/', 'Nachhaltigkeit ist ein zentrales Ziel.', 'پایداری یک هدف محوری است.'],
            ['die Ressourcenknappheit', 'die', '—', 'کمبود منابع', '/ʁeˈsɔʁsn̩ˌknaphaɪt/', 'Die Ressourcenknappheit verlangt neue Lösungen.', 'کمبود منابع مستلزم راهحلهای جدید است.'],
            ['die grenzüberschreitende Zusammenarbeit', 'die', '—', 'همکاری فرامرزی', '/ˈɡʁɛntsyːbɐʃʁaɪtəndə tsʊˈzamənʔaʁbaɪt/', 'Grenzüberschreitende Zusammenarbeit ist entscheidend.', 'همکاری فرامرزی تعیینکننده است.'],
            ['die Verpflichtung', 'die', 'die Verpflichtungen', 'تعهد', '/fɛʁˈpflɪçtʊŋ/', 'Die Verpflichtungen wurden genau formuliert.', 'تعهدها با دقت تدوین شدند.'],
            ['der Klimawandel', 'der', '—', 'تغییر اقلیم', '/ˈkliːmaˌvandl̩/', 'Der Klimawandel betrifft alle Regionen.', 'تغییر اقلیم همه مناطق را تحت تأثیر قرار میدهد.'],
            ['die Umsetzung', 'die', 'die Umsetzungen', 'اجرا / پیادهسازی', '/ˈʊmzɛtsʊŋ/', 'Die Umsetzung verzögerte sich um ein Jahr.', 'اجرا یک سال به تأخیر افتاد.']
          ]
        },
        p: {
          f: 'ترکیبهای طولانی در واژگان جهانی معمولاً تکیه بر جزء نخست دارند: GRENZüberschreitend، RESSOURcenknappheit، KLIMAwandel. صدای «ü» و «sch» و «ch» نیاز به تمریناند.',
          s: [['ü', 'Übereinkunft', '/yːbɐˈaɪnkʊnft/'], ['sch', 'grenzüberschreitend', '/ˈɡʁɛntsyːbɐʃʁaɪtənt/'], ['ch', 'Nachhaltigkeit', '/ˈnaːxhaltɪçkaɪt/'], ['a', 'Abkommen', '/apˈkoːmn̩/']],
          st: 'تکیه بر نخستین جزء ترکیب است: NACHhaltigkeit، KLIMAwandel، GRENZüberschreitende Zusammenarbeit.',
          it: 'در متون دیپلماتیک آهنگ آرام و نزولی است؛ فهرستهای تعهدات معمولاً با مکثهای کوتاه میان بندها خوانده میشوند.',
          l: ['Die Übereinkunft', 'Im Hinblick auf die Nachhaltigkeit', 'In Abstimmung mit den Partnern'],
          m: 'Im Rahmen der Übereinkunft haben sich die Staaten verpflichtet, die Umsetzung gemeinsam und im Hinblick auf die Nachhaltigkeit zu prüfen.'
        },
        c: {
          s: 'در مذاکرات بینالمللی مهم است که میان یک بیان کلی و یک تعهد مشخص تمایز قائل شوید. عباراتی مانند «Wir werden uns bemühen» و «Wir verpflichten uns» بار حقوقی متفاوتی دارند.',
          d: [
            ['A', 'Was haben die Partner konkret vereinbart?', 'شرکا دقیقاً چه توافقی کردهاند؟'],
            ['B', 'Sie haben sich verpflichtet, die Emissionen bis 2030 zu senken.', 'آنها متعهد شدهاند تا سال ۲۰۳۰ انتشار گازها را کاهش دهند.'],
            ['A', 'Und wie sieht die Umsetzung aus?', 'و اجرا چگونه است؟'],
            ['B', 'Ein Zeitplan wird in Abstimmung mit allen Partnern erstellt.', 'یک جدول زمانی با هماهنگی همه شرکا تهیه میشود.'],
            ['A', 'Dann ist die Übereinkunft mehr als nur ein Statement.', 'پس توافق چیزی بیش از یک بیانیه است.']
          ],
          r: 'نقشآفرینی: یک توافق فرضی را توصیف کنید. بگویید چه تعهداتی داده شده، چگونه اجرا میشود و کدام چالشها باقی ماندهاند.',
          x: [['Wir verpflichten uns zu …', 'ما متعهد میشویم به …'], ['In Abstimmung mit …', 'با هماهنگی …'], ['Die Umsetzung steht noch aus.', 'اجرا هنوز انجام نشده است.']]
        },
        l: {
          t: 'Eine internationale Sitzung',
          d: [
            ['Vorsitzende', 'Wir beginnen mit dem Bericht zur Umsetzung der Übereinkunft.', 'با گزارشی درباره اجرای توافق آغاز میکنیم.'],
            ['Delegierter', 'In Abstimmung mit den Nachbarländern wurde ein Zeitplan erarbeitet.', 'با هماهنگی کشورهای همسایه، جدول زمانی تهیه شد.'],
            ['Vorsitzende', 'Und die Ressourcenknappheit?', 'و کمبود منابع؟'],
            ['Delegierter', 'Sie bleibt das größte Hindernis, besonders im Hinblick auf die Nachhaltigkeit.', 'همچنان بزرگترین مانع است، بهویژه از نظر پایداری.'],
            ['Vorsitzende', 'Welche Verpflichtung können wir heute konkret eingehen?', 'امروز کدام تعهد مشخص میتوانیم بپذیریم؟'],
            ['Delegierter', 'Wir sagen die finanzielle Unterstützung für zwei weitere Projekte zu.', 'ما حمایت مالی دو پروژه دیگر را متعهد میشویم.']
          ],
          q: [
            ['Was bleibt das größte Hindernis?', ['Die Ressourcenknappheit', 'Der Zeitplan', 'Die Übereinkunft'], 0],
            ['Was wird konkret zugesagt?', ['Finanzielle Unterstützung', 'Ein neues Abkommen', 'Eine Konferenz'], 0]
          ]
        },
        sp: {
          p: 'یک چالش جهانی را بگویید، سپس بگویید کدام تعهد و کدام اقدام عملی برای آن لازم است.',
          m: 'Der Klimawandel betrifft alle Länder. Im Rahmen der Übereinkunft haben wir uns verpflichtet, den Verbrauch zu senken. Die Umsetzung muss in Abstimmung mit den Partnern erfolgen, sonst bleibt sie nur ein Wort.',
          t: ['im Rahmen von …', 'sich verpflichten, … zu …', 'in Abstimmung mit …']
        },
        r: {
          t: 'Vom Abkommen zur Umsetzung',
          x: [
            'Internationale Abkommen werden oft gefeiert, bevor sie wirken. Ein Text mag präzise formuliert sein und viele Verpflichtungen enthalten; entscheidend ist jedoch, was daraus folgt. Die Erfahrung zeigt, dass die Umsetzung häufig an zwei Punkten scheitert: an fehlenden Ressourcen und an unterschiedlichen Erwartungen der Partner. Wer im Hinblick auf die Nachhaltigkeit planen will, muss deshalb nicht nur Ziele nennen, sondern auch Zuständigkeiten, Zeitpläne und Prüfverfahren festlegen. Eine Übereinkunft ohne klare Struktur bleibt eine Absichtserklärung.',
            'Ein weiterer Punkt ist die Sprache der Zusammenarbeit. Begriffe wie „ Förderung“ oder „Unterstützung“ klingen positiv, sagen aber wenig über Umfang und Dauer aus. Deshalb verwenden erfahrene Verhandler konkrete Formulierungen: Wer gibt was, bis wann und unter welchen Bedingungen? In Abstimmung mit allen Beteiligten entsteht so ein Plan, der überprüft werden kann. Natürlich bleiben politische Spannungen und wirtschaftliche Interessen bestehen. Doch gerade in einem solchen Umfeld ist präzise Sprache ein Werkzeug des Vertrauens. Wer seine Verpflichtungen klar benennt, kann auch Rechenschaft ablegen − und das ist die Grundlage jeder dauerhaften grenzüberschreitenden Zusammenarbeit.'
          ],
          k: [['die Absichtserklärung', 'اعلامیه قصد'], ['die Zuständigkeit', 'صلاحیت / مسئولیت'], ['das Prüfverfahren', 'رویه بررسی'], ['der Verhandler', 'مذاکرهکننده'], ['die Rechenschaft', 'پاسخگویی']],
          q: [
            ['Woran scheitert die Umsetzung laut Text oft?', ['An fehlenden Ressourcen und unterschiedlichen Erwartungen', 'An zu langen Abkommen', 'An zu wenigen Zielen'], 0],
            ['Was schafft Vertrauen?', ['Klare Formulierungen der Verpflichtungen', 'Viele allgemeine Wörter', 'Keine Zeitpläne'], 0]
          ],
          a: ['چرا تمایز میان توافق و اجرا اهمیت دارد؟', 'زیرا یک قرار قدیمی تنها زمانی ارزشمند است که اقدامهای مشخص، مسئولیتها و زمانبندی روشن داشته باشد. در غیر این صورت، تنها یک بیانیه کلی باقی میماند.'],
        },
        w: {
          t: 'جملات را تبدیل کنید و سپس خلاصهای از یک توافق بنویسید.',
          b: ['Die Staaten haben sich verpflichtet, die Emissionen zu senken', ['Die', 'sich', 'Staaten', 'die', 'haben', 'Emissionen', 'verpflichtet', 'zu', 'senken']],
          g: [['Die Länder haben sich ___, zu handeln. (verpflichten)', 'verpflichtet', 'تعهد'], ['___ Abstimmung mit den Partnern', 'In', 'هماهنگی'], ['Die ___ steht noch aus. (umsetzen)', 'Umsetzung', 'اجرا']],
          m: ['خلاصهای کوتاه از یک توافق فرضی بنویسید.', 'Im Rahmen der Übereinkunft haben sich die Staaten verpflichtet, den Energieverbrauch zu senken. In Abstimmung mit den Partnern wurde ein Zeitplan erstellt. Die Umsetzung soll bis 2030 erfolgen. Im Hinblick auf die Ressourcenknappheit sind zusätzliche Prüfungen vorgesehen.'],
          c: [
            ['Wir verpflichten uns die Emissionen senken.', 'Wir verpflichten uns, die Emissionen zu senken.', 'پس از «sich verpflichten» فعل با «zu + Infinitiv» و ویرگول میآید.'],
            ['Aufgrund von den Ressourcen', 'Aufgrund der Ressourcen', 'پس از «aufgrund» فقط Genitiv به کار میرود: «aufgrund der Ressourcen».'],
            ['In Abstimmung die Partner', 'In Abstimmung mit den Partnern', 'ساختار درست «in Abstimmung mit + Dativ» است.']
          ]
        }
      },
      {
        t: 'Interkulturelle Kommunikation und pragmatische Angemessenheit', tf: 'ارتباط بینفرهنگی و تناسب pragmatisch', th: 'Intercultural pragmatics',
        g: {
          n: 'Interkulturelle Pragmatik',
          fa: 'در ارتباط بینفرهنگی، منظور تنها از روی لفظ فهمیده نمیشود. عواملی چون میزان صراحت، فاصله اجتماعی، شیوههای مؤدبانه، گفتوگوی کوچک و نحوه نوبتگیری در مکالمه بر معنا اثر میگذارند. در آلمانی تمایز du und Sie، عبارتهایی مانند «Könnten Sie …?» und «Ich möchte das einmal anders formulieren» و پرهیز از تحمیل نظر، ابزارهای تناسب pragmatischاند. هنگامی که سوءتفاهمی پیش میآید، عباراتی چون «Wenn ich Sie richtig verstehe, …» und «Darf ich das kurz klarstellen?» به حل آن کمک میکنند. در سطح C1.2 زبانآموز باید بتواند لحن خود را بسنجد و بسنجد که آیا صراحت او در فرهنگ مقابل مناسب است یا خیر.',
          f: 'die Angemessenheit · die Höflichkeitsstrategie · das Missverständnis · die Rückmeldung · Wenn ich Sie richtig verstehe, … · Darf ich das kurz klarstellen? · Könnten Sie …?',
          e: [['Könnten Sie den Termin vielleicht verschieben?', 'میتوانید تاریخ جلسه را جابهجا کنید؟'], ['Wenn ich Sie richtig verstehe, geht es um die Prioritäten.', 'اگر درست متوجه شده باشم، بحث بر سر اولویتهاست.'], ['Darf ich das kurz klarstellen, bevor wir weiterreden?', 'پیش از ادامه بحث، میتوانم یک نکته را روشن کنم؟'], ['Ich möchte das einmal anders formulieren.', 'من میخواهم این را بهگونهای دیگر بیان کنم.']],
          s: [['___ Sie mir helfen? (können)', 'Könnten'], ['Wenn ich Sie richtig ___, …', 'verstehe'], ['Darf ich das kurz ___. (klarstellen)', 'klarstellen']],
          q: ['کدام عبارت بهطور مؤدبانهای یک سوءتفاهم را حل میکند؟', ['Sie haben das falsch verstanden.', 'Wenn ich Sie richtig verstehe, geht es um …', 'Das ist klar, oder?', 'Sie irren sich.'], 1, 'این الگوی مؤدبانه، درک خود را بهطور موقتی مطرح میکند و به طرف مقابل فرصت اصلاح میدهد.'],
        },
        v: {
          s: 'Interkulturelle Begriffe',
          w: [
            ['die Angemessenheit', 'die', '—', 'تناسب موقعیتی', '/ˈaŋɡəmeːsn̩haɪt/', 'Die Angemessenheit der Antwort war entscheidend.', 'تناسب پاسخ تعیینکننده بود.'],
            ['die Höflichkeitsstrategie', 'die', 'die Höflichkeitsstrategien', 'راهبرد مؤدبانه', '/ˈhœflɪçkaɪtsʃtʁateɡiː/', 'Eine Höflichkeitsstrategie kann indirekt sein.', 'یک راهبرد مؤدبانه میتواند غیرمستقیم باشد.'],
            ['das Missverständnis', 'das', 'die Missverständnisse', 'سوءتفاهم', '/mɪsfɛʁˈʃtɛntnɪs/', 'Das Missverständnis wurde schnell geklärt.', 'سوءتفاهم بهسرعت روشن شد.'],
            ['die Rückmeldung', 'die', 'die Rückmeldungen', 'بازخورد / پاسخ', '/ˈʁʏkmɛldʊŋ/', 'Eine kurze Rückmeldung ist hilfreich.', 'یک بازخورد کوتاه مفید است.'],
            ['die Verständigung', 'die', '—', 'تفاهم / تبادل نظر', '/fɛʁˈʃtɛntɪɡʊŋ/', 'Die Verständigung zwischen den Teams wurde besser.', 'تفاهم میان تیمها بهتر شد.'],
            ['die Zurückhaltung', 'die', '—', 'احتیاط / خودداری', '/tsuːˈʁʊkhaltʊŋ/', 'Etwas Zurückhaltung ist in Gesprächen oft sinnvoll.', 'مقداری احتیاط در گفتوگوها اغلب مناسب است.'],
            ['unmittelbar', '—', '—', 'مستقیم / بیواسطه', '/ˈʊnmɪtl̩baːɐ̯/', 'Er spricht sehr unmittelbar.', 'او خیلی مستقیم صحبت میکند.'],
            ['die Beziehungspflege', 'die', '—', 'پرورش رابطه', '/bəˈtsiːʊŋspflɛɡə/', 'Beziehungspflege gehört zur Zusammenarbeit.', 'پرورش رابطه بخشی از همکاری است.']
          ]
        },
        p: {
          f: 'عبارات مؤدبانه معمولاً با آهنگ نرمتر و تکیه کمتر گفته میشوند: KÖNnten Sie …، DARF ich … . «ü» در «Höflichkeit» und «Zurückhaltung» و «ch» در «mich» نیاز به تمریناند.',
          s: [['ö', 'Höflichkeit', '/ˈhœflɪçkaɪt/'], ['ü', 'Zurückhaltung', '/tsuːˈʁʊkhaltʊŋ/'], ['ch', 'mich', '/mɪç/'], ['ck', 'Rückmeldung', '/ˈʁʏkmɛldʊŋ/']],
          st: 'تکیه بر فعل یا اسم کلیدی است: KÖNnten SIE …، DARF ich das KURZ klarstellen؟ واژههای مؤدبانه manند.',
          it: 'پرسش مؤدبانه با آهنگ صعودی ملایم پایان مییابد؛ اگر بخواهید سوءتفاهمی را حل کنید، لحن باید آرام و بدون تأکید بر اشتباه طرف مقابل باشد.',
          l: ['Könnten Sie das bitte wiederholen?', 'Wenn ich Sie richtig verstehe, …', 'Darf ich das kurz klarstellen?'],
          m: 'Könnten wir den Punkt noch einmal besprechen? Wenn ich Sie richtig verstehe, geht es um die Prioritäten, nicht um die Frist.'
        },
        c: {
          s: 'در یک تیم بینالمللی، یک جمله مستقیم ممکن است بیادبانه تلقی شود، حتی اگر از نظر دستوری درست باشد. بنابراین مهم است که قبل از واکنش، منظور طرف مقابل را بازپرسید و سپس نظر خود را مطرح نمایید.',
          d: [
            ['A', 'Das ist nicht meine Aufgabe.', 'این وظیفه من نیست.'],
            ['B', 'Wenn ich Sie richtig verstehe, brauchen Sie Unterstützung bei der Abgrenzung.', 'اگر درست متوجه شده باشم، شما در زمینه تعیین مرز وظایف نیاز به کمک دارید.'],
            ['A', 'Ja, genau. Ich wollte nur nicht unhöflich klingen.', 'بله، دقیقاً. من فقط نمیخواستم بیادبانه بهنظر برسم.'],
            ['B', 'Verstanden. Darf ich vorschlagen, dass wir die Zuständigkeiten kurz notieren?', 'متوجه شدم. میتوانم پیشنهاد کنم مسئولیتها را بهاختصار یادداشت کنیم؟'],
            ['A', 'Gute Idee. Das hilft allen.', 'ایده خوبی است. این به همه کمک میکند.']
          ],
          r: 'نقشآفرینی: یک سوءتفاهم کوتاه در تیمی بینالمللی ایجاد کنید و آن را با سه عبارت مؤدبانه حل نمایید. از «Wenn ich Sie richtig verstehe» و «Darf ich …» استفاده کنید.',
          x: [['Wenn ich Sie richtig verstehe, …', 'اگر درست متوجه شده باشم، …'], ['Darf ich das kurz klarstellen?', 'میتوانم یک نکته را کوتاه روشن کنم؟'], ['Könnten wir …?', 'میتوانیم …؟']]
        },
        l: {
          t: 'Ein Missverständnis im Team',
          d: [
            ['Leila', 'Der Bericht ist schon an die Kunden gegangen.', 'گزارش قبلاً به مشتریها فرستاده شده است.'],
            ['Jonas', 'Wie bitte? Ich dachte, wir wollten ihn erst prüfen.', 'چی؟ من فکر میکردم قرار بود اول آن را بررسی کنیم.'],
            ['Leila', 'Wenn ich Sie richtig verstehe, geht es um die Freigabe, nicht um den Inhalt.', 'اگر درست متوجه شده باشم، بحث بر سر تأیید است، نه محتوا.'],
            ['Jonas', 'Genau. Ich habe die Version nur als Entwurf verstanden.', 'دقیقاً. من آن نسخه را فقط پیشنویس فهمیدم.'],
            ['Leila', 'Das ist mein Fehler. Darf ich das kurz klarstellen und allen eine Nachricht schicken?', 'تقصیر من است. میتوانم کوتاه توضیح دهم و برای همه پیامی بفرستم؟'],
            ['Jonas', 'Bitte. Eine kurze Rückmeldung hilft weiter.', 'لطفاً. یک بازخورد کوتاه مفید است.']
          ],
          q: [
            ['Worum geht es laut Leila?', ['Um die Freigabe', 'Um den Inhalt', 'Um den Kunden'], 0],
            ['Was schlägt Leila vor?', ['Eine kurze Nachricht an alle', 'Eine neue Sitzung', 'Keine Erklärung'], 0]
          ]
        },
        sp: {
          p: 'یک سوءتفاهم فرضی را بگویید و آن را با دو عبارت مؤدبانه حل کنید. بگویید چرا لحن شما مناسب است.',
          m: 'Der Kollege hat meine E-Mail als Kritik verstanden. Wenn ich ihn richtig verstehe, fühlt er sich übergangen. Darf ich das kurz klarstellen? Ich wollte nur eine Frage stellen, nicht seine Arbeit bewerten.',
          t: ['wenn ich Sie richtig verstehe …', 'darf ich das kurz klarstellen?', 'könnten wir …?']
        },
        r: {
          t: 'Über das richtige Maß an Direktheit',
          x: [
            'In internationalen Teams scheitern Projekte selten an der Grammatik, sondern an unausgesprochenen Erwartungen. Ein Satz wie „Das machen wir so“ kann in einem Kontext selbstverständlich und in einem anderen wie ein Befehl wirken. Deshalb ist pragmatische Angemessenheit keine nebensächliche Höflichkeit, sondern eine fachliche Fähigkeit. Wer die Beziehungspflege ernst nimmt, fragt nach, bevor er widerspricht, und formuliert Einwände als Vorschläge. Das verlangsamt das Gespräch kurzfristig, macht es aber langfristig verlässlicher.',
            'Ein bewährtes Mittel ist die Rückmeldung: „Wenn ich Sie richtig verstehe, …“ Damit wird die eigene Deutung sichtbar, ohne sie als endgültig hinzustellen. Ebenso hilfreich ist „Darf ich das kurz klarstellen?“ Es öffnet Raum für eine Erklärung, ohne jemanden zu beschämen. Naturgemäß gibt es keine Formel, die in jeder Kultur passt. Gerade deshalb ist Zurückhaltung wichtig: Man sollte nicht zu schnell annehmen, dass ein Gegenüber unhöflich war. Oft ist nur die Art anders, wie Zustimmung, Kritik oder Zeitdruck ausgedrückt werden. Wer diese Unterschiede erkennt, kann auch in schwierigen Situationen besonnen und wirksam handeln.',
          ],
          k: [['die Erwartung', 'انتظار'], ['der Befehl', 'دستور'], ['die Deutung', 'تفسیر'], ['beschämen', 'شرمسار کردن'], ['naturgemäß', 'طبیعتاً']],
          q: [
            ['Woran scheitern Projekte in internationalen Teams oft?', ['An unausgesprochenen Erwartungen', 'An fehlenden Grammatikkenntnissen', 'An zu langen E-Mails'], 0],
            ['Was bewirkt die Rückmeldung?', ['Sie macht die eigene Deutung sichtbar', 'Sie beendet das Gespräch', 'Sie ersetzt alle Argumente'], 0]
          ],
          a: ['چرا یک جمله ساده میتواند در فرهنگهای مختلف متفاوت فهمیده شود؟', 'زیرا بار pragmatisch یک جمله به میزان صراحت، فاصله اجتماعی و عادتهای گفتوگویی بستگی دارد. همان جمله میتواند در جایی عادی و در جای دیگری دستورآمیز تلقی شود.']
        },
        w: {
          t: 'جملات مستقیم را مؤدبانه بازنویسی کنید و سپس یک ایمیل کوتاه بنویسید.',
          b: ['Könnten Sie den Termin bitte verschieben', ['Könnten', 'den', 'Sie', 'bitte', 'Termin', 'verschieben']],
          g: [['___ Sie mir helfen? (können)', 'Könnten', 'درخواست مؤدبانه'], ['Wenn ich Sie richtig ___, …', 'verstehe', 'بازخورد محتاطانه'], ['Darf ich das kurz ___. (klarstellen)', 'klarstellen', 'درخواست توضیح']],
          m: ['یک ایمیل کوتاه و مؤدبانه بنویسید.', 'Sehr geehrte Frau Kollegin,\nwenn ich Sie richtig verstehe, geht es in der E-Mail um die Prioritäten. Darf ich das kurz klarstellen? Ich hatte die Frist anders verstanden. Könnten wir den Termin nächste Woche noch einmal besprechen?\nViele Grüße'],
          c: [
            ['Sie haben das falsch verstanden.', 'Wenn ich Sie richtig verstehe, geht es um …', 'جمله نخست طرف مقابل را مستقیم متهم میکند؛ بازخورد محتاطانه مناسبتر است.'],
            ['Kannst du mir das sagen?', 'Könnten Sie mir das sagen?', 'برای مخاطب رسمی از «Könnten Sie» و «Sie» استفاده میشود.'],
            ['Darf ich klarstellen das?', 'Darf ich das kurz klarstellen?', 'ترتیب درست «das kurz klarstellen» است و «kurz» پیش از مصدر میآید.']
          ]
        }
      },
      {
        t: 'Einen Essay oder ein Exposé schreiben', tf: 'نوشتن Essay یا Exposé', th: 'Essay & proposal writing',
        g: {
          n: 'Essay und Exposé: Struktur und Präzision',
          fa: 'Essay و Exposé هر دو متنهای ساختاریافاند، ولی هدف متفاوتی دارند. Essay با یک These آغاز میشود، در Hauptteil دلیلها و مثالها را میآورد، یک Gegenposition را بررسی میکند و در Schluss به یک Synthese میرسد. Exposé شامل Forschungsfrage، Forschungsstand، Methodik، Gliederung، Zeitplan und Literatur ist. ترکیبهای نزدیک به زبان مادری مانند «eine Frage aufwerfen»، «ein Argument entkräften»، «zu einem Ergebnis gelangen»، «einen Beitrag leisten» und «den Blick schärfen» متن را طبیعی و دقیق میسازد. پرهیز از Anglicismen ناخواسته و دقت در حروف اضافه، از ویژگیهای مرحله گذار به C2 است.',
          f: 'eine Frage aufwerfen · ein Argument entkräften · zu einem Ergebnis gelangen · einen Beitrag leisten · den Blick schärfen · die Forschungsfrage · der Forschungsstand',
          e: [['Der Aufsatz wirft die Frage auf, wie Erinnerung sprachlich geformt wird.', 'مقاله این پرسش را مطرح میکند که حافظه چگونه در زبان شکل میگیرد.'], ['Dieses Argument lässt sich durch neue Daten entkräften.', 'این دلیل را میتوان با دادههای جدید رد کرد.'], ['Die Arbeit leistet einen Beitrag zur Klärung des Begriffs.', 'این کار به روشن شدن مفهوم کمک میکند.'], ['Im Schlussteil gelangt die Autorin zu einer differenzierten Synthese.', 'در بخش پایانی، نویسنده به ترکیبی دقیق میرسد.']],
          s: [['Der Text ___ eine wichtige Frage auf. (werfen)', 'wirft'], ['Das Argument wurde ___. (entkräften)', 'entkräftet'], ['Die Studie leistet einen ___ zur Forschung. (beitragen)', 'Beitrag']],
          q: ['کدام عبارت بهمعنای «رد کردن یک دلیل» است؟', ['eine Frage aufwerfen', 'ein Argument entkräften', 'einen Beitrag leisten', 'den Blick schärfen'], 1, '«entkräften» بهمعنای بیاعتبار کردن یا رد کردن دلیل است، در حالی که بقیه عبارات معانی دیگری دارند.']
        },
        v: {
          s: 'Wissenschaftliches Schreiben',
          w: [
            ['das Exposé', 'das', 'die Exposés', 'طرح تحقیق / پیشنویس', '/ɛkspoˈzeː/', 'Das Exposé wurde dem Betreuer geschickt.', 'طرح تحقیق به استاد راهنما فرستاده شد.'],
            ['die Forschungsfrage', 'die', 'die Forschungsfragen', 'پرسش پژوهش', '/ˈfɔʁʃʊŋsfʁaːɡə/', 'Die Forschungsfrage ist zu breit.', 'پرسش پژوهش بیش از حد گسترده است.'],
            ['der Forschungsstand', 'der', '—', 'سابقه پژوهش', '/ˈfɔʁʃʊŋsʃtant/', 'Der Forschungsstand wird kurz dargestellt.', 'سابقه پژوهش بهاختصار بیان میشود.'],
            ['die Methodik', 'die', 'die Methodiken', 'روششناسی', '/metoˈdiːk/', 'Die Methodik muss begründet werden.', 'روششناسی باید توجیه شود.'],
            ['die Gliederung', 'die', 'die Gliederungen', 'ساختاربندی / فصلبندی', '/ˈɡliːdərʊŋ/', 'Die Gliederung ist logisch aufgebaut.', 'ساختاربندی منطقی است.'],
            ['die Literatur', 'die', '—', 'منابع / ادبیات پژوهش', '/lɪtɛʁaˈtuːɐ̯/', 'Die Literatur ist im Anhang aufgeführt.', 'منابع در پیوست فهرست شدهاند.'],
            ['entkräften', '—', '—', 'رد کردن / بیاعتبار ساختن', '/ɛntˈkʁɛftn̩/', 'Ein Gegenbeispiel entkräftet die These.', 'یک مثال نقض، ادعا را رد میکند.'],
            ['die Synthese', 'die', 'die Synthesen', 'ترکیب / جمعپندی', '/zʏnˈteːzə/', 'Am Ende steht eine klare Synthese.', 'در پایان، یک جمعپندی روشن قرار دارد.']
          ]
        },
        p: {
          f: 'واژههای مرکب علمی تکیه بر جزء نخست دارند: FORSCHUNGSfrage، FORSCHUNGSstand، GLIEDERung. صدای «sch» در «Forschung» و «g» در «Gliederung» نیاز به تمرین است.',
          s: [['sch', 'Forschung', '/ˈfɔʁʃʊŋ/'], ['g', 'Gliederung', '/ˈɡliːdərʊŋ/'], ['eu', 'Literatur', '/lɪtɛʁaˈtuːɐ̯/'], ['z', 'Synthese', '/zʏnˈteːzə/']],
          st: 'تکیه بر جزء نخست ترکیب است: FORSCHUNGSFRAGE، FORSCHUNGSSTAND. در واژه «Exposé» تکیه بر هجای آخر است.',
          it: 'هنگام ارائه طرح تحقیق، فهرستها با مکث کوتاه و آهنگ نزولی خوانده میشوند تا ساختار مطلب مشخص گردد.',
          l: ['Die Forschungsfrage', 'Der Forschungsstand', 'Eine klare Synthese'],
          m: 'Das Exposé stellt die Forschungsfrage dar, erläutert den Forschungsstand und begründet die gewählte Methodik.'
        },
        c: {
          s: 'در جلسه با استاد راهنما، طرح تحقیق بهطور خلاصه ارائه میشود: پرسش، پیشینه، روش و ساختار. مهم است که نویسنده بگوید کدام شکاف پژوهشی را پر میکند و چرا روش انتخابشده مناسب است.',
          d: [
            ['A', 'Zeigen Sie mir bitte Ihr Exposé.', 'لطفاً طرح تحقیقتان را به من نشان دهید.'],
            ['B', 'Die Forschungsfrage lautet: Wie wirken Metaphern in politischen Reden?', 'پرسش پژوهش این است: استعارهها در سخنرانیهای سیاسی چگونه اثر میگذارند؟'],
            ['A', 'Und der Forschungsstand?', 'و پیشینه پژوهش؟'],
            ['B', 'Er ist unterteilt in drei Ansätze, die ich kurz entkräfte.', 'آن به سه رویکرد تقسیم شده که من بهاختصار آنها را نقد میکنم.'],
            ['A', 'Gut. Dann schärfen Sie den Blick für die Methodik.', 'خب. پس نگاه خود را بر روششناسی متمرکز کنید.']
          ],
          r: 'نقشآفرینی: طرح تحقیق کوتاهی ارائه کنید. پرسش، پیشینه، روش و ساختار را بگویید و توضیح دهید چه کمکی به پژوهش میکند.',
          x: [['Die Forschungsfrage lautet …', 'پرسش پژوهش این است …'], ['Ich leiste einen Beitrag zur …', 'من به … کمک میکنم.'], ['Die Gliederung ist klar.', 'ساختاربندی روشن است.']]
        },
        l: {
          t: 'Ein Gespräch mit dem Betreuer',
          d: [
            ['Betreuer', 'Ihr Exposé ist gut lesbar. Wo liegt die Forschungsfrage?', 'طرح تحقیقتان خواندنی است. پرسش پژوهش کجاست؟'],
            ['Studentin', 'Am Anfang des zweiten Abschnitts: Wie werden Erinnerungen sprachlich geformt?', 'در آغاز بند دوم: خاطرات چگونه در زبان شکل میگیرند؟'],
            ['Betreuer', 'Der Forschungsstand ist noch etwas knapp.', 'پیشینه پژوهش هنوز کمی کوتاه است.'],
            ['Studentin', 'Ich werde zwei weitere Ansätze einbeziehen und ein Argument entkräften.', 'دو رویکرد دیگر را اضافه میکنم و یک دلیل را رد میکنم.'],
            ['Betreuer', 'Und die Methodik?', 'و روششناسی؟'],
            ['Studentin', 'Ich analysiere zwanzig Texte und gelange so zu einer differenzierten Synthese.', 'بیست متن را تحلیل میکنم و بدین ترتیب به ترکیبی دقیق میرسم.']
          ],
          q: [
            ['Wo liegt die Forschungsfrage?', ['Am Anfang des zweiten Abschnitts', 'Im Anhang', 'Am Ende'], 0],
            ['Was kritisiert der Betreuer?', ['Den Forschungsstand', 'Die Gliederung', 'Die Sprache'], 0]
          ]
        },
        sp: {
          p: 'طرح تحقیق کوتاهی را در چهار جمله بگویید و بگویید کدام ترکیبها آن را طبیعیتر میسازد.',
          m: 'Die Forschungsfrage lautet, wie Metaphern in politischen Reden wirken. Der Forschungsstand zeigt drei Ansätze, von denen ich einen entkräfte. Ich analysiere zwanzig Reden und gelange zu einer klaren Synthese. Damit leiste ich einen Beitrag zur Erforschung politischer Sprache.',
          t: ['die Forschungsfrage lautet …', 'ein Argument entkräften', 'zu einer Synthese gelangen']
        },
        r: {
          t: 'Ein Exposé als Zwischenschritt',
          x: [
            'Ein Exposé ist kein fertiger Aufsatz, sondern ein Werkzeug der Planung. Es zwingt die schreibende Person, die Forschungsfrage präzise zu formulieren und den Stand der Forschung zu sichten. Viele Probleme entstehen nicht beim Schreiben selbst, sondern weil die Frage zu breit oder zu eng ist. Ein gutes Exposé zeigt deshalb nicht nur, was untersucht werden soll, sondern auch, was bewusst ausgeklammert bleibt. Die Methodik muss zur Frage passen: Wer nach Wortverwendung fragt, braucht ein anderes Verfahren als wer nach historischen Ursachen sucht.',
            'Die Gliederung macht den weiteren Weg sichtbar. Sie sollte logisch sein und die einzelnen Schritte in einer sinnvollen Reihenfolge nennen. Ein Zeitplan verhindert, dass die Arbeit erst kurz vor der Abgabe beginnt. Das Literaturverzeichnis schließlich ist mehr als eine Liste: Es zeigt, in welcher Tradition die Arbeit steht und wo sie einen Beitrag leisten will. Wer ein Exposé sorgfältig erstellt, schreibt später nicht einfach drauflos, sondern weiß, an welcher Stelle er steht. Genau diese Klarheit unterscheidet ein reifes Projekt von einer guten Idee, die nie zu Ende geführt wird.'
          ],
          k: [['ausklammern', 'حذف کردن / کنار گذاشتن'], ['das Verfahren', 'رویه / شیوه'], ['die Abgabe', 'تحویل'], ['drauflos schreiben', 'نوشتن بدون برنامه'], ['die Tradition', 'سنت']],
          q: [
            ['Was zwingt ein Exposé zuerst?', ['Zur präzisen Forschungsfrage', 'Zum schnellen Schreiben', 'Zum Verzicht auf Literatur'], 0],
            ['Was verhindert ein Zeitplan?', ['Dass die Arbeit erst kurz vor der Abgabe beginnt', 'Dass die Gliederung fehlt', 'Dass die Frage zu eng wird'], 0]
          ],
          a: ['چرا Exposé یک ابزار برنامهریزی است و نه متن نهایی؟', 'زیرا پیش از نوشتن، پرسش، روش و ساختار را مشخص میکند و نشان میدهد چه بخشی از موضوع بررسی و چه بخشی کنار گذاشته میشود. با این کار، مسیر کار روشن و قابلبررسی میگردد.']
        },
        w: {
          t: 'جملات را مرتب کنید و سپس مقدمه یک Essay بنویسید.',
          b: ['Der Aufsatz wirft eine wichtige Frage auf', ['Der', 'eine', 'Aufsatz', 'wichtige', 'wirft', 'Frage', 'auf']],
          g: [['Der Text ___ eine Frage auf. (werfen)', 'wirft', 'مطرح کردن پرسش'], ['Das Argument wurde ___. (entkräften)', 'entkräftet', 'رد دلیل'], ['Die Arbeit leistet einen ___ zur Forschung.', 'Beitrag', 'کمک پژوهشی']],
          m: ['مقدمه کوتاهی برای یک Essay بنویسید.', 'Der Aufsatz wirft die Frage auf, wie Erinnerung in der Sprache Gestalt annimmt. Der Forschungsstand zeigt zwei einflussreiche Ansätze, von denen einer hier entkräftet wird. Anhand von zwanzig Texten gelange ich zu einer differenzierten Sicht. Damit leiste ich einen Beitrag zur Erforschung des sprachlichen Gedächtnisses.'],
          c: [
            ['Der Aufsatz wirft eine Frage auf.', 'Der Aufsatz wirft eine Frage auf.', 'جمله درست است؛ «eine Frage aufwerfen» الگوی ثابتی است.'],
            ['Er entkräftete das Argument.', 'Er entkräftete das Argument.', 'جمله درست است و فعل «entkräften» با مفعول مستقیم به کار میرود.'],
            ['Die Arbeit leistet einen Beitrag der Forschung.', 'Die Arbeit leistet einen Beitrag zur Forschung.', 'حرف اضافه درست «zu» است: «einen Beitrag zur Forschung leisten».',]
          ]
        }
      }
    ]
  });
})();
