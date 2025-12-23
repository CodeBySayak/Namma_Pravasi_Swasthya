const hospitalData = [
    { id: "hosp_1", name: "Victoria Hospital", area: "K.R. Market", type: "Government", cost: "FREE / मुफ्त", contact: "080-26701150", lat: "12.9625", long: "77.5756" },
    { id: "hosp_2", name: "Bowring & Lady Curzon Hospital", area: "Shivajinagar", type: "Government", cost: "FREE / मुफ्त", contact: "080-25591325", lat: "12.9815", long: "77.6042" },
    { id: "hosp_3", name: "KC General Hospital", area: "Malleshwaram", type: "Government", cost: "FREE / मुफ्त", contact: "080-23341771", lat: "12.9984", long: "77.5714" },
    { id: "hosp_4", name: "NIMHANS", area: "Hosur Road", type: "Government", cost: "Low Cost / कम लागत", contact: "080-26995000", lat: "12.9416", long: "77.5946" },
    { id: "hosp_5", name: "Indira Gandhi Institute of Child Health", area: "Jayanagar", type: "Government", cost: "FREE / मुफ्त", contact: "080-26541577", lat: "12.9348", long: "77.5936" },
    { id: "hosp_6", name: "St. Martha's Hospital", area: "Nrupathunga Road", type: "Private Low-Cost", cost: "Low Cost / कम लागत", contact: "080-40128200", lat: "12.9738", long: "77.5871" },
    { id: "hosp_7", name: "Jayadeva Institute of Cardiology", area: "Jayanagar", type: "Government", cost: "Subsidized / रियायती", contact: "080-22977400", lat: "12.9238", long: "77.5960" },
    { id: "hosp_8", name: "Vani Vilas Hospital", area: "K.R. Market", type: "Government", cost: "FREE / मुफ्त", contact: "080-26705206", lat: "12.9605", long: "77.5750" },
    { id: "hosp_9", name: "C.V. Raman General Hospital", area: "Indiranagar", type: "Government", cost: "FREE / मुफ्त", contact: "080-25281245", lat: "12.9830", long: "77.6433" },
    { id: "hosp_10", name: "Jayanagar General Hospital", area: "Jayanagar", type: "Government", cost: "FREE / मुफ्त", contact: "080-26630018", lat: "12.9299", long: "77.5844" },
    { id: "hosp_11", name: "Kidwai Memorial Institute of Oncology", area: "Hosur Road", type: "Government", cost: "Subsidized / रियायती", contact: "080-26094000", lat: "12.9405", long: "77.5940" },
    { id: "hosp_12", name: "Gosha Hospital", area: "Shivajinagar", type: "Government", cost: "FREE / मुफ्त", contact: "080-22867657", lat: "12.9856", long: "77.6057" }
];
const campData = [
    { title: "General Health Camp", date: "Jan 06, 2026", loc: "Freedom Park", type: "General" },
    { title: "Eye Checkup Drive", date: "Jan 10, 2026", loc: "Lalbagh West Gate", type: "Eye" },
    { title: "Construction Workers Safety Check", date: "Jan 15, 2026", loc: "Whitefield Main Rd", type: "Occupational" },
    { title: "Women & Child Care", date: "Jan 20, 2026", loc: "Shivajinagar Bus Stand", type: "Pediatric" },
    { title: "Diabetes Screening", date: "Jan 25, 2026", loc: "Majestic Railway Stn", type: "Screening" },
    { title: "Blood Donation & Test", date: "Jan 30, 2026", loc: "Indiranagar Metro", type: "Blood" }
];

const pastCampData = [
    { title: "General Health Camp", date: "Dec 20, 2025", loc: "Peenya Industrial Area", type: "General" },
    { title: "Eye Checkup Drive", date: "Dec 15, 2025", loc: "Yeshwanthpur Market", type: "Eye" },
    { title: "Construction Safety Check", date: "Dec 10, 2025", loc: "Hebbal Flyover Site", type: "Occupational" },
    { title: "Women's Health Camp", date: "Dec 05, 2025", loc: "K.R. Puram", type: "Pediatric" },
    { title: "General Health Camp", date: "Nov 28, 2025", loc: "Bommanahalli", type: "General" },
    { title: "Dental Checkup", date: "Nov 20, 2025", loc: "Jayanagar 4th Block", type: "Dental" }
];

