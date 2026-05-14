import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";

import { Circle } from "../Icon/icons/Circle";
import { TextInput } from "./TextInput";

const meta: Meta<typeof TextInput> = {
  title: "Components/TextInput",
  component: TextInput,
  tags: ["autodocs"],
  argTypes: {
    size: {
      control: "select",
      options: ["sm", "md", "lg"],
    },
    disabled: {
      control: "boolean",
    },
    iconLeft: { control: false },
    rightButtonIcon: { control: false },
  },
};

export default meta;
type Story = StoryObj<typeof TextInput>;

export const Default: Story = {
  args: { placeholder: "Enter text…", size: "md" },
};

export const WithLabel: Story = {
  args: { label: "Email", placeholder: "you@example.com", size: "md", id: "email" },
};

export const WithHelperText: Story = {
  args: { label: "Username", helperText: "Must be at least 3 characters", placeholder: "username", size: "md", id: "username" },
};

export const WithError: Story = {
  args: { label: "Email", errorText: "Invalid email address", placeholder: "you@example.com", size: "md", id: "email-error" },
};

export const Small: Story = {
  args: { label: "Small", placeholder: "Small input", size: "sm", id: "small" },
};

export const Large: Story = {
  args: { label: "Large", placeholder: "Large input", size: "lg", id: "large" },
};

export const Disabled: Story = {
  args: { label: "Disabled", placeholder: "Cannot edit", size: "md", disabled: true, id: "disabled" },
};

export const WithIconLeft: Story = {
  args: { label: "Search", placeholder: "Search…", size: "md", iconLeft: Circle, id: "icon-left" },
};

export const Password: Story = {
  args: { label: "Password", placeholder: "Enter password", size: "md", type: "password", id: "password" },
};

export const WithEraseValue: Story = {
  render: () => {
    const [val, setVal] = useState("Clearable text");
    return (
      <TextInput
        label="With erase"
        placeholder="Type something…"
        size="md"
        id="erase"
        withEraseValue
        value={val}
        onChange={(e) => setVal(e.target.value)}
      />
    );
  },
};

export const PasswordWithErase: Story = {
  render: () => {
    const [val, setVal] = useState("secret123");
    return (
      <TextInput
        label="Password with erase"
        placeholder="Enter password"
        size="md"
        id="password-erase"
        type="password"
        withEraseValue
        value={val}
        onChange={(e) => setVal(e.target.value)}
      />
    );
  },
};

export const CustomRightButton: Story = {
  args: {
    label: "Custom action",
    placeholder: "Type something…",
    size: "md",
    id: "custom-right",
    rightButtonIcon: Circle,
    rightButtonAction: () => alert("custom action"),
    rightButtonAriaLabel: "Custom action",
  },
};
