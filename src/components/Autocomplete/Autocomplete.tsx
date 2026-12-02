import { useState, useRef, useMemo, useEffect } from 'react';
import classNames from 'classnames';
import { Person } from '../../types/Person';

type Props = {
  people: Person[];
  delay?: number;
  onSelected: (person: Person | null) => void;
};

export const Autocomplete = ({ people, delay = 300, onSelected }: Props) => {
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [normalizedQuery, setNormalizedQuery] = useState('');
  const filteredPeople = useMemo(() => {
    return people.filter(person =>
      person.name.toLowerCase().includes(normalizedQuery),
    );
  }, [people, normalizedQuery]);

  const timerID = useRef(0);

  useEffect(() => {
    return () => {
      window.clearTimeout(timerID.current);
    };
  }, []);

  function handleQueryChange(newQuery: string) {
    setQuery(newQuery);
    onSelected(null);
    setIsOpen(true);
    window.clearTimeout(timerID.current);
    timerID.current = window.setTimeout(() => {
      const normalized = newQuery.trim().toLowerCase();

      if (newQuery === '' || normalized) {
        setNormalizedQuery(normalized);
      }
    }, delay);
  }

  return (
    <>
      <div className={classNames('dropdown', { 'is-active': isOpen })}>
        <div className="dropdown-trigger">
          <input
            type="text"
            placeholder="Enter a part of the name"
            className="input"
            data-cy="search-input"
            value={query}
            onChange={e => handleQueryChange(e.target.value)}
            onFocus={() => {
              setIsOpen(true);
              if (!query.trim()) {
                window.clearTimeout(timerID.current);
                setNormalizedQuery('');
              }
            }}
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
                onClick={() => {
                  window.clearTimeout(timerID.current);
                  setQuery(person.name);
                  setIsOpen(false);
                  onSelected(person);
                }}
                onMouseDown={e => e.preventDefault()}
              >
                <p className="has-text-link">{person.name}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
      {isOpen && filteredPeople.length === 0 && (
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
