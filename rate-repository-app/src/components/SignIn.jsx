import Text from "./Text";
import { StyleSheet, TextInput, Pressable, View } from "react-native";
import { useFormik } from "formik";
import theme from "../theme";

const styles = StyleSheet.create({
  container: {
    padding: 10,
    gap: 10,
  },
  inputField: {
    borderWidth: 2,
    borderRadius: 10,
    padding: 10,
  },
  button: {
    backgroundColor: theme.colors.primary,
    alignItems: "center",
    borderRadius: 10,
    padding: 10,
  },
  buttonText: {
    color: theme.colors.secondary,
  },
});

const initialValues = {
  username: "",
  password: "",
};

const SignIn = () => {
  const formik = useFormik({
    initialValues,
    onSubmit: (values) => console.log(values),
  });

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.inputField}
        placeholder="username"
        value={formik.values.username}
        onChangeText={formik.handleChange("username")}
      />
      <TextInput
        style={styles.inputField}
        secureTextEntry
        placeholder="password"
        value={formik.values.password}
        onChangeText={formik.handleChange("password")}
      />
      <Pressable onPress={formik.handleSubmit} style={styles.button}>
        <Text style={styles.buttonText}>Sign in</Text>
      </Pressable>
    </View>
  );
};

export default SignIn;
