import { useContext } from 'react';
import { JobListContext } from '../../context/requests/JobListContext';

/** The visitor's list: `{ picked, isPicked(slug), toggle(slug) }`, where `picked` holds service slugs. */
export function useJobList() {
  return useContext(JobListContext);
}
