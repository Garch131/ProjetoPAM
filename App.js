import {useState} from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Image, Button, TextInput } from 'react-native';


export default function App() {

  const [nome, setNome] = useState("Não")

  return (
    <View style={styles.container}>
      <Text>NOME : </Text>
      <TextInput
        style={{border:'1px solid black', width:'100%', margin:'5px', fontSize:'20px'}}
        onChangeText={(x)=>{setNome(x)}}
      />
      <Text>Nome Digitado: { nome }</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
