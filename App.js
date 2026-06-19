import { useState, useEffect } from 'react';
import { View, Text, FlatList, StyleSheet, ActivityIndicator, Alert, Image } from 'react-native';

// Troca pelo seu IP local (rode ipconfig ou ifconfig no terminal)
const API_URL = 'http://192.168.56.1:3000/selecoes';

export default function App() {
    const [selecoes, setSelecoes] = useState([]);
    const [loading, setLoading] = useState(true);

   useEffect(() => {
       fetch(API_URL)
           .then((res) => res.json())
           .then((data) => {
               console.log('Dados recebidos:', data);
               setSelecoes(data);
               setLoading(false);
           })
           .catch((err) => {
               console.error('Erro:', err);
               Alert.alert('Erro de rede', err.message); // ← mostra o erro na tela
               setLoading(false);
           });
   }, []);

    const handleApostar = (nome) => {
        Alert.alert('Aposta feita!', `Você apostou no ${nome}!`);
    };

    const renderItem = ({ item }) => (
        <View style={styles.card}>
            <Image source={{ uri: item.bandeira }} style={styles.bandeira} />
            <View style={styles.info}>
                <Text style={styles.grupo}>Grupo {item.grupo}</Text>
                <Text style={styles.selecao}>{item.selecao}</Text>
            </View>
            <Text style={styles.botao} onPress={() => handleApostar(item.selecao)}>
                Apostar
            </Text>
        </View>
    );

    if (loading) {
        return <ActivityIndicator style={styles.center} size="large" color="#1B5E20" />;
    }

    return (
        <View style={styles.container}>
            <Text style={styles.titulo}>Dashboard da Copa 2026 ⚽</Text>
            <FlatList
                data={selecoes}
                keyExtractor={(item) => item.id}
                renderItem={renderItem}
                contentContainerStyle={{ paddingBottom: 24 }}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f5f5',
        paddingTop: 48,
    },
    center: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    titulo: {
        fontSize: 20,
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: 16,
        color: '#1B5E20',
    },
    card: {
        backgroundColor: '#fff',
        borderRadius: 12,
        padding: 16,
        marginHorizontal: 16,
        marginBottom: 12,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    bandeira: {
        width: 48,
        height: 32,
        borderRadius: 4,
    },
    info: {
        flex: 1,
    },
    grupo: {
        fontSize: 12,
        color: '#888',
    },
    selecao: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#1B5E20',
    },
    botao: {
        backgroundColor: '#1B5E20',
        color: '#fff',
        paddingHorizontal: 12,
        paddingVertical: 8,
        borderRadius: 8,
        fontSize: 13,
        fontWeight: 'bold',
        overflow: 'hidden',
    },
});
