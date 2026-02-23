export default function About(){
  const educationTimeline = [
    {
      period: "Aug 1993 – Apr 1997",
      title: "Bachelors (B.E.) in Computer Science & Engineering",
      detail: "Madurai Kamarajar University, Tamil Nadu (Percentage: 67)",
    },
    {
      period: "Sep 2008 – May 2010",
      title: "Masters (M.Tech.) in Computer Science & Engineering",
      detail: "VTU, Belagavi, Karnataka (CGPA: 7.53)",
    },
    {
      period: "Nov 2013 – Feb 2023",
      title: "Ph.D. (Computer Science Engineering - Machine Learning)",
      detail: "VTU, Belagavi, Karnataka",
    },
  ];

  const careerTimeline = [
    {
      period: "Aug 1998 – Mar 1999",
      title: "Lecturer",
      detail: "Department of CSE, Syed Ammal Engineering College",
    },
    {
      period: "Sep 2003 – Jul 2009",
      title: "Lecturer",
      detail: "Department of CSE, Bangalore College of Engineering & Technology",
    },
    {
      period: "Aug 2009 – Jul 2010",
      title: "Senior Lecturer",
      detail: "Department of CSE, Bangalore College of Engineering & Technology",
    },
    {
      period: "Aug 2010 – Jun 2014",
      title: "Assistant Professor & Head of Department",
      detail: "Department of CSE, Bangalore College of Engineering & Technology",
    },
    {
      period: "Oct 2014 – Dec 2021",
      title: "Assistant Manager",
      detail: " IT & Data Science Department, NTTF, Electronics City, Bangalore",
    },
    {
      period: "Jan 2022 – Mar 2023",
      title: "Deputy Manager",
      detail: " IT & Data Science Department, NTTF, Electronics City, Bangalore",
    },
    {
      period: "Feb 2025 – July 2025",
      title: "Training & Placement Officer",
      detail: "T.John Institute of Technology, Bangalore",
    },
    {
      period: "Mar 2023 – Present",
      title: "Associate Professor (CSE) & Head of Skill Development",
      detail: "T.John Institute of Technology, Bangalore",
    },
  ];

  return(
    <div className="container">

      <h1 className="page-title">About Me</h1>

      <div className="card">
        <p>
          Established, dedicated & Microsoft certified person with a substantial record in Teaching, Research, and
          Development.Areas of expertise include Data Science, Machine Learning, and Website development.
          Adaptive to discover new developments and stay abreast. Proficient in explaining highly complex
          engineering theories and practices in a clear and accessible manner to a variety of professional audiences.
        </p>
      </div>

      <h2 className="section-title">Education Timeline</h2>
      <div className="timeline-track">
        {educationTimeline.map((item,index)=>(
          <div className="timeline-item" key={item.period+item.title}>
            <div className="timeline-marker">
              <span className="timeline-dot"/>
              {index !== educationTimeline.length - 1 && <span className="timeline-line"/>}
            </div>
            <div className="timeline-content card">
              <span className="info-badge">{item.period}</span>
              <h3>{item.title}</h3>
              <p>{item.detail}</p>
            </div>
          </div>
        ))}
      </div>

      <h2 className="section-title">Roles & Responsibilities</h2>
      <div className="card">
        <ul className="list-clean">
          <li>23 years total professional experience</li>
          <li>9 years of experience and research activities with several publications in Scopus-indexed journals in Machine Learning and Data Science.</li>
          <li>Guided several In-house Projects for NTTF.</li>
          <li>Continuous involvement in syllabus and content framing</li>
          <li>Responsible for Digital deliverables (Video and Content)</li>
          <li>Responsible for guiding others for making Digital Deliverables</li>
          <li>Experience in Timetable Management.</li>
          <li>Responsibility in Continuous Assessment for students through online and offline</li>
          <li>Excellent presentation and communication skills.</li>
          <li>Superior creative and critical thinking abilities.</li>
          <li>High multitasking ability to balance research activities and training.</li>
          <li>Experience in Project Coordination, Internship and Placement Coordination</li>
          <li>Implemented PMKVY4.0 successfully with fund of approximately 12 Lakhs.</li>
          <li>Organized National & International Conferences.</li>
          <li>Proficiency in Skill oriented learning & development activities.</li>
        </ul>
      </div>

      <h2 className="section-title">Career Timeline</h2>
      <div className="timeline-track">
        {careerTimeline.map((item,index)=>(
          <div className="timeline-item" key={item.period+item.title}>
            <div className="timeline-marker">
              <span className="timeline-dot"/>
              {index !== careerTimeline.length - 1 && <span className="timeline-line"/>}
            </div>
            <div className="timeline-content card">
              <span className="info-badge">{item.period}</span>
              <h3>{item.title}</h3>
              <p>{item.detail}</p>
            </div>
          </div>
        ))}
      </div>

      <h2 className="section-title">Technical Skills Flowchart</h2>
      <div className="card flowchart-wrap">
        <div className="flowchart-center">Technical Skills</div>
        <div className="flowchart-grid">
          <div className="flowchart-node">
            <h3>Languages</h3>
            <p>Python, R, Java, C++</p>
          </div>
          <div className="flowchart-node">
            <h3>ML Packages</h3>
            <p>NLTK, Tensorflow, Scikit-Learn</p>
          </div>
          <div className="flowchart-node">
            <h3>Web Stack</h3>
            <p>HTML, CSS, JavaScript, NodeJS</p>
          </div>
          <div className="flowchart-node">
            <h3>Tools</h3>
            <p>MATLAB, VS Code, PyCharm</p>
          </div>
        </div>
      </div>

    </div>
  );
}
