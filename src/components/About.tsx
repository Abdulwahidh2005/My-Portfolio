import "./styles/About.css";

const About = () => {
  return (
    <div className="about-section" id="about">
      <div className="about-me">
        <h3 className="title">About Me</h3>
        <p className="para">
          I'm a third-year Computer Science and Engineering student passionate about
          full-stack development and DevOps. I build and ship live production
          applications using MERN stack and deploy them
          on cloud platforms with Docker, Kubernetes,GithubActions,ArgoCD and Terraform. I care
          deeply about clean code, performance optimization, and shipping reliable
          products end to end.
        </p>
      </div>
    </div>
  );
};

export default About;
