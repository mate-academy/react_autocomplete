import React from 'react';
import type { Person } from '../types/Person';

type Props = {
  user: Person;
  onSelected: (user: Person) => void;
};

export const Options: React.FC<Props> = ({ user, onSelected }) => {
  return (
    <div
      className="dropdown-item"
      data-cy="suggestion-item"
      onClick={() => onSelected(user)}
    >
      <p className="has-text-link">{user.name}</p>
    </div>
  );
};
