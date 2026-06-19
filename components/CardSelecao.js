import { View, Text, StyleSheet } from 'react-native';

export default function CardSelecao({ item }) {
    return (
        <View style={styles.card}>
            <Text>{item.selecao}</Text>
        </View>
    );
}
