import { Component, Fragment } from 'react';
import { Col, FormGroup, Input, Label, Row } from 'reactstrap';

export default class InputModal extends Component {
  render() {
    return (
      <Fragment>
        <FormGroup>
          <Label for="club-name">Club name</Label>
          <Input id="club-name" required value={this.props.editName}
            onChange={e => this.props.setState({editName: e.target.value})} />
        </FormGroup>
        <FormGroup>
          <Label for="club-city">City</Label>
          <Input id="club-city" required value={this.props.editCity}
            onChange={e => this.props.setState({editCity: e.target.value})} />
        </FormGroup>
        <FormGroup>
          <Label for="club-genre">Music genre</Label>
          <Input id="club-genre" required value={this.props.editGenre}
            onChange={e => this.props.setState({editGenre: e.target.value})} />
        </FormGroup>
        <Row>
          <Col xs={12} sm={6}>
            <FormGroup>
              <Label for="club-yellow">Warning threshold</Label>
              <Input id="club-yellow" type="number" min="0" step="1" required
                value={this.props.editYellow}
                onChange={e => this.props.setState({editYellow: e.target.value})} />
            </FormGroup>
          </Col>
          <Col xs={12} sm={6}>
            <FormGroup>
              <Label for="club-max">Maximum capacity</Label>
              <Input id="club-max" type="number" min="1" step="1" required
                value={this.props.editMax}
                onChange={e => this.props.setState({editMax: e.target.value})} />
            </FormGroup>
          </Col>
        </Row>
      </Fragment>
    );
  }
}
