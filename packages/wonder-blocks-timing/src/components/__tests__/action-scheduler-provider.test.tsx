import * as React from "react";
import {render} from "@testing-library/react";

import ActionSchedulerProvider from "../action-scheduler-provider";
import ActionScheduler from "../../util/action-scheduler";

rs.mock("../../util/action-scheduler");

describe("ActionSchedulerProvider", () => {
    beforeEach(() => {
        // Mocked class methods are shared by every instance, so clear the
        // calls made by earlier tests (including their unmount at cleanup).
        rs.clearAllMocks();
    });

    it("should render children with action scheduler instance", () => {
        // Arrange
        const childrenMock = rs.fn().mockReturnValueOnce(null);

        // Act
        render(
            <ActionSchedulerProvider>{childrenMock}</ActionSchedulerProvider>,
        );

        // Assert
        expect(childrenMock).toHaveBeenCalledWith(expect.any(ActionScheduler));
    });

    it("should call disable on the action scheduler at unmount", () => {
        // Arrange
        const childrenMock = rs.fn().mockReturnValueOnce(null);
        const {unmount} = render(
            <ActionSchedulerProvider>{childrenMock}</ActionSchedulerProvider>,
        );

        // Act
        unmount();

        // Assert
        expect(childrenMock.mock.calls[0][0].disable).toHaveBeenCalledTimes(1);
    });
});
