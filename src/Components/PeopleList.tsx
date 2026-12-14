import classNames from 'classnames';
import { Person } from '../types/Person';

type Props = {
  people: Person[];
  clickedElement: string;
  onMouseElement: string;
  setClickedElement: (value: string) => void;
  setOnMouseElement: (value: string) => void;
  setQueryText: (value: string) => void;
  setShowList: (value: boolean) => void;
};

export const PeopleList = ({
  people,
  clickedElement,
  onMouseElement,
  setClickedElement,
  setOnMouseElement,
  setQueryText,
  setShowList,
}: Props) => {
  return (
    <div
      className="dropdown-content"
      onMouseDown={event => event.preventDefault()}
    >
      {people.map(person => (
        <div
          className={classNames('dropdown-item', {
            'has-background-info-light': clickedElement === person.slug,
            'has-background-info': onMouseElement === person.slug,
          })}
          data-cy="suggestion-item"
          key={person.slug}
          onMouseEnter={() => setOnMouseElement(person.slug)}
          onClick={() => {
            setClickedElement(person.slug);
            setQueryText(person.name);
            setShowList(false);
          }}
        >
          <p
            className={classNames({
              'has-text-link': person.sex === 'm',
              'has-text-danger': person.sex === 'f',
            })}
          >
            {person.name}
          </p>
        </div>
      ))}
    </div>
  );
};
