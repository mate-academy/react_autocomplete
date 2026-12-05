import React, { useEffect, useMemo, useRef, useState } from 'react';
import classNames from 'classnames';
import { Person } from '../../types/Person';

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

  const timerId = useRef(0);

  useEffect(() => {
    return () => window.clearTimeout(timerId.current);
  }, []);

  const filteredPeople = useMemo(() => {
    const normalizedQuery = appliedQuery.toLowerCase();

    return people.filter(person =>
      person.name.toLowerCase().includes(normalizedQuery),
    );
  }, [people, appliedQuery]);

  const handleQueryChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const newQuery = event.target.value;

    setQuery(newQuery);
    setIsOpen(true);
    onSelected(null);

    window.clearTimeout(timerId.current);

    timerId.current = window.setTimeout(() => {
      const trimmedQuery = newQuery.trim();

      // don't filter again if the user entered spaces only
      if (!trimmedQuery && newQuery) {
        return;
      }

      setAppliedQuery(trimmedQuery);
    }, delay);
  };

  const handleSelect = (person: Person) => {
    window.clearTimeout(timerId.current);

    setQuery(person.name);
    setAppliedQuery(person.name);
    setIsOpen(false);
    onSelected(person);
  };

  const isListVisible = isOpen && query.trim() === appliedQuery;
  const hasSuggestions = filteredPeople.length > 0;

  return (
    <>
      <div
        className={classNames('dropdown', {
          'is-active': isListVisible && hasSuggestions,
        })}
      >
        <div className="dropdown-trigger">
          <input
            type="text"
            placeholder="Enter a part of the name"
            className="input"
            data-cy="search-input"
            value={query}
            onChange={handleQueryChange}
            onFocus={() => setIsOpen(true)}
            onBlur={() => setIsOpen(false)}
          />
        </div>

        <div className="dropdown-menu" role="menu" data-cy="suggestions-list">
          <div className="dropdown-content">
            {filteredPeople.map(person => (
              <div
                key={person.slug}
                className="dropdown-item"
                data-cy="suggestion-item"
                onMouseDown={event => event.preventDefault()}
                onClick={() => handleSelect(person)}
                style={{ cursor: 'pointer' }}
              >
                <p
                  className={classNames({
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

      {isListVisible && !hasSuggestions && (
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
