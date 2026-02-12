import React from "react";

const ProfileCard = () => {
  // Dados
  const fullName = "Laura Santos";

  const profile = {
    age: 17,
    role: "Desenvolvedora de sistemas",
    city: "Bariri - SP",
    email: "LAURA@email.com",
  };

  const skills = ["HTML", "CSS", "JavaScript"];

  const experiences = [
    {
      company: "Empresa A",
      position: "Desenvolvedor Júnior",
      years: 2,
    },
    {
      company: "Empresa B",
      position: "Desenvolvedor Front-end",
      years: 3,
    },
  ];

  const languages = ["Portugues", "Ingles basico"];

  return (
    <div className="card">
      <h1>Currículo</h1>
      <h2>{fullName}</h2>

      <p>
        <strong>Cargo:</strong> {profile.role}
      </p>

      <p>
        <strong>Cidade:</strong> {profile.city}
      </p>

      <p>
        <strong>Email:</strong> {profile.email}
      </p>

      <p>
        Daqui 5 anos você terá {profile.age + 5} anos
      </p>

      <h3>Habilidades</h3>
      <ul>
        {skills.map((skill, index) => (
          <li key={index}>{skill}</li>
        ))}
      </ul>

      <h3>Experiências</h3>
      <ul>
        {experiences.map((exp, index) => (
          <li key={index}>
            {exp.position} - {exp.company} ({exp.years} anos)
          </li>
        ))}
      </ul>

      <h3>Línguas</h3>
      <ul>
        {languages.map((lang, index) => (
          <li key={index}>{lang}</li>
        ))}
      </ul>
    </div>
  );
};

export default ProfileCard;
