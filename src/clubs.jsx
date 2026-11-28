import { Component } from 'react';
import { Button, Card, CardBody, CardHeader, CardText, Col } from 'reactstrap';
import ClubScene from './ClubScene.jsx';

export default class Clubs extends Component {
  render() {
    const club = this.props.club;
    const count = this.props.count;
    let status = 'Open';
    let message = 'Welcome!';

    if (count >= club.max) {
      status = 'Full';
      message = 'No one allowed in!';
    }
    else if (count >= club.yellow) {
      status = 'Warning';
      message = 'Warn the bouncers…';
    }

    return (
      <Col xs={12} md={6}>
        <Card tag="article" className={'club-card club-' + status.toLowerCase()}>
          <ClubScene city={club.city} count={count} />
          <CardHeader>
            <div>
              <h2>{club.name}</h2>
              <CardText className="club-details">{club.city} · {club.genre}</CardText>
            </div>
            <span className="club-status" title={message}>{status}</span>
          </CardHeader>
          <CardBody>
            <div className="club-occupancy">
              <strong>{count}</strong> / {club.max} guests
            </div>
            <progress value={count} max={club.max} aria-label={'Occupancy at ' + club.name} />
            <span className="visually-hidden" aria-live="polite" aria-atomic="true">
              {club.name}, {count} of {club.max} guests. {message}
            </span>
            <div className="club-count-actions">
              <Button color="primary" disabled={count >= club.max}
                aria-label={'Admit one guest to ' + club.name}
                onClick={() => this.props.change(club.id, 1)}>
                + Admit
              </Button>
              <Button color="secondary" outline disabled={count === 0}
                aria-label={'Check out one guest from ' + club.name}
                onClick={() => this.props.change(club.id, -1)}>
                − Check out
              </Button>
            </div>
            <div className="club-manage">
              <Button color="link" aria-label={'Edit ' + club.name}
                onClick={() => this.props.edit(club)}>Edit</Button>
              <Button color="link" aria-label={'Delete ' + club.name}
                onClick={() => this.props.remove(club.id)}>Delete</Button>
            </div>
          </CardBody>
        </Card>
      </Col>
    );
  }
}
