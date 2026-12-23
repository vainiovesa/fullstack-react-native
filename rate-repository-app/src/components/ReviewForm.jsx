import { StyleSheet, View, Pressable, TextInput } from "react-native";
import theme from "../theme";
import Text from "./Text";
import { useFormik } from "formik";
import useReview from "../hooks/useReview";
import * as yup from "yup";
import { useNavigate } from "react-router-native";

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
  repositoryOwner: yup.string().required("Repository owner name is required"),
  repositoryName: yup.string().required("Repository name is required"),
  rating: yup.number().integer().min(0).max(100).required("Rating is required"),
  review: yup.string(),
});

const initialValues = {
  repositoryOwner: "",
  repositoryName: "",
  rating: "",
  review: "",
};

export const ReviewFormContainer = ({ onSubmit }) => {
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
          ...(formik.touched.repositoryOwner &&
            formik.errors.repositoryOwner && {
              borderColor: theme.colors.warning,
            }),
        }}
        placeholder="Repository owner name"
        value={formik.values.repositoryOwner}
        onChangeText={formik.handleChange("repositoryOwner")}
        onBlur={formik.handleBlur("repositoryOwner")}
      />
      {formik.touched.repositoryOwner && formik.errors.repositoryOwner && (
        <Text style={{ color: theme.colors.warning }}>
          {formik.errors.repositoryOwner}
        </Text>
      )}
      <TextInput
        style={{
          ...styles.inputField,
          ...(formik.touched.repositoryName &&
            formik.errors.repositoryName && {
              borderColor: theme.colors.warning,
            }),
        }}
        placeholder="Repository name"
        value={formik.values.repositoryName}
        onChangeText={formik.handleChange("repositoryName")}
        onBlur={formik.handleBlur("repositoryName")}
      />
      {formik.touched.repositoryName && formik.errors.repositoryName && (
        <Text style={{ color: theme.colors.warning }}>
          {formik.errors.repositoryName}
        </Text>
      )}
      <TextInput
        style={{
          ...styles.inputField,
          ...(formik.touched.rating &&
            formik.errors.rating && {
              borderColor: theme.colors.warning,
            }),
        }}
        placeholder="Rating"
        value={formik.values.rating}
        onChangeText={formik.handleChange("rating")}
        onBlur={formik.handleBlur("rating")}
      />
      {formik.touched.rating && formik.errors.rating && (
        <Text style={{ color: theme.colors.warning }}>
          {formik.errors.rating}
        </Text>
      )}
      <TextInput
        style={{
          ...styles.inputField,
          ...(formik.touched.review &&
            formik.errors.review && {
              borderColor: theme.colors.warning,
            }),
        }}
        placeholder="Review"
        value={formik.values.review}
        onChangeText={formik.handleChange("review")}
        onBlur={formik.handleBlur("review")}
      />
      {formik.touched.review && formik.errors.review && (
        <Text style={{ color: theme.colors.warning }}>
          {formik.errors.review}
        </Text>
      )}
      <Pressable onPress={formik.handleSubmit} style={styles.button}>
        <Text style={styles.buttonText}>Create a review</Text>
      </Pressable>
    </View>
  );
};

const ReviewForm = () => {
  const [submitReview] = useReview();
  let navigate = useNavigate();

  const onSubmit = async (values) => {
    const { rating, repositoryName, repositoryOwner, review } = values;

    try {
      const data = await submitReview({
        rating,
        repositoryName,
        repositoryOwner,
        review,
      });

      const id = data.createReview.repositoryId;
      navigate(`/repository/${id}`);
    } catch (e) {
      console.log(e);
    }
  };

  return <ReviewFormContainer onSubmit={onSubmit} />;
};

export default ReviewForm;
