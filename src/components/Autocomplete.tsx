import React, { useMemo, useRef, useState } from 'react';
import cn from 'classnames';
import { Person } from '../types/Person';

type Props = {
  people: Person[];
  onSelected: (person: Person | null) => void;
  delay?: number;
};

export const Autocomplete: React.FC<Props> = ({
  people,
  onSelected,
  delay = 300,
}) => {
  const [query, setQuery] = useState('');
  const [appliedQuery, setAppliedQuery] = useState('');
  const [isFocused, setIsFocused] = useState(false);

  const timerId = useRef<number | null>(null);

  const handleQueryChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = event.target.value;

    setQuery(newValue);
    setIsFocused(true);
    onSelected(null);

    if (timerId.current !== null) {
      window.clearTimeout(timerId.current);
    }

    timerId.current = window.setTimeout(() => {
      setAppliedQuery(prev => (prev === newValue ? prev : newValue));
    }, delay);
  };

  const handleSelect = (person: Person) => {
    if (timerId.current !== null) {
      window.clearTimeout(timerId.current);
    }

    setQuery(person.name);
    setAppliedQuery(person.name);
    setIsFocused(false);
    onSelected(person);
  };

  const handleBlur = () => {
    setIsFocused(false);
  };

  const filteredPeople = useMemo(() => {
    const normalizedQuery = appliedQuery.trim().toLowerCase();

    if (!normalizedQuery) {
      return people;
    }

    return people.filter(person =>
      person.name.toLowerCase().includes(normalizedQuery),
    );
  }, [people, appliedQuery]);

  const showDropdown = isFocused && filteredPeople.length > 0;
  const showNoSuggestions = isFocused && filteredPeople.length === 0;

  return (
    <>
      <div className={cn('dropdown', { 'is-active': showDropdown })}>
        <div className="dropdown-trigger">
          <input
            type="text"
            placeholder="Enter a part of the name"
            className="input"
            data-cy="search-input"
            value={query}
            onChange={handleQueryChange}
            onFocus={() => setIsFocused(true)}
            onClick={() => setIsFocused(true)}
            onBlur={handleBlur}
          />
        </div>

        <div className="dropdown-menu" role="menu" data-cy="suggestions-list">
          <div className="dropdown-content">
            {filteredPeople.map(person => (
              <div
                key={person.slug}
                className="dropdown-item"
                data-cy="suggestion-item"
                style={{ cursor: 'pointer' }}
                onMouseDown={event => {
                  event.preventDefault();
                  handleSelect(person);
                }}
              >
                <p
                  className={cn({
                    'has-text-link': person.sex === 'm',
                    'has-text-danger': person.sex === 'f',
                  })}
                >
                  {person.name}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {showNoSuggestions && (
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
