import {
  render,
  screen,
  fireEvent,
  waitFor,
} from "@testing-library/react-native";
import { SignInContainer } from "../../components/SignIn";

describe("SignIn", () => {
  describe("SignInContainer", () => {
    it("calls onSubmit function with correct arguments when a valid form is submitted", async () => {
      const onSubmit = jest.fn();
      await render(<SignInContainer onSubmit={onSubmit} />);

      await fireEvent.changeText(
        screen.getByPlaceholderText("username"),
        "tester",
      );
      await fireEvent.changeText(
        screen.getByPlaceholderText("password"),
        "sekret",
      );
      await fireEvent.press(screen.getByText("Sign in"));

      await waitFor(() => {
        expect(onSubmit).toHaveBeenCalledTimes(1);
        expect(onSubmit).toHaveBeenCalledWith(
          {
            username: "tester",
            password: "sekret",
          },
          expect.anything(),
        );
      });
    });
  });
});
