import React, { useCallback, useEffect } from 'react';
import cn from 'classnames';

import './App.scss';

import { Person } from './types/Person';
import { peopleFromServer } from './data/people';

function debounce<T extends unknown[]>(
  callback: (...args: T) => void,
  delay: number,
) {
  let timerId: number = 0;

  return (...args: T) => {
    clearTimeout(timerId);

    timerId = window.setTimeout(() => {
      callback(...args);
    }, delay);
  };
}

export const App: React.FC = () => {
  const [isDropdownOpen, setIsDropdownOpen] = React.useState(false);
  const [selPersonSlug, setSelPersonSlug] = React.useState<string | null>(null);
  const [showedSuggestions, setShowedSuggestions] = React.useState<Person[]>(
    [],
  );
  const [searchValue, setSearchValue] = React.useState('');
  const [appliedSearchValue, setAppliedSearchValue] = React.useState('');
  const [touched, setTouched] = React.useState(false);

  const debouncedSetSearchValue = useCallback(
    debounce(setAppliedSearchValue, 1000),
    [],
  );
  const selectedPerson: Person | undefined = peopleFromServer.find(
    person => person.slug === selPersonSlug,
  );

  const searchHandler = (value: string) => {
    setSelPersonSlug(null);
    setSearchValue(value);
    debouncedSetSearchValue(value);
    setTouched(true);
  };

  const handleSuggestionClick = (person: Person) => {
    setSelPersonSlug(person.slug);
    setIsDropdownOpen(false);
  };

  // const handleSearchInputChange = (value: string) => {
  //   setSearchValue(value);
  // };

  useEffect(() => {
    setShowedSuggestions(
      peopleFromServer.filter(person =>
        person.name.toLowerCase().includes(appliedSearchValue.toLowerCase()),
      ),
    );
  }, [appliedSearchValue]);

  return (
    <div className="container">
      <main className="section is-flex is-flex-direction-column">
        <h1 className="title" data-cy="title">
          {!selectedPerson && 'No selected person'}
          {selectedPerson && (
            <>
              {selectedPerson.name} ({selectedPerson.born} -{' '}
              {selectedPerson.died})
            </>
          )}
        </h1>

        <div className={cn('dropdown', { 'is-active': isDropdownOpen })}>
          <div className="dropdown-trigger">
            <input
              type="text"
              placeholder="Enter a part of the name"
              className="input"
              data-cy="search-input"
              value={searchValue}
              onChange={e => searchHandler(e.target.value)}
              onFocus={() => setIsDropdownOpen(true)}
            />
          </div>

          <div className="dropdown-menu" role="menu" data-cy="suggestions-list">
            <div
              className="dropdown-content"
              style={{
                maxHeight: '350px',
                overflowY: 'auto',
              }}
            >
              {showedSuggestions.length === 0 && (
                <div
                  className="dropdown-item"
                  data-cy="no-suggestions-item"
                  onClick={() => setIsDropdownOpen(false)}
                >
                  <p className="has-text-danger">No matching suggestions</p>
                </div>
              )}
              {showedSuggestions.map(person => (
                <div
                  key={person.slug}
                  className="dropdown-item"
                  data-cy="suggestion-item"
                  onClick={() => handleSuggestionClick(person)}
                >
                  <p className="has-text-link">{person.name}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {!selPersonSlug && touched && (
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