// Data Store
const contentStore = {
    en: {
        nav: {
            home: "Home",
            hospitals: "Hospitals & Clinics",
            camps: "Medical Camps",
            schemes: "Govt Schemes",
            emergency: "Emergency",
            awareness: "Health Tips",
            contact: "Contact Us"
        },
        home: {
            carousel: [
                { title: "Namma Pravasi Swasthya", desc: "A holistic health initiative for migrant workers.", img: "assets/slide_intro.jpg" }
            ],
            sections: [
                { title: "Find Nearby Hospitals", btn: "Search Now", link: "hospitals" },
                { title: "Upcoming Camps", btn: "View Schedule", link: "camps" },
                { title: "Worker Safety Guide", btn: "Read More", link: "awareness" }
            ],
            mission: {
                title: "Our Mission",
                desc: "Ensure every migrant labourers in Bengaluru get affordable and timely access to essential healthcare and insurance coverage."
            }
        },
        hospitals: {
            title: "Hospitals & Clinics Directory",
            desc: "List of 50+ medical centers providing free or affordable care.",
            data: hospitalData,
            subtopics: [
                { id: "all", title: "View All Listings", content: "list_render_logic" },
                { id: "govt", title: "Government Hospitals", content: "filter_govt" },
                { id: "private", title: "Low Cost Private", content: "filter_private" }
            ]
        },
        camps: {
            title: "Free Medical Camps",
            desc: "Upcoming health camps in your area.",
            data: campData,
            subtopics: [
                { id: "upcoming", title: "Upcoming Events", content: "camp_render_logic" },
                { id: "past", title: "Past Camps Reports", content: "past_camp_render_logic" }
            ]
        },
        schemes: {
            title: "Government Health Schemes",
            content: `
                <div class="card mb-3"><div class="card-body">
                    <h3 class="card-title">Ayushman Bharat - PMJAY</h3>
                    <p class="card-text">Pradhan Mantri Jan Arogya Yojana (PMJAY) provides a cover of Rs. 5 lakhs per family per year for secondary and tertiary care hospitalization across public and private empanelled hospitals in India.</p>
                    <ul>
                        <li>Free treatment up to ₹5 Lakhs</li>
                        <li>Cashless hospitalization</li>
                        <li>Covers COVID-19 treatment</li>
                    </ul>
                    <a href="https://pmjay.gov.in" target="_blank" class="btn btn-primary btn-sm">Know More</a>
                </div></div>
                <div class="card mb-3"><div class="card-body">
                    <h3 class="card-title">Arogya Karnataka</h3>
                    <p class="card-text">Universal Health Coverage scheme of Karnataka Government. It is linked with Ayushman Bharat.</p>
                    <ul>
                        <li>Free for BPL Card holders</li>
                        <li>Subsidized for APL Card holders in Govt Hospitals</li>
                    </ul>
                    <a href="https://arogya.karnataka.gov.in/" target="_blank" class="btn btn-primary btn-sm">Know More</a>
                </div></div>
                <div class="card mb-3"><div class="card-body">
                    <h3 class="card-title">E-Shram Card Health Benefits</h3>
                    <p class="card-text">Registered unorganized workers get accidental insurance cover of 2 Lakhs.</p>
                    <a href="https://eshram.gov.in/indexmain" target="_blank" class="btn btn-primary btn-sm">Know More</a>
                </div></div>
            `
        },
        emergency: {
            title: "Emergency Services",
            content: `
                <div class="row">
                    <div class="col-md-6 mb-3">
                        <div class="card text-center text-white bg-danger">
                            <div class="card-body">
                                <h1>108</h1>
                                <p>Medical Emergency (Ambulance)</p>
                            </div>
                        </div>
                    </div>
                    <div class="col-md-6 mb-3">
                        <div class="card text-center text-white bg-primary">
                            <div class="card-body">
                                <h1>100</h1>
                                <p>Police Assistance</p>
                            </div>
                        </div>
                    </div>
                </div>
                <h3>First Aid Guide</h3>
                <div class="accordion" id="accordionFirstAid">
                  <div class="accordion-item">
                    <h2 class="accordion-header"><button class="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#c1">Heat Stroke</button></h2>
                    <div id="c1" class="accordion-collapse collapse show"><div class="accordion-body">Move person to cool place. Give water. Loosen clothes.</div></div>
                  </div>
                  <div class="accordion-item">
                    <h2 class="accordion-header"><button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#c2">Deep Cut / Bleeding</button></h2>
                    <div id="c2" class="accordion-collapse collapse"><div class="accordion-body">Apply pressure with clean cloth. Raise injured part. Call doctor.</div></div>
                  </div>
                </div>
            `
        },
        awareness: {
            title: "Job-Specific Health Safety",
            content: "<h3>Select a profession to view specific safety guides.</h3>",
            subtopics: [
                { id: "construction", title: "Construction Workers", content: "<h3>Construction Safety</h3><p><strong>Protective Gear:</strong> Always wear helmets, safety boots, and high-visibility jackets to prevent injuries.</p><p><strong>Dust Protection:</strong> Use N95 masks to protect lungs from cement dust and fine particles.</p><p><strong>Heat Safety:</strong> Drink water every 30 minutes and take breaks in the shade to avoid heatstroke.</p>" },
                { id: "factory", title: "Factory & Garments", content: "<h3>Factory Safety</h3><p><strong>Posture:</strong> Avoid bending your back for long periods. Use ergonomic chairs or mats if standing.</p><p><strong>Chemical Hygiene:</strong> Wear protective gloves and masks when handling dyes or cleaning chemicals.</p><p><strong>Eye Care:</strong> Ensure proper lighting to prevent eye strain during stitching work.</p>" },
                { id: "security", title: "Security & Drivers", content: "<h3>Security & Drivers Wellness</h3><p><strong>Sleep Health:</strong> For night shifts, manage a dark and quiet sleeping environment during the day to get 7-8 hours of rest.</p><p><strong>Physical Activity:</strong> Walk every hour to prevent varicose veins and back pain.</p><p><strong>Hydration:</strong> Carry a water bottle; dehydration causes fatigue and reduces alertness.</p>" }
            ]
        },
        contact: {
            title: "Contact Namma Pravasi Swasthya",
            content: `
                <div class="card"><div class="card-body">
                    <h4>Get in Touch</h4>
                    <p>We are here to help you. efficient and quick response.</p>
                </div></div>
                <form class="mt-4">
                    <div class="mb-3"><label>Name</label><input type="text" class="form-control" placeholder="Enter your full name"></div>
                    <div class="mb-3"><label>Phone No. / Email ID</label><input type="text" class="form-control" placeholder="Enter phone or email"></div>
                    <div class="mb-3"><label>Full Message</label><textarea class="form-control" rows="4" placeholder="Type your message here..."></textarea></div>
                    <button class="btn btn-primary">Send Message</button>
                </form>
            `
        },
        ui: { topics: "Topics", help: "Help / मदद" }
    },
    hi: {
        nav: {
            home: "मुख्य पृष्ठ",
            hospitals: "अस्पताल",
            camps: "शिविर",
            schemes: "योजनाएं",
            emergency: "आपातकालीन",
            awareness: "जागरूकता",
            contact: "संपर्क"
        },
        home: {
            carousel: [
                { title: "नम्मा प्रवासी स्वास्थ्य", desc: "प्रवासी मजदूरों के लिए एक समग्र स्वास्थ्य पहल।", img: "assets/slide_intro.jpg" }
            ],
            sections: [
                { title: "अस्पताल खोजें", btn: "खोजें", link: "hospitals" },
                { title: "आगामी शिविर", btn: "देखें", link: "camps" },
                { title: "सुरक्षा गाइड", btn: "और पढ़ें", link: "awareness" }
            ],
            mission: {
                title: "हमारा उद्देश्य",
                desc: "यह सुनिश्चित करना कि बेंगलुरु में प्रवासी मजदूरों को आवश्यक स्वास्थ्य सेवा और बीमा कवरेज तक सस्ती और समय पर पहुंच मिले।"
            }
        },
        hospitals: {
            title: "अस्पताल सूची",
            desc: "50+ अस्पतालों की सूची जहाँ मुफ्त या कम लागत में इलाज उपलब्ध है।",
            data: hospitalData,
            subtopics: [
                { id: "all", title: "सभी देखें", content: "list_render_logic" },
                { id: "govt", title: "सरकारी अस्पताल", content: "filter_govt" },
                { id: "private", title: "कम लागत वाले निजी", content: "filter_private" }
            ]
        },
        camps: {
            title: "निःशुल्क चिकित्सा शिविर",
            desc: "आपके क्षेत्र में आगामी स्वास्थ्य शिविर।",
            data: campData,
            subtopics: [
                { id: "upcoming", title: "आगामी कार्यक्रम", content: "camp_render_logic" },
                { id: "past", title: "पिछले शिविर रिपोर्ट", content: "past_camp_render_logic" }
            ]
        },
        schemes: {
            title: "सरकारी स्वास्थ्य योजनाएं",
            content: `
                <div class="card mb-3"><div class="card-body">
                    <h3 class="card-title">आयुष्मान भारत - पीएमजेएवाई</h3>
                    <p class="card-text">प्रधानमंत्री जन आरोग्य योजना (PMJAY) भारत भर में सार्वजनिक और निजी अस्पतालों में प्रति परिवार प्रति वर्ष 5 लाख रुपये का कवर प्रदान करती है।</p>
                    <ul>
                        <li>₹5 लाख तक मुफ्त इलाज</li>
                        <li>कैशलेस अस्पताल में भर्ती</li>
                        <li>COVID-19 उपचार शामिल</li>
                    </ul>
                    <a href="https://pmjay.gov.in" target="_blank" class="btn btn-primary btn-sm">अधिक जानें</a>
                </div></div>
                <div class="card mb-3"><div class="card-body">
                    <h3 class="card-title">आरोग्य कर्नाटक</h3>
                    <p class="card-text">कर्नाटक सरकार की यूनिवर्सल हेल्थ कवरेज योजना। यह आयुष्मान भारत के साथ जुड़ी हुई है।</p>
                    <ul>
                        <li>बीपीएल कार्ड धारकों के लिए मुफ्त</li>
                        <li>सरकारी अस्पतालों में एपीएल कार्ड धारकों के लिए रियायती</li>
                    </ul>
                    <a href="https://arogya.karnataka.gov.in/" target="_blank" class="btn btn-primary btn-sm">अधिक जानें</a>
                </div></div>
                <div class="card mb-3"><div class="card-body">
                    <h3 class="card-title">ई-श्रम कार्ड स्वास्थ्य लाभ</h3>
                    <p class="card-text">पंजीकृत असंगठित श्रमिकों को 2 लाख रुपये का दुर्घटना बीमा कवर मिलता है।</p>
                    <a href="https://eshram.gov.in/indexmain" target="_blank" class="btn btn-primary btn-sm">अधिक जानें</a>
                </div></div>
            `
        },
        emergency: {
            title: "आपातकालीन सेवा",
            content: `
                <div class="row">
                    <div class="col-md-6 mb-3">
                        <div class="card text-center text-white bg-danger">
                            <div class="card-body">
                                <h1>108</h1>
                                <p>चिकित्सा आपातकाल (एम्बुलेंस)</p>
                            </div>
                        </div>
                    </div>
                    <div class="col-md-6 mb-3">
                        <div class="card text-center text-white bg-primary">
                            <div class="card-body">
                                <h1>100</h1>
                                <p>पुलिस सहायता</p>
                            </div>
                        </div>
                    </div>
                </div>
                <h3>प्राथमिक चिकित्सा गाइड</h3>
                <div class="accordion" id="accordionFirstAid">
                  <div class="accordion-item">
                    <h2 class="accordion-header"><button class="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#c1">लू लगना</button></h2>
                    <div id="c1" class="accordion-collapse collapse show"><div class="accordion-body">व्यक्ति को ठंडी जगह पर ले जाएं। पानी दें। कपड़े ढीले करें।</div></div>
                  </div>
                  <div class="accordion-item">
                    <h2 class="accordion-header"><button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#c2">गहरा घाव / रक्तस्राव</button></h2>
                    <div id="c2" class="accordion-collapse collapse"><div class="accordion-body">साफ कपड़े से दबाव डालें। घायल हिस्से को ऊपर उठाएं। डॉक्टर को बुलाएं।</div></div>
                  </div>
                </div>
            `
        },
        awareness: {
            title: "कार्य-विशिष्ट स्वास्थ्य सुरक्षा",
            content: "<h3>विशिष्ट सुरक्षा गाइड देखने के लिए एक पेशा चुनें।</h3>",
            subtopics: [
                { id: "construction", title: "निर्माण श्रमिक", content: "<h3>निर्माण सुरक्षा</h3><p><strong>सुरक्षा उपकरण:</strong> चोटों से बचने के लिए हमेशा हेलमेट, सुरक्षा जूते और रिफ्लेक्टिव जैकेट पहनें।</p><p><strong>धूल से बचाव:</strong> सीमेंट की धूल से फेफड़ों को बचाने के लिए मास्क का उपयोग करें।</p><p><strong>गर्मी से सुरक्षा:</strong> हर 30 मिनट में पानी पिएं और लू से बचने के लिए छाया में आराम करें।</p>" },
                { id: "factory", title: "फैक्ट्री और कपड़ा", content: "<h3>फैक्ट्री सुरक्षा</h3><p><strong>मुद्रा (Posture):</strong> लंबे समय तक पीठ झुकाने से बचें। खड़े रहने पर आरामदायक चटाई या सही कुर्सी का उपयोग करें।</p><p><strong>रसायन सुरक्षा:</strong> रंगों या रसायनों का उपयोग करते समय हमेशा दस्ताने और मास्क पहनें।</p><p><strong>आंखों की देखभाल:</strong> सिलाई के काम के दौरान आंखों पर जोर से बचने के लिए उचित रोशनी सुनिश्चित करें।</p>" },
                { id: "security", title: "सुरक्षा और ड्राइवर", content: "<h3>सुरक्षा और ड्राइवर कल्याण</h3><p><strong>नींद स्वास्थ्य:</strong> नाइट शिफ्ट के लिए, दिन में अंधेरे और शांत कमरे में 7-8 घंटे की नींद लें।</p><p><strong>शारीरिक गतिविधि:</strong> पैरों की नसों में सूजन और पीठ दर्द से बचने के लिए हर घंटे टहलें।</p><p><strong>हाइड्रेशन:</strong> पानी की बोतल साथ रखें; पानी की कमी से थकान होती है और सतर्कता घटती है।</p>" }
            ]
        },
        contact: {
            title: "संपर्क करें",
            content: `
                <div class="card"><div class="card-body">
                    <h4>संपर्क करें</h4>
                    <p>हम आपकी मदद के लिए यहां हैं। त्वरित और प्रभावी प्रतिक्रिया।</p>
                </div></div>
                <form class="mt-4">
                    <div class="mb-3"><label>नाम</label><input type="text" class="form-control" placeholder="अपना पूरा नाम दर्ज करें"></div>
                    <div class="mb-3"><label>फ़ोन नंबर / ईमेल आईडी</label><input type="text" class="form-control" placeholder="फ़ोन या ईमेल दर्ज करें"></div>
                    <div class="mb-3"><label>पूरा संदेश</label><textarea class="form-control" rows="4" placeholder="अपना संदेश यहाँ लिखें..."></textarea></div>
                    <button class="btn btn-primary">संदेश भेजें</button>
                </form>
            `
        },
        ui: { topics: "विषय", help: "मदद" }
    }
};

