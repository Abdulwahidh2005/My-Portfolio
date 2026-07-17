import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Full Stack Developer Intern</h4>
                <h5>REACT · Web Dev Club, KCT</h5>
              </div>
              <h3>NOW</h3>
            </div>
            <p>
              Intern at REACT, the official web development club of Kumaraguru
              College of Technology. Built and maintained live institutional web
              platforms and deployed all projects on Hostinger VPS using Docker,
              Kubernetes, and Grafana.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>BE Computer Science</h4>
                <h5>Kumaraguru College of Technology · Coimbatore</h5>
              </div>
              <h3>2023–27</h3>
            </div>
            <p>
              Bachelor of Engineering in Computer Science and Engineering.
              CGPA — 7.75 / 10.0. Focused on full-stack development, DevOps,
              data structures, system design, and authentication systems.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Certifications</h4>
                <h5>AWS · KodeKloud</h5>
              </div>
              <h3>—</h3>
            </div>
            <p>
              AWS Cloud Computing. KodeKloud DevOps Certification covering Git,
              Docker, Kubernetes, Grafana, and Terraform.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
