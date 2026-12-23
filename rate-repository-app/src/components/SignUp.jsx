import Text from "./Text";
import { useNavigate } from "react-router";
import { StyleSheet, TextInput, Pressable, View } from "react-native";
import { useFormik } from "formik";
import theme from "../theme";
import useSignIn from "../hooks/useSignIn";
import useSignUp from "../hooks/useSignUp";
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
  username: yup
    .string()
    .min(5, "Username must be at least 5 characters long")
    .max(30, "Username can't be over 30 characters long")
    .required("Username is required"),
  password: yup
    .string()
    .min(5, "Password must be at least 5 characters long")
    .max(50, "Password can't be over 50 characters long")
    .required("Password is required"),
  passwordConfirm: yup
    .string()
    .oneOf([yup.ref("password"), null], "Confirmation does not match password")
    .required("Password confirm is required"),
});

const initialValues = {
  username: "",
  password: "",
  passwordConfirm: "",
};

export const SignUpContainer = ({ onSubmit }) => {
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
      <TextInput
        style={{
          ...styles.inputField,
          ...(formik.touched.passwordConfirm &&
            formik.errors.passwordConfirm && {
              borderColor: theme.colors.warning,
            }),
        }}
        secureTextEntry
        placeholder="password confirmation"
        value={formik.values.passwordConfirm}
        onChangeText={formik.handleChange("passwordConfirm")}
        onBlur={formik.handleBlur("passwordConfirm")}
      />
      {formik.touched.passwordConfirm && formik.errors.passwordConfirm && (
        <Text style={{ color: theme.colors.warning }}>
          {formik.errors.passwordConfirm}
        </Text>
      )}
      <Pressable onPress={formik.handleSubmit} style={styles.button}>
        <Text style={styles.buttonText}>Sign up</Text>
      </Pressable>
    </View>
  );
};

const SignUp = () => {
  const [signIn] = useSignIn();
  const [signup] = useSignUp();
  let navigate = useNavigate();

  const onSubmit = async (values) => {
    const { username, password } = values;

    try {
      await signup({ username, password });
      await signIn({ username, password });
      navigate("/");
    } catch (e) {
      console.log(e);
    }
  };

  return <SignUpContainer onSubmit={onSubmit} />;
};

export default SignUp;
