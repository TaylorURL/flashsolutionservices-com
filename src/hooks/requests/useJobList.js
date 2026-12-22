import { useContext } from 'react';
import { JobListContext } from '../../context/requests/JobListContext';

/**
 * The visitor's list.
 *
 * `picked` holds service slugs, read with `isPicked(slug)` and changed with `toggle(slug)`. Taking a service off
 * takes its notes off too. `notes` holds the lines ticked on the walkthrough, read with `hasNote(text)` and changed
 * with `toggleNote(text, service)`, which also picks the service.
 *
 * `getDraft()` gives what was `typed` on the request form and the `notes` written into it so far, and
 * `keepDraft(changes)` keeps more of it, until the page is closed or reloaded.
 */
export function useJobList() {
  return useContext(JobListContext);
}
