
export interface Asteroid {
  id: string;
  denomination: string;
  number_mp: string;
  num_of_obs: number;
  num_of_spectra: number;
  sci_value: number;
  orbital_period?: number;
  semi_major_axis?: number;
  eccentricity?: number;
}

export interface AnalysisBrief {
  summary: string;
  scientific_potential: string;
  mission_relevance: string;
  suggested_action: string;
}
