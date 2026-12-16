import classNames from 'classnames';
import { useState } from 'react';
import { PeopleList } from './PeopleList';
import { Person } from '../types/Person';

type Props = {
  queryText: string;
  setQueryText: (text: string) => void;
  clickedElement: Person | null;
  setClickedElement: (element: Person | null) => void;
  filterPeople: Person[];
  applyQuery: (text: string) => void;
};

export const AutoComplete = ({
  queryText,
  setQueryText,
  clickedElement,
  setClickedElement,
  filterPeople,
  applyQuery,
}: Props) => {
  const [focus, setFocus] = useState(false);

  const [onMouseElement, setOnMouseElement] = useState('');
  const [showList, setShowList] = useState(true);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value;

    setQueryText(value);

    if (value !== clickedElement?.name) {
      setClickedElement(null);
    }

    applyQuery(value.toLowerCase().trim());

    setShowList(true);
  };

  return (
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
        <div className="dropdown-menu" role="menu" data-cy="suggestions-list">
          <PeopleList
            people={filterPeople}
            clickedElement={clickedElement}
            onMouseElement={onMouseElement}
            onSelected={setClickedElement}
            setOnMouseElement={setOnMouseElement}
            setQueryText={setQueryText}
            setShowList={setShowList}
          />
        </div>
      )}
    </div>
  );
};
