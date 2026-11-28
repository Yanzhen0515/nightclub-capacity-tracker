import { Component } from 'react';
import rochester from './assets/rochester.png?inline';
import shanghai from './assets/shanghai.png?inline';
import newYork from './assets/new-york.png?inline';
import london from './assets/london.png?inline';
import './clubScene.css';

const landmarks = [
  {city: 'rochester', photo: rochester, name: 'High Falls and the Pont de Rennes'},
  {city: 'shanghai', photo: shanghai, name: 'Oriental Pearl Tower'},
  {city: 'new york', photo: newYork, name: 'Brooklyn Bridge'},
  {city: 'london', photo: london, name: 'Tower Bridge'}
];

const standing = {
  amber: {
    backArm: '15,13 18,17 21,15', frontArm: '15,13 10,17 8,14',
    backLeg: '13,21 16,28 17,35 20,35', frontLeg: '13,21 11,28 9,35 12,35'
  },
  mint: {
    backArm: '15,13 20,17 17,21', frontArm: '15,13 11,18 13,21',
    backLeg: '13,21 17,28 20,35 22,35', frontLeg: '13,21 12,28 12,35 15,35'
  }
};

// Contact, passing, opposite contact, and opposite passing.
const walking = [
  {backArm: '15,13 19,17 23,13', frontArm: '15,13 11,18 6,17',
    backLeg: '13,21 10,29 4,35 2,35', frontLeg: '13,21 19,27 23,35 26,35'},
  {backArm: '15,13 18,18 20,16', frontArm: '15,13 12,18 10,21',
    backLeg: '13,21 11,27 5,26 3,26', frontLeg: '13,21 16,28 14,35 17,35'},
  {backArm: '15,13 11,18 6,17', frontArm: '15,13 19,17 23,13',
    backLeg: '13,21 19,27 23,35 26,35', frontLeg: '13,21 10,29 4,35 2,35'},
  {backArm: '15,13 12,18 10,21', frontArm: '15,13 18,18 20,16',
    backLeg: '13,21 15,28 13,35 16,35', frontLeg: '13,21 18,26 12,30 15,30'}
];

class Guest extends Component {
  pose(limbs) {
    return (
      <g fill="none" strokeWidth="2" strokeLinecap="square" strokeLinejoin="bevel">
        <polyline className="stick-back" points={limbs.backLeg} />
        <polyline stroke="currentColor" points={limbs.frontLeg} />
        <g className="sprite-upper">
          <polyline className="stick-back" points={limbs.backArm} />
          <path stroke="currentColor" d="M16 10L15 13L13 21" />
          <polyline className="stick-arm" stroke="currentColor" points={limbs.frontArm} />
          <circle cx="16" cy="6" r="4.5" fill="currentColor" />
          <rect x="18" y="5" width="1" height="1" fill="#282535" />
        </g>
      </g>
    );
  }

  render() {
    return (
      <svg className={'scene-person stick-' + this.props.tone} viewBox="0 0 28 37" shapeRendering="crispEdges" aria-hidden="true">
        {this.props.walking ? (
          <g className="sprite-steps">
            {walking.map((limbs, i) => (
              <g key={i} transform={'translate(' + (28 * i) + ' 0)'}>{this.pose(limbs)}</g>
            ))}
          </g>
        ) : this.pose(standing[this.props.tone])}
      </svg>
    );
  }
}

export default class ClubScene extends Component {
  state = {count: this.props.count, direction: '', step: 0};

  static getDerivedStateFromProps(props, state) {
    if (props.count === state.count) {
      return null;
    }
    const direction = props.count > state.count ? 'arriving' : 'leaving';
    return {count: props.count, direction: direction, step: state.step + 1};
  }

  street() {
    return (
      <svg className="scene-cityscape" viewBox="0 0 360 120" shapeRendering="crispEdges" aria-hidden="true">
        <path fill="#182338" d="M0 0h360v120H0z" />
        <path fill="#91a1a9" d="M33 16h9v9h-9z" />
        <path fill="#344457" d="M0 72h31V62h24v-8h37v9h19v13h30V61h32v-9h32v18h19v24H0z" />
        <path fill="#263745" d="M0 82h30v-9h24v-6h39v9h35v9h88v14H0z" />
        <path fill="#4b464d" d="M0 95h360v25H0z" />
        <path fill="none" stroke="#3a3a43" d="M0 105h360 M41 95l-15 25 M121 95l-8 25 M211 95l5 25 M302 95l12 25" />
        <path fill="#302f3b" d="M208 16l35 12v74l-35-13z" />
        <path fill="#615961" d="M208 16l24-6h107l21 9-117 9z" />
        <path fill="#48434c" d="M243 28l117-9v83H243z" />
        <path fill="none" stroke="#39353f" d="M243 45l117-6 M243 65l117-4 M243 85l117-2 M261 27v17 M336 21v19 M249 45v20 M344 40v21 M262 64v21 M338 62v22 M251 85v17 M346 83v19" />
        <g className="scene-door">
          <path fill="#706872" d="M270 47l56-3v57h-56z" />
          <path fill="#252233" d="M276 52l44-2v50h-44z" />
          <path fill="#573c53" d="M276 52l7 3v42l-7 3z" />
          <path fill="#65506b" d="M309 76h11v20h-11z" />
          <path fill="#a08b92" d="M273 99h49v2h-49z" />
        </g>
        <path fill="#332f33" d="M257 41h2v7h4v11h-10V48h4z" />
        <path fill="#e0ac65" d="M255 50h6v7h-6z" />
        <path fill="#926549" d="M259 50h2v7h-2z" />
      </svg>
    );
  }

  render() {
    let city = this.props.city.trim().toLowerCase();
    if (city === 'newyork' || city === 'nyc' || city === 'new york city') {
      city = 'new york';
    }
    const landmark = landmarks.find(landmark => landmark.city === city);

    return (
      <div className={'club-scene ' + (landmark ? 'scene-' + landmark.city.replace(' ', '-') : 'scene-generic')}
        role="img" aria-label={landmark ? landmark.name + ', ' + this.props.city : 'Venue entrance'}>
        {landmark
          ? <img className="scene-photo" src={landmark.photo} alt="" draggable={false} />
          : this.street()}
        <div className="scene-lane" aria-hidden="true">
          <span className="scene-neighbor neighbor-one"><Guest tone="amber" /></span>
          <span className="scene-neighbor neighbor-two"><Guest tone="mint" /></span>
          {this.state.direction && (
            <span key={this.state.step} className={'scene-guest ' + this.state.direction}>
              <Guest tone="blue" walking />
            </span>
          )}
        </div>
        <span className="scene-caption">{landmark ? landmark.name : 'Venue entrance'}</span>
      </div>
    );
  }
}
