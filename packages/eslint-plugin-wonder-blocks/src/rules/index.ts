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
import noRawLink from "./no-raw-link";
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
    "no-raw-link": noRawLink,
    "prefer-semantic-color-over-graphics-palette":
        preferSemanticColorOverGraphicsPalette,
    "require-logical-properties-for-rtl": requireLogicalPropertiesForRtl,
};

export {rules};
