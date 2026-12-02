import { Person } from './types/Person';
import { useEffect, useMemo, useState } from 'react';
interface Props {
  people: Person[];
  delay?: number;
  onSelected: (person: Person | null) => void;
}

const Autocomplete = (props: Props) => {
  const { people, delay = 300, onSelected } = props;
  const [query, setQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const timerId = setTimeout(() => {
      setDebouncedQuery(query);
    }, delay);

    return () => {
      clearTimeout(timerId);
    };
  }, [query, delay]);

  const filteredPeople = useMemo(() => {
    if (debouncedQuery.trim() === '') {
      return people;
    }

    return people.filter(person => {
      return person.name.includes(debouncedQuery.trim());
    });
  }, [people, debouncedQuery]);

  return (
    <div className={`dropdown ${isOpen ? 'is-active' : ''}`}>
      <div className="dropdown-trigger">
        <input
          type="text"
          className="input"
          placeholder="Enter a part of the name"
          data-cy="search-input"
          value={query}
          onChange={event => {
            setQuery(event.target.value);
            onSelected(null);
          }}
          onFocus={() => setIsOpen(true)}
        />
      </div>

      <div className="dropdown-menu" data-cy="suggestions-list">
        <div className="dropdown-content">
          {isOpen && filteredPeople.length === 0 && (
            <p data-cy="no-suggestions-message"> No matching suggestions</p>
          )}

          {isOpen &&
            filteredPeople.map(person => {
              return (
                <a
                  className="dropdown-item"
                  data-cy="suggestion-item"
                  key={person.slug}
                  onClick={() => {
                    setQuery(person.name);
                    setIsOpen(false);
                    onSelected(person);
                  }}
                >
                  {person.name}
                </a>
              );
            })}
        </div>
      </div>
    </div>
  );
};

export default Autocomplete;
