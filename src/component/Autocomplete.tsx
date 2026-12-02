import React, { useState, useRef, useMemo } from 'react';

import { Person } from '../types/Person';

type Props = {
  people: Person[];
  delay?: number;
  onSelected: (person: Person | null) => void;
};

export const Autocomplete: React.FC<Props> = ({
  people,
  delay = 300,
  onSelected,
}) => {
  const [query, setQuery] = useState('');
  const [appliedQuery, setAppliedQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);

  const timerId = useRef<number>(0);

  const filteredPeople = useMemo(() => {
    if (!query.trim()) {
      return people;
    }

    const normalizedQuery = appliedQuery.trim().toLowerCase();

    return people.filter(person =>
      person.name.trim().toLowerCase().includes(normalizedQuery),
    );
  }, [people, appliedQuery, query]);

  const handleQueryChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { value } = event.target;

    setQuery(value);
    onSelected(null);
    window.clearTimeout(timerId.current);

    if (!value.trim()) {
      setAppliedQuery('');

      return;
    }

    timerId.current = window.setTimeout(() => {
      setAppliedQuery(value);
    }, delay);
  };

  const handleSelect = (person: Person) => {
    window.clearTimeout(timerId.current);
    setQuery(person.name);
    setAppliedQuery(person.name);
    setIsOpen(false);
    onSelected(person);
  };

  return (
    <>
      <div
        className={`dropdown ${
          isOpen && filteredPeople.length > 0 ? 'is-active' : ''
        }`}
      >
        <div className="dropdown-trigger">
          <input
            value={query}
            onChange={handleQueryChange}
            onFocus={() => setIsOpen(true)}
            onBlur={() => setIsOpen(false)}
            type="text"
            placeholder="Enter a part of the name"
            className="input"
            data-cy="search-input"
          />
        </div>

        {isOpen && filteredPeople.length > 0 && (
          <div className="dropdown-menu" role="menu" data-cy="suggestions-list">
            <div className="dropdown-content">
              {filteredPeople.map(person => (
                <div
                  className="dropdown-item"
                  key={person.slug}
                  data-cy="suggestion-item"
                  onMouseDown={() => handleSelect(person)}
                >
                  <p
                    className={
                      person.sex === 'm' ? 'has-text-link' : 'has-text-danger'
                    }
                  >
                    {person.name}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {filteredPeople.length === 0 && (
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
