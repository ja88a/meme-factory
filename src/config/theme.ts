import {createSystem, defaultConfig, defineConfig, mergeConfigs, SystemConfig} from "@chakra-ui/react"

const theme = defineConfig({
        globalCss: {
            "html, body, #root": {
                width: "full",
                height: "full",
                margin: 0,
                padding: 0,
            },
        },
        theme: {
            recipes: {
                Button: {
                    base: {
                        borderRadius: "full",
                        // bg: "green",
                        color: "white",
                        textTransform: "uppercase",
                        backgroundColor: "green",
                    },
                    variants: {
                        variant: {
                            custom: {
                                borderRadius: "full",
                                // bg: "blue",
                                color: "white",
                                textTransform: "uppercase",
                                backgroundColor: "blue",
                            },
                        },
                    },
                },
            },
        }
    } as SystemConfig
);

// Extends default theme
const config = mergeConfigs(defaultConfig, theme);
const system = createSystem(config);

export default system;