import React from 'react';
import './MainPage.css';

const steps = [
  { title: 'Take the photo', text: 'Use daylight and hold still. Add up to four pictures of the same spot.' },
  { title: 'Get a reading', text: 'The model compares it with seven kinds of skin lesion and shows how sure it is.' },
  { title: 'Know what to ask', text: 'If the result could be serious, it tells you to see a doctor and what to mention.' },
];

const MainPage = ({ navigateTo }) => (
  <div className="main-page">
    <section className="hero">
      <div className="hero-copy">
        <h1>That spot. Let’s take a look.</h1>
        <p>Photograph it, get a first AI reading, and walk into the clinic knowing what to ask.</p>
        <button className="cta-button" onClick={() => navigateTo('scanner')}>
          Start a scan
        </button>
        <p className="hero-note">A first look, not a diagnosis.</p>
      </div>
      <div className="hero-skin">
        <svg viewBox="0 0 400 400" role="img" aria-label="A skin lesion inside a scan frame">
          <path d="M168 150c34-26 84-14 100 20s4 92-38 102-84-10-90-48 4-56 28-74z" fill="#5a2d1c" />
          <path d="M190 178c18-13 46-8 54 11s1 48-19 54-47-6-49-25 2-30 14-40z" fill="#35170d" />
          <g fill="none" stroke="#fff" strokeWidth="7" strokeLinecap="round">
            <path d="M70 120V84a14 14 0 0 1 14-14h36M280 70h36a14 14 0 0 1 14 14v36M330 280v36a14 14 0 0 1-14 14h-36M120 330H84a14 14 0 0 1-14-14v-36" />
          </g>
          <path className="hero-scanline" d="M80 200h240" stroke="#ffd9a0" strokeWidth="5" strokeLinecap="round" />
        </svg>
      </div>
    </section>

    <section className="steps">
      <h2>How a scan goes</h2>
      <ol>
        {steps.map((step) => (
          <li key={step.title}>
            <h3>{step.title}</h3>
            <p>{step.text}</p>
          </li>
        ))}
      </ol>
    </section>

    <section className="limits">
      <h2>What it can’t do</h2>
      <p>
        DermaScan learned from HAM10000, a public set of clinic photos from Austria and Australia, where most patients
        have lighter skin. Readings on darker skin are less certain. If a spot is changing, bleeding or worrying you, see
        a doctor whatever the result says.
      </p>
      <p>Your past scans and chats are saved in this browser, not on our server.</p>
    </section>
  </div>
);

export default MainPage;
