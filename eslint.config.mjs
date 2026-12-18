import { defineConfig, globalIgnores } from "eslint/config";
import tseslint from "typescript-eslint";
import angular from "angular-eslint";

export default defineConfig([globalIgnores(["projects/**/*"]), {
    files: ["**/*.ts"],

    extends: [angular.configs.tsRecommended],
    processor: angular.processInlineTemplates,

    languageOptions: {
        parser: tseslint.parser,
        parserOptions: {
            // Type information is required for @typescript-eslint/no-deprecated.
            projectService: true,
            tsconfigRootDir: import.meta.dirname,
        },
    },

    plugins: {
        "@typescript-eslint": tseslint.plugin,
    },

    rules: {
        "@typescript-eslint/no-deprecated": "error",

        // The v22 migration pinned existing components to ChangeDetectionStrategy.Eager
        // to keep pre-v22 behavior. Remove this once they move to OnPush.
        "@angular-eslint/prefer-on-push-component-change-detection": "off",

        "@angular-eslint/component-selector": ["error", {
            prefix: "app",
            style: "kebab-case",
            type: "element",
        }],

        "@angular-eslint/directive-selector": ["error", {
            prefix: "app",
            style: "camelCase",
            type: "attribute",
        }],
    },
}, {
    files: ["**/*.html"],
    extends: [angular.configs.templateRecommended],
    rules: {},
}]);
