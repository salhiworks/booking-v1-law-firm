/**
 * Site-wide display settings that are not stored in the database.
 * Everything about the firm itself (name, contact details, consultation types,
 * fees, hours) comes from Supabase and is edited in the dashboard.
 */
export const SITE = {
  /** Used to format fees and dates. */
  locale: 'en-US',
  /** ISO currency code for consultation fees. */
  currency: 'USD',
  /** Shown while the firm settings load, and if none exist yet. */
  fallbackName: 'Law Firm',
  /** How many open days the booking calendar offers. */
  bookableDays: 21,
}

/**
 * The few lines of copy that have no database field, kept in one place so the owner
 * can edit them. They say what a consultation covers — never what the law says, what
 * outcome to expect, or anything about the firm's record. If you change the areas of
 * practice in the headline, keep them in line with your active consultation types.
 */
export const COPY = {
  headline: 'Consultations on family, estate, business and real estate matters.',
  deck: 'Choose a consultation type and a time to meet. Each type below shows its length and fee before you request it, and every request stays pending until the firm confirms it.',
  steps: [
    {
      title: 'Request a time',
      body: 'Choose a consultation type and a free time, then leave your name and how to reach you. A few words on the general topic are enough.',
    },
    {
      title: 'The firm confirms',
      body: 'Your request stays pending until the firm confirms the meeting. Before it does, the firm checks for conflicts of interest with the people involved.',
    },
    {
      title: 'Meet and discuss your options',
      body: 'At the meeting you can describe your matter in full, ask your questions and talk through the options to consider and the possible next steps.',
    },
  ],
  /** Prompt 1: stated as plain text in the booking section and beside "How a consultation works". */
  confidentiality:
    'Requesting a consultation does not create an attorney–client relationship. Please don’t include confidential details of your matter in this form.',
  /** Prompt 1: the one line in the footer. */
  notLegalAdvice: 'Information on this website is general and is not legal advice.',
}
