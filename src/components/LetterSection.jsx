import React, { useState } from 'react';
import { Mail, X, Heart } from 'lucide-react';
import { useInView } from '../hooks/useInView';
import './LetterSection.css';

const LETTER_PARAGRAPHS = [
  {
    text: "Unna disturb panna koodadhunu dhaan neraya time yosipen. Aana inniku indha feelings-ah sollama irukka mudiyala. Enakku enna solradhune theriyala ma... but unmaiyave en manasu romba happy-ah irukku. Anu maari neeyum enakku oru friend-ah kedachirukka. Sometimes life-la namakku theriyama sila beautiful people namma life-kulla vandhu, konjam konjama romba important-ah maariduvaanga. Nee enakku appadi oru person, Akshi. 🥹❤️",
  },
  {
    text: "First-ah, oru vishayam sollanum. Naan oru time unna hurt panniten. Appo unakku adhu evlo hurt aagirukkum-nu enakku full-ah puriyala. Nee adha explain pannadhukku apram dhaan enakku un feelings evlo important-nu purinjadhu. Really, really sorry ma. Unna hurt pannanum-nu naan nenachadhu illa. Aana ennaala unakku kashtam vandhirundha, adhukku manasaara sorry solren.",
  },
  {
    text: "And at the same time, en life-la nee irundhadhukku romba romba nandri. ❤️",
    highlight: true,
  },
  {
    text: "Ennoda ups and downs ellathulayum nee en side-la irundhirukka. Especially naan romba difficult-ah feel panna moments-la, nee vandhu support pannirukka. Sila neram namakku periya advice kooda thevai illa. Namma pakkathula oruthanga irukkaanga, namma solradha kekka oruthanga irukkaanga-nu therinjaale podhum. Andha maadhiri neraya moments-la nee enakku support-ah irundhirukka.",
  },
  {
    text: "Nee irundha naala dhaan naan neraya difficult days-lendhu recover aagirukken. Maybe unakku nee pannadhu romba simple-ah theriyalam. Aana enakku adhu evlo periya vishayam-nu words-la explain panna mudiyadhu. Naan down-ah irukkumbodhu enna understand pannitu, en side-la ninnu support pannadhukku romba nandri ma. Un support enakku genuinely romba important. 🫂",
  },
  {
    text: "Innum oru vishayam yosicha romba happy-ah irukku. Maybe naan andha first bench-la ukkaraama irundhirundha, namma friends-ah aagirukka chance kooda illa. Aana paaru, oru chinna coincidence maadhiri start aana friendship, ippo evlo strong-ah maarirukku! Sometimes namma life-la nadakkura chinna vishayangal dhaan later namakku romba special memories-ah maarum. Andha first bench-um appadi oru special reason dhaan. 😂❤️",
  },
  {
    text: "Poga poga namma bond evlo strong aagiduchu-nu yosicha romba happy-ah irukku. Namma friendship-ku oru naal-la indha value vandhudala. Konjam konjama pesi, understand pannitu, share pannitu, support pannitu ippo indha alavukku vandhirukkom. And honestly, indha friendship enakku romba fulfilled-ah feel panna vaikudhu.",
  },
  {
    text: "Unkitta naan evlo polambi irukken! 😂 En problems, en thoughts, enakku nadakkura chinna chinna vishayangal-nu edhayum vidaama sollitu iruppen. Sila neram same matter-ah thirumba thirumba solli unna bore adichiruppen. En polambal ellam ketutu irundhadhukkum, enna judge pannama understand pannadhukkum romba nandri ma. Un patience-ku oru separate thanks sollanum! 😂❤️",
  },
  {
    text: "Akshi, nee enakku eppavume oru pulla dhaan. ❤️",
    highlight: true,
  },
  {
    text: "Unakku innum oru vishayam sollanum Akshi... nee enakku mattum illa, engalukkum oru kolandhai maadhiri dhaan. 😂❤️ Unna paakkumbodhu sometimes oru chinna pulla mela irukkura maadhiri affection varum. Unna care pannanum, nee happy-ah irukkanum, unakku edhuvum kashtam vara koodadhunu",
  },
  {
    text: 'Naan idhuvaraikkum pesuna people-la unna mattum dhaan "ma" nu solli ivlo affection-ah pesitu irukken. Illana naan generally ellar kittayum appadi pesura type illa. But unkitta mattum andha affection naturally varudhu. Nee enakku oru friend-ah mattum illa. Sometimes second mother maadhiri, sometimes oru good sister maadhiri, sometimes enna vida chinna pulla maadhiri iruppa. 😂❤️',
  },
  {
    text: "Unakku edhavadhu problem irundha, adhu yaaru naala irundhaalum enkitta sollu ma. Edhukkum thaniya feel pannadha. Unakku enna kashtam irundhaalum share pannalam. Namma mudinja alavukku serndhu face pannalam. Nee enakku tough times-la support pannirukka; adhe maadhiri unakku thevai padumbodhu naanum un pakkathula irukkanum-nu dhaan aasai. Eppavume ellathayum manasukkulla vechikadha, okay va? ❤️",
  },
  {
    text: "And one more thing... nee enna treat pannirukka, en feelings-ah understand pannirukka, enakku importance kuduthirukka... idhellathukkum romba nandri. Sila neram namma orutharukku evlo important-ah irukkom-nu avanga nadandhukura vidhathula dhaan theriyum. Nee enakku kaamicha care and support ellame naan value panren.",
  },
  {
    text: 'Neraya time unakku oru hug kuduthu, "Paravalla ma, ellam seri aagidum" nu sollanum-nu thonum. Especially nee edhavadhu kashtathula irundha, unakku aarudhal sollanum-nu thonum. Aana sila neram namma manasula irukkura feelings-ah namma nenachadha maadhiri express panna mudiyadhu. Sila vishayangal panna mudiyadhu, panna koodadhum illa. But andha care and affection mattum un mela eppavume irukkum. 🥺🫂',
  },
  {
    text: "Akshi, unakku theriyuma? Namma friendship enakku romba special. En life-la neraya people vandhu pogalam. Aana sila per mattum dhaan namma difficult days-la namma kooda ninnu, namakku friendship-oda real value-ah feel panna vaippaanga. Nee enakku appadi oru person.",
  },
  {
    text: "I don't know future-la namma evlo busy aaguvom, evlo different paths-la povom-nu. College mudiyalam, responsibilities varalam, daily pesura time koraiyalam. Aana indha friendship-oda value mattum koraiya koodadhu-nu aasai paduren. Namma ippo share panra indha memories, silly conversations, endless complaints, laughter and support ellame future-la kooda namma smile panna vaikkanum.",
  },
  {
    text: "I don't expect you to be perfect. Naanum perfect illa. Sometimes mistakes pannalam, sometimes words-la feelings-ah correct-ah express panna mudiyama pogalam. Aana namma rendu perum indha friendship-ah genuine-ah value pannitu, orutharukku oruthar support-ah irundha adhuve podhum.",
  },
  {
    text: 'Thank you for being there during my difficult times.',
  },
  {
    text: 'Thank you for standing on my side.',
  },
  {
    text: 'Thank you for listening to my endless complaints.',
  },
  {
    text: 'Thank you for understanding me.',
  },
  {
    text: 'Thank you for making me believe in the real value of friendship.',
    highlight: true,
  },
  {
    text: 'Thank you for being such a wonderful sister, second mother and my little one.',
  },
  {
    text: 'And most importantly, thank you for being MY AKSHI. ❤️',
    highlight: true,
  },
  {
    text: 'Eppavume happy-ah iru ma. Un smile-ah lose pannadha. Unakku edhu problem-naalum share pannalam. Nee thaniya illa; unakku support panna naanum irukken.',
  },
  {
    text: 'Really, really, really thanks for everything, Akshi. Words-la solla mudiyadha alavukku un friendship enakku precious. 🥹❤️',
    highlight: true,
  },
];

