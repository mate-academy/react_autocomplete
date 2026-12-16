import React, { useCallback, useMemo, useState } from 'react';
import './App.scss';
import { peopleFromServer } from './data/people';
import debounce from 'lodash.debounce';
import { Person } from './types/Person';
import { AutoComplete } from './Components/AutoComplete';

type Props = {
  delay?: number;
  onSelected?: (person: Person) => void;
};

export const App: React.FC<Props> = ({ delay = 300, onSelected }: Props) => {
  const originalPeople = useMemo(() => [...peopleFromServer], []);

  const [queryText, setQueryText] = useState('');
  const [query, setQuery] = useState('');

  const [clickedElement, setClickedElement] = useState<Person | null>(null);

  const filterPeople = useMemo(() => {
    return originalPeople.filter(person =>
      person.name.toLowerCase().includes(query),
    );
  }, [originalPeople, query]);

  const applyQuery = useCallback(debounce(setQuery, delay), []);

  const handleSelectPerson = useCallback(
    (person: Person | null) => {
      setClickedElement(person);

      if (person) {
        onSelected?.(person);
      }
    },
    [onSelected],
  );

  return (
    <div className="container">
      <main className="section is-flex is-flex-direction-column">
        <h1 className="title" data-cy="title">
          {clickedElement && queryText === clickedElement.name
            ? `${clickedElement?.name} (${clickedElement?.born} - ${clickedElement?.died})`
            : 'No selected person'}
        </h1>
        <AutoComplete
          queryText={queryText}
          setQueryText={setQueryText}
          clickedElement={clickedElement}
          setClickedElement={handleSelectPerson}
          filterPeople={filterPeople}
          applyQuery={applyQuery}
        />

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
