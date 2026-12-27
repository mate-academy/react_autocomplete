import React, { useEffect, useState, useMemo } from 'react';
import './App.scss';
import { peopleFromServer } from './data/people';
import { Person } from './types/Person';
import classNames from 'classnames';
// import { Autocomplete } from './components/Autocomplete';

function filterFunction(people: Person[], query: string): Person[] {
  const normalizedQuery = query.trim().toLowerCase();

  return people.filter(person =>
    person.name.toLowerCase().includes(normalizedQuery),
  );
}

export const App: React.FC = () => {
  // const { name, born, died } = peopleFromServer[0];

  const [selected, setSelected] = useState<Person | null>(null);
  const [query, setQuery] = useState('');
  const [delayQuery, setDelayQuery] = useState(query);
  const [isFocus, setIsFocus] = useState(false);

  const filteredPeople = useMemo(
    () => filterFunction(peopleFromServer, delayQuery),
    [delayQuery],
  );

  useEffect(() => {
    const timer = setTimeout(() => {
      setDelayQuery(query);
    }, 3000);

    return () => clearTimeout(timer);
  }, [query]);

  return (
    <div className="container">
      <main className="section is-flex is-flex-direction-column">
        <h1 className="title" data-cy="title">
          {selected
            ? `${selected.name} (${selected.born} - ${selected.died})`
            : 'No matching suggestions'}
        </h1>

        <div className={classNames('dropdown', { 'is-active': isFocus })}>
          <div className="dropdown-trigger">
            <input
              type="text"
              placeholder="Enter a part of the name"
              className="input"
              data-cy="search-input"
              value={query}
              onChange={e => {
                setQuery(e.target.value);
                setSelected(null);
              }}
              onBlur={() => setIsFocus(false)}
              onFocus={() => setIsFocus(true)}
            />
          </div>

          <div className="dropdown-menu" role="menu" data-cy="suggestions-list">
            {/* <Autocomplete people={filteredPeople} /> */}

            <div className="dropdown-content">
              {filteredPeople.map(person => (
                <div
                  key={person.name}
                  className="dropdown-item"
                  data-cy="suggestion-item"
                  onMouseDown={() => {
                    setQuery(person.name);
                    setSelected(person);
                  }}
                >
                  <p className="has-text-link">{person.name}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {isFocus && !filteredPeople.length && (
          <div
            className="
              notification
              is-danger
              is-light
              mt-3
              is-align-self-flex-start
            "
            role="alert"
            data-cy="no-suggestions-message"
          >
            <p className="has-text-danger">No matching suggestions</p>
          </div>
        )}
      </main>
    </div>
  );
};
