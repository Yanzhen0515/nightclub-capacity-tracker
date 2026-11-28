import { Component } from 'react';
import { Input, Label } from 'reactstrap';

export default class Filter extends Component {
  render() {
    const cities = this.props.cities;

    return (
      <div className="city-filter">
        <Label for="city-filter">City</Label>
        <Input id="city-filter" type="select" value={this.props.filter}
          onChange={this.props.setState}>
          <option value="">All cities</option>
          {cities.map(city => <option key={city} value={city}>{city}</option>)}
        </Input>
      </div>
    );
  }
}
