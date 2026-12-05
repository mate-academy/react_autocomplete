import React, { useEffect, useMemo, useState } from 'react';
import classNames from 'classnames';
import debounce from 'lodash.debounce';
import { Person } from '../types/Person';

type Props = {
  people: Person[];
  delay?: number;
  onSelected?: (person: Person | null) => void;
};

export const Autocomplete: React.FC<Props> = ({
  people,
  delay = 300,
  onSelected = () => {},
}) => {
  const [query, setQuery] = useState('');
  const [appliedQuery, setAppliedQuery] = useState('');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const applyQuery = useMemo(
    () =>
      debounce((newQuery: string) => {
        setAppliedQuery(newQuery);
        setIsDropdownOpen(true);
      }, delay),
    [delay],
  );

  useEffect(() => {
    return () => {
      applyQuery.cancel();
    };
  }, [applyQuery]);

  const filteredPeople = useMemo(() => {
    if (appliedQuery === '') {
      return people;
    }

    const normalizedQuery = appliedQuery.trim().toLowerCase();

    if (!normalizedQuery) {
      return [];
    }

    return people.filter(person =>
      person.name.toLowerCase().includes(normalizedQuery),
    );
  }, [people, appliedQuery]);

  const handleQueryChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { value } = event.target;

    setQuery(value);
    onSelected(null);

    if (value !== '' && value.trim() === '') {
      applyQuery.cancel();

      return;
    }

    applyQuery(value);
  };

  const handleSelectPerson = (person: Person) => {
    applyQuery.cancel();
    setQuery(person.name);
    setAppliedQuery(person.name);
    setIsDropdownOpen(false);
    onSelected(person);
  };

  const handleBlur = () => {
    applyQuery.cancel();
    setIsDropdownOpen(false);
  };

  const hasSuggestions = filteredPeople.length > 0;

  return (
    <>
      <div
        className={classNames('dropdown', {
          'is-active': isDropdownOpen && hasSuggestions,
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
            onFocus={() => setIsDropdownOpen(true)}
            onBlur={handleBlur}
          />
        </div>

        {isDropdownOpen && hasSuggestions && (
          <div className="dropdown-menu" role="menu" data-cy="suggestions-list">
            <div className="dropdown-content">
              {filteredPeople.map(person => (
                <div
                  key={person.slug}
                  className="dropdown-item"
                  data-cy="suggestion-item"
                  role="presentation"
                  onMouseDown={event => {
                    event.preventDefault();
                    handleSelectPerson(person);
                  }}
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
        )}
      </div>

      {isDropdownOpen && !hasSuggestions && (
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
