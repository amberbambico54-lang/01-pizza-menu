function Challenge() {
  return (
    <div className="card">
      <Avatar />
      <div className="data">
        <Intro />
        <SkillList />
      </div>
    </div>
  );
}

function Avatar() {
  return (
    <img
      className="avatar"
      src="https://avatars.githubusercontent.com/u/3612013?v=4"
      alt="Avatar"
    />
  );
}
function Intro() {
  return (
    <div>
      <h1>Fernan Bambico</h1>

      <p>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
        tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim
        veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea
        commodo consequat.
      </p>
    </div>
  );
}
function SkillList() {
  return (
    <div className="skill-list">
      <Skill skill="Javasscript" color="orange" emoji="💪" />
      <Skill skill="HTML + CSS" color="#C3BF6D" emoji="💪" />
      <Skill skill="ReactJS" color="#CE8D66" emoji="💪" />
      <Skill skill="Web Design" color="#586BA4" emoji="💪" />
      <Skill skill="Graphic Design" color="#F5DD90" emoji="💪" />
    </div>
  );
}

function Skill(props) {
  return (
    <div className="skill" style={{ backgroundColor: props.color }}>
      <span>{props.skill}</span> <span>{props.emoji}</span>
    </div>
  );
}

export default Challenge;
