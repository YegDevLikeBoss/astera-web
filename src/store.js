import { createContext, useContext, useEffect, useState } from "react";

const DataContext = createContext(null);

export const DataProvider = ({ children }) => {
    const [lang, setLang] = useState('en');
    const [main, setMain] = useState(null);
    const [tours, setTours] = useState(null);
    const [tourTranslations, setTourTranslations] = useState({});
    const [header, setHeader] = useState(null);
    const [footer, setFooter] = useState(null);
    const [contacts, setContacts] = useState(null);
    const [tour, setTour] = useState(null);

    useEffect(() => {
        console.log("fetch header");
        fetch(`/content/header_${lang}.json`)
            .then((res) => {
                if (!res.ok) {
                    throw new Error("Locale for header not found");
                }
                return res.json();
            })
            .then((json) => setHeader(json))
            .catch((_) => {
                console.warn(`Locale ${lang} for header not found, fallback to default`);

                setHeader({
                    content: {
                        tours: "Tours",
                        about: "About us",
                        contacts: "Contacts"
                    }
                })
            })
    }, [lang]);

    useEffect(() => {
        console.log("fetch footer");
        fetch(`/content/footer_${lang}.json`)
            .then((res) => {
                if (!res.ok) {
                    throw new Error("Locale for footer not found");
                }
                return res.json();
            })
            .then((json) => setFooter(json))
            .catch((_) => {
                console.warn(`Locale ${lang} for footer not found, fallback to default`);

                setFooter({
                    content: {
                        copyright: "© 2026 Astera. All rights reserved."
                    }
                })
            })
    }, [lang]);

    useEffect(() => {
        console.log("fetch main");
        fetch(`/content/main_${lang}.json`)
            .then((res) => {
                if (!res.ok) {
                    throw new Error("Locale for main not found");
                }
                return res.json();
            })
            .then((json) => setMain(json))
            .catch((_) => {
                console.warn(`Locale ${lang} for main not found, fallback to default`);

                setMain({
                    header: {
                        tours: "Tours",
                        about: "About us",
                        contacts: "Contacts"
                    },
                    main: {
                        title: "Unforgettable tours",
                        description: "Open up fascinating places with our proffesional guides",
                        action: "Watch tours"
                    },
                    tours: {
                        title: "Our tours",
                        more: "More"
                    },
                    about: {
                        title: "About us",
                        description: "We are a team of professional guides with years of experience, passionate about their craft, and knowledgeable about every corner of our routes. Our mission is to make every excursion unforgettable and educational.\n\nWe offer a personalized approach to each group, flexible schedules, and comprehensive programs suitable for both seasoned travelers and those just beginning to discover new places."
                    },
                    contacts: {
                        title: "Contacts",
                        phone: "Phone",
                        email: "Email",
                        address: "Address"
                    }
                })
            });
    }, [lang]);

    useEffect(() => {
        console.log("fetch tours");
        fetch("/content/tours.json")
            .then((res) => res.json())
            .then((json) => setTours(json))
            .catch((_) => setTours({
                content: []
            }))
    }, [lang]);

    useEffect(() => {
        console.log("fetch tours locale");
        fetch(`/content/locales/tours_${lang}.json`)
            .then((res) => {
                if (!res.ok) {
                    throw new Error("Locale for tour not found");
                }
                return res.json();
            })
            .then(setTourTranslations)
            .catch((_) => {
                console.warn(`Locale ${lang} for tours not found, fallback to default`);
            });
    }, [lang]);

    useEffect(() => {
        console.log("fetch tour");
        fetch(`/content/tour_${lang}.json`)
            .then((res) => {
                if (!res.ok) {
                    throw new Error("Locale for tour not found");
                }
                return res.json();
            })
            .then((json) => setTour(json))
            .catch((_) => {
                console.warn(`Locale ${lang} for tour not found, fallback to default`);

                setTour({
                    contact: {
                        question: "Ready to travel?",
                        message: "Contact us for booking or further details",
                        call: "Call",
                        write: "Write"
                    }
                })
            })
    }, [lang]);

    useEffect(() => {
        console.log("fetch contacts");
        fetch("/content/contacts.json")
            .then((res) => res.json())
            .then((json) => setContacts(json))
            .catch((_) => setContacts({
                content: {
                    phone: [
                        "+995 5555535"
                    ],
                    email: [
                        "ltd@gmail.com"
                    ],
                    address: [
                        "address1"
                    ],
                    workingHours: [],
                    translations: {
                        en: {
                            address1: "Yerevan, street 101"
                        },
                        ru: {
                            address1: "Ереван улица 101"
                        },
                        am: {
                            address1: "Երևան փողոց 101"
                        },
                        ge: {
                            address1: "ერევანი ქუჩა 101"
                        }
                    }
                }
            }))
    }, [lang]);

    return (
        <DataContext.Provider value={{ main, header, footer, lang, tours, tour, tourTranslations, contacts, setLang }}>
            {children}
        </DataContext.Provider>
    );
};

export const t = (key, object) => object[key] || key;
export const useData = () => useContext(DataContext);