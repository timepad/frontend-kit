import type { CSSProperties } from "react";
import type { Meta, StoryObj } from "@storybook/react";

import { Cell } from "./Cell";
import { CellLabelTag, ICellProps } from "./cell.types";
import { Avatar } from "../Avatar";
import { Counter } from "../Counter";
import { IconButton } from "../IconButton";
import { Typography } from "../Typography";
import {
  IconChevronRight16Outline,
  IconChevronRight24Outline,
  IconHeart24Outline,
} from "../../assets/icons";

const fillColorOptions = [
  "transparent",
  "var(--fk-bg-primary)",
  "var(--fk-bg-secondary)",
  "var(--fk-light-purple)",
  "var(--fk-normal-purple)",
] as const;

const resolveCellBackground = (backgroundColor?: string) =>
  backgroundColor === "transparent" || backgroundColor == null
    ? undefined
    : backgroundColor;

type CellStoryArgs = ICellProps & {
  tag?: CellLabelTag;
};

const cellLabelTags: CellLabelTag[] = [
  "P3 REGULAR",
  "P4 REGULAR",
  "P3 SEMIBOLD",
];

const meta = {
  title: "Components/Cell",
  component: Cell,
  parameters: {
    layout: "padded",
    docs: {
      codePanel: true,
    },
  },
  tags: ["autodocs"],
  decorators: [
    (Story) => (
      <div style={{ width: 480 }}>
        <Story />
      </div>
    ),
  ],
  argTypes: {
    horizontalPadding: {
      control: "select",
      options: [0, 8, 12, 16],
    },
    verticalPadding: {
      control: "select",
      options: [0, 4, 10],
    },
    align: {
      control: "inline-radio",
      options: ["center", "top"],
    },
    backgroundColor: {
      name: "Цвет заливки",
      control: "select",
      options: [...fillColorOptions],
    },
    withSeparator: {
      name: "Сепаратор",
      control: "boolean",
      table: { disable: true },
    },
    withHover: {
      name: "Hover",
      control: "boolean",
    },
    tag: {
      name: "Label",
      control: "select",
      options: cellLabelTags,
      table: { disable: true },
    },
  },
  args: {
    align: "center",
    horizontalPadding: 0,
    verticalPadding: 0,
    backgroundColor: "var(--fk-bg-primary)",
    withHover: false,
  },
} satisfies Meta<CellStoryArgs>;

export default meta;
type Story = StoryObj<typeof meta>;

const leftIconBgStyle: CSSProperties = {
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  width: 48,
  height: 48,
  borderRadius: "var(--fk-radius-8)",
  background: "var(--fk-bg-secondary)",
};

const longCaption =
  "Описание в три строки максимум, а остально будет обрезаться троеточием барабарабарабара береберебере барабарабарабара береберебере барабарабарабара береберебере места ещё много очень, очень много места";
const listCaption = "Описание в три строки максимум";

const listCellProps: ICellProps = {
  backgroundColor: "var(--fk-bg-primary)",
};

const labelArgType = {
  name: "Label",
  control: "select",
  options: cellLabelTags,
  table: { disable: false },
} as const;

const cellStoryProps = ({
  align,
  horizontalPadding,
  verticalPadding,
  backgroundColor,
  withSeparator,
  withHover
}: ICellProps): ICellProps => ({
  align,
  horizontalPadding,
  verticalPadding,
  backgroundColor: resolveCellBackground(backgroundColor),
  withSeparator,
  withHover,
});

export const Default: Story = {
  args: {
    withSeparator: false,
  },
  argTypes: {
    withSeparator: {
      table: { disable: false },
    },
  },
  render: (args) => {
    const { withSeparator = false, ...cellArgs } = args as CellStoryArgs;

    return (
      <Cell {...cellStoryProps({ ...cellArgs, withSeparator })}>
        <Cell.Left>
          <span style={leftIconBgStyle}>
            <IconHeart24Outline />
          </span>
        </Cell.Left>
        <Cell.Content>
          <Cell.Content.Text>
            <Cell.Content.Text.Label>
              Заголовок в три строки максимум, остальное обрезается тремя
              точками в конце. Заголовок в три строки максимум, остальное
              обрезается тремя точками в конце
            </Cell.Content.Text.Label>
            <Cell.Content.Text.Caption>{longCaption}</Cell.Content.Text.Caption>
          </Cell.Content.Text>
          <Cell.Content.Right>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                cursor: "pointer",
              }}
              onClick={() => alert("клик")}
            >
              <Typography.Paragraph tag="P4 REGULAR">Data</Typography.Paragraph>
              <IconChevronRight16Outline aria-hidden="true" />
            </div>
          </Cell.Content.Right>
        </Cell.Content>
      </Cell>
    );
  },
};

