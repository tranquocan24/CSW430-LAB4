import 'react-native-gesture-handler';
import { useSelector } from 'react-redux';
import React from 'react';
import { StyleSheet, View, FlatList } from 'react-native';
import ContactThum from './ContactThum';

const keyExtractor = ({ phone }) => phone;

const Favorites = ({ navigation }) => {
    const contacts = useSelector((state) => state.contacts.contacts);
    const renderFavoriteThumbnail = ({ item }) => {
        const { picture } = item;
        return (
            <ContactThum
                avatar={picture}
                onPress={() => navigation.navigate("ProfileContact", { contact: item })}
            />
        );
    }
    const favorites = contacts.filter(contact => contact.favorite === true);
    return (
        <View style={styles.container}>
            <FlatList
                data={favorites}
                keyExtractor={keyExtractor}
                renderItem={renderFavoriteThumbnail}
                numColumns={3}
                contentContainerStyle={styles.list}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        justifyContent: 'center',
    },
    list: {
        alignItems: 'center',
    },
});
export default Favorites;