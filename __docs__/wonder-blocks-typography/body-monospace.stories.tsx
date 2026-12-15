import * as React from "react";
import {Meta, StoryObj} from "@storybook/react-vite";
import packageConfig from "../../packages/wonder-blocks-typography/package.json";

import ComponentInfo from "../components/component-info";
import TypographyArgTypes from "./typography.argtypes";

import {BodyMonospace} from "@khanacademy/wonder-blocks-typography";

export default {
    title: "Packages / Typography / BodyMonospace",
    component: BodyMonospace,
    parameters: {
        chromatic: {
            // Disabling because all typography components are covered together
            // in the Typography stories
            disableSnapshot: true,
        },
        docs: {
            subtitle: (
                <ComponentInfo
                    name={packageConfig.name}
                    version={packageConfig.version}
                />
            ),
        },
    },
    argTypes: TypographyArgTypes,
} as Meta<typeof BodyMonospace>;

type StoryComponentType = StoryObj<typeof BodyMonospace>;

export const Default: StoryComponentType = {
    args: {
        children: "BodyMonospace",
    },
};
