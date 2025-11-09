import { createSlice, configureStore, createAsyncThunk } from "@reduxjs/toolkit";
import { v4 as uuid } from "uuid";
import AsyncStorage from '@react-native-async-storage/async-storage';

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

const CONTACTS_STORAGE_KEY = '@contacts_storage';

export const loadContactsFromStorage = createAsyncThunk(
    'contacts/loadFromStorage',
    async () => {
        try {
            const jsonValue = await AsyncStorage.getItem(CONTACTS_STORAGE_KEY);
            return jsonValue != null ? JSON.parse(jsonValue) : [];
        } catch (e) {
            console.error('Error loading contacts from storage:', e);
            return [];
        }
    }
);

export const saveContactsToStorage = createAsyncThunk(
    'contacts/saveToStorage',
    async (contacts) => {
        try {
            const jsonValue = JSON.stringify(contacts);
            await AsyncStorage.setItem(CONTACTS_STORAGE_KEY, jsonValue);
            return contacts;
        } catch (e) {
            console.error('Error saving contacts to storage:', e);
            throw e;
        }
    }
);

const contactsSlice = createSlice({
    name: "contacts",
    initialState: {
        contacts: [],
        loading: false,
        error: null,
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
    extraReducers: (builder) => {
        builder
            .addCase(loadContactsFromStorage.pending, (state) => {
                state.loading = true;
            })
            .addCase(loadContactsFromStorage.fulfilled, (state, action) => {
                state.loading = false;
                if (action.payload.length > 0) {
                    state.contacts = action.payload;
                }
            })
            .addCase(loadContactsFromStorage.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message;
            })
            .addCase(saveContactsToStorage.fulfilled, (state, action) => {
                console.log('Contacts saved to AsyncStorage');
            });
    },
});

export const { fetchContactsSuccess, toggleFavorite } = contactsSlice.actions;

const store = configureStore({
    reducer: {
        contacts: contactsSlice.reducer,
    },
});

store.subscribe(() => {
    const state = store.getState();
    saveContactsToStorage(state.contacts.contacts);
});

export default store;