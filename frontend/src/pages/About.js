const About = () => {
  return (
    <div className="about container">
      <h2>About Us</h2>
      <div className="card">
        <p>The Notes System is a web application developed using the MERN stack...</p>
      </div>
      
      <h3>Our Goal</h3>
      <div className="card">
        <p>Our goal is to provide a clean and efficient platform...</p>
      </div>

      <h3>Technologies Used</h3>
      <div className="card">
        <ul>
          <li>React (Frontend)</li>
          <li>Node.js & Express (Backend)</li>
          <li>MongoDB (Database)</li>
        </ul>
      </div>
    </div>
  )
}

export default About