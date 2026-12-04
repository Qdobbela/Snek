import React from "react";
import { StyleSheet, View } from "react-native";
import { TextInput, Button, Text } from "react-native-paper";
import { db } from "../firebaseConfig";
import { updateDoc, doc, deleteDoc } from "firebase/firestore";
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view'
import { parseAanwezigheid, parseBedrag } from "../utils/helpers";



export default function KidDetailScreen({navigation, route}){
  const [saldoAdd, setSaldoAdd] =  React.useState("");
  const [aanwezigheidAdd, setAanwezigheidAdd] = React.useState("");
  const kid = route.params.item;

  async function replaceSaldoAndAanwezigheid() {
    const newSaldo = saldoAdd.trim() == "" ? kid.saldo : parseBedrag(saldoAdd);
    if (newSaldo == null) {
      alert("Ongeldig bedrag!");
      return;
    }

    const newAanwezigheid = aanwezigheidAdd.trim() == "" ? (kid.aanwezigheidCount ?? 0) : parseAanwezigheid(aanwezigheidAdd);
    if (newAanwezigheid == null) {
      alert("Ongeldige aanwezigheid");
      return;
    }

    const kidRef = doc(db, "kids", kid.id);
    await updateDoc(kidRef, {
        saldo: newSaldo,
        aanwezigheidCount: newAanwezigheid
    });
    navigation.popToTop();
      
  }


  async function addSaldo(aftrekken){

    //const saldo = parseFloat(saldoAdd.replace(",",".")); //Accepting , and .

    const saldo = saldoAdd.trim() == "" ? 0 : parseBedrag(saldoAdd);
    if (saldo === null) {
      alert("Ongeldig bedrag!");
      return;
    }

    const aanw = parseAanwezigheid(aanwezigheidAdd)

    if (aanw === null) {
      alert("Ongeldige aanwezigheid");
      return;
    }

    if(aftrekken){
      var newSaldo = kid.saldo - saldo;
      var newAanwezigheid = (kid.aanwezigheidCount ?? 0) - aanw;
    } else {
      var newSaldo = kid.saldo + saldo;
      var newAanwezigheid = (kid.aanwezigheidCount ?? 0) + aanw;
    }
    console.log(kid.saldo + " " + saldo + " " + newSaldo);
    const kidRef = doc(db, "kids", kid.id);
    await updateDoc(kidRef, {
        saldo: newSaldo,
        aanwezigheidCount: newAanwezigheid
    });
    navigation.popToTop();
  }

  async function removeKid(){
    console.log("verwijderen");
    const kidRef = doc(db, "kids", kid.id);
    await deleteDoc(kidRef);
    navigation.popToTop();
  }

  function liveSaldo(value){
    setSaldoAdd((value));
  }

  function liveAanwezigheid(value){
    setAanwezigheidAdd(value);
  }

  return(
    <View style={styles.container}>
      <View style={styles.holder}>
        <Text style={styles.item}>{kid.firstname} {kid.lastname}</Text>
        <Text style={styles.item}>Huidig saldo: {kid.saldo}</Text>
        <Text style={styles.item}>Huidige aanwezigheid: {kid.aanwezigheidCount}</Text>
        <TextInput label="Toe te voegen saldo" style={styles.item} keyboardType="decimal-pad" value={saldoAdd} onChangeText={(value) => liveSaldo(value)}></TextInput>
        <TextInput label="Toe te voegen aanwezigheid" style={styles.item} keyboardType="decimal-pad" value={aanwezigheidAdd} onChangeText={(value) => liveAanwezigheid(value)}></TextInput>
        <Button style={styles.item} mode="contained" onPress={() => addSaldo(false)}>Toevoegen</Button>
        <Button style={styles.item} mode="contained" onPress={() => addSaldo(true)}>Aftrekken</Button>
        <Button style={styles.item} mode="contained" onPress={() => replaceSaldoAndAanwezigheid()}>Vervang</Button>

        <Button style={styles.item} mode="contained" onPress={() => removeKid()}>Verwijderen</Button>
        <Button style={styles.item} mode="contained" onPress={() => navigation.navigate("VeranderTak", {kid: kid})}>Wijzig tak</Button>
      </View>
    </View>
  );

}

const styles = StyleSheet.create({
  container: {
    flex: 1
  },
  filler: {
    flex: 1
  },
  holder: {
    flex: 1,
    alignContent: "center",
    width: 300,
    alignSelf: "center",
  },
  item: {
    margin: 20,
    fontFamily: "FOS-light"
  }
})