let currentLang = 'en';
let currentSection = 'home';

// UI Logic
function init() {
    setupEventListeners();
    renderContent('home');
    // Ensure mobile menu is closed on init
    document.getElementById('sidebar').classList.remove('active');
}

function setupEventListeners() {
    document.getElementById('lang-toggle').addEventListener('click', () => {
        currentLang = currentLang === 'en' ? 'hi' : 'en';
        updateUI();
    });

    // Use Event Delegation for navigation to handle dynamic home buttons
    document.body.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-section]');
        if (btn) {
            const section = btn.getAttribute('data-section');
            if (section) {
                currentSection = section;
                renderContent(section);
                // Highlight Nav
                document.querySelectorAll('.nav-links button').forEach(b => b.classList.remove('active'));
                document.querySelector(`button[data-section="${section}"]`)?.classList.add('active');

                // Mobile Close
                if (window.innerWidth <= 768) document.getElementById('sidebar').classList.remove('active');
                document.getElementById('right-panel').classList.remove('active');
            }
        }
    });

    document.getElementById('mobile-menu-toggle').addEventListener('click', () => {
        document.getElementById('sidebar').classList.toggle('active');
    });

    // Subtopic delegation
    document.getElementById('subtopic-list').addEventListener('click', (e) => {
        const btn = e.target.closest('button');
        if (btn) {
            handleSubtopic(btn.getAttribute('data-id'));
        }
    });

    // Chatbot
    document.getElementById('chatbot-toggle').addEventListener('click', () => {
        document.getElementById('chatbot-window').classList.toggle('hidden');
    });
    document.getElementById('close-chat').addEventListener('click', () => document.getElementById('chatbot-window').classList.add('hidden'));

    // Right Panel Toggle
    document.getElementById('topics-toggle').addEventListener('click', () => {
        document.getElementById('right-panel').classList.add('active');
    });

    document.getElementById('close-right-panel').addEventListener('click', () => {
        document.getElementById('right-panel').classList.remove('active');
    });
}

