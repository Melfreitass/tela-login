import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';

export default function App() {
  const [nome, setNome] = useState('')
  const [email, setEmail] = useState('')
  const [matricula, setMatricula] = useState('')
  const [senha, setSenha] = useState('')


  return (
    <View style={styles.container}>
      <Text>Crachá do Aluno</Text>

      <View style={styles.areaCadastro}>
        <View style={styles.inserirDado}>
          <Text style={styles.tituloInput}>Nome</Text>
          <TextInput
        style={styles.input}
        placeholder='Digite seu nome'
        placeholderTextColor="#0000004b"
        secureTextEntry={false}
        keyboardType='text'
        value={nome}
        onChangeText={setNome}
        />
        </View>
      <View style={styles.inserirDado}>
          <Text style={styles.tituloInput}>Email</Text>
          <TextInput
        style={styles.input}
        placeholder='Digite seu email'
        placeholderTextColor="#0000004b"
        secureTextEntry={false}
        keyboardType='email-address'
        value={email}
        onChangeText={setEmail}
        />
        </View>
        <View style={styles.inserirDado}>
          <Text style={styles.tituloInput}>Matrícula</Text>
          <TextInput
        style={styles.input}
        placeholder='Digite sua matrícula'
        placeholderTextColor="#0000004b"
        secureTextEntry={false}
        keyboardType='numeric'
        value={matricula}
        onChangeText={setMatricula}
        />
        </View>
        <View style={styles.inserirDado}>
          <Text style={styles.tituloInput}>Senha</Text>
          <TextInput
        style={styles.input}
        placeholder='Digite sua senha'
        placeholderTextColor="#0000004b"
        secureTextEntry={false}
        keyboardType='password'
        value={senha}
        onChangeText={setSenha}
        />
        </View>
      </View>


      <Text>Open up App.js to start working on your app!</Text>
      <StatusBar style="auto" />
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
  input: {
    height: 40,
    width: 330,
    backgroundColor: '#D9D9D9',
  }
});
