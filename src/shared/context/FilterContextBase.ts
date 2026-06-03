import { createContext, useContext } from 'react';

export type FilterValue = 'all' | 'want' | 'can';
export type GenderFilterValue = 'all' | 'male' | 'female';

export interface FilterContextType {
  wantCanValue: FilterValue;
  setWantCanValue: (value: FilterValue) => void;
  genderValue: GenderFilterValue;
  setGenderValue: (value: GenderFilterValue) => void;
  selectedCities: number[];
  setSelectedCities: (cities: number[]) => void;
  selectedSkills: string[];
  setSelectedSkills: (skills: string[]) => void;
}

export const FilterContext = createContext<FilterContextType | undefined>(undefined);

export const useFilterContext = () => {
  const context = useContext(FilterContext);
  if (!context) {
    throw new Error('useFilterContext must be used within FilterProvider');
  }
  return context;
};
