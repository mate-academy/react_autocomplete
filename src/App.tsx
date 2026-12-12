import React, { useState, useEffect } from 'react';
import './App.scss';
import { peopleFromServer } from './data/people';
import { SelectTable } from './components/SelectTable';
import classNames from 'classnames';
import type { Person } from './types/Person';

type Props = {
  delay?: number;
  onSelected?: (user: Person) => void;
};

export const App: React.FC<Props> = ({ delay = 300, onSelected }) => {
  const [choosedUser, setChoosedUser] = useState<Person | null>(null);
  const [query, setQuery] = useState('');
  const [isFocus, setIsFocus] = useState(false);
  const [relayFiltredList, setRelayFiltredList] = useState(peopleFromServer);

  function filtredUsers(inputValue: string) {
    if (!inputValue.trim()) {
      return peopleFromServer;
    }

    const normalizedQuery = inputValue.toLowerCase().trim();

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
  }, [query, delay]);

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
            onSelected={newChoosedUser => {
              setChoosedUser(newChoosedUser);
              onSelected?.(newChoosedUser);
              setQuery(newChoosedUser.name);
              setIsFocus(false);
            }}
            onFocus={active => {
              setIsFocus(active);
            }}
          />
        </div>
      </main>
    </div>
  );
};
