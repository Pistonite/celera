/** Convert a section title to the id used for jumping to it */
export const toSectionId = (title: string): string => title.toLowerCase().replace(/\W+/g, "-");
