import { Component } from 'react';
import { Button, Container, Modal, ModalBody, ModalFooter, ModalHeader, Row } from 'reactstrap';
import Clubs from './clubs.jsx';
import Filter from './filter.jsx';
import Title from './Title.jsx';
import InputModal from './Input.jsx';
import { loadClubs, saveClubs } from './clubData.js';

class App extends Component {
  state = {
    ...loadClubs(),
    filter: '',
    add: false,
    editId: null,
    editName: '',
    editCity: '',
    editGenre: '',
    editYellow: 80,
    editMax: 100,
    error: '',
    deleteId: null
  };

  updateClubs = (update) => {
    const previous = this.state;
    this.setState(update, () => {
      if (previous.clubs === this.state.clubs && previous.counts === this.state.counts) {
        return;
      }
      const notice = saveClubs(this.state.clubs, this.state.counts);
      if (notice !== this.state.notice) {
        this.setState({notice: notice});
      }
    });
  }

  change = (id, value) => {
    this.updateClubs(state => {
      const club = state.clubs.find(club => club.id === id);
      if (!club || (value !== 1 && value !== -1)) {
        return null;
      }
      const count = state.counts[id] + value;
      if (count < 0 || count > club.max) {
        return null;
      }
      return {counts: {...state.counts, [id]: count}};
    });
  }

  start = () => {
    this.setState({
      add: true, editId: null, editName: '', editCity: this.state.filter,
      editGenre: '', editYellow: 80, editMax: 100, error: ''
    });
  }

  edit = (club) => {
    this.setState({
      add: false, editId: club.id, editName: club.name, editCity: club.city,
      editGenre: club.genre, editYellow: club.yellow, editMax: club.max, error: ''
    });
  }

  close = () => {
    this.setState({add: false, editId: null, error: ''});
  }

  save = (event) => {
    event.preventDefault();
    this.updateClubs(state => {
      const name = state.editName.trim();
      let city = state.editCity.trim();
      const genre = state.editGenre.trim();
      const yellow = Number(state.editYellow);
      const max = Number(state.editMax);
      let id = state.editId;

      if (!name || !city || !genre) {
        return {error: 'Enter a name, city and genre for this venue.'};
      }
      if (state.editMax === '' || !Number.isSafeInteger(max) || max < 1) {
        return {error: 'Capacity must be a whole number of at least 1.'};
      }
      if (state.editYellow === '' || !Number.isSafeInteger(yellow) || yellow < 0 || yellow > max) {
        return {error: 'The warning level must be a whole number between 0 and capacity.'};
      }
      if (id !== null && state.counts[id] > max) {
        return {error: 'Capacity must cover the ' + state.counts[id] + ' guests already inside.'};
      }

      const clubs = state.clubs.slice();
      let index = clubs.length;
      for (let i = 0; i < clubs.length; i++) {
        const club = clubs[i];
        if (club.id === id) {
          index = i;
        }
        if (club.city.toLowerCase() === city.toLowerCase()) {
          city = club.city;
          if (club.id !== id && club.name.toLowerCase() === name.toLowerCase()) {
            return {error: 'A venue with this name already exists in ' + city + '.'};
          }
        }
      }

      let counts = state.counts;
      if (state.add) {
        let number = 1;
        while (Object.hasOwn(counts, 'club-' + number)) {
          number++;
        }
        id = 'club-' + number;
        counts = {...counts, [id]: 0};
      } else if (index === clubs.length) {
        return {editId: null, error: ''};
      }
      clubs[index] = {id: id, name: name, city: city, genre: genre, yellow: yellow, max: max};
      const filter = state.filter && clubs.some(club => club.city === state.filter) ? state.filter : '';
      return {clubs: clubs, counts: counts, filter: filter, add: false, editId: null, error: ''};
    });
  }

  remove = (id) => {
    this.setState({deleteId: id});
  }

