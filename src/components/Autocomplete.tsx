import classNames from 'classnames';
import { Person } from '../types/Person';
import { useEffect, useRef, useMemo, useState } from 'react';

type Props = {
  people: Person[];
  delay?: number;
  onSelected: (value: Person | null) => void;
};

export const Autocomplete: React.FC<Props> = ({
  people,
  delay = 300,
  onSelected,
}) => {
  const [searchInput, setSearchInput] = useState('');
  const [appliedInput, setAppliedInput] = useState('');
  const [activeList, setActiveList] = useState(false);

  const timerId = useRef(0);

  const handleQueryChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    onSelected(null);

    const value = event.target.value;

    setSearchInput(value);

    window.clearTimeout(timerId.current);

    timerId.current = window.setTimeout(() => {
      setAppliedInput(value);
    }, delay);
  };

  useEffect(() => {
    return () => {
      window.clearTimeout(timerId.current);
    };
  }, []);

  const searchedPeopleList = useMemo(() => {
    const normalizedInput = appliedInput.trim().toLowerCase();

    if (normalizedInput === '') {
      return people;
    }

    return people.filter(person =>
      person.name.toLowerCase().includes(normalizedInput),
    );
  }, [appliedInput, people]);

  return (
    <div className={classNames('dropdown', { 'is-active': activeList })}>
      <div className="dropdown-trigger">
        <input
          type="text"
          value={searchInput}
          placeholder="Enter a part of the name"
          className="input"
          data-cy="search-input"
          onChange={handleQueryChange}
          onFocus={() => setActiveList(true)}
        />
      </div>

      <div className="dropdown-menu" role="menu" data-cy="suggestions-list">
        <div className="dropdown-content">
          {searchedPeopleList.map(person => (
            <div
              key={person.name}
              className="dropdown-item"
              data-cy="suggestion-item"
              onClick={() => {
                onSelected(person);
                setActiveList(false);
                setSearchInput(person.name);
                setAppliedInput(person.name);
                window.clearTimeout(timerId.current);
              }}
            >
              <p className="has-text-link">{person.name}</p>
            </div>
          ))}
        </div>

        {searchedPeopleList.length === 0 && (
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
      </div>
    </div>
  );
};
