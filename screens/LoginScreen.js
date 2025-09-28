import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';

const InputField = ({ placeholder, secureTextEntry, value, onChangeText }) => (
  <TextInput
    style={styles.input}
    placeholder={placeholder}
    secureTextEntry={secureTextEntry}
    value={value}
    onChangeText={onChangeText}
  />
);

export const LoginScreen = () => {
  const navigation = useNavigation();
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Login</Text>

      <InputField placeholder="E-mail" value={email} onChangeText={setEmail} />
      <InputField placeholder="Senha" secureTextEntry value={senha} onChangeText={setSenha} />

      <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('Home')}>
        <Text style={styles.buttonText}>Entrar</Text>
      </TouchableOpacity>

      <TouchableOpacity>
        <Text style={styles.link}>Esqueceu sua senha?</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => navigation.navigate('Register')}>
        <Text style={styles.link}>Não possui uma conta? Registre-se</Text>
      </TouchableOpacity>
    </View>
  );
};

export const RegisterScreen = () => {
  const [tipo, setTipo] = useState('Professor');
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [repete, setRepete] = useState('');
  const [codigo, setCodigo] = useState('');
  const [repeteCodigo, setRepeteCodigo] = useState('');

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Criar Conta</Text>

      <View style={styles.tabs}>
        <TouchableOpacity
          style={[styles.tab, tipo === 'Professor' && styles.tabActive]}
          onPress={() => setTipo('Professor')}
        >
          <Text style={styles.tabText}>Professor</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.tab, tipo === 'Aluno' && styles.tabActive]}
          onPress={() => setTipo('Aluno')}
        >
          <Text style={styles.tabText}>Aluno</Text>
        </TouchableOpacity>
      </View>

      <InputField placeholder="Nome" value={nome} onChangeText={setNome} />
      <InputField placeholder="E-mail" value={email} onChangeText={setEmail} />

      {tipo === 'Professor' ? (
        <>
          <InputField placeholder="Senha" secureTextEntry value={senha} onChangeText={setSenha} />
          <InputField placeholder="Repita a senha" secureTextEntry value={repete} onChangeText={setRepete} />
        </>
      ) : (
        <>
          <InputField placeholder="Código de Identificação" value={codigo} onChangeText={setCodigo} />
          <InputField placeholder="Repita o código" value={repeteCodigo} onChangeText={setRepeteCodigo} />
        </>
      )}

      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>Criar Conta</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#16A34A',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#000',
  },
  input: {
    width: '100%',
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 8,
    marginBottom: 12,
  },
  button: {
    backgroundColor: '#22C55E',
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
    width: '100%',
    marginTop: 10,
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  link: {
    marginTop: 12,
    color: '#000',
    textDecorationLine: 'underline',
  },
  tabs: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  tab: {
    flex: 1,
    padding: 10,
    alignItems: 'center',
    borderRadius: 8,
    backgroundColor: '#e5e5e5',
    marginHorizontal: 5,
  },
  tabActive: {
    backgroundColor: '#facc15',
  },
  tabText: {
    fontWeight: 'bold',
    color: '#000',
  },
});
