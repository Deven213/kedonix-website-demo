// Dependency-free constants shared by the enquiry form (client) and the API route — kept apart from the
// Zod schema so the form doesn't ship Zod with every page; it loads the schema only when submitting.

/** Name of the hidden "leave empty" field the form carries for spam protection */
export const HONEYPOT_FIELD = "website";
