import { useContext } from 'react';
import { JobListContext } from '../../context/requests/JobListContext';

/** The visitor's list: `{ picked, isPicked(slug), toggle(slug), clear() }`, where `picked` holds service slugs. */
export function useJobList() {
  return useContext(JobListContext);
}
