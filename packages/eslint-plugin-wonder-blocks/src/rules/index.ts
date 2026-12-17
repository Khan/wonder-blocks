import {TSESLint} from "@typescript-eslint/utils";

import noCustomTabRole from "./no-custom-tab-role";
import noDeprecatedWbApi from "./no-deprecated-wb-api";
import noDeprecatedWbToken from "./no-deprecated-wb-token";
import noExcessiveBodyTextChildren from "./no-excessive-bodytext-children";
import noHardcodedColor from "./no-hardcoded-color";
import noHeadingInAccordionHeader from "./no-heading-in-accordion-header";
import noInvalidBodyTextChildren from "./no-invalid-bodytext-children";
import noInvalidBodyTextParent from "./no-invalid-bodytext-parent";
import noInvalidTokenModifications from "./no-invalid-token-modifications";
import noRawButton from "./no-raw-button";
import noRawCheckboxInput from "./no-raw-checkbox-input";
import noRawHeading from "./no-raw-heading";
import noRawLink from "./no-raw-link";
import noRawParagraph from "./no-raw-paragraph";
import noRawRadioInput from "./no-raw-radio-input";
import noRawSearchInput from "./no-raw-search-input";
import noRawSelect from "./no-raw-select";
import noRawSwitch from "./no-raw-switch";
import noRawTextInput from "./no-raw-text-input";
import noRawTextarea from "./no-raw-textarea";
import preferSemanticColorOverGraphicsPalette from "./prefer-semantic-color-over-graphics-palette";
import requireLogicalPropertiesForRtl from "./require-logical-properties-for-rtl";

const rules: Record<string, TSESLint.RuleModule<string, readonly unknown[]>> = {
    "no-custom-tab-role": noCustomTabRole,
    "no-deprecated-wb-api": noDeprecatedWbApi,
    "no-deprecated-wb-token": noDeprecatedWbToken,
    "no-excessive-bodytext-children": noExcessiveBodyTextChildren,
    "no-hardcoded-color": noHardcodedColor,
    "no-heading-in-accordion-header": noHeadingInAccordionHeader,
    "no-invalid-bodytext-children": noInvalidBodyTextChildren,
    "no-invalid-bodytext-parent": noInvalidBodyTextParent,
    "no-invalid-token-modifications": noInvalidTokenModifications,
    "no-raw-button": noRawButton,
    "no-raw-checkbox-input": noRawCheckboxInput,
    "no-raw-heading": noRawHeading,
    "no-raw-link": noRawLink,
    "no-raw-paragraph": noRawParagraph,
    "no-raw-radio-input": noRawRadioInput,
    "no-raw-search-input": noRawSearchInput,
    "no-raw-select": noRawSelect,
    "no-raw-switch": noRawSwitch,
    "no-raw-text-input": noRawTextInput,
    "no-raw-textarea": noRawTextarea,
    "prefer-semantic-color-over-graphics-palette":
        preferSemanticColorOverGraphicsPalette,
    "require-logical-properties-for-rtl": requireLogicalPropertiesForRtl,
};

export {rules};
