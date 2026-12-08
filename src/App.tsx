import React, { useEffect, useMemo, useState } from 'react';
import debounce from 'lodash.debounce';
import './App.scss';
import { peopleFromServer } from './data/people';
import { Person } from './types/Person';

type AutocompleteProps = {
  delay?: number;
  onSelected: (person: Person) => void;
  onInputChange?: () => void;
};

export const Autocomplete: React.FC<AutocompleteProps> = ({
  delay = 300,
  onSelected,
  onInputChange,
}) => {
  const [inputValue, setInputValue] = useState('');
  const [searchValue, setSearchValue] = useState('');
  const [isFocused, setIsFocused] = useState(false);

  const applyQuery = useMemo(
    () => debounce((value: string) => setSearchValue(value), delay),
    [delay],
  );

  useEffect(() => () => applyQuery.cancel(), [applyQuery]);

  const matchingPeople = useMemo(() => {
    const query = searchValue.trim().toLowerCase();

    if (query === '') {
      return peopleFromServer;
    }

    return peopleFromServer.filter(person =>
      person.name.toLowerCase().includes(query),
    );
  }, [searchValue]);

  function handleQueryChange(event: React.ChangeEvent<HTMLInputElement>) {
    const { value } = event.target;

    setInputValue(value);
    setIsFocused(true);
    onInputChange?.();

    if (value.trim() === '') {
      applyQuery.cancel();
      setSearchValue('');

      return;
    }

    applyQuery(value);
  }

  function handlePersonSelect(person: Person) {
    applyQuery.cancel();
    setInputValue(person.name);
    setSearchValue(person.name);
    setIsFocused(false);
    onSelected(person);
  }

  return (
    <div className="dropdown is-active">
      <div className="dropdown-trigger">
        <input
          type="text"
          placeholder="Enter a part of the name"
          className="input"
          value={inputValue}
          onChange={handleQueryChange}
          data-cy="search-input"
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
        />
      </div>

      {isFocused && matchingPeople.length > 0 && (
        <div className="dropdown-menu" role="menu" data-cy="suggestions-list">
          <div className="dropdown-content">
            {matchingPeople.map(person => (
              <div
                className="dropdown-item"
                key={person.slug}
                data-cy="suggestion-item"
                onMouseDown={event => event.preventDefault()}
                onClick={() => handlePersonSelect(person)}
              >
                <p className="has-text-link">{person.name}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {searchValue.trim() !== '' && matchingPeople.length === 0 && (
        <div
          className="
          notification
          is-danger is-light mt-3 is-align-self-flex-start
          "
          role="alert"
          data-cy="no-suggestions-message"
        >
          <p className="has-text-danger">No matching suggestions</p>
        </div>
      )}
    </div>
  );
};

export const App: React.FC = () => {
  const [selectedPerson, setSelectedPerson] = useState<Person | null>(null);

  return (
    <div className="container">
      <main className="section is-flex is-flex-direction-column">
        <h1 className="title" data-cy="title">
          {selectedPerson
            ? `${selectedPerson.name} (${selectedPerson.born} - ${selectedPerson.died})`
            : 'No selected person'}
        </h1>

        <Autocomplete
          onSelected={person => setSelectedPerson(person)}
          onInputChange={() => setSelectedPerson(null)}
        />
      </main>
    </div>
  );
};
