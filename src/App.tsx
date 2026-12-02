import React from 'react';

import './App.scss';

import { Person } from './types/Person';

import { Autocomplete } from './components/Autocomplete';

import { peopleFromServer } from './data/people';

export const App: React.FC = () => {
  const [selectedPerson, setSelectedPerson] = React.useState<Person | null>(
    null,
  );

  return (
    <div className="container">
      <main className="section is-flex is-flex-direction-column">
        <h1 className="title" data-cy="title">
          {!selectedPerson && 'No selected person'}
          {selectedPerson && (
            <>
              {selectedPerson.name} ({selectedPerson.born} -{' '}
              {selectedPerson.died})
            </>
          )}
        </h1>

        <Autocomplete
          onSelected={setSelectedPerson}
          people={peopleFromServer}
        />
      </main>
    </div>
  );
};
