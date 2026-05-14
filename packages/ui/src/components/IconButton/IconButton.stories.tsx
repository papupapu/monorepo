import type { Meta, StoryObj } from "@storybook/react";
import { Circle } from "../Icon/icons/Circle";
import { IconButton } from "./IconButton";

const meta: Meta<typeof IconButton> = {
  title: "Components/IconButton",
  component: IconButton,
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: ["primary", "secondary", "danger", "ghost"],
    },
    size: {
      control: "select",
      options: ["sm", "md", "lg"],
    },
    disabled: {
      control: "boolean",
    },
    icon: { control: false },
  },
};

export default meta;
type Story = StoryObj<typeof IconButton>;

export const Primary: Story = {
  args: { variant: "primary", size: "md", icon: Circle, "aria-label": "Action" },
};

export const Secondary: Story = {
  args: { variant: "secondary", size: "md", icon: Circle, "aria-label": "Action" },
};

export const Danger: Story = {
  args: { variant: "danger", size: "md", icon: Circle, "aria-label": "Action" },
};

export const Ghost: Story = {
  args: { variant: "ghost", size: "md", icon: Circle, "aria-label": "Action" },
};

export const Small: Story = {
  args: { variant: "primary", size: "sm", icon: Circle, "aria-label": "Action" },
};

export const Large: Story = {
  args: { variant: "primary", size: "lg", icon: Circle, "aria-label": "Action" },
};

export const Disabled: Story = {
  args: { variant: "primary", size: "md", icon: Circle, "aria-label": "Action", disabled: true },
};
