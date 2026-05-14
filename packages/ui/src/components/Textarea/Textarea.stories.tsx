import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";

import { Textarea } from "./Textarea";

const meta: Meta<typeof Textarea> = {
  title: "Components/Textarea",
  component: Textarea,
  tags: ["autodocs"],
  argTypes: {
    size: {
      control: "select",
      options: ["sm", "md", "lg"],
    },
    disabled: {
      control: "boolean",
    },
  },
};

export default meta;
type Story = StoryObj<typeof Textarea>;

const Controlled = (args: React.ComponentProps<typeof Textarea>) => {
  const [val, setVal] = useState(String(args.value ?? ""));
  return <Textarea {...args} value={val} onChange={(e) => setVal(e.target.value)} />;
};

export const Default: Story = {
  render: (args) => <Controlled {...args} />,
  args: { placeholder: "Enter text…", size: "md", value: "" },
};

export const WithLabel: Story = {
  render: (args) => <Controlled {...args} />,
  args: { label: "Description", placeholder: "Write something…", size: "md", id: "description", value: "" },
};

export const WithHelperText: Story = {
  render: (args) => <Controlled {...args} />,
  args: { label: "Bio", helperText: "Tell us a little about yourself", placeholder: "Your bio…", size: "md", id: "bio", value: "" },
};

export const WithError: Story = {
  render: (args) => <Controlled {...args} />,
  args: { label: "Notes", errorText: "This field is required", placeholder: "Add notes…", size: "md", id: "notes-error", value: "" },
};

export const Small: Story = {
  render: (args) => <Controlled {...args} />,
  args: { label: "Small", placeholder: "Small textarea", size: "sm", id: "small", value: "" },
};

export const Large: Story = {
  render: (args) => <Controlled {...args} />,
  args: { label: "Large", placeholder: "Large textarea", size: "lg", id: "large", value: "" },
};

export const Disabled: Story = {
  render: (args) => <Controlled {...args} />,
  args: { label: "Disabled", placeholder: "Cannot edit", size: "md", disabled: true, id: "disabled", value: "Read-only content here" },
};

export const WithMaxChars: Story = {
  render: (args) => <Controlled {...args} />,
  args: { label: "Tweet", placeholder: "What's on your mind?", size: "md", id: "tweet", maxChars: 280, value: "" },
};

export const WithEraseAndMaxChars: Story = {
  render: (args) => <Controlled {...args} />,
  args: {
    label: "Message",
    placeholder: "Type a message…",
    size: "md",
    id: "message",
    maxChars: 200,
    value: "This text can be erased and has a character limit.",
  },
};
