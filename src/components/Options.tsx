import React from 'react';
import type { Person } from '../types/Person';

type Props = {
  user: Person;
  onClick: (user: Person) => void;
};

export const Options: React.FC<Props> = ({ user, onClick }) => {
  return (
    <div
      className="dropdown-item"
      data-cy="suggestion-item"
      onClick={() => onClick(user)}
    >
      <p className="has-text-link">{user.name}</p>
    </div>
  );
};
