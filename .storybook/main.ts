import remarkGfm from "remark-gfm";
import type {StorybookConfig} from "@storybook/react-vite";

const config: StorybookConfig = {
    stories: [
        "../__docs__/**/*.@(mdx|stories.@(ts|tsx))",
        "../__docs__/**/*.mdx",
    ],
    addons: [
        "@storybook/addon-a11y",
        "storybook-addon-pseudo-states",
        "@storybook/addon-vitest",
        {
            name: "@storybook/addon-docs",
            options: {
                mdxPluginOptions: {
                    mdxCompileOptions: {
                        remarkPlugins: [remarkGfm],
                    },
                },
            },
        },
        "storybook-addon-tag-badges",
        {
            name: "@storybook/addon-mcp",
            options: {
                toolsets: {
                    dev: true,
                    docs: true,
                },
            },
        },
    ],
    features: {
        componentsManifest: true,
    },
    staticDirs: ["../static"],
    core: {
        builder: "@storybook/builder-vite",
        disableTelemetry: true,
    },
    framework: "@storybook/react-vite",
    async viteFinal(config) {
        // Merge custom configuration into the default config
        const {mergeConfig} = await import("vite");

        return mergeConfig(config, {
            // Prevent Vite from inlining phosphor-icons
            build: {
                assetsInlineLimit: 0,
                // Vite 8 minifies CSS with Lightning CSS by default, which
                // rewrites values (e.g. `#FFFFFF` -> `#fff`,
                // `rgba(33,36,44,.16)` -> `#21242c29`). The token docs
                // display the CSS variable values as authored, and the
                // rounded alpha values cause visual diffs, so keep using
                // esbuild for CSS minification.
                cssMinify: "esbuild",
            },
        });
    },
    typescript: {
        reactDocgen: 'react-docgen-typescript',
        reactDocgenTypescriptOptions: {
            // Ignore props that have the @ignore tag in the docs
            propFilter: (prop) => prop.tags?.ignore === undefined,
        },
    },
};

export default config;
