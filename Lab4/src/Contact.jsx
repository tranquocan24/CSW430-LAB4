import { useDispatch, useSelector } from "react-redux";
import { mapContact, fetchContactsSuccess } from "./Store";
import React, { useEffect } from "react";
import ContactListItem from "./ContactListItem";
import { View, StyleSheet, FlatList } from "react-native";

const keyExtractor = ({ phone }) => phone;

const fetchContact = async () => {
    const data = await fetch("https://randomuser.me/api/?results=50");
    const contactData = await data.json();
    return contactData.results.map(mapContact);
};

const Contact = ({ navigation }) => {
    const contacts = useSelector((state) => state.contacts.contacts);
    const dispatch = useDispatch();

    useEffect(() => {
        fetchContact()
            .then(fetchedContacts => {
                dispatch(fetchContactsSuccess(fetchedContacts));
            })
            .catch(error => {
                console.error("Error fetching contacts:", error);
            });
    }, [dispatch]);

    const renderContacts = ({ item }) => {
        const { name, picture, phone } = item;
        return <ContactListItem
            name={name}
            avatar={picture}
            phone={phone}
            onPress={() => navigation.navigate("ProfileContact", { contact: item })}
        />;
    };

    return (
        <View style={style.container}>
            <FlatList
                data={contacts}
                keyExtractor={keyExtractor}
                renderItem={renderContacts}
            />
        </View>
    );
};

const style = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        paddingLeft: 10,
        paddingRight: 10,
    },
});

export default Contact;