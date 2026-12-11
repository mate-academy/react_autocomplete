import React, { useState, useEffect } from 'react';
import './App.scss';
import { peopleFromServer } from './data/people';
import { SelectTable } from './components/SelectTable';
import classNames from 'classnames';
import type { Person } from './types/Person';

type Props = {
  delay?: number;
};

export const App: React.FC<Props> = ({ delay = 300 }) => {
  const [choosedUser, setChoosedUser] = useState<Person | null>(null);
  const [query, setQuery] = useState('');
  const [isFocus, setIsFocus] = useState(false);
  const [relayFiltredList, setRelayFiltredList] = useState(peopleFromServer);

  const suggestionMessage = relayFiltredList.length < 1;

  function filtredUsers(inputValue: string) {
    const normalizedQuery = inputValue.toLowerCase();
    const result = peopleFromServer.filter(user =>
      user.name.toLowerCase().includes(normalizedQuery),
    );

    return result;
  }

  useEffect(() => {
    const timerId = setTimeout(() => {
      setRelayFiltredList(filtredUsers(query));
    }, delay);

    return () => {
      window.clearTimeout(timerId);
    };
  }, [query]);

  return (
    <div className="container">
      <main className="section is-flex is-flex-direction-column">
        {choosedUser ? (
          <h1 className="title" data-cy="title">
            {choosedUser.name} ({choosedUser.born} - {choosedUser.died})
          </h1>
        ) : (
          <h1 className="title" data-cy="title">
            {'No selected person'}
          </h1>
        )}

        <div className={classNames('dropdown', { 'is-active': isFocus })}>
          <SelectTable
            people={relayFiltredList}
            value={query}
            onChange={newQuery => {
              setQuery(newQuery);
              setChoosedUser(null);
            }}
            onClick={newChoosedUser => {
              setChoosedUser(newChoosedUser);
              setQuery(newChoosedUser.name);
              setIsFocus(false);
            }}
            onFocus={active => {
              setIsFocus(active);
            }}
          />
        </div>

        {suggestionMessage && (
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