export const TextOnly: Story = {
  args: {
    withSeparator: false,
    tag: "P4 REGULAR",
  },
  argTypes: {
    align: { table: { disable: true } },
    withSeparator: {
      table: { disable: false },
    },
    tag: labelArgType,
  },
  render: (args) => {
    const {
      withSeparator = false,
      tag = "P4 REGULAR",
      ...cellArgs
    } = args as CellStoryArgs;

    return (
      <Cell {...cellStoryProps({ ...cellArgs, withSeparator })}>
        <Cell.Content>
          <Cell.Content.Text>
            <Cell.Content.Text.Label tag={tag}>
              Заголовок Text
            </Cell.Content.Text.Label>
          </Cell.Content.Text>
        </Cell.Content>
      </Cell>
    );
  },
};

export const CaptionAboveText: Story = {
  args: {
    withSeparator: false,
    tag: "P3 REGULAR",
  },
  argTypes: {
    align: { table: { disable: true } },
    withSeparator: {
      table: { disable: false },
    },
    tag: labelArgType,
  },
  render: (args) => {
    const {
      withSeparator = false,
      tag = "P3 REGULAR",
      ...cellArgs
    } = args as CellStoryArgs;

    return (
      <Cell {...cellStoryProps({ ...cellArgs, align: "top", withSeparator })}>
        <Cell.Content>
          <Cell.Content.Text>
            <Cell.Content.Text.Caption>
              Описание сверху
            </Cell.Content.Text.Caption>
            <Cell.Content.Text.Label tag={tag}>
              Заголовок снизу
            </Cell.Content.Text.Label>
          </Cell.Content.Text>
        </Cell.Content>
      </Cell>
    );
  },
};

export const TextAboveCaption: Story = {
  args: {
    horizontalPadding: 0,
    withSeparator: true,
    tag: "P3 REGULAR",
  },
  argTypes: {
    align: { table: { disable: true } },
    withSeparator: {
      table: { disable: false },
    },
    tag: labelArgType,
  },
  render: (args) => {
    const {
      withSeparator = false,
      tag = "P3 REGULAR",
      ...cellArgs
    } = args as CellStoryArgs;

    return (
      <Cell
        {...cellStoryProps({
          ...cellArgs,
          horizontalPadding: 0,
          withSeparator,
        })}
      >
        <Cell.Content>
          <Cell.Content.Text>
            <Cell.Content.Text.Label tag={tag}>
              Только текстовый блок
            </Cell.Content.Text.Label>
            <Cell.Content.Text.Caption>
              Левый и правый слоты опциональны
            </Cell.Content.Text.Caption>
          </Cell.Content.Text>
        </Cell.Content>
      </Cell>
    );
  },
};

export const WithAvatar: Story = {
  args: {
    withSeparator: true,
    tag: "P3 REGULAR",
  },
  argTypes: {
    align: { table: { disable: true } },
    withSeparator: {
      table: { disable: false },
    },
    tag: labelArgType,
  },
  render: (args) => {
    const {
      withSeparator = false,
      tag = "P3 REGULAR",
      ...cellArgs
    } = args as CellStoryArgs;

    return (
      <Cell {...cellStoryProps({ ...cellArgs, withSeparator })}>
        <Cell.Left>
          <Avatar text="Алексей Ветров" size={40} />
        </Cell.Left>
        <Cell.Content>
          <Cell.Content.Text>
            <Cell.Content.Text.Label tag={tag}>
              Алексей Ветров
            </Cell.Content.Text.Label>
            <Cell.Content.Text.Caption>Онлайн</Cell.Content.Text.Caption>
          </Cell.Content.Text>
          <Cell.Content.Right>
            <IconChevronRight16Outline aria-hidden="true" />
          </Cell.Content.Right>
        </Cell.Content>
      </Cell>
    );
  },
};

