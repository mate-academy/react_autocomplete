import React from 'react';
import { Options } from './Options';
import type { Person } from '../types/Person';

type Props = {
  people: Person[];
  value: string;
  onChange: (newQuery: string) => void;
  onClick: (newChoosedUser: Person) => void;
  onFocus: (avtive: boolean) => void;
};

export const SelectTable: React.FC<Props> = ({
  people,
  value,
  onChange,
  onClick,
  onFocus,
}) => {
  return (
    <>
      <div className="dropdown-trigger">
        <input
          type="text"
          placeholder="Enter a part of the name"
          className="input"
          data-cy="search-input"
          value={value}
          onChange={event => {
            onChange(event.target.value);
          }}
          onFocus={() => onFocus(true)}
        />
      </div>
      <div className="dropdown-menu" role="menu" data-cy="suggestions-list">
        <div className="dropdown-content">
          {people.map(user => {
            return (
              <Options
                user={user}
                key={user.slug}
                onClick={newChoosedUser => {
                  onClick(newChoosedUser);
                }}
              />
            );
          })}
        </div>
      </div>
    </>
  );
};