  confirmRemove = () => {
    this.updateClubs(state => {
      if (state.deleteId === null) {
        return null;
      }
      const clubs = state.clubs.filter(club => club.id !== state.deleteId);
      const counts = {...state.counts};
      delete counts[state.deleteId];
      const filter = clubs.some(club => club.city === state.filter) ? state.filter : '';
      return {clubs: clubs, counts: counts, filter: filter, deleteId: null};
    });
  }

  render() {
    const cities = [];
    const visible = [];
    let guests = 0;
    let spots = 0;
    for (let i = 0; i < this.state.clubs.length; i++) {
      const club = this.state.clubs[i];
      if (!cities.includes(club.city)) {
        cities.push(club.city);
      }
      if (this.state.filter === '' || this.state.filter === club.city) {
        visible.push(club);
        guests += this.state.counts[club.id];
        spots += club.max - this.state.counts[club.id];
      }
    }
    const deleting = this.state.clubs.find(club => club.id === this.state.deleteId);
    const closeDelete = () => this.setState({deleteId: null});

    return (
      <Container tag="main" className="capacity-app">
        <header className="capacity-header">
          <h1><Title title="Nightclub Capacity" /></h1>
        </header>
        <dl className="capacity-summary" aria-label="Totals for the selected city">
          <div className="summary-item"><dt>Venues</dt><dd>{visible.length}</dd></div>
          <div className="summary-item"><dt>Guests inside</dt><dd>{guests}</dd></div>
          <div className="summary-item"><dt>Spots open</dt><dd>{spots}</dd></div>
        </dl>
        <div className="capacity-toolbar">
          <Filter cities={cities} filter={this.state.filter}
            setState={e => this.setState({filter: e.target.value})} />
          <Button color="primary" onClick={this.start}>Add club</Button>
        </div>
        {this.state.notice && <p role="status">{this.state.notice}</p>}
        {visible.length === 0 && (
          <div className="empty-state">
            <h2>No venues yet</h2>
            <p>Add a club to start counting guests.</p>
          </div>
        )}
        <Row className="capacity-board g-3">
          {visible.map(club => (
            <Clubs key={club.id} club={club} count={this.state.counts[club.id]}
              change={this.change} edit={this.edit} remove={this.remove} />
          ))}
        </Row>
        <p className="small text-secondary mt-4 mb-0">
          Sample counts · Changes stay in this browser.
        </p>
        <Modal isOpen={this.state.add || this.state.editId !== null} toggle={this.close}
          labelledBy="club-form-title">
          <form onSubmit={this.save} noValidate>
            <ModalHeader toggle={this.close}>
              <span id="club-form-title"><Title title={this.state.add ? 'Add club' : 'Edit club'} /></span>
            </ModalHeader>
            <ModalBody>
              <InputModal editName={this.state.editName} editCity={this.state.editCity}
                editGenre={this.state.editGenre} editYellow={this.state.editYellow}
                editMax={this.state.editMax} setState={fields => this.setState({...fields, error: ''})} />
              {this.state.error && <p role="alert" className="text-danger mb-0 mt-3">{this.state.error}</p>}
            </ModalBody>
            <ModalFooter>
              <Button color="secondary" type="button" onClick={this.close}>Cancel</Button>
              <Button color="primary" type="submit">Save</Button>
            </ModalFooter>
          </form>
        </Modal>
        <Modal isOpen={this.state.deleteId !== null} toggle={closeDelete} labelledBy="club-delete-title">
          <ModalHeader toggle={closeDelete}>
            <span id="club-delete-title"><Title title="Delete club?" /></span>
          </ModalHeader>
          <ModalBody>Delete {deleting?.name} and its guest count?</ModalBody>
          <ModalFooter>
            <Button color="secondary" onClick={closeDelete}>Cancel</Button>
            <Button color="danger" onClick={this.confirmRemove}>Delete</Button>
          </ModalFooter>
        </Modal>
      </Container>
    );
  }
}

export default App;
