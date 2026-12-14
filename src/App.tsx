import React, { useCallback, useState } from 'react';
import './App.scss';
import { peopleFromServer } from './data/people';
import { PeopleList } from './Components/PeopleList';
import debounce from 'lodash.debounce';
import classNames from 'classnames';

export const App: React.FC = () => {
  const originalPeople = [...peopleFromServer];

  const [queryText, setQueryText] = useState('');
  const [query, setQuery] = useState('');
  const [focus, setFocus] = useState(false);

  const [clickedElement, setClickedElement] = useState('');
  const [onMouseElement, setOnMouseElement] = useState('');
  const [showList, setShowList] = useState(true);

  const filterPeople = originalPeople.filter(person =>
    person.name.toLowerCase().includes(query.toLowerCase()),
  );

  const applyQuery = useCallback(debounce(setQuery, 300), []);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value;

    setQueryText(value);

    applyQuery(value);

    setShowList(true);
  };

  const findPerson = (element: string) => {
    const selectedPerson = originalPeople.find(
      person => person.slug === element,
    );

    return selectedPerson;
  };

  const person = findPerson(clickedElement);

  return (
    <div className="container">
      <main className="section is-flex is-flex-direction-column">
        <h1 className="title" data-cy="title">
          {person && queryText === person.name
            ? `${person?.name} (${person?.born} - ${person?.died})`
            : 'No selected person'}
        </h1>

        <div className={classNames('dropdown', { 'is-active': focus })}>
          <div className="dropdown-trigger">
            <input
              type="text"
              placeholder="Enter a part of the name"
              className="input"
              data-cy="search-input"
              value={queryText}
              onChange={handleChange}
              onFocus={() => setFocus(true)}
              onBlur={() => {
                setOnMouseElement('');
                if (queryText.length === 0) {
                  setFocus(false);
                }
              }}
            />
          </div>

          {showList && (
            <div
              className="dropdown-menu"
              role="menu"
              data-cy="suggestions-list"
            >
              <PeopleList
                people={filterPeople}
                clickedElement={clickedElement}
                onMouseElement={onMouseElement}
                setClickedElement={setClickedElement}
                setOnMouseElement={setOnMouseElement}
                setQueryText={setQueryText}
                setShowList={setShowList}
              />
            </div>
          )}
        </div>

        {filterPeople.length === 0 && (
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
