import React, { Component } from "react";

class App extends Component {
  constructor(props) {
    super(props);

    this.state = {
      person: {
        fullName: "Akram Azz",
        bio: "Développeur passionné par React et JavaScript.",
        imgSrc: "https://via.placeholder.com/150",
        profession: "Développeur Web",
      },
      show: false,
      timeSinceMount: 0,
    };

    this.interval = null;
  }

  componentDidMount() {
    this.interval = setInterval(() => {
      this.setState((prev) => ({
        timeSinceMount: prev.timeSinceMount + 1,
      }));
    }, 1000);
  }

  componentWillUnmount() {
    clearInterval(this.interval);
  }

  toggleShow = () => {
    this.setState((prev) => ({ show: !prev.show }));
  };

  render() {
    const { person, show, timeSinceMount } = this.state;

    return (
      <div style={{ textAlign: "center", marginTop: "30px" }}>
        <h1>Projet React avec Vite (SWC) - Classe & Cycle de Vie</h1>

        <button
          onClick={this.toggleShow}
          style={{ padding: "10px 20px", marginBottom: "20px", cursor: "pointer" }}
        >
          {show ? "Masquer le profil" : "Afficher le profil"}
        </button>

        {show && (
          <div>
            <img
              src={person.imgSrc}
              alt="profil"
              style={{ borderRadius: "50%", width: "150px", height: "150px" }}
            />
            <h2>{person.fullName}</h2>
            <p>{person.bio}</p>
            <h4>{person.profession}</h4>
          </div>
        )}

        <p>⏱ Temps écoulé depuis le montage : {timeSinceMount} secondes</p>
      </div>
    );
  }
}

export default App;

