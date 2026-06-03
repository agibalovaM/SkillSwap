import { useState } from 'react';
import type { ReactNode } from 'react';
import { FilterContext } from './FilterContextBase';
import type { FilterValue, GenderFilterValue } from './FilterContextBase';

interface FilterProviderProps {
  children: ReactNode;
}

export const FilterProvider = ({ children }: FilterProviderProps) => {
  const [wantCanValue, setWantCanValue] = useState<FilterValue>('all');
  const [genderValue, setGenderValue] = useState<GenderFilterValue>('all');
  const [selectedCities, setSelectedCities] = useState<number[]>([]);
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);

  return (
    <FilterContext.Provider
      value={{
        wantCanValue,
        setWantCanValue,
        genderValue,
        setGenderValue,
        selectedCities,
        setSelectedCities,
        selectedSkills,
        setSelectedSkills,
      }}
    >
      {children}
    </FilterContext.Provider>
  );
};