export default function LetterSection() {
  const [stage, setStage] = useState('closed'); // 'closed' | 'opening' | 'open'
  const [sectionRef, isVisible] = useInView();

  const handleOpenLetter = () => {
    if (stage !== 'closed') return;
    setStage('opening');
    setTimeout(() => {
      setStage('open');
    }, 950);
  };

  const handleCloseLetter = () => {
    setStage('closed');
  };

  return (
    <section
      id="letter"
      ref={sectionRef}
      className="section-shell letter-section"
      aria-labelledby="letter-heading"
    >
      <div className="section-glow letter-glow" aria-hidden="true" />

      <div className="section-container">
        <div className={`section-header reveal ${isVisible ? 'is-visible' : ''}`}>
          <div className="section-eyebrow">
            <Mail size={14} />
            <span>A Letter From My Heart</span>
          </div>
          <h2 id="letter-heading" className="section-title">
            A Letter I Couldn&apos;t Keep Inside...
          </h2>
        </div>

        {stage !== 'open' ? (
          <div
            className={`envelope-stage reveal reveal-delay-1 ${
              isVisible ? 'is-visible' : ''
            }`}
          >
            <div
              className={`envelope-3d ${stage === 'opening' ? 'is-opening' : ''}`}
              onClick={handleOpenLetter}
              role="button"
              tabIndex={0}
              aria-label="Open My Heart letter"
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handleOpenLetter();
                }
              }}
            >
              {/* Back body */}
              <div className="envelope-back" />

              {/* Emerging glowing letter sheet */}
              <div className="envelope-sheet">
                <div className="envelope-sheet-line envelope-sheet-line--title" />
                <div className="envelope-sheet-line" />
                <div className="envelope-sheet-line envelope-sheet-line--short" />
              </div>

              {/* Front pocket */}
              <div className="envelope-pocket" />

              {/* Left & Right side flaps */}
              <div className="envelope-flap-left" />
              <div className="envelope-flap-right" />

              {/* Top 3D flap */}
              <div className="envelope-flap-top">
                <div className="envelope-seal" aria-hidden="true">
                  <Heart size={18} />
                </div>
              </div>
            </div>

            <button
              type="button"
              className="glass-btn letter-open-btn"
              onClick={handleOpenLetter}
              disabled={stage === 'opening'}
            >
              <span>{stage === 'opening' ? 'Opening...' : 'Open My Heart 💌'}</span>
            </button>
          </div>
        ) : (
          <div className="letter-paper-wrap">
            <div className="glass-panel letter-paper" role="article" aria-label="Letter to Akshi">
              <div className="letter-paper-header">
                <span className="letter-paper-tag">For Akshi ❤️</span>
                <button
                  type="button"
                  className="glass-btn glass-btn-secondary letter-close-btn"
                  onClick={handleCloseLetter}
                  aria-label="Close letter"
                >
                  <X size={16} />
                  <span>Close Letter</span>
                </button>
              </div>

              <div className="letter-scroll-body">
                <p className="letter-salutation">Dear Akshi ma... ❤️</p>

                {LETTER_PARAGRAPHS.map((para, index) => (
                  <p
                    key={index}
                    className={`letter-paragraph ${
                      para.highlight ? 'letter-paragraph--highlight' : ''
                    }`}
                    style={{ animationDelay: `${Math.min(index * 0.045, 0.9)}s` }}
                  >
                    {para.text}
                  </p>
                ))}

                <div className="letter-closing">
                  <p className="letter-closing-line">
                    With lots of care, gratitude and friendship,
                  </p>
                  <p className="letter-signature signature-hand">
                    YOUR FOREVER FRIEND ❤️
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
