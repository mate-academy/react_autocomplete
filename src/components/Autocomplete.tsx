import cn from 'classnames';

import React, { useMemo, useState } from 'react';
import { Person } from '../types/Person';

import { peopleFromServer } from '../data/people';

type Props = {
  onSelected: (person: Person | null) => void;
  delay?: number;
};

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

export const Autocomplete: React.FC<Props> = ({ onSelected, delay = 300 }) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [searchValue, setSearchValue] = React.useState('');
  const [appliedSearchValue, setAppliedSearchValue] = React.useState('');

  const debouncedSetSearchValue = useMemo(
    () => debounce(setAppliedSearchValue, delay),
    [delay],
  );

  const handleInputChange = (value: string) => {
    onSelected(null);
    setSearchValue(value);
    debouncedSetSearchValue(value.trim());
  };

  const handleSuggestionClick = (person: Person) => {
    onSelected(person);
    setSearchValue(person.name);
    debouncedSetSearchValue(person.name.trim());
    setIsDropdownOpen(false);
  };

  const showedSuggestions = useMemo(() => {
    if (!appliedSearchValue) {
      return peopleFromServer;
    }

    return peopleFromServer.filter(person =>
      person.name.toLowerCase().includes(appliedSearchValue.toLowerCase()),
    );
  }, [appliedSearchValue]);

  return (
    <>
      <div className={cn('dropdown', { 'is-active': isDropdownOpen })}>
        <div className="dropdown-trigger">
          <input
            type="text"
            placeholder="Enter a part of the name"
            className="input"
            data-cy="search-input"
            value={searchValue}
            onChange={e => handleInputChange(e.target.value)}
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

      {showedSuggestions.length === 0 && (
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
