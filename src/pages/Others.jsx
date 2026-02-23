export default function Others(){
const honorsAndAwards = [
"Completed Global certification by Microsoft on Azure Data Fundamentals dated 9th February 2026 (2026)",
"Convenor, for the International Conference on Recent Advancements in Technology & Engineering (RATE-2025) on 21st November 2025 at T. John Institute of Technology, Bangalore.",
"Co-editor, for the Book Chapter AI-Powered NLP in Healthcare: Techniques and Applications for Medical Text Processing by CRC Press (Taylor & Francis Group) (2024)",
"Selected project at the 48th series of Student Project Programme (SPP) by KSCST.",
"Prestigious India AI Fellowship under the India AI mission – Project title \"Sahastra (multilingual voice) Chatbot for Comprehensive Mental Health Support\".",
"Completed the Global Certification by Microsoft on Azure AI Fundamentals dated 30th December 2024.",
"Recognised as supervisor at Visvesvaraya Technological University from 5th November 2024.",
"Selected project at the 47th series of Student Project Programme (SPP) State Level Poster Presentation and Exhibition held during 9-10 August 2024 at Sharnbasva University, Kalaburagi.",
"Session chair, National Conference on Advances in Science, Technology, Engineering and Management (NCASTEM2024), T. John Institute of Technology, Bangalore.",
"Session chair, International Conference on Advances in Modern Science and Technology (ICAMSnT-2023), T. John Institute of Technology, Bangalore."
];

return(
<div className="container">
<h1 className="page-title">Honors & Awards</h1>
<div className="card">
<ul className="award-list">
{honorsAndAwards.map((item)=> (
    <li className="award-item" key={item}>
        <span className="award-icon-box" aria-hidden="true">
            <span className="award-icon">🏅</span>
        </span>
        <span>{item}</span>
    </li>
))}
</ul>
</div>

<h2 className="section-title">Faculty Development Program</h2>
<div className="card">
    <p> One week Faculty Development Program on Deep Learning and Gen AI Application by electronics and
ICT Academy IIT Roorkee with BNM Institute of technology & T. John Institute of Technology
Bengaluru from 20.01.2025 to 25.01.2025</p>
<p> Two weeks Faculty Development Program on Advanced Pedagogy Skills & 21st Century Soft Skills
sponsored by Karnataka Skill Development Corporation in association with Karnataka Bank from 18th
January 2024 to 31st January 2024 at T John Institute of Technology.</p>
<p> Participated in 5 days FDP on TJfdpIT: Empowering Educators with Emerging Technologies” organized
by T.John Institute of Technology, Bengaluru from 22 September & 04-07 October 2023.</p>
<p> One week online AICTE-VTU Teachers Training Programme Development Programme on Robotics and
Artificial Intelligence, Centre for PG Studies, VIAT, Chikkaballapur from 24th to 28th April 2023.</p>
</div>

<h2 className="section-title">Declaration</h2>
<div className="card">
<p>I hereby declare that the details furnished above are true to the best of my knowledge and belief.</p>
</div>
</div>
);
}
