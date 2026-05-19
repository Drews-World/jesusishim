import { useState } from 'react';
import './App.css';

export default function App() {
  const [expandedSections, setExpandedSections] = useState({});

  const toggleSection = (id) => {
    setExpandedSections(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  return (
    <div className="app">
      {/* Hero Section */}
      <header className="hero">
        <div className="hero-content">
          <h1 className="hero-title">Why Jesus is Him</h1>
          <p className="hero-subtitle">Logic • Evidence • Faith</p>
          <p className="hero-description">A look at Christianity through history, reason, and belief</p>
        </div>
      </header>

      {/* Main Content */}
      <main className="container">

        {/* Who is God */}
        <section className="section fade-in">
          <h2 className="section-title">Who is God?</h2>
          <p className="section-description">Start with the hardest question: why does anything exist at all?</p>

          <div className="expandable-card">
            <button
              className="expand-btn"
              onClick={() => toggleSection('godWorldly')}
            >
              <span>The Worldly Answer — Philosophy & Science</span>
              <span className={`arrow ${expandedSections.godWorldly ? 'open' : ''}`}>▼</span>
            </button>
            {expandedSections.godWorldly && (
              <div className="expandable-content">
                <p className="card-text" style={{paddingTop: '1rem'}}>The Cosmological Argument: everything that exists has a cause. The universe itself had a beginning (the Big Bang). That means something <em>outside</em> space, time, and natural law had to cause it — something uncaused, eternal, and powerful enough to create everything from nothing.</p>
                <ul className="list" style={{marginTop: '1rem'}}>
                  <li>Science says: energy cannot be created or destroyed — yet the universe began from an incomprehensibly dense point of energy</li>
                  <li>Something OUTSIDE space, time, and natural law had to cause it</li>
                  <li>That something is God — a supernatural, intelligent being who exists independently of creation</li>
                  <li>Philosophers like Leibniz, Aquinas, and even modern thinkers like William Lane Craig have built rigorous logical cases for this</li>
                </ul>
              </div>
            )}
          </div>

          <div className="expandable-card">
            <button
              className="expand-btn"
              onClick={() => toggleSection('godBiblical')}
            >
              <span>The Biblical Answer — How God Describes Himself</span>
              <span className={`arrow ${expandedSections.godBiblical ? 'open' : ''}`}>▼</span>
            </button>
            {expandedSections.godBiblical && (
              <div className="expandable-content">
                <ul className="list" style={{paddingTop: '1rem'}}>
                  <li>
                    <strong>Exodus 3:14</strong> — When Moses asks God His name, God says: <em>"I AM WHO I AM."</em> Not "I was" or "I will be" — pure, self-existent being. God's name literally means He simply <em>is</em>.
                  </li>
                  <li>
                    <strong>Isaiah 46:9-10</strong> — <em>"I am God, and there is no other... I make known the end from the beginning."</em> God claims to be the only one who exists outside time — able to declare the future because He sees all of history at once.
                  </li>
                  <li>
                    <strong>Psalm 90:2</strong> — <em>"Before the mountains were born or you brought forth the whole world, from everlasting to everlasting you are God."</em> No beginning, no end — eternal by nature.
                  </li>
                  <li>
                    <strong>1 John 4:8</strong> — <em>"God is love."</em> Not just loving — His very essence is love. Everything He does flows from that character.
                  </li>
                  <li>
                    <strong>Revelation 1:8</strong> — <em>"I am the Alpha and the Omega... who is, and who was, and who is to come, the Almighty."</em> God bookends all of existence.
                  </li>
                  <li>
                    <strong>Jeremiah 29:11</strong> — <em>"I know the plans I have for you... plans to prosper you and not to harm you, plans to give you hope and a future."</em> God is not distant or indifferent — He is personally invested in people.
                  </li>
                </ul>
              </div>
            )}
          </div>
        </section>

        {/* Who is Jesus */}
        <section className="section fade-in">
          <h2 className="section-title">Who is Jesus?</h2>
          <p className="section-description">Jesus isn't just a religious figure — he's a documented historical person confirmed by non-Christian sources, and the Bible is full of Him declaring exactly who He is.</p>

          <div className="expandable-card">
            <button
              className="expand-btn"
              onClick={() => toggleSection('jesusHistorical')}
            >
              <span>Historical Proof — Non-Christian Sources</span>
              <span className={`arrow ${expandedSections.jesusHistorical ? 'open' : ''}`}>▼</span>
            </button>
            {expandedSections.jesusHistorical && (
              <div className="expandable-content">
                <ul className="list" style={{paddingTop: '1rem'}}>
                  <li>
                    <strong>Tacitus (Roman Historian, ~116 AD)</strong> — Non-Christian source. Wrote about "Christus" executed under Pontius Pilate during Tiberius' reign. He had no reason to promote Christianity — this is hostile testimony that Jesus existed and was crucified. <em>(Annals 15.44)</em>
                  </li>
                  <li>
                    <strong>Josephus (Jewish Historian, ~93-94 AD)</strong> — Documents Jesus' life, baptism by John, execution by Pontius Pilate, and mentions his brother James. Extra-biblical confirmation from someone outside Christianity who had no reason to fabricate it. <em>(Antiquities 18.3.3)</em>
                  </li>
                  <li>
                    <strong>Pliny the Younger (Roman Governor, ~112 AD)</strong> — Documented Christians in his province worshipping Jesus "as a god" and refusing to recant even under threat of execution. Shows how seriously early believers took their faith — they chose death over denial.
                  </li>
                  <li>
                    <strong>Suetonius (Roman Historian, ~121 AD)</strong> — References "Chrestus" causing disturbances in Rome, likely referring to disputes over Jesus among the Jewish community — another non-Christian reference to Jesus' influence.
                  </li>
                </ul>
              </div>
            )}
          </div>

          <div className="expandable-card">
            <button
              className="expand-btn"
              onClick={() => toggleSection('jesusBiblical')}
            >
              <span>Biblical Proof — Jesus in His Own Words & Scripture</span>
              <span className={`arrow ${expandedSections.jesusBiblical ? 'open' : ''}`}>▼</span>
            </button>
            {expandedSections.jesusBiblical && (
              <div className="expandable-content">
                <ul className="list" style={{paddingTop: '1rem'}}>
                  <li>
                    <strong>John 8:58</strong> — Jesus says: <em>"Before Abraham was born, I am!"</em> Abraham lived 2,000 years before Jesus. This is a direct claim to eternal existence — and to being the same "I AM" from Exodus 3:14. The religious leaders immediately tried to stone Him for it. They understood exactly what He meant.
                  </li>
                  <li>
                    <strong>John 10:30</strong> — <em>"I and the Father are one."</em> Not just unified in purpose — a claim to shared divine nature. Again, the crowd picked up stones. They weren't confused about what He was claiming.
                  </li>
                  <li>
                    <strong>John 14:6</strong> — <em>"I am the way and the truth and the life. No one comes to the Father except through me."</em> Jesus doesn't say He <em>knows</em> the way — He says He <em>is</em> the way. That's either insane, a lie, or true.
                  </li>
                  <li>
                    <strong>Colossians 1:15-17</strong> — Paul writes: <em>"The Son is the image of the invisible God, the firstborn over all creation. For in him all things were created... all things have been created through him and for him."</em> Jesus isn't a creation — He's the Creator.
                  </li>
                  <li>
                    <strong>Isaiah 9:6</strong> — Written 700 years before Jesus: <em>"For to us a child is born... and he will be called Wonderful Counselor, Mighty God, Everlasting Father, Prince of Peace."</em> A child who is also the Mighty God and Everlasting Father — a prophecy pointing to Jesus.
                  </li>
                  <li>
                    <strong>Philippians 2:6-8</strong> — Jesus, <em>"being in very nature God, did not consider equality with God something to be used to his own advantage; rather, he made himself nothing... taking the nature of a servant, being made in human likeness."</em> God voluntarily lowered Himself to become one of us.
                  </li>
                  <li>
                    <strong>John 20:28</strong> — After the resurrection, Thomas sees the risen Jesus and declares: <em>"My Lord and my God!"</em> Jesus doesn't correct him. He accepts it — because it's true.
                  </li>
                </ul>
              </div>
            )}
          </div>
        </section>

        {/* The Trinity */}
        <section className="section fade-in">
          <h2 className="section-title">The Trinity</h2>
          <p className="section-description">God exists as three distinct persons—Father, Son, and Holy Spirit—while remaining one in essence. It's beyond our experience, but not illogical.</p>
          
          <div className="card">
            <h3 className="card-title">A Helpful Analogy</h3>
            <p className="card-text">Water exists as ice, liquid, and vapor. Same substance, three distinct states. The Trinity shows God's versatility while maintaining His oneness. The analogy breaks down (unlike water states, the persons are eternal and simultaneous), but it helps clarify the concept.</p>
          </div>

          <div className="expandable-card">
            <button 
              className="expand-btn"
              onClick={() => toggleSection('trinity')}
            >
              <span>Biblical Evidence for the Trinity</span>
              <span className={`arrow ${expandedSections.trinity ? 'open' : ''}`}>▼</span>
            </button>
            {expandedSections.trinity && (
              <div className="expandable-content">
                <ul className="list">
                  <li>
                    <strong>Isaiah 48:12-16</strong> — The speaker identifies himself as "the first and the last," creates heavens and earth with one hand each, yet says "the Lord God and his spirit have sent me." One person claiming to be God, yet distinct from the Father and Holy Spirit.
                  </li>
                  <li>
                    <strong>Mark 2:1-12</strong> — Jesus forgives sins (a divine prerogative). Pharisees think "Who can forgive sins but God?" Jesus then proves His authority by healing the paralyzed man. He claims divinity through both speech and action.
                  </li>
                  <li>
                    <strong>Daniel 7:13-14</strong> — The "Son of Man" is given dominion, glory, and kingdom forever. Jesus uses this title to refer to Himself, claiming the divine role prophesied in Daniel.
                  </li>
                </ul>
              </div>
            )}
          </div>
        </section>

        {/* OT vs NT */}
        <section className="section fade-in">
          <h2 className="section-title">Old Testament vs. New Testament</h2>
          <p className="section-description">The Bible's two halves work together. Understanding the shift from Old to New Testament clarifies why God's character seems different.</p>
          
          <div className="comparison-grid">
            <div className="card">
              <h3 className="card-title accent-old">The Old Testament (Law)</h3>
              <ul className="list compact">
                <li><strong>Purpose:</strong> Show humanity's need for redemption. The Law reveals sin and our inability to save ourselves.</li>
                <li><strong>Tone:</strong> Commands, consequences, covenants. God establishes rules and holds Israel accountable.</li>
                <li><strong>Theme:</strong> Preparation for the Messiah. Every sacrifice, every prophet, points forward to Jesus.</li>
              </ul>
            </div>

            <div className="card">
              <h3 className="card-title accent-new">The New Testament (Grace)</h3>
              <ul className="list compact">
                <li><strong>Purpose:</strong> Jesus fulfills the Law and offers redemption through grace, not works.</li>
                <li><strong>Tone:</strong> Grace, mercy, love. Jesus embodies forgiveness and invites people into relationship with God.</li>
                <li><strong>Theme:</strong> The bridge. Jesus is the fulfillment of every Old Testament prophecy. The old covenant gives way to the new covenant sealed in His blood.</li>
              </ul>
            </div>
          </div>

          <div className="card">
            <h3 className="card-title">Why God's Character Seems Different</h3>
            <p className="card-text">God didn't change. His purpose shifted. In the OT, He was training a nation through law and consequence. In the NT, He came Himself in Jesus to offer grace and forgive. The Law showed we were broken; Jesus showed us the way to be healed.</p>
          </div>
        </section>

        {/* Slavery Question */}
        <section className="section fade-in">
          <h2 className="section-title">But What About Slavery?</h2>
          <p className="section-description">Real question: if the Bible is God's word, why did it allow slavery? And why did God let slavery happen in America? Here's the honest answer — not a deflection.</p>

          <div className="card">
            <h3 className="card-title">Ancient Near East Context</h3>
            <p className="card-text">In ancient Near East cultures, slavery was universal and brutal. People sold themselves into servitude out of debt. God didn't eliminate it overnight — that's not how cultural transformation works — but He regulated it and pointed humanity toward freedom.</p>
          </div>

          <div className="expandable-card">
            <button
              className="expand-btn"
              onClick={() => toggleSection('slavery')}
            >
              <span>What God Actually Did in the Old Testament</span>
              <span className={`arrow ${expandedSections.slavery ? 'open' : ''}`}>▼</span>
            </button>
            {expandedSections.slavery && (
              <div className="expandable-content">
                <ul className="list">
                  <li><strong>Limited slavery to 6 years.</strong> After 6 years, enslaved people went free. Compare that to surrounding nations where slavery was permanent and hereditary.</li>
                  <li><strong>Banned abuse.</strong> "If a man beats his male or female slave and the slave dies as a direct result, he must be punished" (Exodus 21:20). God legally protected enslaved people from brutality — radical for its time.</li>
                  <li><strong>Required rest.</strong> Enslaved people got Sabbath rest like everyone else. They weren't treated as tools — they were treated as people with dignity.</li>
                  <li><strong>Banned kidnapping into slavery.</strong> Exodus 21:16 makes kidnapping someone to sell them a capital offense. That directly condemns how the transatlantic slave trade operated.</li>
                </ul>
              </div>
            )}
          </div>

          <div className="card">
            <h3 className="card-title">Descriptive vs. Prescriptive</h3>
            <p className="card-text">Here's the key: the Bible <em>describes</em> what happened (Israel had slaves) but doesn't prescribe oppression. It regulates and restricts slavery, pointing toward freedom. The New Testament goes further — Paul writes that in Christ there is "neither slave nor free" (Galatians 3:28) and tells masters to treat enslaved people as beloved brothers.</p>
          </div>

          <div className="card warning-card">
            <h3 className="card-title accent-warning">American Slavery Was Evil — No Excuses</h3>
            <p className="card-text">Let's be direct: the transatlantic slave trade and American chattel slavery were some of the most horrific evils in human history. Millions of people were kidnapped, stripped of their names, families, languages, and humanity. They were worked to death, tortured, raped, and bought and sold like objects. Their children were born into that same nightmare. <strong>None of that was okay. None of that was God's design.</strong></p>
            <p className="card-text">And here's what matters: the very Bible that slaveholders twisted to justify their cruelty actually condemned what they were doing. Exodus 21:16 — kidnapping a person to sell them — was a death penalty offense. American slavery was built on exactly that. People who used the Bible to defend slavery were misusing it, full stop.</p>
          </div>

          <div className="expandable-card">
            <button
              className="expand-btn"
              onClick={() => toggleSection('slaveryAmerica')}
            >
              <span>Why Did God Allow It — The Hard Question</span>
              <span className={`arrow ${expandedSections.slaveryAmerica ? 'open' : ''}`}>▼</span>
            </button>
            {expandedSections.slaveryAmerica && (
              <div className="expandable-content">
                <ul className="list">
                  <li><strong>God gave humans free will.</strong> That means we have the real capacity to do real evil. Slavery in America wasn't God's plan — it was the result of human greed, racism, and the willingness to dehumanize others for profit. God doesn't override human choices, even monstrous ones. But He also doesn't abandon the victims.</li>
                  <li><strong>God sided with the enslaved, not the enslaver.</strong> Throughout Scripture, God consistently identifies with the oppressed — the widow, the orphan, the stranger, the poor. Exodus begins with God hearing the cries of enslaved people and acting to free them. That's His character.</li>
                  <li><strong>Christians led the abolitionist movement.</strong> Frederick Douglass, Harriet Tubman, Sojourner Truth, William Wilberforce — these were people of deep Christian faith who used the Bible's actual trajectory (all humans made in God's image; all equal in Christ) to dismantle slavery. They understood Scripture better than the slaveholders did.</li>
                  <li><strong>The trauma is real and ongoing.</strong> Generational trauma from slavery is documented and measurable — in wealth gaps, health disparities, broken family structures that were deliberately destroyed. Saying "that was the past" dismisses real, present pain. Acknowledging it matters, and Christianity's call to justice means working to repair what was broken.</li>
                </ul>
              </div>
            )}
          </div>

          <div className="card">
            <h3 className="card-title">God's Consistent Character</h3>
            <p className="card-text">God loves freedom and justice. The arc of Scripture bends toward liberation — from the Exodus to Paul's declaration that all are equal in Christ. When humans used His name to enslave others, they were betraying everything He actually stands for. The people who got it right — the abolitionists — read the same Bible and came out fighting for freedom.</p>
          </div>
        </section>

        {/* Suffering in the World */}
        <section className="section fade-in">
          <h2 className="section-title">Suffering in the World</h2>
          <p className="section-description">If God is all-powerful and all-loving, why does suffering exist? Why do innocent people get hurt? This is one of the oldest and hardest questions in human history. It deserves a real answer.</p>

          <div className="card warning-card">
            <h3 className="card-title accent-warning">The Honest Tension</h3>
            <p className="card-text">This is the problem of evil, and it's legitimate: <strong>God is supposedly all-powerful (can stop suffering) and all-loving (would want to stop suffering) — yet suffering exists.</strong> If both are true, why doesn't He just fix it?</p>
            <p className="card-text">There's no answer that makes suffering hurt less. But there are answers that make sense of it without abandoning reason or faith.</p>
          </div>

          <div className="expandable-card">
            <button
              className="expand-btn"
              onClick={() => toggleSection('sufferingFreeWill')}
            >
              <span>Free Will: The Real Cost of Love</span>
              <span className={`arrow ${expandedSections.sufferingFreeWill ? 'open' : ''}`}>▼</span>
            </button>
            {expandedSections.sufferingFreeWill && (
              <div className="expandable-content">
                <ul className="list">
                  <li><strong>Love requires freedom.</strong> God didn't want robots who were programmed to love Him — He wanted real relationships. But real love means real choice. And real choice means the real possibility of choosing evil.</li>
                  <li><strong>Most human suffering comes from human choices.</strong> War, slavery, genocide, abuse, systemic injustice — these aren't God's actions, they're ours. God gave us the capacity to build civilization and the capacity to burn it down. We've done both.</li>
                  <li><strong>Removing free will to stop suffering would end humanity as we know it.</strong> A world where God overrides every bad choice isn't a world of people — it's a simulation. The capacity to do harm is inseparable from the capacity to genuinely love.</li>
                  <li><strong>This doesn't excuse suffering.</strong> Saying "free will" doesn't make the Holocaust okay or genocide acceptable. It explains a mechanism, not a justification. God is still grieved by what we do to each other.</li>
                </ul>
              </div>
            )}
          </div>

          <div className="expandable-card">
            <button
              className="expand-btn"
              onClick={() => toggleSection('sufferingInnocent')}
            >
              <span>Why Do Innocent People Suffer?</span>
              <span className={`arrow ${expandedSections.sufferingInnocent ? 'open' : ''}`}>▼</span>
            </button>
            {expandedSections.sufferingInnocent && (
              <div className="expandable-content">
                <ul className="list">
                  <li><strong>Not all suffering is punishment.</strong> This is critical. Jesus explicitly rejected the idea that suffering equals divine judgment — when asked about a man born blind, He said it wasn't because of the man's sin or his parents' sin (John 9:3). Bad things happen to good people. That's real.</li>
                  <li><strong>We live in a world broken by collective human evil.</strong> Indigenous peoples didn't deserve genocide. Holocaust victims didn't deserve the camps. Children born into poverty didn't choose it. Their suffering came from the choices of other humans — systems of oppression, greed, hatred — not from God's design for their lives.</li>
                  <li><strong>Natural evil is harder to explain.</strong> Earthquakes, cancer, diseases — suffering that isn't obviously caused by human choice. Christianity doesn't pretend this is easy. It acknowledges we live in a world that is genuinely broken and groaning (Romans 8:22), not the paradise it was designed to be.</li>
                  <li><strong>God's justice is not always immediate.</strong> This is frustrating. But a God who allows history to play out (including the freedom to do evil) is also a God who promises final justice. The oppressed aren't forgotten. Accounts aren't closed until the end.</li>
                </ul>
              </div>
            )}
          </div>

          <div className="expandable-card">
            <button
              className="expand-btn"
              onClick={() => toggleSection('sufferingFlawed')}
            >
              <span>If God Made Us Flawed, Why Judge Us for It?</span>
              <span className={`arrow ${expandedSections.sufferingFlawed ? 'open' : ''}`}>▼</span>
            </button>
            {expandedSections.sufferingFlawed && (
              <div className="expandable-content">
                <ul className="list">
                  <li><strong>This is a real theological tension, and it deserves a real answer.</strong> The question: if God made humans with a nature that tends toward sin, how is it just for Him to judge us for following that nature?</li>
                  <li><strong>The Christian answer: we weren't created broken.</strong> Genesis describes humans as "very good" — made in God's image with real dignity. The brokenness came through human choice (the Fall), not God's design. We inherited a fractured nature, but it's a nature we broke, not one He installed.</li>
                  <li><strong>God doesn't judge us for our nature — He judges specific choices.</strong> The distinction matters. You didn't choose to be born with certain tendencies. But you do choose, every day, what to do with them. That's the space where accountability lives.</li>
                  <li><strong>And here's the kicker: God's response to our brokenness wasn't punishment alone — it was rescue.</strong> If the system were simply "you're flawed, now suffer," Jesus wouldn't make sense. The entire point of the gospel is that God Himself entered the broken world to fix what we couldn't fix on our own. That's not a vindictive God — that's a God who takes on the cost Himself.</li>
                </ul>
              </div>
            )}
          </div>

          <div className="card">
            <h3 className="card-title">God's Response: He Entered the Suffering</h3>
            <p className="card-text">Christianity doesn't offer a clean philosophical escape from suffering. It offers something different: a God who didn't stay distant and explain it from above, but who came down and experienced it from inside. Jesus was homeless, betrayed by a close friend, falsely accused, publicly humiliated, tortured, and executed. He cried at a friend's grave (John 11:35). He prayed in agony asking if there was another way (Luke 22:42).</p>
            <p className="card-text"><strong>He knows what it's like.</strong> That doesn't make suffering disappear. But it means the God of the universe isn't indifferent to your pain — He's been there.</p>
          </div>

          <div className="card">
            <h3 className="card-title">The Faith Question</h3>
            <p className="card-text">Ultimately, suffering is where faith gets tested hardest. It's where people walk away from God — and honestly, where others find Him for the first time. The question isn't whether suffering disproves a good God. The question is: given everything you know about Jesus, His resurrection, and His character — can you trust that He is good even when you don't understand what He's allowing?</p>
            <p className="card-text"><em>That's not a weak answer. That's the most honest one there is.</em></p>
          </div>
        </section>

        {/* Why People Died */}
        <section className="section fade-in">
          <h2 className="section-title">Why People Died for This</h2>
          <p className="section-description">Here's the critical point: you might die for something you <em>believe</em> is true but isn't. But you won't die for something you <em>know</em> you made up.</p>
          
          <div className="card">
            <ul className="list">
              <li><strong>The disciples witnessed something.</strong> They either saw the resurrection or they lied — and they refused to recant even facing execution.</li>
              <li><strong>Hundreds of others did the same.</strong> Early Christians were martyred across the Roman empire for refusing to deny Jesus' resurrection.</li>
              <li><strong>This willingness to die proves sincerity.</strong> They weren't in it for money, power, or comfort. They believed they had met the risen Jesus.</li>
            </ul>
          </div>
        </section>

        {/* Why Christianity is Unique */}
        <section className="section fade-in">
          <h2 className="section-title">Why Christianity is Unique</h2>
          <p className="section-description">No other religion has the same historical verifiability as Christianity.</p>
          
          <div className="comparison-grid">
            <div className="card">
              <h3 className="card-title">Christianity is based on:</h3>
              <ul className="list compact">
                <li>A <strong>named person</strong> (Jesus of Nazareth)</li>
                <li>A <strong>specific time</strong> (1st century, during Roman Empire, under Pontius Pilate)</li>
                <li>A <strong>real place</strong> (Jerusalem)</li>
                <li><strong>Public acts</strong> (preaching, miracles, crucifixion)</li>
                <li><strong>Hundreds of witnesses</strong> to the resurrection</li>
              </ul>
            </div>

            <div className="card">
              <h3 className="card-title">Other religions are based on:</h3>
              <ul className="list compact">
                <li>Private revelations (one person claims God spoke to them)</li>
                <li>Long oral traditions (stories passed down centuries before writing)</li>
                <li>Philosophical teachings (wisdom and moral lessons)</li>
                <li>Myths and legends (stories not rooted in verifiable events)</li>
              </ul>
            </div>
          </div>
        </section>

        {/* What is Faith */}
        <section className="section fade-in">
          <h2 className="section-title">What is Faith?</h2>
          <p className="section-description">Faith isn't blind belief. It's evidence-based trust in something beyond what you can fully prove.</p>
          
          <div className="card">
            <p className="card-text">Jesus said: "This generation asks for a sign." The sign He gave was His own death, burial, and resurrection — the sign of Jonah.</p>
            <p className="card-text">But here's the paradox: <strong>if there were 100% concrete proof, faith wouldn't be necessary.</strong> Faith by definition involves trust in something beyond what can be fully seen or proven. That's not weakness — it's the essence of belief.</p>
            <p className="card-text"><em>You have enough evidence to believe. You have enough mystery to trust. That's faith.</em></p>
          </div>
        </section>

        {/* Sources */}
        <section className="section fade-in">
          <h2 className="section-title">Key Sources</h2>
          <p className="section-description">Want to go deeper? Check these out:</p>
          
          <div className="card">
            <ul className="list">
              <li><a className="source-link" href="https://www.amazon.com/s?k=The+Historical+Jesus+E.P.+Sanders" target="_blank" rel="noopener noreferrer"><strong>The Historical Jesus</strong> by E.P. Sanders</a></li>
              <li><a className="source-link" href="https://www.amazon.com/s?k=The+Case+for+Christ+Lee+Strobel" target="_blank" rel="noopener noreferrer"><strong>The Case for Christ</strong> by Lee Strobel</a></li>
              <li><a className="source-link" href="https://www.amazon.com/s?k=Did+Jesus+Exist+Bart+Ehrman" target="_blank" rel="noopener noreferrer"><strong>Did Jesus Exist?</strong> by Bart D. Ehrman</a> (agnostic historian)</li>
              <li><a className="source-link" href="https://www.amazon.com/s?k=Christianity+Very+Short+Introduction+Linda+Woodhead" target="_blank" rel="noopener noreferrer"><strong>Christianity: A Very Short Introduction</strong> by Linda Woodhead</a></li>
              <li><a className="source-link" href="https://classics.mit.edu/Tacitus/annals.html" target="_blank" rel="noopener noreferrer"><strong>Tacitus, Annals 15.44</strong></a> &amp; <a className="source-link" href="https://sacred-texts.com/jud/josephus/ant-18.htm" target="_blank" rel="noopener noreferrer"><strong>Josephus, Antiquities 18.3.3</strong></a> (original historical sources)</li>
            </ul>
          </div>
        </section>

        {/* Closing */}
        <section className="section fade-in closing">
          <div className="card closing-card">
            <h2 className="card-title">Questions?</h2>
            <p className="card-text">I want to hear your thoughts and objections. Don't agree? Great — that's exactly the conversation we should be having. Faith demands honesty, and Christianity can stand up to hard questions. The door is open.</p>
          </div>
        </section>

      </main>

      {/* Footer */}
      <footer className="footer">
        <p>Presented by Drew</p>
      </footer>
    </div>
  );
}
