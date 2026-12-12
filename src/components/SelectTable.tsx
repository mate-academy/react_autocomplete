import React from 'react';
import { Options } from './Options';
import type { Person } from '../types/Person';

type Props = {
  people: Person[];
  value: string;
  onChange: (newQuery: string) => void;
  onSelected: (newChoosedUser: Person) => void;
  onFocus: (avtive: boolean) => void;
};

export const SelectTable: React.FC<Props> = ({
  people,
  value,
  onChange,
  onSelected,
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
          {people.length === 0 ? (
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
          ) : (
            people.map(user => {
              return (
                <Options
                  user={user}
                  key={user.slug}
                  onSelected={newChoosedUser => {
                    onSelected(newChoosedUser);
                  }}
                />
              );
            })
          )}
        </div>
      </div>
    </>
  );
};
