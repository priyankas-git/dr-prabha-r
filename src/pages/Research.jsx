import {useState} from "react";

const papers=[
{title:"Quantum-Assisted Neuro-Fusion Network For Cross-Modal Intelligence In Biomedical Imaging IJASIS, Vol 12, issue 1, pp274-285, January 2026.",domain:"journal",indexing: "Scorpus QI", year:2026},
{title:" Rain Streak Removal Using Improved Generative Adversarial Network with Loss Function Optimization, Cognitive Computing Springer Nature 2025",domain:"journal",indexing: "SCIE Scopus Q1", year:2025},
{title:" Sympto Predict:Unlocking Health Insights Through Predictive Symptom Analysis, IJSRED, Vol9, issue 1 Jan-Feb 2026",domain:"journal",indexing: "Google Scholar", year:2026},
{title:"AI-Based Genuine Hospital Recommendation using Block chain as Fundraising Algorithm,International Journal of Advances in Engineering Architecture Science and Technology, 2023,Volume-1,Issue-9,pp.18-27",domain:"journal",indexing: "Google Scholar", year:2023},
{title:"E-Kyc with Fraud Detection,IJARESM,Vol.13,issue1,pp2401-2406",domain:"journal",indexing: "Google Scholar", year:2025},
{title:"Smart Doorbell System, IJPREMS, vol.5, Issue.1,pp.1130-1133",domain:"journal",indexing: "Google Scholar", year:2025},
{title:"Disruptive Technology & Emerging Trends in Novel Drug Delivery Systems Integration of IoT for Precision Healthcare, IJSRED, Vol7, Issue6",domain:"journal",indexing: "Google Scholar", year:2025},
{title:"Empowering Collaboration through Video Coding Platform, International Journal of Advances in Engineering Architecture Science and Technology, 2023, Volume-1, Issue-9, pp.9-17",domain:"journal",indexing: "Google Scholar", year:2023},
{title:"An Autonomous Navigational System using GPS and Computer Vision for Futuristic Road Traffic, International Journal of Electrical and Computer Engineering. Vol 12, Issue 1, February 2022, PP:179-188.",domain:"journal",indexing: "Google Scholar", year:2022},
{title:"A Comprehensive Insight towards Pre-processing Methodologies applied on GPS Data, International Journal of Electrical and Computer Engineering, Vol 10, Issue No 3, PP- 2741-53, 2020",domain:"journal",indexing: "GoogleScholar, ScopusQ2", year:2020},
{title:"PPT-NS: Prioritized Progressive Trend Based Navigational System on GPS data with Artefacts, International Journal of Innovative Technology and Exploring Engineering (IJITEE), Vol 9, Issue–2, 2019.",domain:"journal",indexing: "GoogleScholar, ScopusQ4", year:2019},
{title:"Overview of Data Collection Methods for Intelligent Transportation Systems, International Journal of Engineering and Science, Volume 5, Issue 3 PP -16-20, 2016",domain:"journal",indexing: "Google Scholar", year:2016},
{title:"Cyber-Physical Control for Smart Transportation Systems: A Review, International Journal of Engineering Research, Volume 4, Special Issue 4,",domain:"journal",indexing: "Google Scholar", year:2015},
{title:"Modeling of Novel Ensemble Learning method for Emergency Intelligent Transportation System tracking & Mobility Management,November 15th, 2025, International Conference ICEEI 2025 Secretariat, Faculty of Information Technology & Science,National University of Malaysia.",domain:"conference",indexing: "Scopus", year:2025},
{title:"KNODET:A Framework to Mine GPS Data for Intelligent Transportation Systems at Traffic Signals, International Conference on Recent Advances in Electronics and Communication Technology,Mar 16&172017,International Conference held at SJBIT,Bangalore.",domain:"conference",indexing: "Scopus", year:2016},
{title:"From Data to Discovery:The impact of GenAI & Machine Learning, SAN International Scientific Publishers.",domain:"book",ISBN: "978-81-994623-3-5", year:2025},
{title:"Advanced Machine Learning Techniques,SAN International Scientific Publishers",domain:"book",ISBN: "978-81-981931-1-7", year:2024},
{title:"Introduction to Artificial Intelligence–Concepts,Techniques,And Applications,SAN International Scientific Publisher.",domain:"book",ISBN: "978-81-974075-0-5", year:2024}
];

export default function Research(){
const [filter,setFilter]=useState("all");

return(
<div className="container">
<h1 className="page-title">Research and Publications</h1>
<p className="page-subtitle">Advancing the frontiers of AI, Machine Learning, and Data Science</p>

<label style={{display:"block",marginBottom:"8px",fontWeight:"600",color:"#1e3a8a"}}>Filter by Domain:</label>
<select className="research-filter" onChange={(e)=>setFilter(e.target.value)}>
<option value="all">All</option>
<option value="journal">Journals</option>
<option value="conference">Conferences</option>
<option value="book">Books</option>
</select>

<div className="research-grid">
{papers.filter(p=>filter==="all"||p.domain===filter).map(p=>(
<div className="card" key={p.title}>
<span className="domain-pill">{p.domain.toUpperCase()}</span>
<h3>{p.title}</h3>
<p><span className="info-badge">{p.year}</span></p>
</div>
))}
</div>
</div>
);
}
