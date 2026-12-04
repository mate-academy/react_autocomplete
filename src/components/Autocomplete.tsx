import React, { useEffect, useMemo, useState } from "react"
import { Person } from "../types/Person"
import classNames from "classnames";


type Props = {
  people: Person[],
  delay?: number,
  onSelected: (person: Person | null) => void;
}

export const Autocomplete: React.FC<Props> = React.memo(
  ({ 
    people, 
    delay = 300,
    onSelected,
  }) => {

    const [query, setQuery] = useState('');
    const [debouncedQuery, setDebouncedQuery] = useState('');
    const [isOpen, setIsOpen] = useState(false);

    const searchQuery = query === ''
        ? ''
        : debouncedQuery;

    const filteredPeople = useMemo(() => {
      return people.filter(man => {
        if (!searchQuery) {
          return true;
        }

        return man.name.toLowerCase().includes(searchQuery.toLowerCase());
      })
    }, [people, searchQuery]);

    const showNotification = 
      query.length > 0 && 
      filteredPeople.length === 0 && 
      isOpen && 
      query === debouncedQuery;

    useEffect(() => {
      const timerId = setTimeout(() => {
        setDebouncedQuery(query);
      }, delay);

      return () => {
        clearTimeout(timerId);
      }
    }, [query, delay]);

    return ( 
    <div className={classNames('dropdown', {
      'is-active': isOpen,
    })}>
      <div className="dropdown-trigger">
        <input
          type="text"
          placeholder="Enter a part of the name"
          className="input"
          data-cy="search-input"
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            onSelected(null);
          }}
          onFocus={() => setIsOpen(true)}
        />
      </div>

      <div className="dropdown-menu" role="menu" data-cy="suggestions-list">
        <div className="dropdown-content">
          
          {isOpen && filteredPeople.map(man => {
            return (
              <div 
                className="dropdown-item" 
                data-cy="suggestion-item"
                key={man.slug}
                onClick={() => {
                  setQuery(man.name);
                  setIsOpen(false);
                  onSelected(man)
                }}
              >
                <p className="has-text-link">{man.name}</p>
              </div>
            )
          })}
        </div>
      </div>

      {showNotification && (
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
    </div> )
  }
)