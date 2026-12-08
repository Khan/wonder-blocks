import * as React from "react";
import {render, screen} from "@testing-library/react";
import * as WBCore from "@khanacademy/wonder-blocks-core";
import {makeTestHarness} from "@khanacademy/wonder-blocks-testing-core";

import {useId} from "react";
import * as RenderState from "../render-state";

rs.mock("@khanacademy/wonder-stuff-core", () => {
    const actualCore = rs.requireActual<Record<string, any>>(
        "@khanacademy/wonder-stuff-core",
    );
    return {
        ...actualCore,
        RenderStateRoot: (props: any) => (
            <actualCore.RenderStateRoot {...props} />
        ),
    };
});

describe("SSR.adapter", () => {
    it("should render the RenderStateRoot with throwIfNested set to false", () => {
        // Arrange
        const children = <div>CHILDREN!</div>;
        const renderStateRootSpy = rs.spyOn(WBCore, "RenderStateRoot");

        // Act
        render(RenderState.adapter(children, true));

        // Assert
        expect(renderStateRootSpy).toHaveBeenCalledWith(
            {
                children,
                throwIfNested: false,
            },
            {},
        );
    });

    it("should render the children correctly", () => {
        // Arrange
        const children = <div>CHILDREN!</div>;

        // Act
        render(RenderState.adapter(children, true));

        // Assert
        expect(screen.getByText("CHILDREN!")).toBeInTheDocument();
    });

    it("should enable harnessing of components that require RenderStateRoot", () => {
        // Arrange
        const ComponentNeedsSsr = (props: any) => {
            const id = useId();
            return <div>{id}-my-id</div>;
        };
        const testHarness = makeTestHarness(
            {
                renderState: RenderState.adapter,
            },
            {
                renderState: true,
            },
        );
        const Harnessed = testHarness(ComponentNeedsSsr);

        // Act
        const underTest = () => render(<Harnessed />);

        // Assert
        expect(underTest).not.toThrow();
    });

    it.each`
        config
        ${false}
        ${"string"}
        ${{thisConfig: "isNotValid"}}
    `("should throw on bad configuration ($config)", ({config}) => {
        // Arrange
        const children = <div>CHILDREN!</div>;

        // Act
        const underTest = () =>
            // @ts-expect-error: testing invalid configs
            render(RenderState.adapter(children, config));

        // Assert
        expect(underTest).toThrowErrorMatchingSnapshot();
    });
});