export const WithHover: Story = {
  args: {
    withHover: true,
    withSeparator: false,
    tag: "P3 REGULAR",
  },
  argTypes: {
    align: { table: { disable: true } },
    withSeparator: {
      table: { disable: false },
    },
    tag: labelArgType,
  },
  render: (args) => {
    const {
      withSeparator = false,
      tag = "P3 REGULAR",
      ...cellArgs
    } = args as CellStoryArgs;

    return (
      <Cell {...cellStoryProps({ ...cellArgs, withSeparator })}>
        <Cell.Left>
          <Avatar text="Алексей Ветров" size={40} />
        </Cell.Left>
        <Cell.Content>
          <Cell.Content.Text>
            <Cell.Content.Text.Label tag={tag}>
              Алексей Ветров
            </Cell.Content.Text.Label>
            <Cell.Content.Text.Caption>
              Наведите курсор на ячейку
            </Cell.Content.Text.Caption>
          </Cell.Content.Text>
          <Cell.Content.Right>
            <IconChevronRight16Outline aria-hidden="true" />
          </Cell.Content.Right>
        </Cell.Content>
      </Cell>
    );
  },
};

export const List: Story = {
  parameters: {
    controls: { disable: true },
  },
  render: () => (
    <div>
      <Cell {...listCellProps} withHover withSeparator>
        <Cell.Left>
          <span style={leftIconBgStyle}>
            <IconHeart24Outline />
          </span>
        </Cell.Left>
        <Cell.Content>
          <Cell.Content.Text>
            <Cell.Content.Text.Label>Заголовок</Cell.Content.Text.Label>
            <Cell.Content.Text.Caption>{listCaption}</Cell.Content.Text.Caption>
          </Cell.Content.Text>
          <Cell.Content.Right>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                color: "var(--fk-icon-tertiary)",
              }}
            >
              <Counter size="m" value={100} />
              <IconChevronRight24Outline
                style={{ cursor: "pointer" }}
                onClick={() => alert("клик")}
              />
            </div>
          </Cell.Content.Right>
        </Cell.Content>
      </Cell>

      <Cell {...listCellProps} withHover withSeparator>
        <Cell.Left>
          <span style={leftIconBgStyle}>
            <IconHeart24Outline />
          </span>
        </Cell.Left>
        <Cell.Content>
          <Cell.Content.Text>
            <Cell.Content.Text.Label>Заголовок</Cell.Content.Text.Label>
            <Cell.Content.Text.Caption>{listCaption}</Cell.Content.Text.Caption>
          </Cell.Content.Text>
          <Cell.Content.Right>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                columnGap: "12px",
              }}
            >
              <IconButton
                size="s"
                variant="secondary"
                icon={<IconHeart24Outline />}
                ariaLabel="Добавить в избранное"
              />
              <IconButton
                size="s"
                variant="secondary"
                icon={<IconHeart24Outline />}
                ariaLabel="Добавить в избранное"
              />
            </div>
          </Cell.Content.Right>
        </Cell.Content>
      </Cell>

      <Cell {...listCellProps} withHover withSeparator>
        <Cell.Left>
          <span style={leftIconBgStyle}>
            <IconHeart24Outline />
          </span>
        </Cell.Left>
        <Cell.Content>
          <Cell.Content.Text>
            <Cell.Content.Text.Label>Заголовок</Cell.Content.Text.Label>
            <Cell.Content.Text.Caption>{listCaption}</Cell.Content.Text.Caption>
          </Cell.Content.Text>
          <Cell.Content.Right>
            <IconButton
              size="s"
              variant="secondary"
              icon={<IconHeart24Outline />}
              ariaLabel="Добавить в избранное"
            />
          </Cell.Content.Right>
        </Cell.Content>
      </Cell>

      <Cell {...listCellProps} withHover>
        <Cell.Left>
          <span style={leftIconBgStyle}>
            <IconHeart24Outline />
          </span>
        </Cell.Left>
        <Cell.Content>
          <Cell.Content.Text>
            <Cell.Content.Text.Label>Заголовок</Cell.Content.Text.Label>
            <Cell.Content.Text.Caption>{listCaption}</Cell.Content.Text.Caption>
          </Cell.Content.Text>
          <Cell.Content.Right>
            <Typography.Paragraph
              style={{ color: "var(--fk-text-secondary)" }}
              tag="P4 REGULAR"
            >
              Data
            </Typography.Paragraph>
          </Cell.Content.Right>
        </Cell.Content>
      </Cell>
    </div>
  ),
};