function updateUI() {
    // Update Nav
    document.querySelectorAll('.nav-links button').forEach(btn => {
        const key = btn.getAttribute('data-section');
        btn.innerText = contentStore[currentLang].nav[key] || key;
    });
    renderContent(currentSection);
}

function renderContent(section) {
    const data = contentStore[currentLang][section];
    const mainArea = document.getElementById('main-content');
    const rightPanel = document.getElementById('right-panel');
    const subList = document.getElementById('subtopic-list');

    // 1. Home Special Render
    if (section === 'home') {
        const slides = data.carousel.map((s, i) => `
            <div class="carousel-item ${i === 0 ? 'active' : ''}">
                <img src="${s.img}" class="d-block w-100" style="object-fit: contain;" alt="${s.title}">
            </div>
        `).join('');

        const cards = data.sections ? data.sections.map(s => `
            <div class="col-md-4 mb-4">
                <div class="card h-100">
                    <div class="card-body text-center">
                        <h5 class="card-title">${s.title}</h5>
                        <button class="btn btn-outline-primary mt-2" data-section="${s.link}">${s.btn}</button>
                    </div>
                </div>
            </div>
        `).join('') : '';

        const missionContent = data.mission ? `
            <div class="text-center mb-5 px-4">
                <h2 class="mb-3">${data.mission.title}</h2>
                <p class="lead text-muted" style="max-width: 800px; margin: 0 auto;">${data.mission.desc}</p>
            </div>
        ` : '';

        mainArea.innerHTML = `
            <div id="heroCarousel" class="carousel slide mb-5" data-bs-ride="carousel" data-bs-interval="5000">
                <div class="carousel-inner">${slides}</div>
                <button class="carousel-control-prev" type="button" data-bs-target="#heroCarousel" data-bs-slide="prev"><span class="carousel-control-prev-icon"></span></button>
                <button class="carousel-control-next" type="button" data-bs-target="#heroCarousel" data-bs-slide="next"><span class="carousel-control-next-icon"></span></button>
            </div>
            ${missionContent}
            <div class="row">${cards}</div>
        `;
        rightPanel.classList.add('hidden');
        return;
    }

    // 2. Standard Render
    mainArea.innerHTML = `<h2>${data.title}</h2>`;
    if (data.desc) mainArea.innerHTML += `<p class="lead">${data.desc}</p>`;

    // 3. Render Large List (Hospitals)
    if (section === 'hospitals' && data.data) {
        let listHTML = `<div class="row">`;
        data.data.forEach(h => {
            listHTML += `
                <div class="col-12 col-md-6 col-lg-4">
                    <div class="hospital-card">
                        <h5>${h.name}</h5>
                        <p class="mb-1 text-muted">📍 ${h.area}</p>
                        <span class="tag ${h.type === 'Government' ? 'tag-free' : 'tag-low'}">${h.cost}</span>
                        <p class="mt-2 text-primary">📞 ${h.contact}</p>
                    </div>
                </div>
             `;
        });
        listHTML += `</div>`;
        mainArea.innerHTML += listHTML;
    }
    // 4. Render Camps
    else if (section === 'camps' && data.data) {
        let table = `<div class="table-responsive"><table class="table table-striped mt-3"><thead><tr><th>Event</th><th>Date</th><th>Location</th></tr></thead><tbody>`;
        data.data.forEach(c => {
            table += `<tr><td>${c.title}</td><td>${c.date}</td><td>${c.loc}</td></tr>`;
        });
        table += `</tbody></table></div>`;
        mainArea.innerHTML += table;
    }
    // 5. Render Static Content
    else if (data.content) {
        mainArea.innerHTML += data.content;
    }

    // 6. Right Panel Logic
    const toggleBtn = document.getElementById('topics-toggle');
    if (data.subtopics) {
        rightPanel.classList.remove('hidden'); // Desktop logic remains similar but CSS handles mobile hide
        if (toggleBtn) toggleBtn.classList.remove('hidden');
        subList.innerHTML = data.subtopics.map(t => `<li><button data-id="${t.id}">${t.title}</button></li>`).join('');
    } else {
        rightPanel.classList.add('hidden');
        if (toggleBtn) toggleBtn.classList.add('hidden');
    }
}

