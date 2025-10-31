import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import StudentForm from "./StudentForm";

test("renders input fields", () => {
  render(<StudentForm />);
  expect(screen.getByText("Name:")).toBeInTheDocument();
  expect(screen.getByText("Email:")).toBeInTheDocument();
  expect(screen.getByText("Age:")).toBeInTheDocument();
});

test("shows errors for empty fields", async () => {
  render(<StudentForm />);
  const user = userEvent.setup();
  await user.click(screen.getByText("Add Student"));
  expect(await screen.findByText("Name is required")).toBeInTheDocument();
  expect(screen.getByText("Email is required")).toBeInTheDocument();
  expect(screen.getByText("Age is required")).toBeInTheDocument();
});

test("shows error for invalid email", async () => {
  render(<StudentForm />);
  const user = userEvent.setup();

  await user.type(screen.getByLabelText("Name:"), "Alice");
  await user.type(screen.getByLabelText("Email:"), "abc");
  await user.type(screen.getByLabelText("Age:"), "10");
  await user.click(screen.getByText("Add Student"));

  expect(await screen.findByText("Email is invalid")).toBeInTheDocument();
});

test("shows success message for valid input", async () => {
  render(<StudentForm />);
  const user = userEvent.setup();

  await user.type(screen.getByLabelText("Name:"), "Alice");
  await user.type(screen.getByLabelText("Email:"), "alice@example.com");
  await user.type(screen.getByLabelText("Age:"), "10");
  await user.click(screen.getByText("Add Student"));

  expect(await screen.findByText("Student added successfully!")).toBeInTheDocument();
});
 