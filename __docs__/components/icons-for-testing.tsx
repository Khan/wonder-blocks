/* eslint-disable @khanacademy/wonder-blocks/no-hardcoded-color -- WB logo colors; these are theme-invariant and must not be replaced with semantic tokens */
import * as React from "react";

export const singleColoredIcon = (
    <svg
        viewBox="0 0 256 256"
        fill="currentColor"
        xmlns="http://www.w3.org/2000/svg"
    >
        <title>Crown</title>
        <path d="M256 77.7348C256 69.003 244.93 65.24 239.609 72.1631L193.306 132.406C189.414 137.467 181.665 137.085 178.293 131.663L135.762 63.3127C132.186 57.5624 123.814 57.5625 120.238 63.3127L77.7083 131.663C74.3356 137.085 66.5871 137.467 62.6964 132.406L16.3919 72.1626C11.0705 65.2396 0 69.0026 0 77.7344V178.837C0 188.936 8.18688 197.122 18.2857 197.122H237.714C247.813 197.122 256 188.936 256 178.837V77.7348Z" />
    </svg>
);

export const multiColoredIcon = (
    <svg viewBox="0 0 256 256" fill="none" xmlns="http://www.w3.org/2000/svg">
        <title>Wonder Blocks logo</title>
        <path d="M8 0H128V128H0V8C0 3.58172 3.58172 0 8 0Z" fill="#28A9FF" />
        <path
            d="M128 0H248C252.418 0 256 3.58172 256 8V128H128V0Z"
            fill="#FCC539"
        />
        <path
            d="M0 128H51A77 77 0 0 0 205 128H256V248C256 252.418 252.418 256 248 256H8C3.58172 256 0 252.418 0 248V128Z"
            fill="#5753FA"
        />
        <circle cx="64" cy="64" r="27" fill="#5753FA" />
        <circle cx="192" cy="64" r="27" fill="#5753FA" />
    </svg>
);