function handleSubtopic(id) {
    const sectionData = contentStore[currentLang][currentSection];
    const sub = sectionData.subtopics.find(t => t.id === id);

    // Mobile: Close panel on selection
    if (window.innerWidth <= 992) {
        document.getElementById('right-panel').classList.remove('active');
    }

    // logic to filter or show content
    if (sub.content === 'list_render_logic' || sub.content === 'camp_render_logic') {
        renderContent(currentSection); // Reset to full list
    } else if (sub.content === 'past_camp_render_logic') {
        const title = currentLang === 'en' ? "Past Camps Reports" : "पिछले शिविर रिपोर्ट";
        const headers = currentLang === 'en' ? ["Event", "Date", "Location"] : ["कार्यक्रम", "तारीख", "स्थान"];

        let table = `<h3>${title}</h3><div class="table-responsive"><table class="table table-striped mt-3"><thead><tr><th>${headers[0]}</th><th>${headers[1]}</th><th>${headers[2]}</th></tr></thead><tbody>`;
        pastCampData.forEach(c => {
            table += `<tr><td>${c.title}</td><td>${c.date}</td><td>${c.loc}</td></tr>`;
        });
        table += `</tbody></table></div>`;
        document.getElementById('main-content').innerHTML = table;
    } else if (currentSection === 'hospitals') {
        // Simple client side filter
        const mainArea = document.getElementById('main-content');
        mainArea.innerHTML = `<h2>${sub.title}</h2><div class="row">` +
            sectionData.data.filter(h => {
                if (sub.id === 'govt') return h.type === 'Government';
                if (sub.id === 'private') return h.type !== 'Government';
                return true;
            }).map(h => `
                <div class="col-12 col-md-6">
                    <div class="hospital-card"><h5>${h.name}</h5><p>${h.area}</p><span class="tag tag-free">${h.cost}</span></div>
                </div>
            `).join('') + `</div>`;
    } else {
        // Standard content
        document.getElementById('main-content').innerHTML = `<h3>${sub.title}</h3>${sub.content}`;
    }
}

init();
