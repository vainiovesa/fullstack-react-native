import Text from "./Text";
import { useNavigate } from "react-router";
import { StyleSheet, TextInput, Pressable, View } from "react-native";
import { useFormik } from "formik";
import theme from "../theme";
import useSignIn from "../hooks/useSignIn";
import * as yup from "yup";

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

const validationSchema = yup.object().shape({
  username: yup.string().required("Username is required"),
  password: yup.string().required("Password is required"),
});

const initialValues = {
  username: "",
  password: "",
};

export const SignInContainer = ({ onSubmit }) => {
  const formik = useFormik({
    initialValues,
    validationSchema,
    onSubmit,
  });

  return (
    <View style={styles.container}>
      <TextInput
        style={{
          ...styles.inputField,
          ...(formik.touched.username &&
            formik.errors.username && { borderColor: theme.colors.warning }),
        }}
        placeholder="username"
        value={formik.values.username}
        onChangeText={formik.handleChange("username")}
        onBlur={formik.handleBlur("username")}
      />
      {formik.touched.username && formik.errors.username && (
        <Text style={{ color: theme.colors.warning }}>
          {formik.errors.username}
        </Text>
      )}
      <TextInput
        style={{
          ...styles.inputField,
          ...(formik.touched.password &&
            formik.errors.password && { borderColor: theme.colors.warning }),
        }}
        secureTextEntry
        placeholder="password"
        value={formik.values.password}
        onChangeText={formik.handleChange("password")}
        onBlur={formik.handleBlur("password")}
      />
      {formik.touched.password && formik.errors.password && (
        <Text style={{ color: theme.colors.warning }}>
          {formik.errors.password}
        </Text>
      )}
      <Pressable onPress={formik.handleSubmit} style={styles.button}>
        <Text style={styles.buttonText}>Sign in</Text>
      </Pressable>
    </View>
  );
};

const SignIn = () => {
  const [signIn] = useSignIn();
  let navigate = useNavigate();

  const onSubmit = async (values) => {
    const { username, password } = values;

    try {
      await signIn({ username, password });
      navigate("/");
    } catch (e) {
      console.log(e);
    }
  };

  return <SignInContainer onSubmit={onSubmit} />;
};

export default SignIn;
