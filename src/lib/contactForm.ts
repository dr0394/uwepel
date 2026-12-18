import { createContext, useContext } from 'react';

export const ContactFormContext = createContext<() => void>(() => {});

/** Opens the MultiStepForm owned by Layout. */
export const useContactForm = () => useContext(ContactFormContext);
