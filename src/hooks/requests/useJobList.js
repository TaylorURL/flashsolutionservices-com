import { useContext } from 'react';
import { JobListContext } from '../../context/requests/JobListContext';

/** The visitor's list: `picked` service slugs, and `notes`, the lines ticked on the walkthrough.
 * Taking a service off takes its notes off too, and ticking a note picks its service. */
export function useJobList() {
  return useContext(JobListContext);
}
