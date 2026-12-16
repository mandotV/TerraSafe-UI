import React from "react";
import "./Team.css";

const teamMembers = [
  {
    name: "Mrs. Tejam",
    role: "Project Leader",
    image: "/images/member1.jpg",
  },
  {
    name: "Mr. Ricaña",
    role: "Team Coach",
    image: "/images/member1.jpg",
  },
  {
    name: "Mr. Decampong",
    role: "IT",
    image: "/images/member1.jpg",
  },
  {
    name: "Lisle",
    role: "Hardware & IoT Developer",
    image: "/images/member2.jpg",
  },
  {
    name: "Aizabeth",
    role: "Software Developer",
    image: "/images/member3.jpg",
  },
  {
    name: "Francheska",
    role: "UI/UX Designer",
    image: "/images/member4.jpg",
  }
];

function Team() {
  return (
    <section className="team-section py-5">
      <div className="container">

        {/* Section Header */}
        <div className="text-center mb-5">
          <h2 className="fw-bold">Our Team</h2>
          <p className="text-muted">
            Meet the team behind the TerraSafe Project
          </p>
        </div>

        {/* Project Leader */}
        <div className="row justify-content-center mb-4">
          <div className="col-md-4">
            <div className="team-card shadow-sm leader-card text-center">
              <img
                src={teamMembers[0].image}
                alt={teamMembers[0].name}
                className="team-image"
              />

              <h4 className="mt-3 mb-1">
                {teamMembers[0].name}
              </h4>

              <p className="text-primary fw-bold mb-0">
                {teamMembers[0].role}
              </p>
            </div>
          </div>
        </div>

        {/* Connecting Line */}
        <div className="hierarchy-line"></div>

        <div className="row justify-content-center mb-4">
          <div className="col-md-4">
            <div className="team-card shadow-sm leader-card text-center">
              <img
                src={teamMembers[1].image}
                alt={teamMembers[1].name}
                className="team-image"
              />

              <h4 className="mt-3 mb-1">
                {teamMembers[1].name}
              </h4>

              <p className="text-primary fw-bold mb-0">
                {teamMembers[1].role}
              </p>
            </div>
          </div>
          <div className="col-md-4">
            <div className="team-card shadow-sm leader-card text-center">
              <img
                src={teamMembers[2].image}
                alt={teamMembers[2].name}
                className="team-image"
              />

              <h4 className="mt-3 mb-1">
                {teamMembers[2].name}
              </h4>

              <p className="text-primary fw-bold mb-0">
                {teamMembers[2].role}
              </p>
            </div>
          </div>
        </div>

        <div className="hierarchy-line"></div>

        {/* Team Members */}
        <div className="row justify-content-center g-4">

          {teamMembers.slice(3).map((member, index) => (
            <div className="col-lg-3 col-md-6" key={index}>
              <div className="team-card shadow-sm text-center h-100">

                <img
                  src={member.image}
                  alt={member.name}
                  className="team-image"
                />

                <h5 className="mt-3 mb-1">
                  {member.name}
                </h5>

                <p className="text-muted mb-0">
                  {member.role}
                </p>

              </div>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Team;