import React, { use } from "react";
import { StyleSheet, View, ScrollView, TouchableOpacity } from "react-native";
import ContactThum from "./ContactThum";
import DetailListItem from "./DetailListItem";
import { IconButton } from 'react-native-paper';
import { toggleFavorite } from './Store';
import { useDispatch, useSelector } from "react-redux";

const ProfileContact = ({ route }) => {
    const { contact } = route.params;
    const { picture, name, email, phone, cell } = contact;

    const dispatch = useDispatch();

    const currentContact = useSelector((state) =>
        state.contacts.contacts.find((c) => c.phone === phone)
    );
    const favorite = currentContact?.favorite || false;

    const handleToggleFavorite = () => {
        dispatch(toggleFavorite({ phone }));
    }
    return (
        <ScrollView style={styles.container}>
            <View style={styles.avatarSection}>
                <ContactThum avatar={picture} name={name} phone={phone} />
            </View>

            <View style={styles.detailsSection}>
                <DetailListItem
                    icon="email"
                    title="Email"
                    subtitle={email}
                />
                <DetailListItem
                    icon="phone"
                    title="Work"
                    subtitle={phone}
                />
                <DetailListItem
                    icon="smartphone"
                    title="Personal"
                    subtitle={cell}
                />
            </View>

            <View style={styles.favoriteSection}>
                <TouchableOpacity onPress={handleToggleFavorite}>
                    <IconButton
                        icon={favorite === true ? "star-check" : "star-check-outline"}
                        color="#663399"
                        size={40}
                    />
                </TouchableOpacity>
            </View>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#fff",
    },
    avatarSection: {
        backgroundColor: "#0066FF",
        paddingVertical: 40,
        alignItems: "center",
    },
    detailsSection: {
        backgroundColor: "#fff",
    },
    favoriteSection: {
        alignItems: "center",
        paddingVertical: 20,
        borderTopWidth: StyleSheet.hairlineWidth,
        borderTopColor: "#E0E0E0",
    },
});

export default ProfileContact;