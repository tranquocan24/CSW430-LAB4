import React from "react";
import { View, StyleSheet, Image, Text, TouchableHighlight } from "react-native";

const ContactListItem = ({ name, avatar, phone, onPress }) => {
    return (
        <TouchableHighlight
            underlayColor="grey"
            style={styles.container}
            onPress={onPress}>
            <View style={styles.contactInfo}>
                <Image source={{ uri: avatar }} style={styles.avatar} />
                <View style={styles.details}>
                    <Text style={styles.title}>
                        {name}
                    </Text>
                    <Text style={styles.subtitle}>
                        {phone}
                    </Text>
                </View>
            </View>
        </TouchableHighlight>
    );
};

const styles = StyleSheet.create({
    container: {
        padding: 10,
        borderBottomWidth: 1,
        borderBottomColor: '#ccc',
    },
    contactInfo: {
        flex: 1,
        flexDirection: "row",
        alignItems: "center",
        paddingTop: 24,
        paddingBottom: 24,
    },
    avatar: {
        borderRadius: 50,
        width: 50,
        height: 50,
    },
    details: {
        justifyContent: "center",
        flex: 1,
        marginLeft: 25,
    },
    title: {
        fontSize: 16,
        color: "blue",
        fontWeight: "bold",
    },
    subtitle: {
        fontSize: 14,
        color: "blue",
        marginTop: 4,
    },
});

export default ContactListItem;
