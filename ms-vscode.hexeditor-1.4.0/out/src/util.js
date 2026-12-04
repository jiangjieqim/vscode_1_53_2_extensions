"use strict";
// Copyright (c) Microsoft Corporation.
// Licensed under the MIT license.
Object.defineProperty(exports, "__esModule", { value: true });
exports.openOffsetInput = exports.getNonce = void 0;
const vscode_1 = require("vscode");
function getNonce() {
    let text = "";
    const possible = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
    for (let i = 0; i < 32; i++) {
        text += possible.charAt(Math.floor(Math.random() * possible.length));
    }
    return text;
}
exports.getNonce = getNonce;
/**
 * @description Opens the input box so the user can input which offset they want to go to
 */
async function openOffsetInput() {
    return vscode_1.window.showInputBox({
        placeHolder: "Enter offset to go to",
        validateInput: text => {
            return text.length > 8 || new RegExp("^[a-fA-F0-9]+$").test(text) ? null : "Invalid offset string";
        }
    });
}
exports.openOffsetInput = openOffsetInput;
//# sourceMappingURL=util.js.map