import type { Meta, StoryObj } from "@storybook/react";

import { Circle } from "../Icon/icons/Circle";

import { Button } from "./Button";

const meta: Meta<typeof Button> = {
  title: "Components/Button",
  component: Button,
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: ["primary", "secondary", "danger", "ghost"],
    },
    size: {
      control: "select",
      options: ["xs", "sm", "md", "lg"],
    },
    disabled: {
      control: "boolean",
    },
    loading: {
      control: "boolean",
    },
    iconLeft: { control: false },
    iconRight: { control: false },
  },
};

export default meta;
type Story = StoryObj<typeof Button>;

export const Primary: Story = {
  args: { variant: "primary", size: "md", children: "Primary Button", disabled: false },
};

export const Secondary: Story = {
  args: { variant: "secondary", size: "md", children: "Secondary Button", disabled: false },
};

export const Danger: Story = {
  args: { variant: "danger", size: "md", children: "Danger Button", disabled: false },
};

export const Ghost: Story = {
  args: { variant: "ghost", size: "md", children: "Ghost Button", disabled: false },
};

export const ExtraSmall: Story = {
  args: { variant: "primary", size: "xs", children: "Extra Small", disabled: false },
};

export const Small: Story = {
  args: { variant: "primary", size: "sm", children: "Small", disabled: false },
};

export const Large: Story = {
  args: { variant: "primary", size: "lg", children: "Large", disabled: false },
};

export const WithIconLeft: Story = {
  args: { variant: "primary", size: "md", children: "Icon Left", iconLeft: Circle },
};

export const WithIconRight: Story = {
  args: { variant: "primary", size: "md", children: "Icon Right", iconRight: Circle },
};

export const WithBothIcons: Story = {
  args: { variant: "primary", size: "md", children: "Both Icons", iconLeft: Circle, iconRight: Circle },
};

export const Loading: Story = {
  args: { variant: "primary", size: "md", children: "Loading Button", loading: true },
};

export const LoadingSecondary: Story = {
  args: { variant: "secondary", size: "md", children: "Loading Button", loading: true },
};
