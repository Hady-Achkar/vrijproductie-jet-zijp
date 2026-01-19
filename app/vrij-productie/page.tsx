"use client";

import { useEffect } from "react";
import Image from "next/image";
import AOS from "aos";
import { Timeline } from "@/components/story/Timeline";
import { SyrianDiasporaChart } from "@/components/story/DataVisualization";
import { JourneyMap } from "@/components/story/JourneyMap";
import { PersonJourneyMap } from "@/components/story/PersonJourneyMap";
import { AudioQuote } from "@/components/story/AudioQuote";
import { ReadingProgress } from "@/components/story/ReadingProgress";
import {
  civilWarTimeline,
  postAssadTimeline,
  timelineReferences,
} from "@/lib/data/storyData";

export default function StoryPage() {
  useEffect(() => {
    AOS.init({
      duration: 800,
      easing: "ease-out-cubic",
      once: true,
      offset: 100,
    });
  }, []);

  return (
    <article className="longread">
      <ReadingProgress />
      {/* Hero */}
      <header className="hero" style={{ position: "relative" }}>
        <Image
          src="/images/header-img.JPG"
          alt="Syrische vlag bij viering in Utrecht"
          fill
          priority
          style={{ objectFit: "cover", opacity: 0.3 }}
        />
        <div className="hero-content">
          <p className="hero-kicker" data-aos="fade-up">
            Twee stemmen, een generatie
          </p>
          <h1 className="hero-title" data-aos="fade-up" data-aos-delay="100">
            Tussen Revolutie
            <br />
            en Vrijheid
          </h1>
          <p className="hero-lead" data-aos="fade-up" data-aos-delay="200">
            Een jaar geleden viel het regime van Assad in Syrië. Dit is het
            verhaal van twee jonge Syriërs die tieners waren toen ze vluchtten
            en opgroeiden in een land dat niet het hunne was.
          </p>
        </div>
      </header>

      {/* Video section after hero - Nieuwegracht */}
      <section className="chapter" style={{ padding: "3rem 0" }}>
        <div className="chapter-content">
          <div
            style={{
              width: "100%",
              maxWidth: "680px",
              margin: "0 auto",
              borderRadius: "8px",
              overflow: "hidden",
            }}
          >
            <video
              autoPlay
              muted
              loop
              playsInline
              style={{
                width: "100%",
                height: "380px",
                objectFit: "cover",
                display: "block",
              }}
            >
              <source
                src="/videos/niewu-gracht-celebration.MOV"
                type="video/quicktime"
              />
              <source
                src="/videos/niewu-gracht-celebration.MOV"
                type="video/mp4"
              />
            </video>
          </div>
          <p
            style={{
              fontSize: "0.85rem",
              color: "var(--text-secondary)",
              marginTop: "0.75rem",
              fontStyle: "italic",
              textAlign: "center",
            }}
          >
            File op de Nieuwegracht in Utrecht met feestvierende Syriërs.
          </p>
        </div>
      </section>

      {/* Opening Scene: Utrecht Celebration */}
      <section className="chapter">
        <div className="chapter-content">
          <h2
            data-aos="fade-up"
            style={{ fontSize: "2rem", marginBottom: "1.5rem" }}
          >
            De dag dat Utrecht even Syrië werd
          </h2>

          <p className="first-letter" data-aos="fade-up">
            Het begint niet in Syrië, maar in Utrecht. Wissam is net van
            vakantie wanneer hij een bericht krijgt van zijn broer: Volg je wat
            er gebeurt? Syrië is op dat moment al veertien jaar ‘vaag’ voor hem:
            “Het is een land dat je in je hoofd blijft dragen als een
            onafgemaakte zin,” zegt hij. In de dagen daarna slaapt hij slecht,
            omdat een deel van zijn familie nog in Aleppo woont. Daarnaast komen
            herinneringen en emoties omhoog die hem onrustig maken.
          </p>

          <p data-aos="fade-up">
            Op zondagochtend wordt het realiteit. Op 8 december 2024 meldt het
            rebellenleger op televisie dat Damascus is bevrijd en dat het
            Assad-regime weg is. Zijn WhatsApp overstroomt met berichtjes.
            Wissam staat op dat moment met zijn ouders in de woonkamer. “Is dit
            echt?” vraagt hij aan zijn vader. Hij kan het simpelweg niet
            geloven.
          </p>

          <p data-aos="fade-up">
            In de loop van de middag vertrekt Wissam met vrienden naar het
            centrum van Utrecht, de stad waar hij vijf jaar woont. Op dat moment
            komen Syriërs van heinde en ver om de val van het regime met elkaar
            te vieren. De hele stad staat vast door toeterende auto’s.
            Utrechters klappen voor de Syriërs die voorbij komen met vlaggen van
            vóór het regime. Iedereen vertrekt richting het Domplein. Daar komen
            duizenden Syriërs, onder wie Wissam, samen om de val van het regime
            te vieren.
          </p>

          <p data-aos="fade-up">
            “Je bent blij,” zegt hij, “maar ook verdrietig.” Ineens voelde hij
            alle vermoeidheid wegvloeien die, naar eigen zeggen, al die jaren in
            hem zat. Pas als het voorbij is, voel je hoeveel stress en emoties
            je lichaam heeft vastgehouden.
          </p>

          {/* Domtoren celebration video */}
          <div data-aos="fade-up" style={{ margin: "2.5rem 0" }}>
            <div
              style={{
                width: "100%",
                borderRadius: "8px",
                overflow: "hidden",
              }}
            >
              <video
                autoPlay
                muted
                loop
                playsInline
                style={{
                  width: "100%",
                  height: "auto",
                  objectFit: "contain",
                  display: "block",
                }}
              >
                <source
                  src="/videos/domtoren-celebration-video.mov"
                  type="video/quicktime"
                />
                <source
                  src="/videos/domtoren-celebration-video.mov"
                  type="video/mp4"
                />
              </video>
            </div>
            <p
              style={{
                fontSize: "0.85rem",
                color: "var(--text-secondary)",
                marginTop: "0.75rem",
                fontStyle: "italic",
              }}
            >
              Syriërs vieren feest op het Domplein.
            </p>
          </div>
        </div>
      </section>

      {/* Chapter 1 */}
      <section className="chapter">
        <div className="chapter-header" data-aos="fade-up">
          <span className="chapter-number">HOOFDSTUK I</span>
          <h2>Voordat het woord bestond</h2>
        </div>

        <div className="chapter-content">
          {/* Map: Wissam's journey - Aleppo to Turkey to Utrecht */}
          <div data-aos="fade-up" style={{ margin: "2rem 0 3rem" }}>
            <PersonJourneyMap
              title="Wissam's reis"
              subtitle="~3.500 km"
              color="#c41e3a"
              stops={[
                { name: "Aleppo", coordinates: [37.1616, 36.2023] },
                { name: "Turkije", coordinates: [32.8597, 39.9334] },
                { name: "Utrecht", coordinates: [5.1214, 52.0907] },
              ]}
            />
          </div>

          <p className="first-letter" data-aos="fade-up">
            Wissam groeide op in Aleppo. Hij woonde daar samen met zijn ouders
            en broertje in een christelijke wijk. “In een grote stad als Aleppo
            is het normaal dat je leven zich alleen binnen die ene wijk
            afspeelt.” Zijn vader had in diezelfde wijk dan ook een eigen
            restaurant, waar hij vele uren per dag aan kwijt was. Hij herinnert
            zich vooral de warmte en verbondenheid uit zijn jeugd. “Mensen
            leefden samen. Geloof of etnische achtergrond speelden geen rol,”
            zegt hij. Ook had hij een druk leven, waarin sport en studie
            belangrijk waren.
          </p>

          {/* Wissam youth photo */}
          <div
            data-aos="fade-up"
            style={{
              margin: "2.5rem auto",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            <Image
              src="/images/wissam-old.JPG"
              alt="Wissam als kind in Aleppo"
              width={400}
              height={300}
              style={{
                width: "100%",
                maxWidth: "400px",
                height: "auto",
                borderRadius: "4px",
              }}
            />
            <p
              style={{
                fontSize: "0.85rem",
                color: "var(--text-secondary)",
                marginTop: "0.5rem",
                fontStyle: "italic",
                textAlign: "center",
              }}
            >
              Jeugdfoto Wissam.
            </p>
          </div>

          <AudioQuote
            speaker="Wissam"
            timecode="00:55–03:51"
            audioSrc="/audio/wissam-fragment-1.wav"
          />

          {/* Map: Aleppo to Yarmouk */}
          {/* Map: Salam's journey - Yarmouk to Veenendaal */}
          <div data-aos="fade-up" style={{ margin: "3rem 0 2rem" }}>
            <PersonJourneyMap
              title="Salam's reis"
              subtitle="Yarmouk (Palestijnse wijk, Damascus) → Veenendaal"
              color="#2563eb"
              stops={[
                { name: "Yarmouk", coordinates: [36.3167, 33.4833] },
                { name: "Veenendaal", coordinates: [5.5547, 52.0284] },
              ]}
            />
          </div>

          <p data-aos="fade-up">
            Salam groeide in dezelfde periode op in Syrië. Salams jeugd speelde
            zich af in Yarmouk, een Palestijnse wijk met tweehonderdduizend
            inwoners aan de rand van Damascus. De wijk ontstond in de jaren
            vijftig om Palestijnse vluchtelingen, onder wie haar grootouders, op
            te vangen na de oorlog van 1948. Veel mensen omschrijven de wijk als
            onveilig, vertelt ze, maar haar herinnering is anders:
          </p>

          <AudioQuote
            speaker="Salam"
            timecode="01:07–02:05"
            audioSrc="/audio/salam-fragment-1.wav"
          />

          <p data-aos="fade-up">
            Haar kindertijd is tegelijk ook zwaar: haar vader overlijdt door
            ziekte als zij anderhalf jaar is. Haar moeder blijft achter met vijf
            kinderen. Ze behoudt desondanks haar baan bij het ministerie van
            Financiën en draagt daarnaast de zorg voor zowel haar ouders als
            haar eigen gezin. “Ze is een heldin,” aldus Salam.
          </p>

          <p data-aos="fade-up">
            Bij haar thuis stond doorgaan centraal.“Mijn moeder legde een hoge
            prestatiedruk op ons om te studeren en een carrière op te bouwen,”
            zegt ze. Er werd weinig gesproken over gevoelens, terwijl er wel
            altijd verwachtingen waren. Inmiddels heeft Salam meer begrip
            gekregen voor de keuzes van haar moeder, ondanks dat deze ook een
            negatief effect op haar hebben gehad.
          </p>

          {/* Salam youth photo - landscape */}
          <div
            data-aos="fade-up"
            style={{
              margin: "2.5rem auto",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            <div
              style={{
                maxWidth: "500px",
                aspectRatio: "4/3",
                borderRadius: "4px",
                overflow: "hidden",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Image
                src="/images/salam-oud.JPG"
                alt="Salam als kind - haar enige jeugdfoto"
                width={800}
                height={600}
                style={{
                  height: "100%",
                  width: "auto",
                  maxWidth: "none",
                  transform: "rotate(-90deg)",
                }}
              />
            </div>
            <p
              style={{
                fontSize: "0.85rem",
                color: "var(--text-secondary)",
                fontStyle: "italic",
                textAlign: "center",
              }}
            >
              Salam haar enige jeugdfoto.
            </p>
          </div>

          <p data-aos="fade-up">
            De toekomst begon voor Salam op school. Ze was goed in leren en
            werkte hard. Ze klampte zich vast aan school. Dat was immers hetgeen
            waar ze controle over had. Tegelijk droeg ze al vóór de oorlog een
            bepaalde somberte met zich mee, veroorzaakt door de druk van thuis.
            Toen de oorlog begon, werd die somberte zwaarder. Ze belandde in een
            studie die ze niet wilde, omdat haar officiële papieren waren
            kwijtgeraakt. Bezwaar maken kon haar in problemen brengen en als
            kritiek op het regime worden gezien. Ze besloot daarom haar mond
            maar te houden en in de weekenden een extra opleiding te volgen.
            Eentje die ze wel leuk vond.
          </p>

          <p data-aos="fade-up">
            Ook Wissam had in die periode een duidelijk doel voor ogen. Zijn
            toekomst lag zo goed als vast, zo vertelt hij:
          </p>

          <AudioQuote
            speaker="Wissam"
            audioSrc="/audio/wissam-fragment-2.wav"
          />

          <h3 data-aos="fade-up">Arabische Lente</h3>

          <p data-aos="fade-up">
            Eind 2010 braken in Tunesië de eerste protesten uit tegen het regime
            van president Zine El Abidine Ben Ali. Mensen uit omringende landen
            raakten geïnspireerd en gingen ook de straat op. De Arabische Lente
            was begonnen.
          </p>

          <p data-aos="fade-up">
            In Syrië kreeg het protest een concreet begin in de zuidelijke stad
            Daraa. Twee jongens schreven de zin “Je bent de volgende, dokter” op
            een muur, verwijzend naar Assad. Kort daarna werden zij door de
            veiligheidsdiensten opgepakt. Ze werden gemarteld en later dood
            teruggegeven aan hun ouders, met de boodschap: “Vergeet deze
            kinderen. Maak nieuwe.”
          </p>

          <p data-aos="fade-up">
            Inwoners van de stad besloten massaal de straten op te gaan. Zij
            eisten dat kinderen te allen tijde met rust gelaten moesten worden
            en niet gebruikt mochten worden voor politieke doeleinden. De
            protesten verspreidden zich als een olievlek over het land. Hoewel
            jongeren een belangrijke rol speelden in het ontketenen van de
            Syrische revolutie, groeide het protest uit tot een brede
            volksbeweging. Het geluid kwam uit alle lagen van de samenleving. De
            president besloot echter hard terug te slaan en zette grof geweld in
            om de protesten te onderdrukken, met vele doden tot gevolg.
          </p>
        </div>
      </section>

      {/* Chapter 2 */}
      <section className="chapter">
        <div className="chapter-header" data-aos="fade-up">
          <span className="chapter-number">HOOFDSTUK II</span>
          <h2>Het moment dat het kantelde</h2>
        </div>

        <div className="chapter-content">
          <p className="first-letter" data-aos="fade-up">
            Al lang voor de protesten in 2011 leefden Syriërs onder een van de
            meest onderdrukkende regimes in de regio. Onder zowel Assad als zijn
            vader, over een tijdsbestek van ruim 55 jaar, werd geen enkele vorm
            van oppositie geduld. Vrijheid van meningsuiting werd volgens
            Amnesty International de kop ingedrukt. Mensen werden gedwongen te
            verdwijnen, in gevangenissen geplaatst en gemarteld of vermoord.
          </p>

          <p data-aos="fade-up">
            Voor iemand als Wissam is deze geschiedenis bepalend. Het gevaar zit
            voor hem echter niet enkel in bombardementen of beschietingen, maar
            in het gesproken woord. Een besef dat niet alleen voortkomt uit wat
            hij zelf heeft meegemaakt, maar ook uit de eerdere ervaringen van
            zijn ouders die aan hem zijn doorgegeven. “Mijn ouders komen uit de
            generatie die geloofde dat muren oren hebben,” zegt hij. “Het risico
            om opgepakt te worden was te groot. Voor jezelf, maar ook voor je
            familie. Daarom besloten we te gehoorzamen.” Toen er protesten
            uitbraken op zijn universiteit, besloot hij zich dan ook afzijdig te
            houden. Met de jaren verandert de situatie. Niet door één
            gebeurtenis, maar doordat verschillende ontwikkelingen samenkomen.
            Het moment waarop blijven geen vanzelfsprekendheid meer is,
            beschrijft Wissam zelf.
          </p>

          <p data-aos="fade-up">
            Met de jaren verandert de situatie. Niet door één gebeurtenis, maar
            doordat verschillende ontwikkelingen samenkomen. Het moment waarop
            blijven geen vanzelfsprekendheid meer is, beschrijft Wissam zelf.
          </p>

          <AudioQuote
            speaker="Wissam"
            timecode="00:00–00:43"
            audioSrc="/audio/wissam-fragment-3.wav"
          />

          <p data-aos="fade-up">
            Kort daarna vertrekt Wissam met zijn familie naar Turkije. Zodra de
            situatie zou kalmeren, was het plan om terug te keren. Dat gebeurt
            alleen niet. De oorlog houdt aan en de economische situatie blijft
            verslechteren. Zijn vader besluit door te reizen naar Nederland. Wat
            een korte tussenperiode had moeten zijn, duurt voor Wissam
            uiteindelijk vier jaar. Een periode waarin hij niet kan werken of
            studeren in Turkije.
          </p>

          <div data-aos="fade-up">
            <Timeline events={civilWarTimeline} orientation="vertical" />
          </div>

          <p data-aos="fade-up">
            Tegen de tijd dat Salam vertrekt, is vluchten voor veel Syriërs al
            een realiteit geworden. UNHCR schatte dat er eind 2024 ruim 6
            miljoen Syrische vluchtelingen en asielzoekers buiten Syrië waren,
            grotendeels in buurlanden. Voor Salam komt daar een concreet moment
            bovenop: een aanval die haar familie dwingt te beslissen.
          </p>

          <AudioQuote
            speaker="Salam"
            timecode="05:47–07:50"
            audioSrc="/audio/salam-fragment-2.wav"
          />

          <p data-aos="fade-up">
            Voordat Salam daadwerkelijk weggaat, gebeurt er nog meer. Haar
            familie wordt gedwongen Yarmouk te verlaten. Volgens de regering is
            de wijk een broedplaats van terroristen waartegen moet worden
            opgetreden. In drie dagen tijd pakken ze hun spullen en trekken ze
            naar een veiligere plek in de buurt van Damascus. Kort daarna worden
            twee ooms van Salam opgepakt door het regime en naar alle
            waarschijnlijkheid vermoord. “Tot op de dag van vandaag hebben we
            geen idee wat er is gebeurd of waar hun lichamen zijn,” zegt ze.
          </p>

          <p data-aos="fade-up">
            Het afscheid volgt snel. Salam verzet zich tegen het idee om alleen
            te vertrekken, maar ziet geen alternatief. Ze beschrijft hoe
            afscheid nemen een definitieve lading krijgt.
          </p>

          <AudioQuote
            speaker="Salam"
            timecode="08:47–13:50"
            audioSrc="/audio/salam-fragment-3.wav"
          />
        </div>
      </section>

      {/* Journey Map */}
      <JourneyMap />

      {/* Chapter 3 */}
      <section className="chapter">
        <div className="chapter-header" data-aos="fade-up">
          <span className="chapter-number">HOOFDSTUK III</span>
          <h2>Op zoek naar een thuis</h2>
        </div>

        <div className="chapter-content">
          <p className="first-letter" data-aos="fade-up">
            Nederland biedt hen de veiligheid waar zij naar zochten. Voor hen
            betekent hun aankomst niet tot rust komen, maar opnieuw leren
            functioneren. Ieder op zijn eigen manier.
          </p>

          <p data-aos="fade-up">
            Na vier jaar stilstand in Turkije krijgen Wissam en zijn moeder
            groen licht van de IND. “Op dat moment voelde het alsof ons leven
            weer mocht beginnen,” zegt hij. Wissam komt in Zutphen terecht in
            een klein appartementje waar zijn vader woont.
          </p>

          <AudioQuote
            speaker="Wissam"
            timecode="19:22–19:49"
            audioSrc="/audio/wissam-fragment-4.wav"
          />

          <p data-aos="fade-up">
            Het was in de eerste periode flink wennen in zijn nieuwe thuisland.
            Het waren niet de regels, maar de mensen die hij moest leren kennen.
            In Zutphen zijn leeftijdsgenoten lastig te vinden. Toch zoekt hij
            contact met anderen. Hij doet vrijwilligerswerk, vindt aansluiting
            via de kerk en krijgt een Nederlands maatje toegewezen via een
            project dat vluchtelingen aan Nederlanders koppelt. “Na een jaar had
            ik mijn eerste betaalde baan,” vertelt hij vol trots.
          </p>

          <p data-aos="fade-up">
            Voor zijn studie trekt hij vervolgens naar Utrecht en komt hij
            terecht in een flat vol studenten. Hij zegt hierover: “Dit was voor
            mij de eerste keer dat ik mij echt thuis voelde. Er wonen hier
            namelijk veel internationale mensen die ook hun best doen om zich
            thuis te voelen. Het is fijn om daarin niet in mijn eentje te zijn.”
          </p>

          {/* Wissam in Utrecht */}
          <div data-aos="fade-up" style={{ margin: "2.5rem 0" }}>
            <Image
              src="/images/wissam_img_2.jpg"
              alt="Wissam in zijn studio in Utrecht"
              width={680}
              height={450}
              style={{ width: "100%", height: "auto", borderRadius: "4px" }}
            />
            <p
              style={{
                fontSize: "0.85rem",
                color: "var(--text-secondary)",
                marginTop: "0.5rem",
                fontStyle: "italic",
              }}
            >
              Wissam in zijn studio in Utrecht.
            </p>
          </div>

          <h3 data-aos="fade-up">Asielaanvragen in Nederland</h3>

          <p data-aos="fade-up">
            In de afgelopen jaren behoren Syriërs op basis van cijfers van het
            Centraal Bureau voor de Statistiek tot de grootste groepen binnen de
            asielaanvragen in Nederland. Na de piekjaren 2015 en 2016 daalde het
            aantal aanvragen langzaam. Sinds de val van het regime zijn de
            cijfers nog verder gedaald. In de eerste negen maanden van 2025
            vroegen ongeveer 2,4 duizend Syrische vluchtelingen voor het eerst
            asiel aan in Nederland, tegen 8,9 duizend in dezelfde periode het
            jaar ervoor.
          </p>

          <p data-aos="fade-up">
            Daarentegen blijkt uit een advies van het ministerie van
            Buitenlandse Zaken, dat vorig jaar mei verscheen, dat de
            veiligheidssituatie in Syrië tot op de dag van vandaag fragiel en
            onvoorspelbaar is. Vooral minderheidsgroepen zoals christenen,
            Alawieten en lhbtiq+ personen lopen gevaar.
          </p>

          <div data-aos="fade-up">
            <SyrianDiasporaChart />
          </div>

          <h3 data-aos="fade-up">Wanneer de dreiging wegvalt</h3>

          <p data-aos="fade-up">
            In het begin voelt Nederland vooral onwerkelijk voor Salam. “Mensen
            lachen op straat. Er zijn geen bombardementen en de huizen zijn niet
            beschadigd. Het dagelijks leven gaat door. Alsof er niets aan de
            hand is,” zegt ze.
          </p>

          <p data-aos="fade-up">
            Salam heeft eindelijk de veiligheid waar ze zo naar verlangde. Samen
            met haar moeder en twee zussen bouwen ze aan een nieuw bestaan. Haar
            andere broers en zussen vinden elders in Europa een thuis. Ze begint
            meteen met werken en studeren. “Doorgaan is vertrouwd. Stilstaan
            niet.” Ze presteert jarenlang op het toppunt van haar kunnen, maar
            twee jaar geleden gaat het mis.
          </p>

          <AudioQuote
            speaker="Salam"
            timecode="17:52–20:04"
            audioSrc="/audio/salam-fragment-4.wav"
          />

          <p data-aos="fade-up">
            Voor veel vluchtelingen begint de mentale belasting niet tijdens de
            vlucht, maar pas daarna. Jarenlang verkeren lichaam en hoofd in een
            overlevingsstand. Volgens Pharos worden psychische klachten vaak pas
            zichtbaar zodra er sprake is van veiligheid en de directe dreiging
            is weggevallen.
          </p>

          <p data-aos="fade-up">
            Stressklachten, angst en depressie komen relatief vaak voor bij
            Syrische vluchtelingen. Onderzoek van het WODC laat zien dat een
            aanzienlijk deel van de Syrische Nederlanders langdurige psychische
            problemen ontwikkelt. In sommige gevallen is dit pas jaren na hun
            aankomst. Na gemiddeld zeven jaar rapporteren zij bovendien vaker
            gezondheids- en sociale problemen dan in de eerste jaren na
            aankomst, blijkt uit Navigeren in een nieuwe samenleving en
            vervolgonderzoek Met beleid vooruit?.
          </p>

          <p data-aos="fade-up">
            Bij Salam uit zich dat lichamelijk. Ze werkt, studeert en
            functioneert jarenlang op hoog niveau, tot haar lichaam het tempo
            niet langer bijhoudt. Voor Wissam is het subtieler: een altijd
            aanwezige waakzaamheid, een gevoel dat nooit helemaal verdwijnt.
          </p>
        </div>
      </section>

      {/* Chapter 4 */}
      <section className="chapter">
        <div className="chapter-header" data-aos="fade-up">
          <span className="chapter-number">HOOFDSTUK IV</span>
          <h2>Een jaar later, geen einde</h2>
        </div>

        <div className="chapter-content">
          <p className="first-letter" data-aos="fade-up">
            Op 8 december 2024 valt het Assad-regime. De reacties van de
            Syrische bevolking wereldwijd zijn gemengd. Er klinkt opluchting,
            maar ook onzekerheid en verdriet.
          </p>

          <p data-aos="fade-up">
            Wissam en zijn familie volgen het nieuws in de dagen voor en na de
            val op de voet. Dag en nacht staat de Arabische nieuwszender Al
            Jazeera aan op de televisie in de woonkamer; de nieuwsfeiten volgen
            elkaar in razend tempo op. “We zaten aan de buis gekluisterd,” zegt
            hij. “Er was blijdschap, maar ook angst voor wat zou komen.”
          </p>

          <p data-aos="fade-up">
            Een deel van zijn familie, dat behoort tot de christelijke
            minderheid van het land, woont immers op dat moment nog steeds in
            Aleppo. “Zo’n machtswisseling is nooit mild,” zegt Wissam, “zeker
            niet voor minderheden.” De familie besluit daarom tijdelijk uit de
            stad te vluchten. “Gelukkig konden ze na een paar dagen weer terug
            naar huis,” zegt hij. “Er was geen direct gevaar meer voor geweld.”
          </p>

          {/* Salam new photo */}

          <p data-aos="fade-up">
            Salam beschrijft het moment als een golf, waarin vreugde,
            verbijstering en woede elkaar afwisselen. Zoiets heeft ze nog niet
            eerder meegemaakt. &quot;Ik kan geen woorden geven aan wat het met
            mij en vele andere Syriërs heeft gedaan,&quot; zegt ze. &quot;Alles
            wat we hebben meegemaakt, veroorzaakt door één man,&quot; voegt ze
            toe. &quot;Er is even hoop, maar al snel verdwijnt die weer.&quot;
            Ze legt uit dat haar vertrouwen onherstelbaar is geschaad. &quot;Ik
            gun mijn land het beste, begrijp me niet verkeerd. Maar ik wil niet
            weer teleurgesteld worden. Daarom heb ik besloten geen hoop meer te
            hebben en mij op Nederland te focussen.&quot;
          </p>

          <div data-aos="fade-up" style={{ margin: "2.5rem 0" }}>
            <Image
              src="/images/salam-new.JPG"
              alt="Salam in Nederland"
              width={680}
              height={450}
              style={{ width: "100%", height: "auto", borderRadius: "4px" }}
            />
          </div>

          <p data-aos="fade-up">
            Maar daarmee is het niet voorbij. Tegelijk met het nieuws over Syrië
            escaleert de oorlog in Gaza. Voor Salam, met haar Palestijnse
            achtergrond, vallen de conflicten op een hevige manier samen. De
            beelden uit Gaza roepen niet alleen woede en verdriet op, maar raken
            aan een langere familiegeschiedenis van verlies en ontheemding.
          </p>

          <p data-aos="fade-up">
            “Het is alsof ik soms in meerdere oorlogen tegelijk leef,” zegt ze.
            “Eén in mijn herinneringen, één op mijn scherm.”
          </p>

          <p data-aos="fade-up">
            Ze probeert zich tegenwoordig minder op haar telefoon te richten,
            maar ook dat vindt ze ingewikkeld. “Het voelt alsof ik mijn ogen
            sluit, terwijl ik zo veel geluk heb dat ik hier ben. Alsof ik geen
            recht heb om afstand te nemen. Terwijl ik diep van binnen weet dat
            dat wel mag.”
          </p>

          <h3 data-aos="fade-up">Wat er veranderde, en wat niet</h3>

          <p data-aos="fade-up">
            De nieuwe Syrische overheid staat sinds de val onder leiding van
            president Ahmed al-Sharaa, een voormalig leider van een gewapende
            groep die vocht tegen het oude regime. Het idee is om hem de komende
            jaren tijdelijk het land te laten besturen. Intussen wordt gewerkt
            aan nieuwe machtsstructuren en constitutionele verklaringen. Deze
            stappen richting een democratisch systeem nemen de angst voor nieuwe
            conflicten of problemen echter niet weg.
          </p>

          <p data-aos="fade-up">
            Zo blijkt volgens de VN-organisatie OCHA dat de economische en
            humanitaire situatie fragiel is. Naar schatting hadden 16,5 miljoen
            Syriërs in 2025 humanitaire hulp nodig. Ondanks het feit dat de
            meeste internationale sancties zijn versoepeld of stopgezet, leeft
            een groot deel van de bevolking, ongeveer 90 procent, onder de
            armoedegrens. Tegelijk zijn grote delen van het land nog altijd
            zwaar verwoest. Daarnaast stelt Unicef dat er miljoenen kinderen
            jarenlang niet of nauwelijks naar school zijn gegaan, wat gevolgen
            kan hebben voor generaties.
          </p>

          <p data-aos="fade-up">
            Bovendien kampt het land met ingewikkelde interne conflicten. Er
            zijn spanningen met de Koerden in het noordoosten van Syrië, terwijl
            in het zuiden, rond de stad Suwayda, problemen spelen rondom de
            Druzische gemeenschap. Ook is er angst voor represailles. Die vrees
            werd in maart vorig jaar zichtbaar toen aan de westkust van Syrië
            sektarisch geweld plaatsvond tegen de Alawieten, een islamitische
            minderheidsgroep waartoe Assad behoorde. Meer dan duizend mensen
            kwamen toen om het leven.
          </p>

          <div data-aos="fade-up">
            <Timeline events={postAssadTimeline} orientation="vertical" />
          </div>

          <h3 data-aos="fade-up">Een generatie als brug</h3>

          <p data-aos="fade-up">
            Wissam en Salam behoren tot een generatie die zich tussen werelden
            bevindt. Hun ouders dragen Syrië nog dagelijks met zich mee: in
            gesprekken, zorgen en herinneringen. Zelf zijn Wissam en Salam
            opgegroeid in Nederland. Ze leerden hier de taal, volgden onderwijs,
            werkten en maakten vrienden. Ze maakten zich Nederlandse normen en
            waarden eigen, zoals planning, autonomie en zelfstandigheid. Dit
            alles maakt hen tot vertalers.
          </p>

          <p data-aos="fade-up">
            Wissam merkt dat hij vaak schakelt tussen deze twee werelden. Naar
            zijn ouders toe legt hij uit hoe Nederland werkt. Hij begeleidt hen
            bij bureaucratische processen, maar ook bij culturele verschillen.
            Naar buiten toe draagt hij een geschiedenis die niet altijd
            zichtbaar is. “Ik snap beide kanten, maar hoor nooit helemaal bij
            één,” concludeert hij.
          </p>

          <p data-aos="fade-up">
            In 2023 krijgt Wissam de Nederlandse nationaliteit. “Op papier is
            dat helder. In gevoel niet.” Hij noemt zijn manier van leven cherry
            picking: “Ik probeer de beste elementen uit de Nederlandse en
            Syrische cultuur te kiezen en toe te passen in mijn leven.” Zo houdt
            hij van de strakke Nederlandse agenda, maar koestert hij ook de
            gastvrijheid en het belang van eten uit de Syrische cultuur.
          </p>

          <p data-aos="fade-up">
            Toch zijn er ook momenten waarop die twee culturen met elkaar
            botsen. Een avond als oud en nieuw bijvoorbeeld. “Christelijke
            Syriërs vieren dit altijd groots met hun ouders. Tegelijk wil ik het
            ook eens met mijn Nederlandse vrienden vieren. Op zulke momenten
            raak ik vaak in de knoop.”
          </p>

          <p data-aos="fade-up">
            Salam herkent dat spanningsveld. Ook zij ziet zichzelf als een brug
            tussen twee landen. Ze noemt zichzelf soms “de schakel” in haar
            familie. Ze is degene die begrijpt hoe het hier werkt. Zelf
            verwoordt ze haar identiteit als volgt:
          </p>

          <AudioQuote
            speaker="Salam"
            timecode="31:40"
            audioSrc="/audio/salam-fragment-5.wav"
          />

          <p data-aos="fade-up">
            Een jaar na het uitbundige feest bij de Dom in Utrecht blijft het
            plein dit keer leeg. Alleen in de wijk Lombok wordt de val spontaan
            op kleine schaal herdacht, met toeterende auto’s en luide Syrische
            muziek. De rust is bij de meeste mensen weer teruggekeerd.
          </p>

          <p data-aos="fade-up">
            Voor Wissam is Syrië geen afgesloten hoofdstuk, maar een verhaal dat
            doorloopt. Terug hoeft hij niet, de herinneren mogen blijven. Ook
            voor Salam is het, ondanks al de jaren die zijn verstreken, geen
            einde, maar een opening. Het is een opening naar herinneringen,
            vragen en een herdefiniëring van wie je bent.
          </p>
        </div>
      </section>

      {/* Verantwoording */}
      <section
        className="chapter"
        style={{ backgroundColor: "var(--background-alt)" }}
      >
        <div className="chapter-header" data-aos="fade-up">
          <span className="chapter-number">VERANTWOORDING</span>
          <h2>Over dit artikel</h2>
        </div>

        <div className="chapter-content">
          <p data-aos="fade-up">
            Deze productie is gebaseerd op interviews met Wissam en Salam,
            afgenomen in december 2025. Hun verhalen vormen de kern van het stuk
            en zijn aangevuld met context uit openbare bronnen. Hieronder staat
            de lijst met referenties die zijn gebruikt voor
            achtergrondinformatie en tijdlijnen. Cijfers over Syriërs in
            Nederland zijn afkomstig van het Centraal Bureau voor de Statistiek
            (CBS) en worden gebruikt om individuele ervaringen te plaatsen
            binnen een bredere maatschappelijke context. Het beeldmateriaal is
            afkomstig uit het eigen archief van de maker en bestaat uit foto’s
            die door de maker zelf zijn gemaakt. De portretten van Wissam en
            Salam komen eveneens uit het eigen archief.
          </p>
        </div>
      </section>

      {/* References */}
      <section className="chapter">
        <div className="chapter-header" data-aos="fade-up">
          <span className="chapter-number">BRONNEN</span>
          <h2>Referenties</h2>
        </div>

        <div className="chapter-content">
          <p data-aos="fade-up" style={{ marginBottom: "1.5rem" }}>
            De tijdlijn en achtergrondgegevens in dit artikel zijn gebaseerd op
            de volgende bronnen:
          </p>

          <ul
            data-aos="fade-up"
            style={{ listStyle: "none", padding: 0, margin: 0 }}
          >
            {timelineReferences.map((ref, index) => (
              <li
                key={index}
                style={{
                  marginBottom: "1rem",
                  paddingBottom: "1rem",
                  borderBottom:
                    index < timelineReferences.length - 1
                      ? "1px solid #e5e5e5"
                      : "none",
                }}
              >
                <a
                  href={ref.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    fontWeight: 600,
                    color: "#c41e3a",
                    textDecoration: "none",
                  }}
                >
                  {ref.name}
                </a>
                <span
                  style={{
                    color: "var(--text-secondary)",
                    marginLeft: "0.5rem",
                  }}
                >
                  {ref.description}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Footer */}
      <footer className="article-footer">
        <div className="footer-content" data-aos="fade-up">
          <p>
            Dit longread vertelt de verhalen van Wissam en Salam, twee Syriërs
            die hun vaderland ontvluchtten en een nieuw leven opbouwden in
            Nederland. Hun ervaringen vertegenwoordigen die van miljoenen
            Syriërs die door het conflict zijn ontheemd.
          </p>
        </div>
      </footer>
    </article>
  );
}
