import { createSlice, configureStore } from "@reduxjs/toolkit";
import { v4 as uuid } from "uuid";

export const mapContact = (contact) => {
    const { name, picture, phone, cell, email } = contact;
    return {
        id: uuid(),
        name: name.first + " " + name.last,
        picture: picture.large,
        phone,
        cell,
        email,
        favorite: Math.random() < 0.1 ? true : false
    };
};

const contactsSlice = createSlice({
    name: "contacts",
    initialState: {
        contacts: [],
    },
    reducers: {
        fetchContactsSuccess: (state, action) => {
            state.contacts = action.payload;
        },
        toggleFavorite: (state, action) => {
            const contact = state.contacts.find(
                (c) => c.phone === action.payload.phone
            );
            if (contact) {
                contact.favorite = !contact.favorite;
            }
        },
    },
});

export const { fetchContactsSuccess, toggleFavorite } = contactsSlice.actions;

const store = configureStore({
    reducer: {
        contacts: contactsSlice.reducer,
    },
});

export default store;