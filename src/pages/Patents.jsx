import {useState} from "react";

export default function Patents(){
  const [conferenceFilter, setConferenceFilter] = useState("all");

  const conferences = [
    {
      type: "conference",
      title: "Intelligent Data Pipelines using Real-time Analytics and Integrated AI-Powered Talent Assessment System",
      event: "International Conference on Recent Advancements in Technology & Engineering",
      date: "November 2025",
      location: "T.John Institute of Technology, Bangalore"
    },
    {
      type: "conference",
      title: " 29th International Conference on Advance Computing and Communication (ADCOM2024)",
      date: "December 2024",
      location: "IIT Bangalore"
    },
    {
      type: "conference",
      title: " A Framework to Mine GPS Data for Intelligent Transportation Systems at Traffic Signals",
      date: "March 2017",
      location: "SJBIT, Bangalore"
    },
    {
      type: "conference",
      title: "Cyber-Physical Control for Smart Transportation Systems: A Review",
      date: "May 2015",
      location: " Cambridge Institute of Technology, Bangalore."
    },
    {
      type: "conference",
      title: " The Role of RFID in SCM",
      event: " One Day National Conference",
      date: "October 2009",
      location: "New Horizon College of Engineering, Bangalore."
    },
    {
      type: "conference",
      title: "Bacterial Computing",
      event: "ADVAYA-09, a National level Technical Symposium",
      date: "October 2009",
      location: "Shirdi Sai Engineering College, Bangalore."
    },
    {
      type: "conference",
      title: "Implementing Game Theory on Wireless Sensor Networks",
      event: " One Day National Seminar and Symposium",
      date: "May 2009",
      location: " New Horizon College of Engineering, Bangalore"
    },
    {
      type: "workshop",
      title: " One hour Learning of Mastering Bloom’s Taxonomy",
      event: " The Ultimate Guide for Teachers",
      date: "August 2023"
    },
    {
      type: "workshop",
      title: "Project Management with GIT",
      event: "TIF LABS",
      date: "August 2024",
      location: "T John Institute of Technology, Bengaluru"
    },
    {
      type: "workshop",
      title: "The Role of Generative AI in Academics & Research",
      date: "August 2024",
      location: "R.V. Teachers College, Bengaluru"
    },
    {
      type: "workshop",
      title: "Chat CPT & AI Hacks with MS Office",
      event: " Skill nation",
      date: "September 2023",
    },
  ];

  const filteredConferences = conferenceFilter === "all" 
    ? conferences 
    : conferences.filter(conf => conf.type === conferenceFilter);

  return(
    <div className="container">
      <h1 className="page-title">Patents and Innovation</h1>

      <div className="section-stack">
        <div className="card">
          <h3>An Autonomous AI-Based Agro-Environmental Monitoring and Renewable Energy Utilization System</h3>
          <p><span className="info-badge">30/01/2026</span></p>
          <p>Application No: 202641004937A</p>
        </div>

        <div className="card">
          <h3>Artificial Intelligence based device for sentiment Analysis in Online Shopping</h3>
          <p><span className="info-badge">23/01/2026</span></p>
          <p>Application No: 477713-001</p>
        </div>

        <div className="card">
          <h3>CALM Framework for Holistic Project Execution</h3>
          <p><span className="info-badge">02/08/2024</span></p>
          <p>Application No: 202441055864A</p>
        </div>

        <div className="card">
          <h3>Secure Edge AI Processing For Sensitive Data Applications In IOT Devices</h3>
          <p><span className="info-badge">22/12/2023</span></p>
          <p>Application No: 202341082037</p>
        </div>
      </div>

      <h1 className="section-title">Conferences</h1>

      <label style={{display:"block",marginBottom:"8px",fontWeight:"600",color:"#1e3a8a"}}>Filter by Type:</label>
      <select className="research-filter" onChange={(e)=>setConferenceFilter(e.target.value)} value={conferenceFilter}>
        <option value="all">All</option>
        <option value="conference">Conference</option>
        <option value="workshop">Workshop</option>
      </select>

      <div className="section-stack" style={{marginTop:"18px"}}>
        {filteredConferences.map((conf, index) => (
          <div className="card" key={index}>
            <span className="domain-pill">{conf.type.toUpperCase()}</span>
            <h3>{conf.title}</h3>
            <p><strong>{conf.event}</strong></p>
            <p><span className="info-badge">{conf.date}</span> · {conf.location}</p>
          </div>
        ))}
      </div>

    </div>
  );
}

