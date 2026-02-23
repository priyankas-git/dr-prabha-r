import {Link} from "react-router-dom";

export default function Home(){
  return(
    <div className="container section-stack" style={{gap:"24px"}}>
      <div className="card" style={{padding:"30px"}}>
        <div className="grid-2" style={{alignItems:"center",gap:"30px"}}>
          <div style={{display:"grid",placeItems:"center"}}>
            <img src="/faculty.jpg" alt="Dr. Prabha R" style={{width:"210px",height:"250px",borderRadius:"0px",objectFit:"cover",border:"4px solid #1e3a8a",boxShadow:"0 18px 26px rgba(15,23,42,.22)"}}/>
          </div>

          <div className="section-stack">
            <h1 className="page-title" style={{marginBottom:"4px"}}>Dr. Prabha R</h1>
            <p style={{fontSize:"1.5rem",color:"#1d4ed8",margin:"0"}}>Associate Professor</p>
            <p className="page-subtitle" style={{marginBottom:"8px"}}>Data Science and Machine Learning Researcher</p>

            <h3 style={{fontFamily:'"Segoe UI",system-ui,sans-serif',fontSize:"1.05rem",color:"#1e293b"}}>Areas of Expertise</h3>
            <div className="chip-list">
              <span className="tag">Machine Learning</span>
              <span className="tag">Data Science</span>
              <span className="tag">AI/ML</span>
              <span className="tag">IoT</span>
            </div>

            <div style={{display:"flex",flexWrap:"wrap",gap:"10px"}}>
              <Link to="/research" className="btn">Explore Research</Link>
              <a href="/cv.pdf" download className="btn btn-outline">Download CV</a>
            </div>
          </div>
        </div>
      </div>

      <div className="stat-grid">
        <div className="card" style={{textAlign:"center"}}><p style={{fontSize:"2.1rem",fontWeight:"800",color:"#1e3a8a",margin:"0 0 8px"}}>23</p><p style={{margin:0}}>Years of Experience</p></div>
        <div className="card" style={{textAlign:"center"}}><p style={{fontSize:"2.1rem",fontWeight:"800",color:"#1e3a8a",margin:"0 0 8px"}}>4</p><p style={{margin:0}}>Patents</p></div>
        <div className="card" style={{textAlign:"center"}}><p style={{fontSize:"2.1rem",fontWeight:"800",color:"#1e3a8a",margin:"0 0 8px"}}>50+</p><p style={{margin:0}}>Publications</p></div>
        <div className="card" style={{textAlign:"center"}}><p style={{fontSize:"2.1rem",fontWeight:"800",color:"#1e3a8a",margin:"0 0 8px"}}>500+</p><p style={{margin:0}}>Citations</p></div>
      </div>
    </div>
  );
}
