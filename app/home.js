import { Alert, Image, StyleSheet, Text, View } from 'react-native';

import { Button } from '../scr/components/Button';

export default function Home () {
        const handleSave = () => {
            Alert.alert('Salvar', 'Salvando');
        };
    return (
        <View style={styles.container}
        >
            <Image style = {styles.image}  
             source={{
                uri: 'https://i.pinimg.com/736x/26/6d/cb/266dcb825742946655ea0ae59b477172.jpg',
             }}
            />

            <Button handleSave = {handleSave} />

            <Text style={{
                    color: '#fff',
                }}
            >
                Bem Vindo à Tela Inicial
            </Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#000',
    },
    text: {
        color: '#fff',
        fontWeight: 'bold',
    },
    image: {
        width: 200,
        height: 200,
        borderRadius: 100,
    },
});