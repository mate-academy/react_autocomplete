import React, { useEffect, useState, useMemo } from 'react';
import { Person } from '../types/Person';
import classNames from 'classnames';

type Props = {
  people: Person[];
  delay?: number;
  onSelected: (person: Person | null) => void;
};

function filterFunction(people: Person[], query: string): Person[] {
  // console.log('filter');

  const normalizedQuery = query.trim().toLowerCase();

  return people.filter(person =>
    person.name.toLowerCase().includes(normalizedQuery),
  );
}

export const Autocomplete: React.FC<Props> = ({
  people,
  delay = 300,
  onSelected,
}) => {
  const [query, setQuery] = useState('');
  const [delayQuery, setDelayQuery] = useState(query);
  const [isFocus, setIsFocus] = useState(false);

  const filteredPeople = useMemo(
    () => filterFunction(people, delayQuery),
    [people, delayQuery],
  );

  useEffect(() => {
    const timer = setTimeout(() => {
      if (query === '' || query.trim() !== '') {
        setDelayQuery(query.trim());
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [query, delay]);

  return (
    <>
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
              onSelected(null);
            }}
            onBlur={() => setIsFocus(false)}
            onFocus={() => setIsFocus(true)}
          />
        </div>

        <div className="dropdown-menu" role="menu" data-cy="suggestions-list">
          <div className="dropdown-content">
            {filteredPeople.map(person => (
              <div
                key={person.name}
                className="dropdown-item"
                data-cy="suggestion-item"
                onMouseDown={() => {
                  setQuery(person.name);
                  onSelected(person);

                  setIsFocus(false);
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
    </>
  );
};
