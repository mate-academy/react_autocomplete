import React, { useEffect, useState } from 'react';
import classNames from 'classnames';
import { Person } from './types/Person';

interface Props {
  people: Person[];
  delay?: number;
  onSelected: (person: Person | null) => void;
}

export const Autocomplete: React.FC<Props> = ({
  people,
  delay = 300,
  onSelected,
}) => {
  const [query, setQuery] = useState('');
  const [appliedQuery, setAppliedQuery] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const [suggestions, setSuggestions] = useState<Person[]>(people);

  const normalizedQuery = query.trim().toLowerCase();

  useEffect(() => {
    if (normalizedQuery === appliedQuery) {
      return;
    }

    const timerId = setTimeout(() => {
      setAppliedQuery(normalizedQuery);

      if (!normalizedQuery) {
        setSuggestions(people);

        return;
      }

      const filteredPeople = people.filter(person => {
        return person.name.toLowerCase().includes(normalizedQuery);
      });

      setSuggestions(filteredPeople);
    }, delay);

    return () => {
      clearTimeout(timerId);
    };
  }, [normalizedQuery, appliedQuery, delay, people]);

  const isQueryApplied = normalizedQuery === appliedQuery;
  const visiblePeople = normalizedQuery ? suggestions : people;
  const showSuggestions =
    isFocused &&
    (normalizedQuery === '' || isQueryApplied) &&
    visiblePeople.length > 0;
  const showNoSuggestions =
    isQueryApplied && normalizedQuery.length > 0 && suggestions.length === 0;

  const handleFocus = () => {
    setIsFocused(true);
  };

  const handleBlur = () => {
    setIsFocused(false);
  };

  const handleQueryChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setQuery(event.target.value);
    setIsFocused(true);
    onSelected(null);
  };

  const handleSuggestionMouseDown = (
    event: React.MouseEvent<HTMLButtonElement>,
  ) => {
    event.preventDefault();
  };

  const handleSelectPerson = (person: Person) => {
    const selectedName = person.name.trim().toLowerCase();

    setQuery(person.name);
    setAppliedQuery(selectedName);
    setSuggestions(
      people.filter(someone => {
        return someone.name.toLowerCase().includes(selectedName);
      }),
    );
    setIsFocused(false);
    onSelected(person);
  };

  return (
    <>
      <div
        className={classNames('dropdown', {
          'is-active': showSuggestions,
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
            onFocus={handleFocus}
            onBlur={handleBlur}
          />
        </div>

        <div className="dropdown-menu" role="menu" data-cy="suggestions-list">
          <div className="dropdown-content">
            {visiblePeople.map(person => (
              <button
                key={person.slug}
                type="button"
                className="dropdown-item"
                data-cy="suggestion-item"
                onMouseDown={handleSuggestionMouseDown}
                onClick={() => handleSelectPerson(person)}
              >
                <p
                  className={
                    person.sex === 'm' ? 'has-text-link' : 'has-text-danger'
                  }
                >
                  {person.name}
                </p>
              </button>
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
