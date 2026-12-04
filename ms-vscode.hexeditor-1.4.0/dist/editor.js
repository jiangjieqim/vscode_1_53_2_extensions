/******/ (function(modules) { // webpackBootstrap
/******/ 	// The module cache
/******/ 	var installedModules = {};
/******/
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/
/******/ 		// Check if module is in cache
/******/ 		if(installedModules[moduleId]) {
/******/ 			return installedModules[moduleId].exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = installedModules[moduleId] = {
/******/ 			i: moduleId,
/******/ 			l: false,
/******/ 			exports: {}
/******/ 		};
/******/
/******/ 		// Execute the module function
/******/ 		modules[moduleId].call(module.exports, module, module.exports, __webpack_require__);
/******/
/******/ 		// Flag the module as loaded
/******/ 		module.l = true;
/******/
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/
/******/
/******/ 	// expose the modules object (__webpack_modules__)
/******/ 	__webpack_require__.m = modules;
/******/
/******/ 	// expose the module cache
/******/ 	__webpack_require__.c = installedModules;
/******/
/******/ 	// define getter function for harmony exports
/******/ 	__webpack_require__.d = function(exports, name, getter) {
/******/ 		if(!__webpack_require__.o(exports, name)) {
/******/ 			Object.defineProperty(exports, name, { enumerable: true, get: getter });
/******/ 		}
/******/ 	};
/******/
/******/ 	// define __esModule on exports
/******/ 	__webpack_require__.r = function(exports) {
/******/ 		if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 			Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 		}
/******/ 		Object.defineProperty(exports, '__esModule', { value: true });
/******/ 	};
/******/
/******/ 	// create a fake namespace object
/******/ 	// mode & 1: value is a module id, require it
/******/ 	// mode & 2: merge all properties of value into the ns
/******/ 	// mode & 4: return value when already ns object
/******/ 	// mode & 8|1: behave like require
/******/ 	__webpack_require__.t = function(value, mode) {
/******/ 		if(mode & 1) value = __webpack_require__(value);
/******/ 		if(mode & 8) return value;
/******/ 		if((mode & 4) && typeof value === 'object' && value && value.__esModule) return value;
/******/ 		var ns = Object.create(null);
/******/ 		__webpack_require__.r(ns);
/******/ 		Object.defineProperty(ns, 'default', { enumerable: true, value: value });
/******/ 		if(mode & 2 && typeof value != 'string') for(var key in value) __webpack_require__.d(ns, key, function(key) { return value[key]; }.bind(null, key));
/******/ 		return ns;
/******/ 	};
/******/
/******/ 	// getDefaultExport function for compatibility with non-harmony modules
/******/ 	__webpack_require__.n = function(module) {
/******/ 		var getter = module && module.__esModule ?
/******/ 			function getDefault() { return module['default']; } :
/******/ 			function getModuleExports() { return module; };
/******/ 		__webpack_require__.d(getter, 'a', getter);
/******/ 		return getter;
/******/ 	};
/******/
/******/ 	// Object.prototype.hasOwnProperty.call
/******/ 	__webpack_require__.o = function(object, property) { return Object.prototype.hasOwnProperty.call(object, property); };
/******/
/******/ 	// __webpack_public_path__
/******/ 	__webpack_require__.p = "";
/******/
/******/
/******/ 	// Load entry module and return exports
/******/ 	return __webpack_require__(__webpack_require__.s = "./media/editor/hexEdit.ts");
/******/ })
/************************************************************************/
/******/ ({

/***/ "./media/editor/byteData.ts":
/*!**********************************!*\
  !*** ./media/editor/byteData.ts ***!
  \**********************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";

// Copyright (c) Microsoft Corporation.
// Licensed under the MIT license.
Object.defineProperty(exports, "__esModule", { value: true });
exports.ByteData = void 0;
class ByteData {
    /**
     * @description Creates a ByteData object which acts as the datalayer for a single hex value
     * @param uint8num The 8bit number from the file to be represented
     */
    constructor(uint8num) {
        this.decimal = uint8num;
        this.adjacentBytes = [];
    }
    /**
     * @description Adds a given ByteData object as adjancent to the current one (utilized for higher than 8bit calculations)
     * @param {ByteData} byte_obj The ByteData obvject to add to the array
     */
    addAdjacentByte(byte_obj) {
        this.adjacentBytes.push(byte_obj);
    }
    /**
     * @description Returns the hex representation of the ByteData object
     * @returns {string} The ByteData represented as a hex string
     */
    toHex() {
        return this.decimal.toString(16).toUpperCase();
    }
    /**
     * @description Returns the 8bit unsigned int representation of the ByteData object
     * @returns {number} The 8 bit unsigned int
     */
    to8bitUInt() {
        return this.decimal;
    }
    /**
     * @description Converts the byte data to a utf-8 character
     * @param {boolean} littleEndian Whether or not it's represented in little endian
     * @returns {string} The utf-8 character
     */
    toUTF8(littleEndian) {
        let uint8Data = [this.to8bitUInt()];
        for (let i = 0; i < 3 && i < this.adjacentBytes.length; i++) {
            uint8Data.push(this.adjacentBytes[i].to8bitUInt());
        }
        if (!littleEndian) {
            uint8Data = uint8Data.reverse();
        }
        const utf8 = new TextDecoder("utf-8").decode(new Uint8Array(uint8Data));
        // We iterate through the string and immediately reutrn the first character
        for (const char of utf8)
            return char;
        return utf8;
    }
}
exports.ByteData = ByteData;


/***/ }),

/***/ "./media/editor/chunkHandler.ts":
/*!**************************************!*\
  !*** ./media/editor/chunkHandler.ts ***!
  \**************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";

// Copyright (c) Microsoft Corporation.
// Licensed under the MIT license.
Object.defineProperty(exports, "__esModule", { value: true });
exports.ChunkHandler = void 0;
const hexEdit_1 = __webpack_require__(/*! ./hexEdit */ "./media/editor/hexEdit.ts");
const byteData_1 = __webpack_require__(/*! ./byteData */ "./media/editor/byteData.ts");
/**
 * @description A chunkhandler which holds the chunks and handles requesting new ones
 */
class ChunkHandler {
    /**
     * @description Constructs a chunk handler which handles chunks of size chunkSize
     * @param {number} chunkSize The size of the chunks which the chunkhandler holds
     */
    constructor(chunkSize) {
        this.chunks = new Set();
        this._chunkSize = chunkSize;
    }
    /**
     * @description Returns the size of a chunk in the chunk handler
     * @returns {number} the size of a chunk
     */
    get chunkSize() {
        return this._chunkSize;
    }
    /**
     * @description Whether or not a chunk holding the offset is being tracked by the chunkhandler
     * @param {number} offset The offset to check against
     * @returns {boolean} whether or not a chunk containing that offset is being tracked
     */
    hasChunk(offset) {
        const chunkStart = this.retrieveChunkStart(offset);
        return this.chunks.has(chunkStart);
    }
    /**
     * @description Sends a request to the extension for the packets which would make up the requested chunks
     * @param {number} chunkStart The start of the chunk which you're requesting
     */
    async requestMoreChunks(chunkStart) {
        // If the chunk start is above the document size we know it will not give us anything back so we don't do anything
        if (chunkStart >= hexEdit_1.virtualHexDocument.documentSize && chunkStart !== 0)
            return;
        // Requests the chunks from the extension
        try {
            const request = await hexEdit_1.messageHandler.postMessageWithResponse("packet", {
                initialOffset: chunkStart,
                numElements: this.chunkSize
            });
            this.processChunks(request.offset, request.data, request.edits, request.fileSize);
        }
        catch (err) {
            return;
        }
    }
    /**
     * @description Given an offset tells you which offset begins it chunks
     * @param {number} offset The offset which you want to know the chunk start of
     * @returns {number} The chunk start of the provided offset
     */
    retrieveChunkStart(offset) {
        return Math.floor(offset / this.chunkSize) * this.chunkSize;
    }
    /**
     * @description Called by the virtualDocument to ensure there is bufferSize chunks above and below the offset provided
     * @param {number} offset The offset given to check the buffer around
     * @param {BufferOptions} bufferOpts The options describing how many chunks above and below the given offset you want
     * @returns {Promise<{removed: number[]; requested: Promise<void[]>}>} A promise with an array of removed chunk starts and a promise which is awaiting the requested chunks
     */
    async ensureBuffer(offset, bufferOpts) {
        const chunksToRequest = new Set();
        const chunkStart = this.retrieveChunkStart(offset);
        // If it doesn't have even the starting chunk it means we must have scrolled far outside the viewport and will need to requet starting chunk
        // We can add this everytime since we compute a set difference later it will be removed
        chunksToRequest.add(chunkStart);
        // Get the offsets of the chunks that would make up the buffers
        for (let i = 1; i <= bufferOpts.topBufferSize; i++) {
            chunksToRequest.add(Math.max(0, chunkStart - (i * this.chunkSize)));
        }
        for (let i = 1; i <= bufferOpts.bottomBufferSize; i++) {
            chunksToRequest.add(chunkStart + (i * this.chunkSize));
        }
        // We don't request chunks we already have so we filter them out here
        const chunksToRequestArr = [...chunksToRequest].filter(x => !this.chunks.has(x));
        //If it's inside the buffer (which the chunksToRequest set holds) then we keep it, else it's deleted
        const chunksOutsideBuffer = [...this.chunks].filter(x => !chunksToRequest.has(x));
        // We stop tracking the old chunks and we request the new ones
        chunksOutsideBuffer.forEach(chunk => this.removeChunk(chunk));
        const requested = [];
        chunksToRequestArr.forEach(chunkOffset => requested.push(this.requestMoreChunks(chunkOffset)));
        const result = {
            removed: chunksOutsideBuffer,
            requested: Promise.all(requested)
        };
        return result;
    }
    /**
     * @description Handles the incoming chunks from the extension (this gets called by the message handler)
     * @param {number} offset The offset which was requestd
     * @param {Uint8Array} data The data which was returned back
     * @param {number} fileSize The size of the file, this is passed back from the exthost and helps to ensure the webview and exthost sizes are synced
     */
    processChunks(offset, data, edits, fileSize) {
        const packets = [];
        for (let i = 0; i < data.length; i++) {
            // If it's a chunk boundary we want to make sure we're tracking that chunk
            if ((i + offset) % this.chunkSize === 0) {
                this.addChunk(i + offset);
            }
            packets.push({
                offset: i + offset,
                data: new byteData_1.ByteData(data[i])
            });
            // At the very end we want the plus cell, so we add a dummy packet that is greater than the filesize
            if (i + offset + 1 === hexEdit_1.virtualHexDocument.documentSize) {
                packets.push({
                    offset: i + offset + 1,
                    data: new byteData_1.ByteData(0)
                });
            }
        }
        // If it's an empty file we just send over the dummy packet for the plus cell
        if (data.length === 0 && fileSize === 0) {
            packets.push({
                offset: 0,
                data: new byteData_1.ByteData(0)
            });
        }
        hexEdit_1.virtualHexDocument.render(packets);
        hexEdit_1.virtualHexDocument.redo(edits, fileSize);
    }
    /**
     * @description Adds a chunk with the given chunk offset to the handler
     * @param {number} offset The offset which holds the chunk start
     */
    addChunk(offset) {
        this.chunks.add(offset);
    }
    /**
     * @description Deletes a chunk with the given chunk offset to the handler
     * @param {number} offset The offset which holds the chunk start
     */
    removeChunk(offset) {
        this.chunks.delete(offset);
    }
    /**
     * @description Getter for all the chunks in the chunk handler
     * @returns {Set<numer>} the starting offsets of all the chunks being tracked
     */
    get allChunks() {
        return this.chunks;
    }
}
exports.ChunkHandler = ChunkHandler;


/***/ }),

/***/ "./media/editor/dataInspectorHandler.ts":
/*!**********************************************!*\
  !*** ./media/editor/dataInspectorHandler.ts ***!
  \**********************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";

// Copyright (c) Microsoft Corporation.
// Licensed under the MIT license.
Object.defineProperty(exports, "__esModule", { value: true });
exports.DataInspectorHandler = void 0;
const hexEdit_1 = __webpack_require__(/*! ./hexEdit */ "./media/editor/hexEdit.ts");
// Class responsible for notifying the data inspector view of the necessary editor information
class DataInspectorHandler {
    /**
     * @description Sends a message to the ext host -> data inspector view to notify the inspector to clear
     */
    static clearInspector() {
        hexEdit_1.messageHandler.postMessage("dataInspector", {
            method: "clear"
        });
    }
    /**
     * @description Sends the selected bytes to the inspector view to update it
     * @param byte_obj The bytedata object representing the selected bytes
     */
    static updateInspector(byte_obj) {
        hexEdit_1.messageHandler.postMessage("dataInspector", {
            method: "update",
            byteData: byte_obj,
        });
    }
}
exports.DataInspectorHandler = DataInspectorHandler;


/***/ }),

/***/ "./media/editor/editHandler.ts":
/*!*************************************!*\
  !*** ./media/editor/editHandler.ts ***!
  \*************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";

// Copyright (c) Microsoft Corporation.
// Licensed under the MIT license.
Object.defineProperty(exports, "__esModule", { value: true });
exports.EditHandler = void 0;
const util_1 = __webpack_require__(/*! ./util */ "./media/editor/util.ts");
const byteData_1 = __webpack_require__(/*! ./byteData */ "./media/editor/byteData.ts");
const hexEdit_1 = __webpack_require__(/*! ./hexEdit */ "./media/editor/hexEdit.ts");
const selectHandler_1 = __webpack_require__(/*! ./selectHandler */ "./media/editor/selectHandler.ts");
/**
 * @description Class responsible for handling edits within the virtual document
 */
class EditHandler {
    constructor() {
        this.pendingEdit = undefined;
    }
    /**
     * @description Handles when a user starts typing on a hex element
     * @param {HTMLSpanElement} element The element which the keypress was fired on
     * @param {string} keyPressed The key which was pressed
     */
    async editHex(element, keyPressed) {
        // If the user presses escape and there is a current edit then we just revert the cell as if no edit has happened
        if (keyPressed === "Escape" && this.pendingEdit && this.pendingEdit.previousValue) {
            element.innerText = this.pendingEdit.previousValue;
            element.classList.remove("editing");
            this.pendingEdit = undefined;
        }
        // If it's not a valid hex input or delete we ignore it
        const regex = new RegExp(/^[a-fA-F0-9]$/gm);
        if (keyPressed.match(regex) === null && keyPressed !== "Delete") {
            return;
        }
        const offset = util_1.getElementsOffset(element);
        if (!this.pendingEdit || this.pendingEdit.offset != offset) {
            this.pendingEdit = {
                offset: offset,
                previousValue: element.innerText === "+" ? undefined : element.innerText,
                newValue: "",
                element: element
            };
        }
        element.classList.add("editing");
        element.innerText = element.innerText.trimRight();
        // When the user hits delete
        if (keyPressed === "Delete") {
            element.innerText = "  ";
        }
        else {
            // This handles when the user presses the first character erasing the old value vs adding to the currently edited value
            element.innerText = element.innerText.length !== 1 || element.innerText === "+" ? `${keyPressed.toUpperCase()} ` : element.innerText + keyPressed.toUpperCase();
        }
        this.pendingEdit.newValue = element.innerText;
        if (element.innerText.trimRight().length == 2) {
            element.classList.remove("add-cell");
            // Not really an edit if nothing changed
            if (this.pendingEdit.newValue == this.pendingEdit.previousValue) {
                this.pendingEdit = undefined;
                return;
            }
            await this.sendEditToExtHost([this.pendingEdit]);
            this.updateAscii(element.innerText, offset);
            element.classList.add("edited");
            // Means the last cell of the document was filled in so we add another placeholder afterwards
            if (!this.pendingEdit.previousValue) {
                hexEdit_1.virtualHexDocument.createAddCell();
            }
            this.pendingEdit = undefined;
        }
    }
    /**
     * @description Handles when the user starts typing on an ascii element
     * @param {HTMLSpanElement} element The element which the keystroke was fired on
     * @param {string} keyPressed The key which was pressed
     */
    async editAscii(element, keyPressed) {
        // We don't want to do anything if the user presses a key such as home etc which will register as greater than 1 char
        if (keyPressed.length != 1)
            return;
        // No need to call it edited if it's the same value
        if (element.innerText === keyPressed)
            return;
        const offset = util_1.getElementsOffset(element);
        const hexElement = util_1.getElementsWithGivenOffset(offset)[0];
        // We store all pending edits as hex as ascii isn't always representative due to control characters
        this.pendingEdit = {
            offset: offset,
            previousValue: hexElement.innerText === "+" ? undefined : hexElement.innerText,
            newValue: keyPressed.charCodeAt(0).toString(16).toUpperCase(),
            element: element
        };
        element.classList.remove("add-cell");
        element.classList.add("editing");
        element.classList.add("edited");
        this.updateAscii(this.pendingEdit.newValue, offset);
        this.updateHex(keyPressed, offset);
        await this.sendEditToExtHost([this.pendingEdit]);
        // Means the last cell of the document was filled in so we add another placeholder afterwards
        if (!this.pendingEdit.previousValue) {
            hexEdit_1.virtualHexDocument.createAddCell();
        }
        this.pendingEdit = undefined;
    }
    /**
     * @description Given a hex value updates the respective ascii value
     * @param {string | undefined} hexValue The hex value to convert to ascii
     * @param {number} offset The offset of the ascii value to update
     */
    updateAscii(hexValue, offset) {
        // For now if it's undefined we will just ignore it, but this would be the delete case
        if (!hexValue)
            return;
        // The way the DOM is constructed the ascii element will always be the second one
        const ascii = util_1.getElementsWithGivenOffset(offset)[1];
        ascii.classList.remove("add-cell");
        util_1.updateAsciiValue(new byteData_1.ByteData(parseInt(hexValue, 16)), ascii);
        ascii.classList.add("edited");
    }
    /**
     * @description Given an ascii value updates the respective hex value
     * @param {string} asciiValue The ascii value to convert to hex
     * @param {number} offset The offset of the hex value to update
     */
    updateHex(asciiValue, offset) {
        // The way the DOM is constructed the hex element will always be the first one
        const hex = util_1.getElementsWithGivenOffset(offset)[0];
        hex.innerText = asciiValue.charCodeAt(0).toString(16).toUpperCase();
        hex.classList.remove("add-cell");
        hex.classList.add("edited");
    }
    /**
     * @description Completes the current edit, this is used if the user navigates off the cell and it wasn't done being edited
     */
    async completePendingEdits() {
        if (this.pendingEdit && this.pendingEdit.element && this.pendingEdit.newValue) {
            // We don't want to stop the edit if it is selected as that can mean the user will be making further edits
            if (this.pendingEdit.element.classList.contains("selected"))
                return;
            // Ensure the hex value has 2 characters, if not we add a 0 in front
            this.pendingEdit.newValue = "00" + this.pendingEdit.newValue.trimRight();
            this.pendingEdit.newValue = this.pendingEdit.newValue.slice(this.pendingEdit.newValue.length - 2);
            this.pendingEdit.element.classList.remove("editing");
            this.pendingEdit.element.innerText = this.pendingEdit.newValue;
            // No edit really happened so we don't want it to update the ext host
            if (this.pendingEdit.newValue === this.pendingEdit.previousValue) {
                return;
            }
            this.updateAscii(this.pendingEdit.newValue, this.pendingEdit.offset);
            this.pendingEdit.element.classList.add("edited");
            this.pendingEdit.element.classList.remove("add-cell");
            await this.sendEditToExtHost([this.pendingEdit]);
            if (!this.pendingEdit.previousValue) {
                hexEdit_1.virtualHexDocument.createAddCell();
            }
            this.pendingEdit = undefined;
        }
    }
    /**
     * @description Given a list of edits sends it to the exthost so that the ext host and webview are in sync
     * @param {DocumentEdit} edits The edits to send to the exthost
     */
    async sendEditToExtHost(edits) {
        const extHostMessage = [];
        for (const edit of edits) {
            // The ext host only accepts 8bit unsigned ints, so we must convert the edits back into that representation
            const oldValue = edit.previousValue ? parseInt(edit.previousValue, 16) : undefined;
            const newValue = edit.newValue ? parseInt(edit.newValue, 16) : undefined;
            const currentMessage = {
                offset: edit.offset,
                oldValue,
                newValue,
                sameOnDisk: false
            };
            extHostMessage.push(currentMessage);
        }
        try {
            const syncedFileSize = (await hexEdit_1.messageHandler.postMessageWithResponse("edit", extHostMessage)).fileSize;
            hexEdit_1.virtualHexDocument.updateDocumentSize(syncedFileSize);
        }
        catch (_a) {
            // Empty catch because we just don't do anything if for some reason the exthost doesn't respond with the new fileSize,
            // we just sync at the next available opportunity
            return;
        }
    }
    /**
     * @description Given a list of edits undoes them from the document
     * @param {EditMessage[]} edits The list of edits to undo
     */
    undo(edits) {
        // We want to process the highest offset first as we only support removing cells from the end of the document
        // So if we need to remove 3 cells we can't remove them in arbitrary order it needs to be outermost cell first
        if (edits.length > 1 && edits[0].offset < edits[edits.length - 1].offset) {
            edits = edits.reverse();
        }
        for (const edit of edits) {
            // This is the delete case
            if (edit.oldValue === undefined) {
                hexEdit_1.virtualHexDocument.focusElementWithGivenOffset(hexEdit_1.virtualHexDocument.documentSize);
                hexEdit_1.virtualHexDocument.removeLastCell();
                continue;
            }
            const elements = util_1.getElementsWithGivenOffset(edit.offset);
            // We're executing an undo and the elements aren't on the DOM so there's no point in doing anything
            if (elements.length != 2)
                return;
            if (edit.sameOnDisk) {
                elements[0].classList.remove("edited");
                elements[1].classList.remove("edited");
            }
            else {
                elements[0].classList.add("edited");
                elements[1].classList.add("edited");
            }
            elements[0].innerText = edit.oldValue.toString(16).toUpperCase();
            elements[0].innerText = elements[0].innerText.length == 2 ? elements[0].innerText : `0${elements[0].innerText}`;
            util_1.updateAsciiValue(new byteData_1.ByteData(edit.oldValue), elements[1]);
            hexEdit_1.virtualHexDocument.focusElementWithGivenOffset(edit.offset);
        }
    }
    /**
     * @description Given a list of edits reapplies them to the document
     * @param {EditMessage[]} edits The list of edits to redo
     */
    redo(edits) {
        for (const edit of edits) {
            if (edit.newValue === undefined)
                continue;
            const elements = util_1.getElementsWithGivenOffset(edit.offset);
            // We're executing an redo and the elements aren't on the DOM so there's no point in doing anything
            if (elements.length != 2)
                continue;
            elements[0].classList.remove("add-cell");
            elements[1].classList.remove("add-cell");
            if (edit.sameOnDisk) {
                elements[0].classList.remove("edited");
                elements[1].classList.remove("edited");
            }
            else {
                elements[0].classList.add("edited");
                elements[1].classList.add("edited");
            }
            elements[0].innerText = edit.newValue.toString(16).toUpperCase();
            elements[0].innerText = elements[0].innerText.length == 2 ? elements[0].innerText : `0${elements[0].innerText}`;
            util_1.updateAsciiValue(new byteData_1.ByteData(edit.newValue), elements[1]);
            // If no add cells are left we need to add more as this means we just replaced the end
            if (document.getElementsByClassName("add-cell").length === 0 && edit.oldValue === undefined) {
                // We are going to estimate the filesize and it will be resynced at the end if wrong
                // This is because we add 1 cell at a time therefore if we paste the filesize is larger than whats rendered breaking the plus cell logic
                // This causes issues so this is a quick fix, another fix would be to apply all cells at once
                hexEdit_1.virtualHexDocument.updateDocumentSize(hexEdit_1.virtualHexDocument.documentSize + 1);
                hexEdit_1.virtualHexDocument.createAddCell();
            }
            hexEdit_1.virtualHexDocument.focusElementWithGivenOffset(edit.offset);
        }
    }
    /**
     * @description Handles when a user copies
     * @param {ClipboardEvent} event The clibpoard event passed to a copy event handler
     */
    copy(event) {
        var _a, _b;
        (_a = event.clipboardData) === null || _a === void 0 ? void 0 : _a.setData("text/json", JSON.stringify(selectHandler_1.SelectHandler.getSelectedHex()));
        (_b = event.clipboardData) === null || _b === void 0 ? void 0 : _b.setData("text/plain", selectHandler_1.SelectHandler.getSelectedValue());
        event.preventDefault();
    }
    /**
     * @description Handles when a user pastes
     * @param {ClipboardEvent} event The clibpoard event passed to a paste event handler
     */
    async paste(event) {
        // If what's on the clipboard isn't json we won't try to past it in
        if (!event.clipboardData || event.clipboardData.types.indexOf("text/json") < 0)
            return;
        const hexData = JSON.parse(event.clipboardData.getData("text/json"));
        // We do Array.from() as this makes it so the array no longer is tied to the dom who's selection may change during this paste
        const selected = Array.from(document.getElementsByClassName("selected hex"));
        const edits = [];
        // We apply as much of the hex data as we can based on the selection
        for (let i = 0; i < selected.length && i < hexData.length; i++) {
            const element = selected[i];
            const offset = util_1.getElementsOffset(element);
            const currentEdit = {
                offset: offset,
                previousValue: element.innerText === "+" ? undefined : element.innerText,
                newValue: hexData[i],
                element: element
            };
            element.classList.remove("add-cell");
            // Not really an edit if nothing changed
            if (currentEdit.newValue == currentEdit.previousValue) {
                continue;
            }
            element.innerText = hexData[i];
            this.updateAscii(element.innerText, offset);
            element.classList.add("edited");
            // Means the last cell of the document was filled in so we add another placeholder afterwards
            if (currentEdit.previousValue === undefined) {
                // Since we don't send all the edits until the end we need to estimate what the current file size is during this operation or the last cells won't be added correctly
                hexEdit_1.virtualHexDocument.updateDocumentSize(hexEdit_1.virtualHexDocument.documentSize + 1);
                hexEdit_1.virtualHexDocument.createAddCell();
                selected.push(util_1.getElementsWithGivenOffset(hexEdit_1.virtualHexDocument.documentSize)[0]);
            }
            edits.push(currentEdit);
        }
        await this.sendEditToExtHost(edits);
        event.preventDefault();
    }
    /**
     * @description Called when the user executes the revert command or when the document changes on disk and there are no unsaved edits
     */
    revert() {
        hexEdit_1.virtualHexDocument.reRequestChunks();
    }
}
exports.EditHandler = EditHandler;


/***/ }),

/***/ "./media/editor/eventHandlers.ts":
/*!***************************************!*\
  !*** ./media/editor/eventHandlers.ts ***!
  \***************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";

// Copyright (c) Microsoft Corporation.
// Licensed under the MIT license.
Object.defineProperty(exports, "__esModule", { value: true });
exports.toggleHover = void 0;
const util_1 = __webpack_require__(/*! ./util */ "./media/editor/util.ts");
/**
 * @description Toggles the hover on a cell
 * @param {MouseEvent} event The event which is handed to a mouse event listener
 */
function toggleHover(event) {
    const elements = util_1.getElementsGivenMouseEvent(event);
    if (elements.length === 0)
        return;
    elements[0].classList.toggle("hover");
    elements[1].classList.toggle("hover");
}
exports.toggleHover = toggleHover;


/***/ }),

/***/ "./media/editor/hexEdit.ts":
/*!*********************************!*\
  !*** ./media/editor/hexEdit.ts ***!
  \*********************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";

// Copyright (c) Microsoft Corporation.
// Licensed under the MIT license.
Object.defineProperty(exports, "__esModule", { value: true });
exports.messageHandler = exports.chunkHandler = exports.virtualHexDocument = exports.vscode = void 0;
const virtualDocument_1 = __webpack_require__(/*! ./virtualDocument */ "./media/editor/virtualDocument.ts");
const chunkHandler_1 = __webpack_require__(/*! ./chunkHandler */ "./media/editor/chunkHandler.ts");
const messageHandler_1 = __webpack_require__(/*! ./messageHandler */ "./media/editor/messageHandler.ts");
exports.vscode = acquireVsCodeApi();
// Construct a chunk handler which holds chunks of 50 rows (50 * 16)
exports.chunkHandler = new chunkHandler_1.ChunkHandler(800);
// Message handler which will handle the messages between the exthost and the webview (We'll allow a max of 10 pending requests)
exports.messageHandler = new messageHandler_1.MessageHandler(10);
/**
 * @description Fires when the user clicks the openAnyway link on large files
 */
function openAnyway() {
    exports.messageHandler.postMessage("open-anyways");
}
// Self executing anonymous function
// This is the main entry point
(() => {
    // Handle messages from the extension
    window.addEventListener("message", async (e) => {
        const { type, body } = e.data;
        switch (type) {
            case "init":
                // Loads the html body sent over
                if (body.html !== undefined) {
                    document.getElementsByTagName("body")[0].innerHTML = body.html;
                    exports.virtualHexDocument = new virtualDocument_1.VirtualDocument(body.fileSize, body.baseAddress);
                    // We initially load 4 chunks below the viewport (normally we buffer 2 above as well, but there is no above at the start)
                    exports.chunkHandler.ensureBuffer(exports.virtualHexDocument.topOffset(), {
                        topBufferSize: 0,
                        bottomBufferSize: 5
                    });
                }
                if (body.fileSize != 0 && body.html === undefined) {
                    document.getElementsByTagName("body")[0].innerHTML =
                        `
						<div>
						<p>Opening this large file may cause instability. <a id="open-anyway" href="#">Open anyways</a></p>
						</div>
											`;
                    // We construct the element right above this so it is definitely never null
                    document.getElementById("open-anyway").addEventListener("click", openAnyway);
                    return;
                }
                return;
            case "update":
                if (body.type === "undo") {
                    exports.virtualHexDocument.undo(body.edits, body.fileSize);
                }
                else if (body.type === "redo") {
                    exports.virtualHexDocument.redo(body.edits, body.fileSize);
                }
                else {
                    exports.virtualHexDocument.revert(body.fileSize);
                }
                return;
            case "save":
                const dirtyCells = Array.from(document.getElementsByClassName("edited"));
                dirtyCells.map(cell => cell.classList.remove("edited"));
                return;
            case "goToOffset":
                // Convert the hex offset given to base 10
                const offset = parseInt(body.offset, 16);
                // Scroll to the offset and focus the cell
                exports.virtualHexDocument.scrollDocumentToOffset(offset).then(() => {
                    // Have to have a 10ms delay or the focus border doesn't set correctly
                    // My hypothesis is this is caused by the input box closing at the same time as we set focus
                    setTimeout(() => exports.virtualHexDocument.focusElementWithGivenOffset(offset), 10);
                });
                return;
            default:
                exports.messageHandler.incomingMessageHandler(e.data);
                return;
        }
    });
    // Signal to VS Code that the webview is initialized.
    exports.messageHandler.postMessage("ready");
})();


/***/ }),

/***/ "./media/editor/messageHandler.ts":
/*!****************************************!*\
  !*** ./media/editor/messageHandler.ts ***!
  \****************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";

// Copyright (c) Microsoft Corporation.
// Licensed under the MIT license.
Object.defineProperty(exports, "__esModule", { value: true });
exports.MessageHandler = void 0;
const hexEdit_1 = __webpack_require__(/*! ./hexEdit */ "./media/editor/hexEdit.ts");
/**
 * Class which handles messages between the webview and the exthost
 */
class MessageHandler {
    /**
     * @description Creates a new MessageHandler
     * @param maximumRequests The maximum number of requests
     */
    constructor(maximumRequests) {
        this.maxRequests = maximumRequests;
        this.requestsMap = new Map();
        this.requestId = 0;
    }
    /**
     * @description Posts to the extension host a message and returns a promise which if successful will resolve to the response
     * @param {string} type A string defining the type of message so it can be correctly handled on both ends
     * @param {any} body The payload
     * @returns {Promise<any>} A promise which resolves to the response or rejects if the request times out
     */
    async postMessageWithResponse(type, body) {
        var _a;
        const promise = new Promise((resolve, reject) => this.requestsMap.set(this.requestId, { resolve, reject }));
        // We remove the oldest request if the current request queue is full
        // This doesn't stop the request on the Ext host side, but it will be dropped when it's received, which lessens the load on the webview
        if (this.requestsMap.size > this.maxRequests) {
            const removed = this.requestsMap.keys().next().value;
            (_a = this.requestsMap.get(removed)) === null || _a === void 0 ? void 0 : _a.reject("Request Timed out");
            this.requestsMap.delete(removed);
        }
        hexEdit_1.vscode.postMessage({ requestId: this.requestId++, type, body });
        return promise;
    }
    /**
     * @description Post to the extension host as a message in a fire and forget manner, not expecting a response
     * @param {string} type A string defining the type of message so it can be correctly handled on both ends
     * @param {any} body The payload
     */
    postMessage(type, body) {
        hexEdit_1.vscode.postMessage({ type, body });
    }
    /**
     * @description For every incoming message that isn't the init
     * @param message The message received
     */
    incomingMessageHandler(message) {
        const request = this.requestsMap.get(message.requestId);
        // We should never get a rogue response from the webview unless it's an init.
        // So if the message isn't being tracked by the message handler, we drop it
        if (!request)
            return;
        request.resolve(message.body);
        this.requestsMap.delete(message.requestId);
    }
}
exports.MessageHandler = MessageHandler;


/***/ }),

/***/ "./media/editor/searchHandler.ts":
/*!***************************************!*\
  !*** ./media/editor/searchHandler.ts ***!
  \***************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";

// Copyright (c) Microsoft Corporation.
// Licensed under the MIT license.
Object.defineProperty(exports, "__esModule", { value: true });
exports.SearchHandler = void 0;
const hexEdit_1 = __webpack_require__(/*! ./hexEdit */ "./media/editor/hexEdit.ts");
const selectHandler_1 = __webpack_require__(/*! ./selectHandler */ "./media/editor/selectHandler.ts");
const util_1 = __webpack_require__(/*! ./util */ "./media/editor/util.ts");
// All the logic for the search widget
// May want to refactor in the future to separate the view and the data model
class SearchHandler {
    constructor() {
        var _a;
        this.searchType = "hex";
        this.resultIndex = 0;
        this.preserveCase = false;
        this.searchContainer = document.getElementById("search-container");
        // Populate the contianer with the widget and then hide the widget
        this.searchContainer.innerHTML = SearchHandler.getSearchWidgetHTML();
        this.searchResults = [];
        this.searchOptions = {
            regex: false,
            caseSensitive: false
        };
        this.findTextBox = document.getElementById("find");
        this.replaceTextBox = document.getElementById("replace");
        this.replaceButton = document.getElementById("replace-btn");
        this.replaceAllButton = document.getElementById("replace-all");
        this.findPreviousButton = document.getElementById("find-previous");
        this.findNextButton = document.getElementById("find-next");
        this.stopSearchButton = document.getElementById("search-stop");
        this.findNextButton.addEventListener("click", () => this.findNext(true));
        this.findPreviousButton.addEventListener("click", () => this.findPrevious(true));
        this.updateInputGlyphs();
        // Whenever the user changes the data type we update the type we're searching for and the glyphs on the input box
        (_a = document.getElementById("data-type")) === null || _a === void 0 ? void 0 : _a.addEventListener("change", (event) => {
            const selectedValue = event.target.value;
            this.searchType = selectedValue;
            this.updateInputGlyphs();
            this.search();
        });
        this.searchOptionsHandler();
        this.replaceOptionsHandler();
        // When the user presses a key trigger a search
        this.findTextBox.addEventListener("keyup", (event) => {
            // Some VS Code keybinding defualts for find next, find previous, and focus restore
            if ((event.key === "Enter" || event.key === "F3") && event.shiftKey) {
                this.findPrevious(false);
            }
            else if (event.key === "Enter" || event.key === "F3") {
                this.findNext(false);
            }
            else if (event.key === "Escape") {
                this.hideWidget();
                // Pressing escape returns focus to the editor
                const selected = document.getElementsByClassName(`selected ${this.searchType}`)[0];
                if (selected !== undefined) {
                    selected.focus();
                }
                else {
                    hexEdit_1.virtualHexDocument.focusElementWithGivenOffset(hexEdit_1.virtualHexDocument.topOffset());
                }
            }
            else if (event.ctrlKey || new RegExp("(^Arrow|^End|^Home)", "i").test(event.key)) {
                // If it's any sort of navigation key we don't want to trigger another search as nothing has changed
                return;
            }
            else {
                this.search();
            }
        });
        window.addEventListener("keyup", (event) => {
            // Fin previous + find next when widget isn't focused
            if (event.key === "F3" && event.shiftKey && document.activeElement !== this.findTextBox) {
                this.findPrevious(true);
                event.preventDefault();
            }
            else if (event.key === "F3" && document.activeElement !== this.findTextBox) {
                this.findNext(true);
                event.preventDefault();
            }
        });
        this.replaceTextBox.addEventListener("keyup", this.updateReplaceButtons.bind(this));
        this.replaceButton.addEventListener("click", () => this.replace(false));
        this.replaceAllButton.addEventListener("click", () => this.replace(true));
        this.stopSearchButton.addEventListener("click", this.cancelSearch.bind(this));
        // Hide the message boxes for now as at first we have no messages to display
        document.getElementById("find-message-box").hidden = true;
        document.getElementById("replace-message-box").hidden = true;
    }
    /**
     * @description The HTML for the search widget, CSS is taken from dist/hexEdit.css
     */
    static getSearchWidgetHTML() {
        return `
        <div class="header">
            SEARCH IN
            <span>
                <select id="data-type" class="inline-select">
                    <option value="hex">Hex</option>
                    <option value="ascii">Text</option>
                </select>
            </span>
        </div>
        <div class="search-widget">
            <div class="bar find-bar">
                <span class="input-glyph-group">
                    <input type="text" autocomplete="off" spellcheck="off" name="find" id="find" placeholder="Find"/>
                    <span class="bar-glyphs">
                        <span class="codicon codicon-case-sensitive" id="case-sensitive" title="Match Case"></span>
                        <span class="codicon codicon-regex" id="regex-icon" title="Use Regular Expression"></span>
                    </span>
                    <div id="find-message-box">
                    </div>
                </span>
                <span class="icon-group">
                    <span class="codicon codicon-search-stop disabled" id="search-stop" title="Cancel Search"></span>
                    <span class="codicon codicon-arrow-up disabled" id="find-previous" title="Previous Match"></span>
                    <span class="codicon codicon-arrow-down disabled" id="find-next" title="Next Match"></span>
                </span>
            </div>
            <div class="bar replace-bar">
                <span class="input-glyph-group">
                    <input type="text" autocomplete="off" spellcheck="off" name="replace" id="replace" placeholder="Replace"/>
                    <span class="bar-glyphs">
                        <span class="codicon codicon-preserve-case" id="preserve-case" title="Preserve Case"></span>
                    </span>
                    <div id="replace-message-box">
                        </div>
                </span>
                <span class="icon-group">
                    <span class="codicon codicon-replace disabled" id="replace-btn" title="Replace"></span>
                    <span class="codicon codicon-replace-all disabled" id="replace-all" title="Replace All"></span>
                </span>
            </div>
        </div>`;
    }
    /**
     * @description Sends a search request to the exthost
     */
    async search() {
        // If the box is empty no need to display any warnings or execute a search
        if (this.findTextBox.value === "") {
            this.removeInputMessage("find");
            return;
        }
        // This gets called to cancel any searches that might be going on now
        this.cancelSearch();
        hexEdit_1.virtualHexDocument.setSelection([]);
        this.searchResults = [];
        this.updateReplaceButtons();
        this.findNextButton.classList.add("disabled");
        this.findPreviousButton.classList.add("disabled");
        let query = this.findTextBox.value;
        const hexSearchRegex = new RegExp("^[a-fA-F0-9? ]+$");
        // We check to see if the hex is a valid query else we don't allow a search
        if (this.searchType === "hex" && !hexSearchRegex.test(query)) {
            if (query.length > 0)
                this.addInputMessage("find", "Invalid query", "error");
            return;
        }
        // Test if it's a valid regex
        if (this.searchOptions.regex) {
            try {
                new RegExp(query);
            }
            catch (err) {
                // Split up the error message to fit in the box. In the future we might want the box to do word wrapping
                // So that it's not a manual endeavor
                const message = err.message.substr(0, 27) + "\n" + err.message.substr(27);
                this.addInputMessage("find", message, "error");
                return;
            }
        }
        query = this.searchType === "hex" ? util_1.hexQueryToArray(query) : query;
        if (query.length === 0) {
            // If the user didn't type anything and its just a blank query we don't want to error on them
            if (this.findTextBox.value.length > 0)
                this.addInputMessage("find", "Invalid query", "error");
            return;
        }
        this.stopSearchButton.classList.remove("disabled");
        let results;
        this.removeInputMessage("find");
        // This is wrapped in a try catch because if the message handler gets backed up this will reject
        try {
            results = (await hexEdit_1.messageHandler.postMessageWithResponse("search", {
                query: query,
                type: this.searchType,
                options: this.searchOptions
            })).results;
        }
        catch (err) {
            this.stopSearchButton.classList.add("disabled");
            this.addInputMessage("find", "Search returned an error!", "error");
            return;
        }
        if (results.partial) {
            this.addInputMessage("find", "Partial results returned, try\n narrowing your query.", "warning");
        }
        this.stopSearchButton.classList.add("disabled");
        this.resultIndex = 0;
        this.searchResults = results.result;
        // If we got results then we select the first result and unlock the buttons
        if (this.searchResults.length !== 0) {
            await hexEdit_1.virtualHexDocument.scrollDocumentToOffset(this.searchResults[this.resultIndex][0]);
            hexEdit_1.virtualHexDocument.setSelection(this.searchResults[this.resultIndex]);
            // If there's more than one search result we unlock the find next button
            if (this.resultIndex + 1 < this.searchResults.length) {
                this.findNextButton.classList.remove("disabled");
            }
            this.updateReplaceButtons();
        }
    }
    /**
     * @description Handles when the user clicks the find next icon
     * @param {boolean} focus Whether or not to focus the selection
     */
    async findNext(focus) {
        // If the button is disabled then this function shouldn't work
        if (this.findNextButton.classList.contains("disabled"))
            return;
        await hexEdit_1.virtualHexDocument.scrollDocumentToOffset(this.searchResults[++this.resultIndex][0]);
        hexEdit_1.virtualHexDocument.setSelection(this.searchResults[this.resultIndex]);
        if (focus)
            selectHandler_1.SelectHandler.focusSelection(this.searchType);
        // If there's more than one search result we unlock the find next button
        if (this.resultIndex < this.searchResults.length - 1) {
            this.findNextButton.classList.remove("disabled");
        }
        else {
            this.findNextButton.classList.add("disabled");
        }
        // We also unlock the find previous button if there is a previous
        if (this.resultIndex != 0) {
            this.findPreviousButton.classList.remove("disabled");
        }
    }
    /**
     * @description Handles when the user clicks the find previous icon
     * @param {boolean} focus Whether or not to focus the selection
     */
    async findPrevious(focus) {
        // If the button is disabled then this function shouldn't work
        if (this.findPreviousButton.classList.contains("disabled"))
            return;
        await hexEdit_1.virtualHexDocument.scrollDocumentToOffset(this.searchResults[--this.resultIndex][0]);
        hexEdit_1.virtualHexDocument.setSelection(this.searchResults[this.resultIndex]);
        if (focus)
            selectHandler_1.SelectHandler.focusSelection(this.searchType);
        // If they pressed previous, they can always go next therefore we always unlock the next button
        this.findNextButton.classList.remove("disabled");
        // We lock the find previous if there isn't a previous anymore
        if (this.resultIndex == 0) {
            this.findPreviousButton.classList.add("disabled");
        }
    }
    /**
     * @description Handles when the user toggels between text and hex showing the input glyphs and ensureing correct padding
     */
    updateInputGlyphs() {
        // The glyph icons that sit in the find and replace bar
        const inputGlyphs = document.getElementsByClassName("bar-glyphs");
        const inputFields = document.querySelectorAll(".bar > .input-glyph-group > input");
        if (this.searchType == "hex") {
            inputGlyphs[0].hidden = true;
            inputGlyphs[1].hidden = true;
            document.documentElement.style.setProperty("--input-glyph-padding", "0px");
        }
        else {
            for (let i = 0; i < inputGlyphs.length; i++) {
                inputGlyphs[i].hidden = false;
            }
            const glyphRect = inputGlyphs[0].getBoundingClientRect();
            const inputRect = inputFields[0].getBoundingClientRect();
            // Calculates how much padding we should have so that the text doesn't run into the glyphs
            const inputPadding = (inputRect.x + inputRect.width + 1) - glyphRect.x;
            document.documentElement.style.setProperty("--input-glyph-padding", `${inputPadding}px`);
        }
    }
    /**
     * @description Handles listening to the search options and updating them
     */
    searchOptionsHandler() {
        var _a, _b;
        // Toggle Regex
        (_a = document.getElementById("regex-icon")) === null || _a === void 0 ? void 0 : _a.addEventListener("click", (event) => {
            const regexIcon = event.target;
            if (regexIcon.classList.contains("toggled")) {
                this.searchOptions.regex = false;
                regexIcon.classList.remove("toggled");
            }
            else {
                this.searchOptions.regex = true;
                regexIcon.classList.add("toggled");
            }
            // The user is changing an option so we should trigger another search
            this.search();
        });
        // Toggle case sensitive
        (_b = document.getElementById("case-sensitive")) === null || _b === void 0 ? void 0 : _b.addEventListener("click", (event) => {
            const caseSensitive = event.target;
            if (caseSensitive.classList.contains("toggled")) {
                this.searchOptions.caseSensitive = false;
                caseSensitive.classList.remove("toggled");
            }
            else {
                this.searchOptions.caseSensitive = true;
                caseSensitive.classList.add("toggled");
            }
            // The user is changing an option so we should trigger another search
            this.search();
        });
    }
    replaceOptionsHandler() {
        var _a;
        // Toggle preserve case
        (_a = document.getElementById("preserve-case")) === null || _a === void 0 ? void 0 : _a.addEventListener("click", (event) => {
            const preserveCase = event.target;
            if (preserveCase.classList.contains("toggled")) {
                this.preserveCase = false;
                preserveCase.classList.remove("toggled");
            }
            else {
                this.preserveCase = true;
                preserveCase.classList.add("toggled");
            }
        });
    }
    /**
     * @description Handles when the user hits the stop search button
     */
    cancelSearch() {
        if (this.stopSearchButton.classList.contains("disabled"))
            return;
        // We don't want the user to keep executing this, so we disable the button after the first search
        this.stopSearchButton.classList.add("disabled");
        // We send a cancellation message to the exthost, there's no need to  wait for a response
        // As we're not expecting anything back just to stop processing the search
        hexEdit_1.messageHandler.postMessageWithResponse("search", { cancel: true });
    }
    /**
     * @description Helper function which handles locking / unlocking the replace buttons
     */
    updateReplaceButtons() {
        this.removeInputMessage("replace");
        const hexReplaceRegex = new RegExp("^[a-fA-F0-9]+$");
        // If it's not a valid hex query we lock the buttons, we remove whitespace from the string to simplify the regex
        const queryNoSpaces = this.replaceTextBox.value.replace(/\s/g, "");
        if (this.searchType === "hex" && !hexReplaceRegex.test(queryNoSpaces)) {
            this.replaceAllButton.classList.add("disabled");
            this.replaceButton.classList.add("disabled");
            if (this.replaceTextBox.value.length > 0)
                this.addInputMessage("replace", "Invalid replacement", "error");
            return;
        }
        const replaceQuery = this.replaceTextBox.value;
        const replaceArray = this.searchType === "hex" ? util_1.hexQueryToArray(replaceQuery) : Array.from(replaceQuery);
        if (this.searchResults.length !== 0 && replaceArray.length !== 0) {
            this.replaceAllButton.classList.remove("disabled");
            this.replaceButton.classList.remove("disabled");
        }
        else {
            if (this.replaceTextBox.value.length > 0 && replaceArray.length === 0)
                this.addInputMessage("replace", "Invalid replacement", "error");
            this.replaceAllButton.classList.add("disabled");
            this.replaceButton.classList.add("disabled");
        }
    }
    /**
     * @description Handles when the user clicks replace or replace all
     * @param {boolean} all whether this is a normal replace or a replace all
     */
    async replace(all) {
        const replaceQuery = this.replaceTextBox.value;
        const replaceArray = this.searchType === "hex" ? util_1.hexQueryToArray(replaceQuery) : Array.from(replaceQuery);
        let replaceBits = [];
        // Since the exthost only holds data in 8 bit unsigned ints we must convert it back
        if (this.searchType === "hex") {
            replaceBits = replaceArray.map(val => parseInt(val, 16));
        }
        else {
            replaceBits = replaceArray.map(val => val.charCodeAt(0));
        }
        let offsets = [];
        if (all) {
            offsets = this.searchResults;
        }
        else {
            offsets = [this.searchResults[this.resultIndex]];
        }
        const edits = (await hexEdit_1.messageHandler.postMessageWithResponse("replace", {
            query: replaceBits,
            offsets: offsets,
            preserveCase: this.preserveCase
        })).edits;
        // We can pass the size of the document back in because with the current implementation
        // The size of the document will never change as we only replace preexisting cells
        hexEdit_1.virtualHexDocument.redo(edits, hexEdit_1.virtualHexDocument.documentSize);
        this.findNext(true);
    }
    /**
     * @description Function responsible for handling when the user presses cmd / ctrl + f updating the widget and focusing it
     */
    searchKeybindingHandler() {
        var _a;
        this.showWidget();
        this.searchType = ((_a = document.activeElement) === null || _a === void 0 ? void 0 : _a.classList.contains("ascii")) ? "ascii" : "hex";
        const dataTypeSelect = document.getElementById("data-type");
        dataTypeSelect.value = this.searchType;
        // We have to get and then set the state as this dispatch event appears to clear the webview state
        dataTypeSelect.dispatchEvent(new Event("change"));
        this.findTextBox.focus();
    }
    /**
     * @description Adds an warning / error message to the input box passed in
     * @param {"find" | "replace"} inputBoxName Whether it's the find input box or the replace input box
     * @param {string} message The message to display
     * @param {"error" | "warning"} type Whether it's an error message or a warning message
     */
    addInputMessage(inputBoxName, message, type) {
        const inputBox = inputBoxName === "find" ? this.findTextBox : this.replaceTextBox;
        const messageBox = document.getElementById(`${inputBoxName}-message-box`);
        // We try to do the least amount of DOM changing as to reduce the flashing the user sees
        if (messageBox.innerText === message && messageBox.classList.contains(`input-${type}`)) {
            return;
        }
        else if (messageBox.classList.contains(`input-${type}`)) {
            messageBox.innerText = message;
            return;
        }
        else {
            this.removeInputMessage("find", true);
            messageBox.innerText = message;
            // Add the classes for proper styling of the message
            inputBox.classList.add(`${type}-border`);
            messageBox.classList.add(`${type}-border`, `input-${type}`);
            messageBox.hidden = false;
        }
    }
    /**
     * @description Removes the warning / error message
     * @param {"find" | "replace"} inputBoxName Which input box to remove the message from
     * @param {boolean | undefined} skipHiding Whether we want to skip hiding the empty message box, this is useful for clearing the box to add new text
     */
    removeInputMessage(inputBoxName, skipHiding) {
        const inputBox = inputBoxName === "find" ? this.findTextBox : this.replaceTextBox;
        const errorMessageBox = document.getElementById(`${inputBoxName}-message-box`);
        // Add the classes for proper styling of the message
        inputBox.classList.remove("error-border", "warning-border");
        errorMessageBox.classList.remove("error-border", "warning-border", "input-warning", "input-error");
        if (skipHiding !== true)
            errorMessageBox.hidden = true;
    }
    /**
     * @description Reveals the find widget, similar to how the default editor does it
     */
    showWidget() {
        // Don't trigger the show animation again if it's already shown
        if (this.searchContainer.style.display === "block")
            return;
        this.searchContainer.style.display = "block";
        let currentTop = -85;
        const frameInterval = setInterval(() => {
            if (currentTop === -4) {
                clearInterval(frameInterval);
            }
            else {
                currentTop++;
                this.searchContainer.style.top = `${currentTop}px`;
            }
        }, 3);
    }
    /**
     * @description Hides the find widget, similar to how the default editor does it
     */
    hideWidget() {
        let currentTop = -4;
        const frameInterval = setInterval(() => {
            if (currentTop === -85) {
                this.searchContainer.style.display = "none";
                clearInterval(frameInterval);
            }
            else {
                currentTop--;
                this.searchContainer.style.top = `${currentTop}px`;
            }
        }, 3);
    }
}
exports.SearchHandler = SearchHandler;


/***/ }),

/***/ "./media/editor/selectHandler.ts":
/*!***************************************!*\
  !*** ./media/editor/selectHandler.ts ***!
  \***************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";

// Copyright (c) Microsoft Corporation.
// Licensed under the MIT license.
Object.defineProperty(exports, "__esModule", { value: true });
exports.SelectHandler = void 0;
const util_1 = __webpack_require__(/*! ./util */ "./media/editor/util.ts");
const webviewStateManager_1 = __webpack_require__(/*! ./webviewStateManager */ "./media/editor/webviewStateManager.ts");
class SelectHandler {
    constructor() {
        this._selection = [];
    }
    /**
     * @description Given an offset selects the elements. This does not clear the previously selected elements.
     * @param {number} offset Offset to select
     * @param {boolean} force If force is not given, toggles selection. If force is true selects the element.
     * If force is false deselects the element.
     */
    static toggleSelectOffset(offset, force) {
        const elements = util_1.getElementsWithGivenOffset(offset);
        if (elements.length === 0) {
            // Element may not be part of the DOM
            return;
        }
        elements[0].classList.toggle("selected", force);
        elements[1].classList.toggle("selected", force);
    }
    /***
     * @description Returns the offset of the element currently focused.
     * @returns {number} The offset of the element currently focused
     */
    getFocused() {
        return this._focus;
    }
    /***
     * @description Set the offset of the element currently focused.
     * @param {number} offset The offset the element currently focused
     */
    setFocused(offset) {
        this._focus = offset;
    }
    /***
     * @description Returns the offset from which the selection starts.
     * @returns {number} The offset from which the selection starts
     */
    getSelectionStart() {
        var _a;
        return (_a = this._selectionStart) !== null && _a !== void 0 ? _a : this._focus;
    }
    /***
     * @description Returns the offsets of the elements currently selected.
     * @returns {number[]} The offsets of the elements currently selected
     */
    getSelected() {
        var _a;
        return (_a = webviewStateManager_1.WebviewStateManager.getProperty("selected_offsets")) !== null && _a !== void 0 ? _a : [];
    }
    /***
     * @description Given an array of offsets, selects the corresponding elements.
     * @param {number[]} offsets The offsets of the elements you want to select
     * @param {number} start The offset from which the selection starts
     * @param {boolean} forceRender Wheter to force rendering of all elements whose
     * selected stated will change
     */
    setSelected(offsets, forceRender = false) {
        const oldSelection = this._selection;
        this._selection = [...offsets].sort((a, b) => a - b);
        this._selectionStart = this._selection[0];
        webviewStateManager_1.WebviewStateManager.setProperty("selected_offsets", this._selection);
        // Need to call renderSelection with the least number of offsets to avoid querying the DOM
        // as much as possible, if not rendering large selections becomes laggy as we dont hold references
        // to the DOM elements
        const toRender = forceRender ? util_1.disjunction(oldSelection, this._selection) : util_1.relativeComplement(oldSelection, this._selection);
        this.renderSelection(toRender);
    }
    /***
     * @description Renders the updated selection state of selected/unselected elements
     * @param {number[]} offsets The offsets of the elements to render
     */
    renderSelection(offsets) {
        const contains = (offset) => util_1.binarySearch(this._selection, offset, (a, b) => a - b) >= 0;
        for (const offset of offsets) {
            SelectHandler.toggleSelectOffset(offset, contains(offset));
        }
    }
    /***
     * @description Grabs the hex values of the selected bytes
     * @returns {string[]} The hex values
     */
    static getSelectedHex() {
        const hex = [];
        const selected = document.getElementsByClassName("selected hex");
        for (let i = 0; i < selected.length; i++) {
            if (selected[i].innerText === "+")
                continue;
            hex.push(selected[i].innerText);
        }
        return hex;
    }
    /**
     * @description Focuses the first element in the current selection based on the section passed in
     * @param section {"hex" | "ascii"} The section to place the focus
     */
    static focusSelection(section) {
        const selection = document.getElementsByClassName(`selected ${section}`);
        if (selection.length !== 0)
            selection[0].focus();
    }
    /**
     * @description Retrieves the selection as a string, defaults to hex if there is no focus on either side
     * @returns {string} The selection represented as a string
     */
    static getSelectedValue() {
        var _a;
        let selectedValue = "";
        let section = "hex";
        let selectedElements;
        if ((_a = document.activeElement) === null || _a === void 0 ? void 0 : _a.classList.contains("ascii")) {
            section = "ascii";
            selectedElements = document.getElementsByClassName("selected ascii");
        }
        else {
            selectedElements = document.getElementsByClassName("selected hex");
        }
        for (const element of selectedElements) {
            if (element.innerText === "+")
                continue;
            selectedValue += element.innerText;
            if (section === "hex")
                selectedValue += " ";
        }
        // If it's hex we want to remove the last space as it doesn't make sense
        // For ascii that space might have meaning
        if (section === "hex")
            selectedValue = selectedValue.trimRight();
        return selectedValue;
    }
}
exports.SelectHandler = SelectHandler;


/***/ }),

/***/ "./media/editor/srollBarHandler.ts":
/*!*****************************************!*\
  !*** ./media/editor/srollBarHandler.ts ***!
  \*****************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";

// Copyright (c) Microsoft Corporation.
// Licensed under the MIT license
Object.defineProperty(exports, "__esModule", { value: true });
exports.ScrollBarHandler = void 0;
const hexEdit_1 = __webpack_require__(/*! ./hexEdit */ "./media/editor/hexEdit.ts");
const webviewStateManager_1 = __webpack_require__(/*! ./webviewStateManager */ "./media/editor/webviewStateManager.ts");
class ScrollBarHandler {
    /**
     * Given a scrollbar element instantiates a handler which handles the scrolling behavior in the editor
     * @param {string} scrollBarId the id of the scrollbar element on the DOM
     * @param {number} rowHeight the height of a row in px
     */
    constructor(scrollBarId, numRows, rowHeight) {
        this.scrollTop = 0;
        this.isDragging = false;
        // If the scrollbar isn't on the DOM for some reason there's nothing we can do besides create an empty handler and throw an error
        if (document.getElementById(scrollBarId)) {
            this.scrollBar = document.getElementById(scrollBarId);
            this.scrollThumb = this.scrollBar.children[0];
        }
        else {
            this.scrollBar = document.createElement("div");
            this.scrollThumb = document.createElement("div");
            throw "Invalid scrollbar id!";
        }
        window.addEventListener("wheel", this.onMouseWheel.bind(this));
        this.scrollBar.addEventListener("mousedown", () => {
            this.scrollThumb.classList.add("scrolling");
            this.isDragging = true;
        });
        this.scrollBar.addEventListener("mouseup", () => {
            this.scrollThumb.classList.remove("scrolling");
            this.isDragging = false;
        });
        window.addEventListener("mousemove", this.scrollThumbDrag.bind(this));
        this.rowHeight = rowHeight;
        this.updateScrollBar(numRows);
    }
    /**
     * @description Handles ensuring the scrollbar is valid after window resize
     * @param {number} numRows The number of rows in the file, needed to map scroll bar to row locations
     */
    updateScrollBar(numRows) {
        // Some calculations so that the thumb / scrubber is representative of how much content there is
        // Credit to https://stackoverflow.com/questions/16366795/how-to-calculate-the-size-of-scroll-bar-thumb for these calculations
        const contentHeight = (numRows + 1) * this.rowHeight;
        this.scrollBarHeight = this.scrollBar.clientHeight;
        // We don't want the scroll thumb larger than the scrollbar
        this.scrollThumbHeight = Math.min(this.scrollBarHeight, Math.max(this.scrollBarHeight * (this.scrollBarHeight / contentHeight), 30));
        this.scrollThumb.style.height = `${this.scrollThumbHeight}px`;
        // If you move the scrollbar 1px how much should the document move
        this.scrollJump = Math.max(0, (contentHeight - this.scrollBarHeight) / (this.scrollBarHeight - this.scrollThumbHeight));
        this.updateScrolledPosition();
    }
    /**
     * @description Handles when the user drags the thumb on the scrollbar around
     * @param {MouseEvent} event The mouse event passed to the event handler
     */
    scrollThumbDrag(event) {
        // if these are equal it means the document is too short to scroll anyways
        if (this.scrollBarHeight === this.scrollThumbHeight)
            return;
        // This helps the case where we lose track as the user releases the button outside the webview
        if (!this.isDragging || event.buttons == 0) {
            this.isDragging = false;
            this.scrollThumb.classList.remove("scrolling");
            return;
        }
        event.preventDefault();
        this.updateVirtualScrollTop(event.clientY * this.scrollJump);
        this.updateScrolledPosition();
    }
    /**
     * @description Updaes the position of the document and the scrollbar thumb based on the scrollTop
     */
    async updateScrolledPosition() {
        // The virtual document upon first load is undefined so we want to prevent any errors and just not do anything in that case
        if (!hexEdit_1.virtualHexDocument || !hexEdit_1.virtualHexDocument.documentHeight)
            return [];
        this.scrollThumb.style.transform = `translateY(${this.scrollTop / this.scrollJump}px)`;
        // This makes sure it doesn't scroll past the bottom of the viewport
        document.getElementsByClassName("rowwrapper")[0].style.transform = `translateY(-${this.scrollTop % hexEdit_1.virtualHexDocument.documentHeight}px)`;
        document.getElementsByClassName("rowwrapper")[1].style.transform = `translateY(-${this.scrollTop % hexEdit_1.virtualHexDocument.documentHeight}px)`;
        document.getElementsByClassName("rowwrapper")[2].style.transform = `translateY(-${this.scrollTop % hexEdit_1.virtualHexDocument.documentHeight}px)`;
        return hexEdit_1.virtualHexDocument.scrollHandler();
    }
    /**
     * @description Handles the user scrolling with their mouse wheel
     * @param {MouseWheelEvent} event The event containing information about the scroll passed to the event handler
     */
    onMouseWheel(event) {
        // if these are equal it means the document is too short to scroll anyways
        if (this.scrollBarHeight === this.scrollThumbHeight)
            return;
        if (Math.abs(event.deltaX) !== 0 || event.shiftKey)
            return;
        if (event.deltaY > 0) {
            this.updateVirtualScrollTop(this.scrollTop + this.rowHeight);
        }
        else {
            this.updateVirtualScrollTop(this.scrollTop - this.rowHeight);
        }
        this.updateScrolledPosition();
    }
    /**
     * @description Can be called to scroll the document similar to window.scrollBy
     * @param {number} numRows The number of rows you want to scroll
     * @param {"up" | "down"} direction The direction, up or down
     */
    async scrollDocument(numRows, direction) {
        if (direction === "up") {
            this.updateVirtualScrollTop(this.scrollTop - (this.rowHeight * numRows));
        }
        else {
            this.updateVirtualScrollTop(this.scrollTop + (this.rowHeight * numRows));
        }
        return this.updateScrolledPosition();
    }
    /**
     * @description Scrolls to the top of the document
     */
    scrollToTop() {
        this.updateVirtualScrollTop(0);
        this.updateScrolledPosition();
    }
    /**
     * @description Scrolls to the bottom of the document
     */
    scrollToBottom() {
        this.updateVirtualScrollTop(((this.scrollBarHeight - this.scrollThumbHeight) * this.scrollJump) + this.rowHeight);
        this.updateScrolledPosition();
    }
    /**
     * @description Controls scrolling up and down one viewport. Which occurs when the user presses page up or page down
     * @param {number} viewportHeight The height of the viewport in pixels
     * @param {string} direction Whether you want to page up or down
     */
    page(viewportHeight, direction) {
        if (direction == "up") {
            this.updateVirtualScrollTop(this.scrollTop - viewportHeight);
        }
        else {
            this.updateVirtualScrollTop(this.scrollTop + viewportHeight);
        }
        this.updateScrolledPosition();
    }
    /***
     * @description Sets the virtualScrollTop ensuring it never exceeds the document bounds
     * @param {number} newScrollTop The number you're trying to set the virtual scroll top to
     */
    updateVirtualScrollTop(newScrollTop) {
        this.scrollTop = Math.max(0, newScrollTop);
        newScrollTop = this.scrollTop;
        this.scrollTop = Math.min(newScrollTop, ((this.scrollBarHeight - this.scrollThumbHeight) * this.scrollJump) + this.rowHeight);
        webviewStateManager_1.WebviewStateManager.setProperty("scroll_top", this.scrollTop);
    }
    /**
     * @description Retrieves the pixel value at the top of the viewport
     * @returns {number} The pixel value of the virtual viewport top
     */
    get virtualScrollTop() {
        return this.scrollTop;
    }
    /**
     * @description Updates the scroll position to be whatever was saved in the webview state. Should only be called if the user has reloaded the webview
     */
    resyncScrollPosition() {
        // If we had a previously saved state when creating the scrollbar we should restore the scroll position
        if (webviewStateManager_1.WebviewStateManager.getState() && webviewStateManager_1.WebviewStateManager.getState().scroll_top) {
            this.updateVirtualScrollTop(webviewStateManager_1.WebviewStateManager.getState().scroll_top);
            this.updateScrolledPosition();
        }
    }
    /**
     * @description Scrolls to the given offset if it's outside the viewport
     * @param offset The offset to scroll to
     * @param force Whether or not you should scroll even if it's in the viewport
     */
    async scrollToOffset(offset, force) {
        // if these are equal it means the document is too short to scroll anyways
        if (this.scrollBarHeight === this.scrollThumbHeight)
            return [];
        const topOffset = hexEdit_1.virtualHexDocument.topOffset();
        // Don't scroll if in the viewport
        if (!force && offset >= topOffset && offset <= hexEdit_1.virtualHexDocument.bottomOffset())
            return [];
        const rowDifference = Math.floor(Math.abs(offset - topOffset) / 16);
        // The +3/-3 is because there is because we want the result to not be pressed against the top
        if (offset > topOffset) {
            return this.scrollDocument(rowDifference - 3, "down");
        }
        else {
            return this.scrollDocument(rowDifference + 3, "up");
        }
    }
}
exports.ScrollBarHandler = ScrollBarHandler;


/***/ }),

/***/ "./media/editor/util.ts":
/*!******************************!*\
  !*** ./media/editor/util.ts ***!
  \******************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";

// Copyright (c) Microsoft Corporation.
// Licensed under the MIT license.
Object.defineProperty(exports, "__esModule", { value: true });
exports.binarySearch = exports.relativeComplement = exports.disjunction = exports.hexQueryToArray = exports.createOffsetRange = exports.retrieveSelectedByteObject = exports.pad = exports.updateAsciiValue = exports.getElementsGivenMouseEvent = exports.getElementsColumn = exports.getElementsOffset = exports.getElementsWithGivenOffset = exports.generateCharacterRanges = exports.withinAnyRange = exports.Range = void 0;
const byteData_1 = __webpack_require__(/*! ./byteData */ "./media/editor/byteData.ts");
// Assorted helper functions
/**
 * @description Class which represents a range of numbers
 */
class Range {
    /**
     * @description Constructs a range object representing [start, end] inclusive of both
     * @param {number} start Represents the start of the range
     * @param {number} end Represents the end of the range
     */
    constructor(start, end = Number.MAX_SAFE_INTEGER) {
        if (start > end) {
            this.start = end;
            this.end = start;
        }
        else {
            this.start = start;
            this.end = end;
        }
    }
    /**
     * @desciption Tests if the given number if within the range
     * @param {number} num The number to test
     * @returns {boolean } True if the number is in the range, false otherwise
     */
    between(num) {
        if (this.end) {
            return num >= this.start && num <= this.end;
        }
        else {
            return num >= this.start;
        }
    }
}
exports.Range = Range;
/**
 * @description Checks if the given number is in any of the ranges
 * @param {number} num The number to use when checking the ranges
 * @param {Range[]} ranges The ranges to check the number against
 * @returns {boolean} True if the number is in any of the ranges, false otherwise
 */
function withinAnyRange(num, ranges) {
    for (const range of ranges) {
        if (range.between(num)) {
            return true;
        }
    }
    return false;
}
exports.withinAnyRange = withinAnyRange;
/**
 * @description Creates a list of ranges containing the non renderable 8 bit char codes
 * @returns {Range[]} The ranges which represent the non renderable 8 bit char codes
 */
function generateCharacterRanges() {
    const ranges = [];
    ranges.push(new Range(0, 31));
    ranges.push(new Range(127, 160));
    ranges.push(new Range(173, 173));
    ranges.push(new Range(256));
    return ranges;
}
exports.generateCharacterRanges = generateCharacterRanges;
/**
 * @description Given an offset gets all spans with that offset
 * @param {number} offset The offset to find elements of
 * @returns {HTMLCollectionOf<HTMLElement>} returns a list of HTMLElements which have the given offset
 */
function getElementsWithGivenOffset(offset) {
    return document.getElementsByClassName(`cell-offset-${offset}`);
}
exports.getElementsWithGivenOffset = getElementsWithGivenOffset;
/**
 * @description Given an element returns its offset or NaN if it doesn't have one
 * @param {HTMLElement} element The element to get the offset of
 * @returns {number} Returns the offset of the element or NaN
 */
function getElementsOffset(element) {
    for (const currentClass of element.classList) {
        if (currentClass.indexOf("cell-offset") !== -1) {
            const offset = parseInt(currentClass.replace("cell-offset-", ""));
            return offset;
        }
    }
    return NaN;
}
exports.getElementsOffset = getElementsOffset;
/**
 * @description Given an element trys to discern whether it belongs to the hex or ascii column, else returns undefined
 * @param element The element who's column you want to know about
 */
function getElementsColumn(element) {
    if (element.classList.contains("hex"))
        return "hex";
    if (element.classList.contains("ascii"))
        return "ascii";
    return;
}
exports.getElementsColumn = getElementsColumn;
/**
 * @description Returns the elements with the same offset as the one clicked
 * @param {MouseEvent} event The event which is handed to a mouse event listener
 * @returns {HTMLCollectionOf<Element> | Array<Element>} The elements with the same offset as the clicked element, or undefined if none could be retrieved
 */
function getElementsGivenMouseEvent(event) {
    if (!event || !event.target)
        return [];
    const hovered = event.target;
    return getElementsWithGivenOffset(getElementsOffset(hovered));
}
exports.getElementsGivenMouseEvent = getElementsGivenMouseEvent;
/**
 * @description Given a bytedata object updates the ascii element with the correct decoded text
 * @param {ByteData} byteData The object containing information about a given byte
 * @param {HTMLSpanElement} asciiElement The decoded text element on the DOM
 */
function updateAsciiValue(byteData, asciiElement) {
    asciiElement.classList.remove("nongraphic");
    // If it's some sort of character we cannot render we just represent it as a period with the nographic class
    if (withinAnyRange(byteData.to8bitUInt(), generateCharacterRanges())) {
        asciiElement.classList.add("nongraphic");
        asciiElement.innerText = ".";
    }
    else {
        const ascii_char = String.fromCharCode(byteData.to8bitUInt());
        asciiElement.innerText = ascii_char;
    }
}
exports.updateAsciiValue = updateAsciiValue;
/**
 * @description Given a string 0 pads it up unitl the string is of length width
 * @param {string} number The number you want to 0 pad (it's a string as you're 0 padding it to display it, not to do arithmetic)
 * @param {number} width The length of the final string (if smaller than the string provided nothing happens)
 * @returns {string} The newly padded string
 */
function pad(number, width) {
    number = number + "";
    return number.length >= width ? number : new Array(width - number.length + 1).join("0") + number;
}
exports.pad = pad;
/**
 * @description Given two elements (the hex and ascii elements), returns a ByteData object representing both of them
 * @param {HTMLCollectionOf<Element>} elements The elements representing the hex and associated ascii on the DOM
 * @returns {ByteData | undefined} The ByteData object or undefined if elements was malformed or empty
 */
function retrieveSelectedByteObject(elements) {
    var _a, _b, _c;
    for (const element of Array.from(elements)) {
        if (element.parentElement && element.classList.contains("hex")) {
            const byte_object = new byteData_1.ByteData(parseInt(element.innerHTML, 16));
            let current_element = element.nextElementSibling || ((_a = element.parentElement.nextElementSibling) === null || _a === void 0 ? void 0 : _a.children[0]);
            for (let i = 0; i < 7; i++) {
                if (!current_element || current_element.innerHTML === "+")
                    break;
                byte_object.addAdjacentByte(new byteData_1.ByteData(parseInt(current_element.innerHTML, 16)));
                current_element = current_element.nextElementSibling || ((_c = (_b = current_element.parentElement) === null || _b === void 0 ? void 0 : _b.nextElementSibling) === null || _c === void 0 ? void 0 : _c.children[0]);
            }
            return byte_object;
        }
    }
    return;
}
exports.retrieveSelectedByteObject = retrieveSelectedByteObject;
/**
 * @description Given a start and end offset creates an array containing all the offsets in between, inclusive of start and end
 * @param {number} startOffset The offset which defines the start of the range
 * @param {number} endOffset The offset which defines the end of the range
 * @returns {number[]} The range [startOffset, endOffset]
 */
function createOffsetRange(startOffset, endOffset) {
    const offsetsToSelect = [];
    // We flip them so that the for loop creates the range correctly
    if (endOffset < startOffset) {
        const temp = endOffset;
        endOffset = startOffset;
        startOffset = temp;
    }
    // Create an array of offsets with everything between the last selected element and what the user hit shift
    for (let i = startOffset; i <= endOffset; i++) {
        offsetsToSelect.push(i);
    }
    return offsetsToSelect;
}
exports.createOffsetRange = createOffsetRange;
/**
 * @description Converts a hex query to a string array ignoring spaces, if not evenly divisible we append a leading 0
 * i.e A -> 0A
 * @param {string} query The query to convert to an array
 */
function hexQueryToArray(query) {
    let currentCharacterSequence = "";
    const queryArray = [];
    for (let i = 0; i < query.length; i++) {
        if (query[i] === " ")
            continue;
        currentCharacterSequence += query[i];
        if (currentCharacterSequence.length === 2) {
            queryArray.push(currentCharacterSequence);
            currentCharacterSequence = "";
        }
    }
    if (currentCharacterSequence.length > 0) {
        queryArray.push("0" + currentCharacterSequence);
    }
    return queryArray;
}
exports.hexQueryToArray = hexQueryToArray;
/**
 * @description Given two sorted collections of numbers, returns the union
 * between them (OR).
 * @param {number[]} one The first sorted array of numbers
 * @param {number[]} other The other sorted array of numbers
 * @returns {number[]} A sorted collections of numbers representing the union (OR)
 * between to sorted collections of numbers
 */
function disjunction(one, other) {
    const result = [];
    let i = 0, j = 0;
    while (i < one.length || j < other.length) {
        if (i >= one.length) {
            result.push(other[j++]);
        }
        else if (j >= other.length) {
            result.push(one[i++]);
        }
        else if (one[i] === other[j]) {
            result.push(one[i]);
            i++;
            j++;
            continue;
        }
        else if (one[i] < other[j]) {
            result.push(one[i++]);
        }
        else {
            result.push(other[j++]);
        }
    }
    return result;
}
exports.disjunction = disjunction;
/**
 * @description Given two sorted collections of numbers, returns the relative
 * complement between them (XOR).
 * @param {number[]} one The first sorted array of numbers
 * @param {number[]} other The other sorted array of numbers
 * @returns {number[]} A sorted collections of numbers representing the complement (XOR)
 * between to sorted collections of numbers
 */
function relativeComplement(one, other) {
    const result = [];
    let i = 0, j = 0;
    while (i < one.length || j < other.length) {
        if (i >= one.length) {
            result.push(other[j++]);
        }
        else if (j >= other.length) {
            result.push(one[i++]);
        }
        else if (one[i] === other[j]) {
            i++;
            j++;
            continue;
        }
        else if (one[i] < other[j]) {
            result.push(one[i++]);
        }
        else {
            result.push(other[j++]);
        }
    }
    return result;
}
exports.relativeComplement = relativeComplement;
/**
 * @description Searches a key element inside a sorted array.
 * @template T
 * @param {T[]} array The sorted array to search in
 * @param {T} key The key to search for in the sorted array
 * @param {comparatorCallback} comparator The comparator callback
 * @returns {number} The at which a given element can be found in the array, or a negative value if it is not present
 */
function binarySearch(array, key, comparator) {
    let low = 0, high = array.length - 1;
    while (low <= high) {
        const mid = ((low + high) / 2) | 0;
        const comp = comparator(array[mid], key);
        if (comp < 0) {
            low = mid + 1;
        }
        else if (comp > 0) {
            high = mid - 1;
        }
        else {
            return mid;
        }
    }
    return -(low + 1);
}
exports.binarySearch = binarySearch;


/***/ }),

/***/ "./media/editor/virtualDocument.ts":
/*!*****************************************!*\
  !*** ./media/editor/virtualDocument.ts ***!
  \*****************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";

// Copyright (c) Microsoft Corporation.
// Licensed under the MIT license
Object.defineProperty(exports, "__esModule", { value: true });
exports.VirtualDocument = void 0;
const byteData_1 = __webpack_require__(/*! ./byteData */ "./media/editor/byteData.ts");
const util_1 = __webpack_require__(/*! ./util */ "./media/editor/util.ts");
const eventHandlers_1 = __webpack_require__(/*! ./eventHandlers */ "./media/editor/eventHandlers.ts");
const hexEdit_1 = __webpack_require__(/*! ./hexEdit */ "./media/editor/hexEdit.ts");
const srollBarHandler_1 = __webpack_require__(/*! ./srollBarHandler */ "./media/editor/srollBarHandler.ts");
const editHandler_1 = __webpack_require__(/*! ./editHandler */ "./media/editor/editHandler.ts");
const webviewStateManager_1 = __webpack_require__(/*! ./webviewStateManager */ "./media/editor/webviewStateManager.ts");
const selectHandler_1 = __webpack_require__(/*! ./selectHandler */ "./media/editor/selectHandler.ts");
const searchHandler_1 = __webpack_require__(/*! ./searchHandler */ "./media/editor/searchHandler.ts");
const dataInspectorHandler_1 = __webpack_require__(/*! ./dataInspectorHandler */ "./media/editor/dataInspectorHandler.ts");
/**
 * @description Handles the presentation layer virtualizing the hex document
 */
class VirtualDocument {
    /**
     * @description Constructs a VirtualDocument for a file of a given size. Also handles the initial DOM layout
     * @param {number} fileSize The size, in bytes, of the file which is being displayed
     */
    constructor(fileSize, baseAddress = 0) {
        this.fileSize = fileSize;
        this.baseAddress = baseAddress;
        this.editHandler = new editHandler_1.EditHandler();
        this.selectHandler = new selectHandler_1.SelectHandler();
        this.searchHandler = new searchHandler_1.SearchHandler();
        // Create a reference to the editor container. This is useful for event listeners
        this.editorContainer = document.getElementById("editor-container");
        this.rowHeight = 24;
        document.getElementsByClassName("header")[2].style.width = "16rem";
        this.documentHeight = 500000;
        this.rows = [];
        // Initial row holders for the three columns
        for (let i = 0; i < 3; i++) {
            this.rows.push(new Map());
        }
        // The leftmost column is a little special so we set it up a little differently
        // We remove the text from the header to make it look like it's not there
        const headerHeight = document.getElementsByClassName("header")[0].offsetHeight;
        document.getElementsByClassName("header")[0].innerText = "";
        document.getElementsByClassName("header")[0].style.width = "4rem";
        // The plus one is to account for all other headers having borders
        document.getElementsByClassName("header")[0].style.height = `${headerHeight + 1}px`;
        // Creates the scrollBar Handler
        this.scrollBarHandler = new srollBarHandler_1.ScrollBarHandler("scrollbar", this.fileSize / 16, this.rowHeight);
        // Intializes a few things such as viewport size and the scrollbar positions
        this.documentResize();
        this.bindEventListeners();
    }
    /**
     * @description Renders the newly provided packets onto the DOM
     * @param {VirtualizedPacket[]} newPackets the packets which will be rendered
     */
    render(newPackets) {
        var _a, _b, _c;
        let rowData = [];
        const addrFragment = document.createDocumentFragment();
        const hexFragment = document.createDocumentFragment();
        const asciiFragment = document.createDocumentFragment();
        // Construct rows of 16 and add them to the associated fragments
        for (let i = 0; i < newPackets.length; i++) {
            rowData.push(newPackets[i]);
            if (i === newPackets.length - 1 || rowData.length == 16) {
                if (!this.rows[0].get(rowData[0].offset.toString())) {
                    this.populateHexAdresses(addrFragment, rowData);
                    this.populateHexBody(hexFragment, rowData);
                    this.populateAsciiTable(asciiFragment, rowData);
                }
                rowData = [];
            }
        }
        // Render the fragments to the DOM
        (_a = document.getElementById("hexaddr")) === null || _a === void 0 ? void 0 : _a.appendChild(addrFragment);
        (_b = document.getElementById("hexbody")) === null || _b === void 0 ? void 0 : _b.appendChild(hexFragment);
        (_c = document.getElementById("ascii")) === null || _c === void 0 ? void 0 : _c.appendChild(asciiFragment);
        if (webviewStateManager_1.WebviewStateManager.getState()) {
            const selectedOffsets = this.selectHandler.getSelected();
            if (selectedOffsets.length > 0) {
                this.selectHandler.setSelected(selectedOffsets, true);
            }
            // This isn't the best place for this, but it can't go in the constructor due to the document not being instantiated yet
            // This ensures that the srollTop is the same as in the state object, should only be out of sync on initial webview load
            const savedScrollTop = webviewStateManager_1.WebviewStateManager.getState().scroll_top;
            if (savedScrollTop && savedScrollTop !== this.scrollBarHandler.virtualScrollTop) {
                this.scrollBarHandler.resyncScrollPosition();
            }
        }
    }
    /**
     * @description Binds all the event listeners which apply to the virtual document
     */
    bindEventListeners() {
        // Bind the event listeners
        this.editorContainer.addEventListener("keydown", this.editorKeyBoardHandler.bind(this));
        this.editorContainer.addEventListener("mouseover", eventHandlers_1.toggleHover);
        this.editorContainer.addEventListener("mouseleave", eventHandlers_1.toggleHover);
        // Event handles to handle when the user drags to create a selection
        this.editorContainer.addEventListener("click", this.clickHandler.bind(this));
        this.editorContainer.addEventListener("mousedown", this.mouseDownHandler.bind(this));
        window.addEventListener("copy", (event) => {
            var _a, _b;
            if (((_a = document.activeElement) === null || _a === void 0 ? void 0 : _a.classList.contains("hex")) || ((_b = document.activeElement) === null || _b === void 0 ? void 0 : _b.classList.contains("ascii"))) {
                this.editHandler.copy(event);
            }
        });
        window.addEventListener("paste", (event) => {
            var _a, _b;
            if (((_a = document.activeElement) === null || _a === void 0 ? void 0 : _a.classList.contains("hex")) || ((_b = document.activeElement) === null || _b === void 0 ? void 0 : _b.classList.contains("ascii"))) {
                this.editHandler.paste(event);
            }
        });
        window.addEventListener("resize", this.documentResize.bind(this));
        window.addEventListener("keydown", this.windowKeyboardHandler.bind(this));
    }
    /**
     * @description Event handler which is called everytime the viewport is resized
     */
    documentResize() {
        this.viewPortHeight = document.documentElement.clientHeight;
        if (this.scrollBarHandler) {
            this.scrollBarHandler.updateScrollBar(this.fileSize / 16);
        }
    }
    /**
     * @description Gets the offset of the packet at the top of the viewport
     * @returns {number} the offset
     */
    topOffset() {
        return (Math.floor(this.scrollBarHandler.virtualScrollTop / this.rowHeight) * 16);
    }
    /**
     * @description Gets the offset of the packet at the bottom right of the viewport
     * @returns {number} the offset
     */
    bottomOffset() {
        const clientHeight = document.getElementsByTagName("html")[0].clientHeight;
        const numRowsInViewport = Math.floor(clientHeight / this.rowHeight);
        // If it's the end of the file it will fall to the this.fileSize - 1 case
        return Math.min((this.topOffset() + (numRowsInViewport * 16)) - 1, this.fileSize - 1);
    }
    /**
     * @description Retrieves the Y position a given offset is at
     * @param {number} offset The offset to calculate the y position of
     * @returns {number} The Y position the offset is at
     */
    offsetYPos(offset) {
        return (Math.floor(offset / 16) * this.rowHeight) % this.documentHeight;
    }
    /**
     * @description Gets executed everytime the document is scrolled, this talks to the data layer to request more packets
     */
    async scrollHandler() {
        var _a, _b, _c;
        // We want to ensure there are at least 2 chunks above us and 4 chunks below us
        // These numbers were chosen arbitrarily under the assumption that scrolling down is more common
        const chunkHandlerResponse = await hexEdit_1.chunkHandler.ensureBuffer(hexEdit_1.virtualHexDocument.topOffset(), {
            topBufferSize: 2,
            bottomBufferSize: 4
        });
        const removedChunks = chunkHandlerResponse.removed;
        // We remove the chunks from the DOM as the chunk handler is no longer tracking them
        for (const chunk of removedChunks) {
            for (let i = chunk; i < chunk + hexEdit_1.chunkHandler.chunkSize; i += 16) {
                (_a = this.rows[0].get(i.toString())) === null || _a === void 0 ? void 0 : _a.remove();
                this.rows[0].delete(i.toString());
                (_b = this.rows[1].get(i.toString())) === null || _b === void 0 ? void 0 : _b.remove();
                this.rows[1].delete(i.toString());
                (_c = this.rows[2].get(i.toString())) === null || _c === void 0 ? void 0 : _c.remove();
                this.rows[2].delete(i.toString());
            }
        }
        return chunkHandlerResponse.requested;
    }
    /**
     * @description Renders the gutter which holds the hex address memory offset
     * @param {DocumentFragment} fragment The fragment which elements get added to
     * @param {VirtualizedPacket[]} rowData An array of 16 bytes representing one row
     */
    populateHexAdresses(fragment, rowData) {
        const offset = rowData[0].offset;
        const addr = document.createElement("div");
        const displayOffset = offset + this.baseAddress;
        addr.className = "row";
        addr.setAttribute("data-offset", offset.toString());
        addr.innerText = util_1.pad(displayOffset.toString(16), 8).toUpperCase();
        fragment.appendChild(addr);
        this.rows[0].set(offset.toString(), addr);
        this.translateRow(addr, offset);
    }
    /**
     * @description Renders the decoded text section
     * @param {DocumentFragment} fragment The fragment which elements get added to
     * @param {VirtualizedPacket[]} rowData An array of 16 bytes representing one row
     */
    populateAsciiTable(fragment, rowData) {
        const row = document.createElement("div");
        row.className = "row";
        const rowOffset = rowData[0].offset.toString();
        for (let i = 0; i < rowData.length; i++) {
            const ascii_element = this.createAsciiElement(rowData[i]);
            row.appendChild(ascii_element);
        }
        fragment.appendChild(row);
        this.rows[2].set(rowOffset, row);
        this.translateRow(row, parseInt(rowOffset));
    }
    /**
     * @description Renders the decoded text section
     * @param {DocumentFragment} fragment The fragment which elements get added to
     * @param {VirtualizedPacket[]} rowData An array of 16 bytes representing one row
     */
    populateHexBody(fragment, rowData) {
        const row = document.createElement("div");
        row.className = "row";
        const rowOffset = rowData[0].offset.toString();
        for (let i = 0; i < rowData.length; i++) {
            const hex_element = this.createHexElement(rowData[i]);
            row.appendChild(hex_element);
        }
        fragment.appendChild(row);
        this.rows[1].set(rowOffset, row);
        this.translateRow(row, parseInt(rowOffset));
    }
    /**
     * @description Creates a single hex span element from a packet
     * @param {VirtualizedPacket} packet The VirtualizedPacket holding the data needed to generate the element
     * @returns {HTMLSpanElement} The html span element ready to be added to the DOM
     */
    createHexElement(packet) {
        const hex_element = document.createElement("span");
        hex_element.classList.add("hex");
        hex_element.classList.add(`cell-offset-${packet.offset.toString()}`);
        // If the offset is greater than or equal to fileSize that's our placeholder so it's just a + symbol to signal you can type and add bytes there
        if (packet.offset < this.fileSize) {
            hex_element.innerText = util_1.pad(packet.data.toHex(), 2);
        }
        else {
            hex_element.classList.add("add-cell");
            hex_element.innerText = "+";
        }
        hex_element.tabIndex = -1;
        hex_element.addEventListener("mouseleave", eventHandlers_1.toggleHover);
        return hex_element;
    }
    /**
     * @description Creates a single ascii span element from a packet
     * @param {VirtualizedPacket} packet The VirtualizedPacket holding the data needed to generate the element
     * @returns {HTMLSpanElement} The html span element ready to be added to the DOM
     */
    createAsciiElement(packet) {
        const ascii_element = document.createElement("span");
        ascii_element.classList.add(`cell-offset-${packet.offset.toString()}`);
        ascii_element.classList.add("ascii");
        // If the offset is greater than or equal to fileSize that's our placeholder so it's just a + symbol to signal you can type and add bytes there
        if (packet.offset < this.fileSize) {
            util_1.updateAsciiValue(packet.data, ascii_element);
        }
        else {
            ascii_element.classList.add("add-cell");
            ascii_element.innerText = "+";
        }
        ascii_element.addEventListener("mouseleave", eventHandlers_1.toggleHover);
        ascii_element.tabIndex = -1;
        return ascii_element;
    }
    /**
     * @description Moves the rows from where they were placed to where they are supposed to be (this is due to absolute positioning)
     * @param {HTMLDivElement} row  The DivElement which needs to be moved
     * @param {number} offset The offset of the element at the beginning of the row
     */
    translateRow(row, offset) {
        // Get the expected Y value
        const expectedY = this.offsetYPos(offset);
        row.style.top = `${expectedY}px`;
    }
    /**
     * @description Handles the click events within the editor
     * @param {MouseEvent} event The MouseEvent passed to the event handler.
     */
    clickHandler(event) {
        if (event.buttons > 1)
            return;
        const target = event.target;
        if (!target || isNaN(util_1.getElementsOffset(target))) {
            return;
        }
        event.preventDefault();
        this.editHandler.completePendingEdits();
        const offset = util_1.getElementsOffset(target);
        if (event.shiftKey) {
            const startSelection = this.selectHandler.getSelectionStart();
            const currentSelection = this.selectHandler.getSelected();
            if (startSelection !== undefined) {
                this.selectHandler.setFocused(offset);
                const min = Math.min(startSelection, offset);
                const max = Math.max(offset, currentSelection[currentSelection.length - 1]);
                this.selectHandler.setSelected(util_1.createOffsetRange(min, max));
                target.focus({ preventScroll: true });
            }
        }
        else {
            this.selectHandler.setFocused(offset);
            if (event.ctrlKey) {
                const selection = this.selectHandler.getSelected();
                const newSelection = selection.filter(i => i !== offset);
                if (selection.length === newSelection.length) {
                    this.selectHandler.setSelected([...newSelection, offset]);
                }
                else {
                    this.selectHandler.setSelected(newSelection);
                }
            }
            else {
                this.selectHandler.setSelected([offset]);
            }
            this.updateInspector();
            target.focus({ preventScroll: true });
        }
    }
    /**
     * @description Handles the mousedown events within the editor
     * @param {MouseEvent} event The MouseEvent passed to the event handler.
     */
    mouseDownHandler(event) {
        if (event.buttons !== 1) {
            return;
        }
        const target = event.target;
        if (!target || isNaN(util_1.getElementsOffset(target))) {
            return;
        }
        event.preventDefault();
        this.editHandler.completePendingEdits();
        const offset = util_1.getElementsOffset(target);
        const startMouseMoveOffset = offset;
        const startSelection = event.shiftKey ? this.selectHandler.getSelectionStart() : offset;
        const onMouseMove = (event) => {
            if (event.buttons !== 1) {
                return;
            }
            const target = event.target;
            if (!target || isNaN(util_1.getElementsOffset(target))) {
                return;
            }
            const offset = util_1.getElementsOffset(target);
            if (startSelection !== undefined && offset !== startMouseMoveOffset) {
                this.selectHandler.setFocused(offset);
                const min = Math.min(startSelection, offset);
                const max = Math.max(startSelection, offset);
                this.selectHandler.setSelected(util_1.createOffsetRange(min, max));
                target.focus({ preventScroll: true });
            }
        };
        const onMouseUp = () => {
            this.editorContainer.removeEventListener("mousemove", onMouseMove);
            window.removeEventListener("mouseup", onMouseUp);
            this.updateInspector();
        };
        this.editorContainer.addEventListener("mousemove", onMouseMove);
        window.addEventListener("mouseup", onMouseUp);
    }
    /**
     * @description Handles all keyboard interaction with the main editor window
     * @param {KeyboardEvent} event The KeyboardEvent passed to the event handler.
     */
    async editorKeyBoardHandler(event) {
        if (!event || !event.target)
            return;
        const targetElement = event.target;
        const modifierKeyPressed = event.metaKey || event.altKey || event.ctrlKey;
        if (event.key === "Tab") {
            const currentOffset = util_1.getElementsOffset(targetElement);
            const columnToFocus = util_1.getElementsColumn(targetElement) === "hex" ? "ascii" : "hex";
            this.focusElementWithGivenOffset(currentOffset, columnToFocus);
            event.preventDefault();
        }
        else if (new RegExp(/ArrowLeft|ArrowRight|ArrowUp|ArrowDown/gm).test(event.key)
            || ((event.key === "End" || event.key === "Home") && !event.ctrlKey)) {
            this.navigateByKey(event.key, targetElement, event.shiftKey);
            event.preventDefault();
        }
        else if (!modifierKeyPressed && targetElement.classList.contains("hex")) {
            await this.editHandler.editHex(targetElement, event.key);
            // If this cell has been edited
            if (targetElement.innerText.trimRight().length == 2 && targetElement.classList.contains("editing")) {
                targetElement.classList.remove("editing");
                this.navigateByKey("ArrowRight", targetElement, false);
            }
        }
        else if (!modifierKeyPressed && event.key.length === 1 && targetElement.classList.contains("ascii")) {
            await this.editHandler.editAscii(targetElement, event.key);
            targetElement.classList.remove("editing");
            this.navigateByKey("ArrowRight", targetElement, false);
        }
        await this.editHandler.completePendingEdits();
    }
    /**
     * @description Handles keyboard iteration with the window
     * @param {KeyboardEvent} event The KeyboardEvent passed to the event handler.
     */
    windowKeyboardHandler(event) {
        if (!event || !event.target)
            return;
        if ((event.metaKey || event.ctrlKey) && event.key === "f") {
            // If the user presses ctrl / cmd + f we focus the search box and change the dropdown
            this.searchHandler.searchKeybindingHandler();
        }
        else if ((event.key == "Home" || event.key == "End") && event.ctrlKey) {
            // If the user pressed CTRL + Home or CTRL + End we scroll the whole document
            event.key == "Home" ? this.scrollBarHandler.scrollToTop() : this.scrollBarHandler.scrollToBottom();
        }
        else if (event.key == "PageUp") {
            // PG Up
            this.scrollBarHandler.page(this.viewPortHeight, "up");
        }
        else if (event.key == "PageDown") {
            // PG Down
            this.scrollBarHandler.page(this.viewPortHeight, "down");
        }
    }
    /**
     * @description Handles when the user uses the arrow keys, Home or End to navigate the editor
     * @param keyName the name of the key being pressed (comes from .key)
     * @param {HTMLElement} targetElement The element
     * @param {boolean} isRangeSelection If we are selecting a range (shift key pressed)
     */
    navigateByKey(keyName, targetElement, isRangeSelection) {
        var _a, _b, _c, _d;
        let next;
        switch (keyName) {
            case "End":
                // If the user presses End we go to the end of the line
                const parentChildren = targetElement.parentElement.children;
                next = parentChildren[parentChildren.length - 1];
                break;
            case "Home":
                // If the user presses Home we go to the front of the line
                next = targetElement.parentElement.children[0];
                break;
            case "ArrowLeft":
                // left
                next = (targetElement.previousElementSibling || ((_b = (_a = targetElement.parentElement) === null || _a === void 0 ? void 0 : _a.previousElementSibling) === null || _b === void 0 ? void 0 : _b.children[15]));
                break;
            case "ArrowUp":
                // up
                const elements_above = util_1.getElementsWithGivenOffset(util_1.getElementsOffset(targetElement) - 16);
                if (elements_above.length === 0)
                    break;
                next = targetElement.classList.contains("hex") ? elements_above[0] : elements_above[1];
                break;
            case "ArrowRight":
                // right
                next = (targetElement.nextElementSibling || ((_d = (_c = targetElement.parentElement) === null || _c === void 0 ? void 0 : _c.nextElementSibling) === null || _d === void 0 ? void 0 : _d.children[0]));
                break;
            case "ArrowDown":
                // down
                const elements_below = util_1.getElementsWithGivenOffset(Math.min(util_1.getElementsOffset(targetElement) + 16, this.fileSize - 1));
                if (elements_below.length === 0)
                    break;
                next = targetElement.classList.contains("hex") ? elements_below[0] : elements_below[1];
                break;
        }
        if (next && next.tagName === "SPAN") {
            const nextRect = next.getBoundingClientRect();
            if (this.viewPortHeight <= nextRect.bottom) {
                this.scrollBarHandler.scrollDocument(1, "down");
            }
            else if (nextRect.top <= 0) {
                this.scrollBarHandler.scrollDocument(1, "up");
            }
            const offset = util_1.getElementsOffset(next);
            this.selectHandler.setFocused(offset);
            const startSelection = this.selectHandler.getSelectionStart();
            const currentSelection = this.selectHandler.getSelected();
            if (isRangeSelection && startSelection !== undefined) {
                const min = Math.min(startSelection, offset);
                const max = Math.max(offset, currentSelection[currentSelection.length - 1]);
                this.selectHandler.setSelected(util_1.createOffsetRange(min, max));
            }
            else {
                this.selectHandler.setSelected([offset]);
                this.updateInspector();
            }
            next.focus({ preventScroll: true });
        }
    }
    /***
     * @description Populates the inspector data with the currently selected element.
     */
    updateInspector() {
        const offset = this.selectHandler.getSelectionStart();
        if (offset !== undefined) {
            const elements = util_1.getElementsWithGivenOffset(offset);
            const byte_obj = util_1.retrieveSelectedByteObject(elements);
            dataInspectorHandler_1.DataInspectorHandler.updateInspector(byte_obj);
        }
    }
    /***
     * @description Given an array of offsets, selects the corresponding elements.
     * @param {number[]} offsets The offsets of the elements you want to select
     */
    setSelection(offsets) {
        this.selectHandler.setSelected(offsets);
    }
    /***
     * @description Given an offset, selects the elements and focuses the element in the same column as previous focus. Defaults to hex.
     * @param {number} offset The offset of the elements you want to select and focus
     * @param column Optional column can be provided to force focus to that column
     */
    focusElementWithGivenOffset(offset, column) {
        const elements = util_1.getElementsWithGivenOffset(offset);
        if (elements.length != 2)
            return;
        this.selectHandler.setSelected([offset]);
        this.updateInspector();
        // If an ascii element is currently focused then we focus that, else we focus hex
        if ((!column && document.activeElement && util_1.getElementsColumn(document.activeElement) === "ascii") || column === "ascii") {
            elements[1].focus();
        }
        else {
            elements[0].focus();
        }
    }
    /**
     * @description Undoes the given edits from the document
     * @param {EditMessage[]} edits The edits that will be undone
     * @param {number} fileSize The size of the file, the ext host tracks this and passes it back
     */
    undo(edits, fileSize) {
        this.fileSize = fileSize;
        this.editHandler.undo(edits);
    }
    /**
     * @description Redoes the given edits from the document
     * @param {EditMessage[]} edits The edits that will be redone
     * @param {number} fileSize The size of the file, the ext host tracks this and passes it backedone
     */
    redo(edits, fileSize) {
        this.editHandler.redo(edits);
        this.fileSize = fileSize;
    }
    /**
     * @description Called when the user executes revert
     */
    revert(fileSize) {
        this.fileSize = fileSize;
        this.editHandler.revert();
    }
    /**
     * @description Creates an add cell (the little plus placeholder) and places it at the end of the document
     */
    createAddCell() {
        var _a, _b;
        // Don't make more more add cells until there are none left on the DOM
        if (document.getElementsByClassName("add-cell").length !== 0)
            return;
        // This will start a new row
        const packet = {
            offset: this.fileSize,
            data: new byteData_1.ByteData(0)
        };
        if (this.fileSize % 16 === 0) {
            this.render([packet]);
            // If it's a new chunk we want the chunkhandler to track it
            if (this.fileSize % hexEdit_1.chunkHandler.chunkSize === 0) {
                hexEdit_1.chunkHandler.addChunk(this.fileSize);
            }
            this.scrollBarHandler.updateScrollBar(this.fileSize / 16);
        }
        else {
            const hex_element = this.createHexElement(packet);
            const ascii_element = this.createAsciiElement(packet);
            const elements = util_1.getElementsWithGivenOffset(this.fileSize - 1);
            (_a = elements[0].parentElement) === null || _a === void 0 ? void 0 : _a.appendChild(hex_element);
            (_b = elements[1].parentElement) === null || _b === void 0 ? void 0 : _b.appendChild(ascii_element);
        }
    }
    /**
     * @description Removes the last cell from the virtual document
     */
    removeLastCell() {
        var _a, _b, _c;
        // We can use the add cell as the last cell offset since a plus cell should always be the last cell
        const plusCellOffset = util_1.getElementsOffset(document.getElementsByClassName("add-cell")[0]);
        if (isNaN(plusCellOffset))
            return;
        const lastCells = util_1.getElementsWithGivenOffset(plusCellOffset);
        const secondToLastCells = util_1.getElementsWithGivenOffset(plusCellOffset - 1);
        // If the last cell was on its own row we remove the new row
        if (plusCellOffset % 16 === 0) {
            (_a = this.rows[0].get(plusCellOffset.toString())) === null || _a === void 0 ? void 0 : _a.remove();
            this.rows[0].delete(plusCellOffset.toString());
            (_b = this.rows[1].get(plusCellOffset.toString())) === null || _b === void 0 ? void 0 : _b.remove();
            this.rows[1].delete(plusCellOffset.toString());
            (_c = this.rows[2].get(plusCellOffset.toString())) === null || _c === void 0 ? void 0 : _c.remove();
            this.rows[2].delete(plusCellOffset.toString());
            this.scrollBarHandler.updateScrollBar((plusCellOffset - 1) / 16);
        }
        else {
            // Weirdly enough after the first is removed the next one slides over so we just
            // call remove on the first element twice to remove both pluses
            lastCells[0].remove();
            lastCells[0].remove();
        }
        secondToLastCells[0].innerText = "+";
        secondToLastCells[0].classList.add("add-cell");
        secondToLastCells[0].classList.remove("nongraphic");
        secondToLastCells[0].classList.remove("edited");
        secondToLastCells[1].innerText = "+";
        secondToLastCells[1].classList.remove("nongraphic");
        secondToLastCells[1].classList.add("add-cell");
        secondToLastCells[1].classList.remove("edited");
    }
    /**
     * @description Simple getter for the fileSize
     * @returns {number} The fileSize
     */
    get documentSize() { return this.fileSize; }
    /**
     * @description Updates the file size so its in sync with ext host
     * @param {number} newSize The new filesize
     */
    updateDocumentSize(newSize) {
        this.fileSize = newSize;
    }
    /**
     * @description Re-requests all the chunks on the DOM for rendering. This is needed for revert
     */
    async reRequestChunks() {
        var _a, _b, _c;
        // If we don't do Array.from it will still reference the original set causing it to infinitely request and delete the chunks
        const allChunks = Array.from(hexEdit_1.chunkHandler.allChunks);
        for (const chunk of allChunks) {
            // Remove all the chunks from the DOM
            for (let i = chunk; i < chunk + hexEdit_1.chunkHandler.chunkSize; i += 16) {
                (_a = this.rows[0].get(i.toString())) === null || _a === void 0 ? void 0 : _a.remove();
                this.rows[0].delete(i.toString());
                (_b = this.rows[1].get(i.toString())) === null || _b === void 0 ? void 0 : _b.remove();
                this.rows[1].delete(i.toString());
                (_c = this.rows[2].get(i.toString())) === null || _c === void 0 ? void 0 : _c.remove();
                this.rows[2].delete(i.toString());
            }
            hexEdit_1.chunkHandler.removeChunk(chunk);
            await hexEdit_1.chunkHandler.requestMoreChunks(chunk);
        }
    }
    /**
     * @description Scrolls to the given offset if it's outside the viewport
     * @param offset The offset to scroll to
     * @param force Whether or not you should scroll even if it's in the viewport
     */
    async scrollDocumentToOffset(offset, force) {
        return this.scrollBarHandler.scrollToOffset(offset, force);
    }
}
exports.VirtualDocument = VirtualDocument;


/***/ }),

/***/ "./media/editor/webviewStateManager.ts":
/*!*********************************************!*\
  !*** ./media/editor/webviewStateManager.ts ***!
  \*********************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";

// Copyright (c) Microsoft Corporation.
// Licensed under the MIT license.
Object.defineProperty(exports, "__esModule", { value: true });
exports.WebviewStateManager = void 0;
const hexEdit_1 = __webpack_require__(/*! ./hexEdit */ "./media/editor/hexEdit.ts");
/**
 * Simple static class which handles setting and clearing the webviews state
 * We use this over the default .setState as it implements a setState which doesn't override the entire object just the given property
 */
class WebviewStateManager {
    /**
     * @description Given a property and a value either updates or adds it to the state
     * @param {string} propertyName The name of the property
     * @param {any} propertyValue The value to store for the property
     */
    static setProperty(propertyName, propertyValue) {
        let currentState = WebviewStateManager.getState();
        if (currentState === undefined) {
            currentState = {};
        }
        currentState[propertyName] = propertyValue;
        hexEdit_1.vscode.setState(currentState);
    }
    /***
     * @description Clears the state object
     */
    static clearState() {
        hexEdit_1.vscode.setState();
    }
    /**
     * @description Retrieves the state object
     */
    static getState() {
        return typeof hexEdit_1.vscode.getState() === "string" ? JSON.parse(hexEdit_1.vscode.getState()) : hexEdit_1.vscode.getState();
    }
    /**
     * @description Sets the state of the webview to whatever object is passed in, completely overriding it
     * @param state The state object
     */
    static setState(state) {
        hexEdit_1.vscode.setState(state);
    }
    /**
     * @description Retrieves a property on the state object
     * @param {string} propertyName The name of the property to retrieve the value of
     */
    static getProperty(propertyName) {
        const state = WebviewStateManager.getState();
        return state[propertyName];
    }
}
exports.WebviewStateManager = WebviewStateManager;


/***/ })

/******/ });
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8vd2VicGFjay9ib290c3RyYXAiLCJ3ZWJwYWNrOi8vLy4vbWVkaWEvZWRpdG9yL2J5dGVEYXRhLnRzIiwid2VicGFjazovLy8uL21lZGlhL2VkaXRvci9jaHVua0hhbmRsZXIudHMiLCJ3ZWJwYWNrOi8vLy4vbWVkaWEvZWRpdG9yL2RhdGFJbnNwZWN0b3JIYW5kbGVyLnRzIiwid2VicGFjazovLy8uL21lZGlhL2VkaXRvci9lZGl0SGFuZGxlci50cyIsIndlYnBhY2s6Ly8vLi9tZWRpYS9lZGl0b3IvZXZlbnRIYW5kbGVycy50cyIsIndlYnBhY2s6Ly8vLi9tZWRpYS9lZGl0b3IvaGV4RWRpdC50cyIsIndlYnBhY2s6Ly8vLi9tZWRpYS9lZGl0b3IvbWVzc2FnZUhhbmRsZXIudHMiLCJ3ZWJwYWNrOi8vLy4vbWVkaWEvZWRpdG9yL3NlYXJjaEhhbmRsZXIudHMiLCJ3ZWJwYWNrOi8vLy4vbWVkaWEvZWRpdG9yL3NlbGVjdEhhbmRsZXIudHMiLCJ3ZWJwYWNrOi8vLy4vbWVkaWEvZWRpdG9yL3Nyb2xsQmFySGFuZGxlci50cyIsIndlYnBhY2s6Ly8vLi9tZWRpYS9lZGl0b3IvdXRpbC50cyIsIndlYnBhY2s6Ly8vLi9tZWRpYS9lZGl0b3IvdmlydHVhbERvY3VtZW50LnRzIiwid2VicGFjazovLy8uL21lZGlhL2VkaXRvci93ZWJ2aWV3U3RhdGVNYW5hZ2VyLnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7UUFBQTtRQUNBOztRQUVBO1FBQ0E7O1FBRUE7UUFDQTtRQUNBO1FBQ0E7UUFDQTtRQUNBO1FBQ0E7UUFDQTtRQUNBO1FBQ0E7O1FBRUE7UUFDQTs7UUFFQTtRQUNBOztRQUVBO1FBQ0E7UUFDQTs7O1FBR0E7UUFDQTs7UUFFQTtRQUNBOztRQUVBO1FBQ0E7UUFDQTtRQUNBLDBDQUEwQyxnQ0FBZ0M7UUFDMUU7UUFDQTs7UUFFQTtRQUNBO1FBQ0E7UUFDQSx3REFBd0Qsa0JBQWtCO1FBQzFFO1FBQ0EsaURBQWlELGNBQWM7UUFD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Q0FBQyxZQUFvQjtRQUNuQyxNQUFNLEtBQUssR0FBSSxtQkFBbUIsQ0FBQyxRQUFRLEVBQUUsQ0FBQztRQUM5QyxPQUFPLEtBQUssQ0FBQyxZQUFZLENBQUMsQ0FBQztJQUMvQixDQUFDO0NBQ0o7QUE5Q0Qsa0RBOENDIiwiZmlsZSI6ImVkaXRvci5qcyIsInNvdXJjZXNDb250ZW50IjpbIiBcdC8vIFRoZSBtb2R1bGUgY2FjaGVcbiBcdHZhciBpbnN0YWxsZWRNb2R1bGVzID0ge307XG5cbiBcdC8vIFRoZSByZXF1aXJlIGZ1bmN0aW9uXG4gXHRmdW5jdGlvbiBfX3dlYnBhY2tfcmVxdWlyZV9fKG1vZHVsZUlkKSB7XG5cbiBcdFx0Ly8gQ2hlY2sgaWYgbW9kdWxlIGlzIGluIGNhY2hlXG4gXHRcdGlmKGluc3RhbGxlZE1vZHVsZXNbbW9kdWxlSWRdKSB7XG4gXHRcdFx0cmV0dXJuIGluc3RhbGxlZE1vZHVsZXNbbW9kdWxlSWRdLmV4cG9ydHM7XG4gXHRcdH1cbiBcdFx0Ly8gQ3JlYXRlIGEgbmV3IG1vZHVsZSAoYW5kIHB1dCBpdCBpbnRvIHRoZSBjYWNoZSlcbiBcdFx0dmFyIG1vZHVsZSA9IGluc3RhbGxlZE1vZHVsZXNbbW9kdWxlSWRdID0ge1xuIFx0XHRcdGk6IG1vZHVsZUlkLFxuIFx0XHRcdGw6IGZhbHNlLFxuIFx0XHRcdGV4cG9ydHM6IHt9XG4gXHRcdH07XG5cbiBcdFx0Ly8gRXhlY3V0ZSB0aGUgbW9kdWxlIGZ1bmN0aW9uXG4gXHRcdG1vZHVsZXNbbW9kdWxlSWRdLmNhbGwobW9kdWxlLmV4cG9ydHMsIG1vZHVsZSwgbW9kdWxlLmV4cG9ydHMsIF9fd2VicGFja19yZXF1aXJlX18pO1xuXG4gXHRcdC8vIEZsYWcgdGhlIG1vZHVsZSBhcyBsb2FkZWRcbiBcdFx0bW9kdWxlLmwgPSB0cnVlO1xuXG4gXHRcdC8vIFJldHVybiB0aGUgZXhwb3J0cyBvZiB0aGUgbW9kdWxlXG4gXHRcdHJldHVybiBtb2R1bGUuZXhwb3J0cztcbiBcdH1cblxuXG4gXHQvLyBleHBvc2UgdGhlIG1vZHVsZXMgb2JqZWN0IChfX3dlYnBhY2tfbW9kdWxlc19fKVxuIFx0X193ZWJwYWNrX3JlcXVpcmVfXy5tID0gbW9kdWxlcztcblxuIFx0Ly8gZXhwb3NlIHRoZSBtb2R1bGUgY2FjaGVcbiBcdF9fd2VicGFja19yZXF1aXJlX18uYyA9IGluc3RhbGxlZE1vZHVsZXM7XG5cbiBcdC8vIGRlZmluZSBnZXR0ZXIgZnVuY3Rpb24gZm9yIGhhcm1vbnkgZXhwb3J0c1xuIFx0X193ZWJwYWNrX3JlcXVpcmVfXy5kID0gZnVuY3Rpb24oZXhwb3J0cywgbmFtZSwgZ2V0dGVyKSB7XG4gXHRcdGlmKCFfX3dlYnBhY2tfcmVxdWlyZV9fLm8oZXhwb3J0cywgbmFtZSkpIHtcbiBcdFx0XHRPYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgbmFtZSwgeyBlbnVtZXJhYmxlOiB0cnVlLCBnZXQ6IGdldHRlciB9KTtcbiBcdFx0fVxuIFx0fTtcblxuIFx0Ly8gZGVmaW5lIF9fZXNNb2R1bGUgb24gZXhwb3J0c1xuIFx0X193ZWJwYWNrX3JlcXVpcmVfXy5yID0gZnVuY3Rpb24oZXhwb3J0cykge1xuIFx0XHRpZih0eXBlb2YgU3ltYm9sICE9PSAndW5kZWZpbmVkJyAmJiBTeW1ib2wudG9TdHJpbmdUYWcpIHtcbiBcdFx0XHRPYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgU3ltYm9sLnRvU3RyaW5nVGFnLCB7IHZhbHVlOiAnTW9kdWxlJyB9KTtcbiBcdFx0fVxuIFx0XHRPYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgJ19fZXNNb2R1bGUnLCB7IHZhbHVlOiB0cnVlIH0pO1xuIFx0fTtcblxuIFx0Ly8gY3JlYXRlIGEgZmFrZSBuYW1lc3BhY2Ugb2JqZWN0XG4gXHQvLyBtb2RlICYgMTogdmFsdWUgaXMgYSBtb2R1bGUgaWQsIHJlcXVpcmUgaXRcbiBcdC8vIG1vZGUgJiAyOiBtZXJnZSBhbGwgcHJvcGVydGllcyBvZiB2YWx1ZSBpbnRvIHRoZSBuc1xuIFx0Ly8gbW9kZSAmIDQ6IHJldHVybiB2YWx1ZSB3aGVuIGFscmVhZHkgbnMgb2JqZWN0XG4gXHQvLyBtb2RlICYgOHwxOiBiZWhhdmUgbGlrZSByZXF1aXJlXG4gXHRfX3dlYnBhY2tfcmVxdWlyZV9fLnQgPSBmdW5jdGlvbih2YWx1ZSwgbW9kZSkge1xuIFx0XHRpZihtb2RlICYgMSkgdmFsdWUgPSBfX3dlYnBhY2tfcmVxdWlyZV9fKHZhbHVlKTtcbiBcdFx0aWYobW9kZSAmIDgpIHJldHVybiB2YWx1ZTtcbiBcdFx0aWYoKG1vZGUgJiA0KSAmJiB0eXBlb2YgdmFsdWUgPT09ICdvYmplY3QnICYmIHZhbHVlICYmIHZhbHVlLl9fZXNNb2R1bGUpIHJldHVybiB2YWx1ZTtcbiBcdFx0dmFyIG5zID0gT2JqZWN0LmNyZWF0ZShudWxsKTtcbiBcdFx0X193ZWJwYWNrX3JlcXVpcmVfXy5yKG5zKTtcbiBcdFx0T2JqZWN0LmRlZmluZVByb3BlcnR5KG5zLCAnZGVmYXVsdCcsIHsgZW51bWVyYWJsZTogdHJ1ZSwgdmFsdWU6IHZhbHVlIH0pO1xuIFx0XHRpZihtb2RlICYgMiAmJiB0eXBlb2YgdmFsdWUgIT0gJ3N0cmluZycpIGZvcih2YXIga2V5IGluIHZhbHVlKSBfX3dlYnBhY2tfcmVxdWlyZV9fLmQobnMsIGtleSwgZnVuY3Rpb24oa2V5KSB7IHJldHVybiB2YWx1ZVtrZXldOyB9LmJpbmQobnVsbCwga2V5KSk7XG4gXHRcdHJldHVybiBucztcbiBcdH07XG5cbiBcdC8vIGdldERlZmF1bHRFeHBvcnQgZnVuY3Rpb24gZm9yIGNvbXBhdGliaWxpdHkgd2l0aCBub24taGFybW9ueSBtb2R1bGVzXG4gXHRfX3dlYnBhY2tfcmVxdWlyZV9fLm4gPSBmdW5jdGlvbihtb2R1bGUpIHtcbiBcdFx0dmFyIGdldHRlciA9IG1vZHVsZSAmJiBtb2R1bGUuX19lc01vZHVsZSA/XG4gXHRcdFx0ZnVuY3Rpb24gZ2V0RGVmYXVsdCgpIHsgcmV0dXJuIG1vZHVsZVsnZGVmYXVsdCddOyB9IDpcbiBcdFx0XHRmdW5jdGlvbiBnZXRNb2R1bGVFeHBvcnRzKCkgeyByZXR1cm4gbW9kdWxlOyB9O1xuIFx0XHRfX3dlYnBhY2tfcmVxdWlyZV9fLmQoZ2V0dGVyLCAnYScsIGdldHRlcik7XG4gXHRcdHJldHVybiBnZXR0ZXI7XG4gXHR9O1xuXG4gXHQvLyBPYmplY3QucHJvdG90eXBlLmhhc093blByb3BlcnR5LmNhbGxcbiBcdF9fd2VicGFja19yZXF1aXJlX18ubyA9IGZ1bmN0aW9uKG9iamVjdCwgcHJvcGVydHkpIHsgcmV0dXJuIE9iamVjdC5wcm90b3R5cGUuaGFzT3duUHJvcGVydHkuY2FsbChvYmplY3QsIHByb3BlcnR5KTsgfTtcblxuIFx0Ly8gX193ZWJwYWNrX3B1YmxpY19wYXRoX19cbiBcdF9fd2VicGFja19yZXF1aXJlX18ucCA9IFwiXCI7XG5cblxuIFx0Ly8gTG9hZCBlbnRyeSBtb2R1bGUgYW5kIHJldHVybiBleHBvcnRzXG4gXHRyZXR1cm4gX193ZWJwYWNrX3JlcXVpcmVfXyhfX3dlYnBhY2tfcmVxdWlyZV9fLnMgPSBcIi4vbWVkaWEvZWRpdG9yL2hleEVkaXQudHNcIik7XG4iLCIvLyBDb3B5cmlnaHQgKGMpIE1pY3Jvc29mdCBDb3Jwb3JhdGlvbi5cbi8vIExpY2Vuc2VkIHVuZGVyIHRoZSBNSVQgbGljZW5zZS5cblxuZXhwb3J0IGNsYXNzIEJ5dGVEYXRhIHtcbiAgICBwcml2YXRlIGRlY2ltYWw6IG51bWJlcjtcbiAgICBwcml2YXRlIGFkamFjZW50Qnl0ZXM6IEJ5dGVEYXRhW107XG5cblx0LyoqXG5cdCAqIEBkZXNjcmlwdGlvbiBDcmVhdGVzIGEgQnl0ZURhdGEgb2JqZWN0IHdoaWNoIGFjdHMgYXMgdGhlIGRhdGFsYXllciBmb3IgYSBzaW5nbGUgaGV4IHZhbHVlXG5cdCAqIEBwYXJhbSB1aW50OG51bSBUaGUgOGJpdCBudW1iZXIgZnJvbSB0aGUgZmlsZSB0byBiZSByZXByZXNlbnRlZFxuXHQgKi9cblx0Y29uc3RydWN0b3IodWludDhudW06IG51bWJlcikge1xuXHRcdHRoaXMuZGVjaW1hbCA9IHVpbnQ4bnVtO1xuXHRcdHRoaXMuYWRqYWNlbnRCeXRlcyA9IFtdO1xuXHR9XG5cblx0LyoqXG5cdCAqIEBkZXNjcmlwdGlvbiBBZGRzIGEgZ2l2ZW4gQnl0ZURhdGEgb2JqZWN0IGFzIGFkamFuY2VudCB0byB0aGUgY3VycmVudCBvbmUgKHV0aWxpemVkIGZvciBoaWdoZXIgdGhhbiA4Yml0IGNhbGN1bGF0aW9ucykgXG5cdCAqIEBwYXJhbSB7Qnl0ZURhdGF9IGJ5dGVfb2JqIFRoZSBCeXRlRGF0YSBvYnZqZWN0IHRvIGFkZCB0byB0aGUgYXJyYXlcblx0ICovXG5cdGFkZEFkamFjZW50Qnl0ZShieXRlX29iajogQnl0ZURhdGEpOiB2b2lkIHtcblx0XHR0aGlzLmFkamFjZW50Qnl0ZXMucHVzaChieXRlX29iaik7XG5cdH1cblxuXHQvKipcblx0ICogQGRlc2NyaXB0aW9uIFJldHVybnMgdGhlIGhleCByZXByZXNlbnRhdGlvbiBvZiB0aGUgQnl0ZURhdGEgb2JqZWN0XG5cdCAqIEByZXR1cm5zIHtzdHJpbmd9IFRoZSBCeXRlRGF0YSByZXByZXNlbnRlZCBhcyBhIGhleCBzdHJpbmdcblx0ICovXG5cdHRvSGV4KCk6IHN0cmluZyB7XG5cdFx0cmV0dXJuIHRoaXMuZGVjaW1hbC50b1N0cmluZygxNikudG9VcHBlckNhc2UoKTtcblx0fVxuXG5cdC8qKlxuXHQgKiBAZGVzY3JpcHRpb24gUmV0dXJucyB0aGUgOGJpdCB1bnNpZ25lZCBpbnQgcmVwcmVzZW50YXRpb24gb2YgdGhlIEJ5dGVEYXRhIG9iamVjdFxuXHQgKiBAcmV0dXJucyB7bnVtYmVyfSBUaGUgOCBiaXQgdW5zaWduZWQgaW50XG5cdCAqL1xuXHR0bzhiaXRVSW50KCk6IG51bWJlciB7XG5cdFx0cmV0dXJuIHRoaXMuZGVjaW1hbDtcblx0fVxuXG5cdC8qKlxuXHQgKiBAZGVzY3JpcHRpb24gQ29udmVydHMgdGhlIGJ5dGUgZGF0YSB0byBhIHV0Zi04IGNoYXJhY3RlclxuXHQgKiBAcGFyYW0ge2Jvb2xlYW59IGxpdHRsZUVuZGlhbiBXaGV0aGVyIG9yIG5vdCBpdCdzIHJlcHJlc2VudGVkIGluIGxpdHRsZSBlbmRpYW5cblx0ICogQHJldHVybnMge3N0cmluZ30gVGhlIHV0Zi04IGNoYXJhY3RlclxuXHQgKi9cblx0dG9VVEY4KGxpdHRsZUVuZGlhbjogYm9vbGVhbik6IHN0cmluZyB7XG5cdFx0bGV0IHVpbnQ4RGF0YSA9IFt0aGlzLnRvOGJpdFVJbnQoKV07XG5cdFx0Zm9yIChsZXQgaSA9IDA7IGkgPCAzICYmIGkgPCB0aGlzLmFkamFjZW50Qnl0ZXMubGVuZ3RoOyBpKyspIHtcblx0XHRcdHVpbnQ4RGF0YS5wdXNoKHRoaXMuYWRqYWNlbnRCeXRlc1tpXS50bzhiaXRVSW50KCkpO1xuXHRcdH1cblx0XHRpZiAoIWxpdHRsZUVuZGlhbikge1xuXHRcdFx0dWludDhEYXRhID0gdWludDhEYXRhLnJldmVyc2UoKTtcblx0XHR9XG5cdFx0Y29uc3QgdXRmOCA9IG5ldyBUZXh0RGVjb2RlcihcInV0Zi04XCIpLmRlY29kZShuZXcgVWludDhBcnJheSh1aW50OERhdGEpKTtcblx0XHQvLyBXZSBpdGVyYXRlIHRocm91Z2ggdGhlIHN0cmluZyBhbmQgaW1tZWRpYXRlbHkgcmV1dHJuIHRoZSBmaXJzdCBjaGFyYWN0ZXJcblx0XHRmb3IgKGNvbnN0IGNoYXIgb2YgdXRmOCkgcmV0dXJuIGNoYXI7XG5cdFx0cmV0dXJuIHV0Zjg7XG5cdH1cbn0iLCIvLyBDb3B5cmlnaHQgKGMpIE1pY3Jvc29mdCBDb3Jwb3JhdGlvbi5cbi8vIExpY2Vuc2VkIHVuZGVyIHRoZSBNSVQgbGljZW5zZS5cblxuaW1wb3J0IHsgdmlydHVhbEhleERvY3VtZW50LCBtZXNzYWdlSGFuZGxlciB9IGZyb20gXCIuL2hleEVkaXRcIjtcbmltcG9ydCB7IFZpcnR1YWxpemVkUGFja2V0IH0gZnJvbSBcIi4vdmlydHVhbERvY3VtZW50XCI7XG5pbXBvcnQgeyBCeXRlRGF0YSB9IGZyb20gXCIuL2J5dGVEYXRhXCI7XG5pbXBvcnQgeyBFZGl0TWVzc2FnZSB9IGZyb20gXCIuL2VkaXRIYW5kbGVyXCI7XG5cbi8qKlxuICogQGRlc2NyaXB0aW9uIEJ1ZmZlck9wdGlvbnMgdHlwZSB1c2VkIHRvIGRlc2NyaWJlIGhvdyBtYW55IGNodW5rcyBhcmUgd2FudGVkIGFib3ZlIGFuZCBiZWxvdyBhIGdpdmVuIGNodW5rIFxuICovXG5leHBvcnQgdHlwZSBCdWZmZXJPcHRpb25zID0gIHtcbiAgICB0b3BCdWZmZXJTaXplOiBudW1iZXI7XG4gICAgYm90dG9tQnVmZmVyU2l6ZTogbnVtYmVyO1xufVxuLyoqXG4gKiBAZGVzY3JpcHRpb24gQSBjaHVua2hhbmRsZXIgd2hpY2ggaG9sZHMgdGhlIGNodW5rcyBhbmQgaGFuZGxlcyByZXF1ZXN0aW5nIG5ldyBvbmVzXG4gKi9cbmV4cG9ydCBjbGFzcyBDaHVua0hhbmRsZXIge1xuICAgIHByaXZhdGUgY2h1bmtzOiBTZXQ8bnVtYmVyPjtcbiAgICBwcml2YXRlIF9jaHVua1NpemU6IG51bWJlclxuICAgIC8qKlxuICAgICAqIEBkZXNjcmlwdGlvbiBDb25zdHJ1Y3RzIGEgY2h1bmsgaGFuZGxlciB3aGljaCBoYW5kbGVzIGNodW5rcyBvZiBzaXplIGNodW5rU2l6ZVxuICAgICAqIEBwYXJhbSB7bnVtYmVyfSBjaHVua1NpemUgVGhlIHNpemUgb2YgdGhlIGNodW5rcyB3aGljaCB0aGUgY2h1bmtoYW5kbGVyIGhvbGRzXG4gICAgICovXG4gICAgY29uc3RydWN0b3IgKGNodW5rU2l6ZTogbnVtYmVyKSB7XG4gICAgICAgIHRoaXMuY2h1bmtzID0gbmV3IFNldDxudW1iZXI+KCk7XG4gICAgICAgIHRoaXMuX2NodW5rU2l6ZSA9IGNodW5rU2l6ZTtcbiAgICB9XG5cbiAgICAvKipcbiAgICAgKiBAZGVzY3JpcHRpb24gUmV0dXJucyB0aGUgc2l6ZSBvZiBhIGNodW5rIGluIHRoZSBjaHVuayBoYW5kbGVyXG4gICAgICogQHJldHVybnMge251bWJlcn0gdGhlIHNpemUgb2YgYSBjaHVua1xuICAgICAqL1xuICAgIHB1YmxpYyBnZXQgY2h1bmtTaXplKCk6IG51bWJlciB7XG4gICAgICAgIHJldHVybiB0aGlzLl9jaHVua1NpemU7XG4gICAgfVxuXG4gICAgLyoqXG4gICAgICogQGRlc2NyaXB0aW9uIFdoZXRoZXIgb3Igbm90IGEgY2h1bmsgaG9sZGluZyB0aGUgb2Zmc2V0IGlzIGJlaW5nIHRyYWNrZWQgYnkgdGhlIGNodW5raGFuZGxlclxuICAgICAqIEBwYXJhbSB7bnVtYmVyfSBvZmZzZXQgVGhlIG9mZnNldCB0byBjaGVjayBhZ2FpbnN0XG4gICAgICogQHJldHVybnMge2Jvb2xlYW59IHdoZXRoZXIgb3Igbm90IGEgY2h1bmsgY29udGFpbmluZyB0aGF0IG9mZnNldCBpcyBiZWluZyB0cmFja2VkXG4gICAgICovXG4gICAgcHVibGljIGhhc0NodW5rKG9mZnNldDogbnVtYmVyKTogYm9vbGVhbiB7XG4gICAgICAgIGNvbnN0IGNodW5rU3RhcnQgPSB0aGlzLnJldHJpZXZlQ2h1bmtTdGFydChvZmZzZXQpO1xuICAgICAgICByZXR1cm4gdGhpcy5jaHVua3MuaGFzKGNodW5rU3RhcnQpO1xuICAgIH1cbiAgICBcbiAgICAvKipcbiAgICAgKiBAZGVzY3JpcHRpb24gU2VuZHMgYSByZXF1ZXN0IHRvIHRoZSBleHRlbnNpb24gZm9yIHRoZSBwYWNrZXRzIHdoaWNoIHdvdWxkIG1ha2UgdXAgdGhlIHJlcXVlc3RlZCBjaHVua3NcbiAgICAgKiBAcGFyYW0ge251bWJlcn0gY2h1bmtTdGFydCBUaGUgc3RhcnQgb2YgdGhlIGNodW5rIHdoaWNoIHlvdSdyZSByZXF1ZXN0aW5nXG4gICAgICovXG4gICAgcHVibGljIGFzeW5jIHJlcXVlc3RNb3JlQ2h1bmtzKGNodW5rU3RhcnQ6IG51bWJlcik6IFByb21pc2U8dm9pZD4ge1xuICAgICAgICAvLyBJZiB0aGUgY2h1bmsgc3RhcnQgaXMgYWJvdmUgdGhlIGRvY3VtZW50IHNpemUgd2Uga25vdyBpdCB3aWxsIG5vdCBnaXZlIHVzIGFueXRoaW5nIGJhY2sgc28gd2UgZG9uJ3QgZG8gYW55dGhpbmdcbiAgICAgICAgaWYgKGNodW5rU3RhcnQgPj0gdmlydHVhbEhleERvY3VtZW50LmRvY3VtZW50U2l6ZSAmJiBjaHVua1N0YXJ0ICE9PSAwKSByZXR1cm47XG4gICAgICAgIC8vIFJlcXVlc3RzIHRoZSBjaHVua3MgZnJvbSB0aGUgZXh0ZW5zaW9uXG4gICAgICAgIHRyeSB7XG4gICAgICAgICAgICBjb25zdCByZXF1ZXN0ID0gYXdhaXQgbWVzc2FnZUhhbmRsZXIucG9zdE1lc3NhZ2VXaXRoUmVzcG9uc2UoXCJwYWNrZXRcIiwge1xuICAgICAgICAgICAgICAgIGluaXRpYWxPZmZzZXQ6IGNodW5rU3RhcnQsXG4gICAgICAgICAgICAgICAgbnVtRWxlbWVudHM6IHRoaXMuY2h1bmtTaXplXG4gICAgICAgICAgICB9KTtcbiAgICAgICAgICAgIHRoaXMucHJvY2Vzc0NodW5rcyhyZXF1ZXN0Lm9mZnNldCwgcmVxdWVzdC5kYXRhLCByZXF1ZXN0LmVkaXRzLCByZXF1ZXN0LmZpbGVTaXplKTtcbiAgICAgICAgfSBjYXRjaCAoZXJyKSB7XG4gICAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICAvKipcbiAgICAgKiBAZGVzY3JpcHRpb24gR2l2ZW4gYW4gb2Zmc2V0IHRlbGxzIHlvdSB3aGljaCBvZmZzZXQgYmVnaW5zIGl0IGNodW5rc1xuICAgICAqIEBwYXJhbSB7bnVtYmVyfSBvZmZzZXQgVGhlIG9mZnNldCB3aGljaCB5b3Ugd2FudCB0byBrbm93IHRoZSBjaHVuayBzdGFydCBvZlxuICAgICAqIEByZXR1cm5zIHtudW1iZXJ9IFRoZSBjaHVuayBzdGFydCBvZiB0aGUgcHJvdmlkZWQgb2Zmc2V0XG4gICAgICovXG4gICAgcHVibGljIHJldHJpZXZlQ2h1bmtTdGFydChvZmZzZXQ6IG51bWJlcik6IG51bWJlciB7XG4gICAgICAgIHJldHVybiBNYXRoLmZsb29yKG9mZnNldCAvIHRoaXMuY2h1bmtTaXplKSAqIHRoaXMuY2h1bmtTaXplO1xuICAgIH1cblxuICAgIC8qKlxuICAgICAqIEBkZXNjcmlwdGlvbiBDYWxsZWQgYnkgdGhlIHZpcnR1YWxEb2N1bWVudCB0byBlbnN1cmUgdGhlcmUgaXMgYnVmZmVyU2l6ZSBjaHVua3MgYWJvdmUgYW5kIGJlbG93IHRoZSBvZmZzZXQgcHJvdmlkZWRcbiAgICAgKiBAcGFyYW0ge251bWJlcn0gb2Zmc2V0IFRoZSBvZmZzZXQgZ2l2ZW4gdG8gY2hlY2sgdGhlIGJ1ZmZlciBhcm91bmRcbiAgICAgKiBAcGFyYW0ge0J1ZmZlck9wdGlvbnN9IGJ1ZmZlck9wdHMgVGhlIG9wdGlvbnMgZGVzY3JpYmluZyBob3cgbWFueSBjaHVua3MgYWJvdmUgYW5kIGJlbG93IHRoZSBnaXZlbiBvZmZzZXQgeW91IHdhbnRcbiAgICAgKiBAcmV0dXJucyB7UHJvbWlzZTx7cmVtb3ZlZDogbnVtYmVyW107IHJlcXVlc3RlZDogUHJvbWlzZTx2b2lkW10+fT59IEEgcHJvbWlzZSB3aXRoIGFuIGFycmF5IG9mIHJlbW92ZWQgY2h1bmsgc3RhcnRzIGFuZCBhIHByb21pc2Ugd2hpY2ggaXMgYXdhaXRpbmcgdGhlIHJlcXVlc3RlZCBjaHVua3NcbiAgICAgKi9cbiAgICBwdWJsaWMgYXN5bmMgZW5zdXJlQnVmZmVyKG9mZnNldDogbnVtYmVyLCBidWZmZXJPcHRzOiBCdWZmZXJPcHRpb25zKTogUHJvbWlzZTx7cmVtb3ZlZDogbnVtYmVyW107IHJlcXVlc3RlZDogUHJvbWlzZTx2b2lkW10+fT4ge1xuICAgICAgICBjb25zdCBjaHVua3NUb1JlcXVlc3Q6IFNldDxudW1iZXI+ID0gbmV3IFNldDxudW1iZXI+KCk7XG4gICAgICAgIGNvbnN0IGNodW5rU3RhcnQgPSB0aGlzLnJldHJpZXZlQ2h1bmtTdGFydChvZmZzZXQpO1xuXG4gICAgICAgIC8vIElmIGl0IGRvZXNuJ3QgaGF2ZSBldmVuIHRoZSBzdGFydGluZyBjaHVuayBpdCBtZWFucyB3ZSBtdXN0IGhhdmUgc2Nyb2xsZWQgZmFyIG91dHNpZGUgdGhlIHZpZXdwb3J0IGFuZCB3aWxsIG5lZWQgdG8gcmVxdWV0IHN0YXJ0aW5nIGNodW5rXG4gICAgICAgIC8vIFdlIGNhbiBhZGQgdGhpcyBldmVyeXRpbWUgc2luY2Ugd2UgY29tcHV0ZSBhIHNldCBkaWZmZXJlbmNlIGxhdGVyIGl0IHdpbGwgYmUgcmVtb3ZlZFxuICAgICAgICBjaHVua3NUb1JlcXVlc3QuYWRkKGNodW5rU3RhcnQpO1xuICAgICAgICAvLyBHZXQgdGhlIG9mZnNldHMgb2YgdGhlIGNodW5rcyB0aGF0IHdvdWxkIG1ha2UgdXAgdGhlIGJ1ZmZlcnNcbiAgICAgICAgZm9yIChsZXQgaSA9IDE7IGkgPD0gYnVmZmVyT3B0cy50b3BCdWZmZXJTaXplOyBpKysgKSB7XG4gICAgICAgICAgICBjaHVua3NUb1JlcXVlc3QuYWRkKE1hdGgubWF4KDAsIGNodW5rU3RhcnQgLSAoaSAqIHRoaXMuY2h1bmtTaXplKSkpO1xuICAgICAgICB9XG4gICAgICAgIGZvciAobGV0IGkgPSAxOyBpIDw9IGJ1ZmZlck9wdHMuYm90dG9tQnVmZmVyU2l6ZTsgaSsrICkge1xuICAgICAgICAgICAgY2h1bmtzVG9SZXF1ZXN0LmFkZChjaHVua1N0YXJ0ICsgKGkgKiB0aGlzLmNodW5rU2l6ZSkpO1xuICAgICAgICB9XG4gICAgICAgIC8vIFdlIGRvbid0IHJlcXVlc3QgY2h1bmtzIHdlIGFscmVhZHkgaGF2ZSBzbyB3ZSBmaWx0ZXIgdGhlbSBvdXQgaGVyZVxuICAgICAgICBjb25zdCBjaHVua3NUb1JlcXVlc3RBcnI6IG51bWJlcltdID0gWy4uLmNodW5rc1RvUmVxdWVzdF0uZmlsdGVyKHggPT4gIXRoaXMuY2h1bmtzLmhhcyh4KSk7XG4gICAgICAgIC8vSWYgaXQncyBpbnNpZGUgdGhlIGJ1ZmZlciAod2hpY2ggdGhlIGNodW5rc1RvUmVxdWVzdCBzZXQgaG9sZHMpIHRoZW4gd2Uga2VlcCBpdCwgZWxzZSBpdCdzIGRlbGV0ZWRcbiAgICAgICAgY29uc3QgY2h1bmtzT3V0c2lkZUJ1ZmZlcjogbnVtYmVyW10gPSBbLi4udGhpcy5jaHVua3NdLmZpbHRlcih4ID0+ICFjaHVua3NUb1JlcXVlc3QuaGFzKHgpKTtcbiAgICAgICAgXG4gICAgICAgIC8vIFdlIHN0b3AgdHJhY2tpbmcgdGhlIG9sZCBjaHVua3MgYW5kIHdlIHJlcXVlc3QgdGhlIG5ldyBvbmVzXG4gICAgICAgIGNodW5rc091dHNpZGVCdWZmZXIuZm9yRWFjaChjaHVuayA9PiB0aGlzLnJlbW92ZUNodW5rKGNodW5rKSk7XG4gICAgICAgIGNvbnN0IHJlcXVlc3RlZDogUHJvbWlzZTx2b2lkPltdID0gW107XG4gICAgICAgIGNodW5rc1RvUmVxdWVzdEFyci5mb3JFYWNoKGNodW5rT2Zmc2V0ID0+IHJlcXVlc3RlZC5wdXNoKHRoaXMucmVxdWVzdE1vcmVDaHVua3MoY2h1bmtPZmZzZXQpKSk7XG4gICAgICAgIGNvbnN0IHJlc3VsdCA9IHtcbiAgICAgICAgICAgIHJlbW92ZWQ6IGNodW5rc091dHNpZGVCdWZmZXIsXG4gICAgICAgICAgICByZXF1ZXN0ZWQ6IFByb21pc2UuYWxsKHJlcXVlc3RlZClcbiAgICAgICAgfTtcbiAgICAgICAgcmV0dXJuIHJlc3VsdDtcbiAgICB9XG5cbiAgICAvKipcbiAgICAgKiBAZGVzY3JpcHRpb24gSGFuZGxlcyB0aGUgaW5jb21pbmcgY2h1bmtzIGZyb20gdGhlIGV4dGVuc2lvbiAodGhpcyBnZXRzIGNhbGxlZCBieSB0aGUgbWVzc2FnZSBoYW5kbGVyKVxuICAgICAqIEBwYXJhbSB7bnVtYmVyfSBvZmZzZXQgVGhlIG9mZnNldCB3aGljaCB3YXMgcmVxdWVzdGRcbiAgICAgKiBAcGFyYW0ge1VpbnQ4QXJyYXl9IGRhdGEgVGhlIGRhdGEgd2hpY2ggd2FzIHJldHVybmVkIGJhY2tcbiAgICAgKiBAcGFyYW0ge251bWJlcn0gZmlsZVNpemUgVGhlIHNpemUgb2YgdGhlIGZpbGUsIHRoaXMgaXMgcGFzc2VkIGJhY2sgZnJvbSB0aGUgZXh0aG9zdCBhbmQgaGVscHMgdG8gZW5zdXJlIHRoZSB3ZWJ2aWV3IGFuZCBleHRob3N0IHNpemVzIGFyZSBzeW5jZWRcbiAgICAgKi9cbiAgICBwdWJsaWMgcHJvY2Vzc0NodW5rcyhvZmZzZXQ6IG51bWJlciwgZGF0YTogVWludDhBcnJheSwgZWRpdHM6IEVkaXRNZXNzYWdlW10sIGZpbGVTaXplOiBudW1iZXIpOiB2b2lkIHtcbiAgICAgICAgY29uc3QgcGFja2V0czogVmlydHVhbGl6ZWRQYWNrZXRbXSA9IFtdO1xuICAgICAgICBmb3IgKGxldCBpID0gMDsgaSA8IGRhdGEubGVuZ3RoOyBpKyspIHtcbiAgICAgICAgICAgIC8vIElmIGl0J3MgYSBjaHVuayBib3VuZGFyeSB3ZSB3YW50IHRvIG1ha2Ugc3VyZSB3ZSdyZSB0cmFja2luZyB0aGF0IGNodW5rXG4gICAgICAgICAgICBpZiAoKGkgKyBvZmZzZXQgKSAlIHRoaXMuY2h1bmtTaXplID09PSAwKSB7XG4gICAgICAgICAgICAgICAgdGhpcy5hZGRDaHVuayhpICsgb2Zmc2V0KTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIHBhY2tldHMucHVzaCh7XG4gICAgICAgICAgICAgICAgb2Zmc2V0OiBpICsgb2Zmc2V0LFxuICAgICAgICAgICAgICAgIGRhdGE6IG5ldyBCeXRlRGF0YShkYXRhW2ldKVxuICAgICAgICAgICAgfSk7XG4gICAgICAgICAgICAvLyBBdCB0aGUgdmVyeSBlbmQgd2Ugd2FudCB0aGUgcGx1cyBjZWxsLCBzbyB3ZSBhZGQgYSBkdW1teSBwYWNrZXQgdGhhdCBpcyBncmVhdGVyIHRoYW4gdGhlIGZpbGVzaXplXG4gICAgICAgICAgICBpZiAoaSArIG9mZnNldCArIDEgPT09IHZpcnR1YWxIZXhEb2N1bWVudC5kb2N1bWVudFNpemUpIHtcbiAgICAgICAgICAgICAgICBwYWNrZXRzLnB1c2goe1xuICAgICAgICAgICAgICAgICAgICBvZmZzZXQ6IGkgKyBvZmZzZXQgKyAxLFxuICAgICAgICAgICAgICAgICAgICBkYXRhOiBuZXcgQnl0ZURhdGEoMClcbiAgICAgICAgICAgICAgICB9KTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgICAvLyBJZiBpdCdzIGFuIGVtcHR5IGZpbGUgd2UganVzdCBzZW5kIG92ZXIgdGhlIGR1bW15IHBhY2tldCBmb3IgdGhlIHBsdXMgY2VsbFxuICAgICAgICBpZiAoZGF0YS5sZW5ndGggPT09IDAgJiYgZmlsZVNpemUgPT09IDApIHtcbiAgICAgICAgICAgIHBhY2tldHMucHVzaCh7XG4gICAgICAgICAgICAgICAgb2Zmc2V0OiAwLFxuICAgICAgICAgICAgICAgIGRhdGE6IG5ldyBCeXRlRGF0YSgwKVxuICAgICAgICAgICAgfSk7XG4gICAgICAgIH1cbiAgICAgICAgdmlydHVhbEhleERvY3VtZW50LnJlbmRlcihwYWNrZXRzKTtcbiAgICAgICAgdmlydHVhbEhleERvY3VtZW50LnJlZG8oZWRpdHMsIGZpbGVTaXplKTtcbiAgICB9XG4gICAgIFxuICAgIC8qKlxuICAgICAqIEBkZXNjcmlwdGlvbiBBZGRzIGEgY2h1bmsgd2l0aCB0aGUgZ2l2ZW4gY2h1bmsgb2Zmc2V0IHRvIHRoZSBoYW5kbGVyXG4gICAgICogQHBhcmFtIHtudW1iZXJ9IG9mZnNldCBUaGUgb2Zmc2V0IHdoaWNoIGhvbGRzIHRoZSBjaHVuayBzdGFydCBcbiAgICAgKi9cbiAgICBwdWJsaWMgYWRkQ2h1bmsob2Zmc2V0OiBudW1iZXIpOiB2b2lkIHtcbiAgICAgICAgdGhpcy5jaHVua3MuYWRkKG9mZnNldCk7XG4gICAgfVxuXG4gICAgLyoqXG4gICAgICogQGRlc2NyaXB0aW9uIERlbGV0ZXMgYSBjaHVuayB3aXRoIHRoZSBnaXZlbiBjaHVuayBvZmZzZXQgdG8gdGhlIGhhbmRsZXJcbiAgICAgKiBAcGFyYW0ge251bWJlcn0gb2Zmc2V0IFRoZSBvZmZzZXQgd2hpY2ggaG9sZHMgdGhlIGNodW5rIHN0YXJ0IFxuICAgICAqL1xuICAgIHB1YmxpYyByZW1vdmVDaHVuayhvZmZzZXQ6IG51bWJlcik6IHZvaWQge1xuICAgICAgICB0aGlzLmNodW5rcy5kZWxldGUob2Zmc2V0KTtcbiAgICB9XG5cbiAgICAvKipcbiAgICAgKiBAZGVzY3JpcHRpb24gR2V0dGVyIGZvciBhbGwgdGhlIGNodW5rcyBpbiB0aGUgY2h1bmsgaGFuZGxlclxuICAgICAqIEByZXR1cm5zIHtTZXQ8bnVtZXI+fSB0aGUgc3RhcnRpbmcgb2Zmc2V0cyBvZiBhbGwgdGhlIGNodW5rcyBiZWluZyB0cmFja2VkXG4gICAgICovXG4gICAgcHVibGljIGdldCBhbGxDaHVua3MoKTogU2V0PG51bWJlcj4ge1xuICAgICAgICByZXR1cm4gdGhpcy5jaHVua3M7XG4gICAgfVxufSIsIi8vIENvcHlyaWdodCAoYykgTWljcm9zb2Z0IENvcnBvcmF0aW9uLlxuLy8gTGljZW5zZWQgdW5kZXIgdGhlIE1JVCBsaWNlbnNlLlxuXG5pbXBvcnQgeyBCeXRlRGF0YSB9IGZyb20gXCIuL2J5dGVEYXRhXCI7XG5pbXBvcnQgeyBtZXNzYWdlSGFuZGxlciB9IGZyb20gXCIuL2hleEVkaXRcIjtcblxuLy8gQ2xhc3MgcmVzcG9uc2libGUgZm9yIG5vdGlmeWluZyB0aGUgZGF0YSBpbnNwZWN0b3IgdmlldyBvZiB0aGUgbmVjZXNzYXJ5IGVkaXRvciBpbmZvcm1hdGlvblxuZXhwb3J0IGFic3RyYWN0IGNsYXNzIERhdGFJbnNwZWN0b3JIYW5kbGVyIHtcblxuICAvKipcbiAgICogQGRlc2NyaXB0aW9uIFNlbmRzIGEgbWVzc2FnZSB0byB0aGUgZXh0IGhvc3QgLT4gZGF0YSBpbnNwZWN0b3IgdmlldyB0byBub3RpZnkgdGhlIGluc3BlY3RvciB0byBjbGVhclxuICAgKi9cbiAgcHVibGljIHN0YXRpYyBjbGVhckluc3BlY3RvcigpOiB2b2lkIHtcbiAgICBtZXNzYWdlSGFuZGxlci5wb3N0TWVzc2FnZShcImRhdGFJbnNwZWN0b3JcIiwge1xuICAgICAgbWV0aG9kOiBcImNsZWFyXCJcbiAgICB9KTtcbiAgfVxuXG4gIC8qKlxuICAgKiBAZGVzY3JpcHRpb24gU2VuZHMgdGhlIHNlbGVjdGVkIGJ5dGVzIHRvIHRoZSBpbnNwZWN0b3IgdmlldyB0byB1cGRhdGUgaXRcbiAgICogQHBhcmFtIGJ5dGVfb2JqIFRoZSBieXRlZGF0YSBvYmplY3QgcmVwcmVzZW50aW5nIHRoZSBzZWxlY3RlZCBieXRlc1xuICAgKi9cbiAgcHVibGljIHN0YXRpYyB1cGRhdGVJbnNwZWN0b3IoYnl0ZV9vYmo6IEJ5dGVEYXRhKTogdm9pZCB7XG4gICAgbWVzc2FnZUhhbmRsZXIucG9zdE1lc3NhZ2UoXCJkYXRhSW5zcGVjdG9yXCIsIHtcbiAgICAgIG1ldGhvZDogXCJ1cGRhdGVcIixcbiAgICAgIGJ5dGVEYXRhOiBieXRlX29iaiwgXG4gICAgfSk7XG4gIH1cbn0iLCIvLyBDb3B5cmlnaHQgKGMpIE1pY3Jvc29mdCBDb3Jwb3JhdGlvbi5cbi8vIExpY2Vuc2VkIHVuZGVyIHRoZSBNSVQgbGljZW5zZS5cblxuaW1wb3J0IHsgZ2V0RWxlbWVudHNXaXRoR2l2ZW5PZmZzZXQsIHVwZGF0ZUFzY2lpVmFsdWUsIGdldEVsZW1lbnRzT2Zmc2V0IH0gZnJvbSBcIi4vdXRpbFwiO1xuaW1wb3J0IHsgQnl0ZURhdGEgfSBmcm9tIFwiLi9ieXRlRGF0YVwiO1xuaW1wb3J0IHsgbWVzc2FnZUhhbmRsZXIsIHZpcnR1YWxIZXhEb2N1bWVudCB9IGZyb20gXCIuL2hleEVkaXRcIjtcbmltcG9ydCB7IFNlbGVjdEhhbmRsZXIgfSBmcm9tIFwiLi9zZWxlY3RIYW5kbGVyXCI7XG5cbmludGVyZmFjZSBEb2N1bWVudEVkaXQge1xuICAgIG9mZnNldDogbnVtYmVyO1xuICAgIHByZXZpb3VzVmFsdWU6IHN0cmluZyB8IHVuZGVmaW5lZDtcbiAgICBuZXdWYWx1ZTogc3RyaW5nIHwgdW5kZWZpbmVkO1xuICAgIGVsZW1lbnQ6IEhUTUxTcGFuRWxlbWVudCB8IHVuZGVmaW5lZDtcbn1cblxuLy8gVGhpcyBpcyB3aGF0IGFuIGVkaXQgdG8vZnJvbSB0aGUgZXh0ZW5zaW9uIGhvc3QgbG9va3MgbGlrZVxuZXhwb3J0IGludGVyZmFjZSBFZGl0TWVzc2FnZSB7XG4gICAgcmVhZG9ubHkgb2xkVmFsdWU6IG51bWJlciB8IHVuZGVmaW5lZDtcbiAgICByZWFkb25seSBuZXdWYWx1ZTogbnVtYmVyIHwgdW5kZWZpbmVkO1xuICAgIHJlYWRvbmx5IG9mZnNldDogbnVtYmVyO1xuICAgIHJlYWRvbmx5IHNhbWVPbkRpc2s6IGJvb2xlYW47XG59XG5cbi8qKlxuICogQGRlc2NyaXB0aW9uIENsYXNzIHJlc3BvbnNpYmxlIGZvciBoYW5kbGluZyBlZGl0cyB3aXRoaW4gdGhlIHZpcnR1YWwgZG9jdW1lbnRcbiAqL1xuZXhwb3J0IGNsYXNzIEVkaXRIYW5kbGVyIHtcbiAgICBwcml2YXRlIHBlbmRpbmdFZGl0OiBEb2N1bWVudEVkaXQgfCB1bmRlZmluZWQ7XG5cbiAgICBjb25zdHJ1Y3RvcigpIHtcbiAgICAgICAgdGhpcy5wZW5kaW5nRWRpdCA9IHVuZGVmaW5lZDtcbiAgICB9XG5cbiAgICAvKipcbiAgICAgKiBAZGVzY3JpcHRpb24gSGFuZGxlcyB3aGVuIGEgdXNlciBzdGFydHMgdHlwaW5nIG9uIGEgaGV4IGVsZW1lbnRcbiAgICAgKiBAcGFyYW0ge0hUTUxTcGFuRWxlbWVudH0gZWxlbWVudCBUaGUgZWxlbWVudCB3aGljaCB0aGUga2V5cHJlc3Mgd2FzIGZpcmVkIG9uXG4gICAgICogQHBhcmFtIHtzdHJpbmd9IGtleVByZXNzZWQgVGhlIGtleSB3aGljaCB3YXMgcHJlc3NlZFxuICAgICAqL1xuICAgIHB1YmxpYyBhc3luYyBlZGl0SGV4KGVsZW1lbnQ6IEhUTUxTcGFuRWxlbWVudCwga2V5UHJlc3NlZDogc3RyaW5nKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgICAgIC8vIElmIHRoZSB1c2VyIHByZXNzZXMgZXNjYXBlIGFuZCB0aGVyZSBpcyBhIGN1cnJlbnQgZWRpdCB0aGVuIHdlIGp1c3QgcmV2ZXJ0IHRoZSBjZWxsIGFzIGlmIG5vIGVkaXQgaGFzIGhhcHBlbmVkXG4gICAgICAgIGlmIChrZXlQcmVzc2VkID09PSBcIkVzY2FwZVwiICYmIHRoaXMucGVuZGluZ0VkaXQgJiYgdGhpcy5wZW5kaW5nRWRpdC5wcmV2aW91c1ZhbHVlKSB7XG4gICAgICAgICAgICBlbGVtZW50LmlubmVyVGV4dCA9IHRoaXMucGVuZGluZ0VkaXQucHJldmlvdXNWYWx1ZTtcbiAgICAgICAgICAgIGVsZW1lbnQuY2xhc3NMaXN0LnJlbW92ZShcImVkaXRpbmdcIik7XG4gICAgICAgICAgICB0aGlzLnBlbmRpbmdFZGl0ID0gdW5kZWZpbmVkO1xuICAgICAgICB9XG4gICAgICAgIC8vIElmIGl0J3Mgbm90IGEgdmFsaWQgaGV4IGlucHV0IG9yIGRlbGV0ZSB3ZSBpZ25vcmUgaXRcbiAgICAgICAgY29uc3QgcmVnZXggPSBuZXcgUmVnRXhwKC9eW2EtZkEtRjAtOV0kL2dtKTtcbiAgICAgICAgaWYgKGtleVByZXNzZWQubWF0Y2gocmVnZXgpID09PSBudWxsICYmIGtleVByZXNzZWQgIT09IFwiRGVsZXRlXCIpIHtcbiAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuXG4gICAgICAgIGNvbnN0IG9mZnNldDogbnVtYmVyID0gZ2V0RWxlbWVudHNPZmZzZXQoZWxlbWVudCk7XG4gICAgICAgIGlmICghdGhpcy5wZW5kaW5nRWRpdCB8fCB0aGlzLnBlbmRpbmdFZGl0Lm9mZnNldCAhPSBvZmZzZXQpIHtcbiAgICAgICAgICAgIHRoaXMucGVuZGluZ0VkaXQgPSB7XG4gICAgICAgICAgICAgICAgb2Zmc2V0OiBvZmZzZXQsXG4gICAgICAgICAgICAgICAgcHJldmlvdXNWYWx1ZTogZWxlbWVudC5pbm5lclRleHQgPT09IFwiK1wiID8gdW5kZWZpbmVkIDogZWxlbWVudC5pbm5lclRleHQsXG4gICAgICAgICAgICAgICAgbmV3VmFsdWU6IFwiXCIsXG4gICAgICAgICAgICAgICAgZWxlbWVudDogZWxlbWVudFxuICAgICAgICAgICAgfTtcbiAgICAgICAgfVxuICAgICAgICBlbGVtZW50LmNsYXNzTGlzdC5hZGQoXCJlZGl0aW5nXCIpO1xuICAgICAgICBlbGVtZW50LmlubmVyVGV4dCA9IGVsZW1lbnQuaW5uZXJUZXh0LnRyaW1SaWdodCgpO1xuICAgICAgICAvLyBXaGVuIHRoZSB1c2VyIGhpdHMgZGVsZXRlXG4gICAgICAgIGlmIChrZXlQcmVzc2VkID09PSBcIkRlbGV0ZVwiKSB7XG4gICAgICAgICAgICBlbGVtZW50LmlubmVyVGV4dCA9IFwiICBcIjtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIC8vIFRoaXMgaGFuZGxlcyB3aGVuIHRoZSB1c2VyIHByZXNzZXMgdGhlIGZpcnN0IGNoYXJhY3RlciBlcmFzaW5nIHRoZSBvbGQgdmFsdWUgdnMgYWRkaW5nIHRvIHRoZSBjdXJyZW50bHkgZWRpdGVkIHZhbHVlXG4gICAgICAgICAgICBlbGVtZW50LmlubmVyVGV4dCA9IGVsZW1lbnQuaW5uZXJUZXh0Lmxlbmd0aCAhPT0gMSB8fCBlbGVtZW50LmlubmVyVGV4dCA9PT0gXCIrXCIgPyBgJHtrZXlQcmVzc2VkLnRvVXBwZXJDYXNlKCl9IGAgOiBlbGVtZW50LmlubmVyVGV4dCArIGtleVByZXNzZWQudG9VcHBlckNhc2UoKTtcbiAgICAgICAgfVxuXG4gICAgICAgIHRoaXMucGVuZGluZ0VkaXQubmV3VmFsdWUgPSBlbGVtZW50LmlubmVyVGV4dDtcbiAgICAgICAgaWYgKGVsZW1lbnQuaW5uZXJUZXh0LnRyaW1SaWdodCgpLmxlbmd0aCA9PSAyKSB7XG4gICAgICAgICAgICBlbGVtZW50LmNsYXNzTGlzdC5yZW1vdmUoXCJhZGQtY2VsbFwiKTtcbiAgICAgICAgICAgIC8vIE5vdCByZWFsbHkgYW4gZWRpdCBpZiBub3RoaW5nIGNoYW5nZWRcbiAgICAgICAgICAgIGlmICh0aGlzLnBlbmRpbmdFZGl0Lm5ld1ZhbHVlID09IHRoaXMucGVuZGluZ0VkaXQucHJldmlvdXNWYWx1ZSkge1xuICAgICAgICAgICAgICAgIHRoaXMucGVuZGluZ0VkaXQgPSB1bmRlZmluZWQ7XG4gICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgYXdhaXQgdGhpcy5zZW5kRWRpdFRvRXh0SG9zdChbdGhpcy5wZW5kaW5nRWRpdF0pO1xuICAgICAgICAgICAgdGhpcy51cGRhdGVBc2NpaShlbGVtZW50LmlubmVyVGV4dCwgb2Zmc2V0KTtcbiAgICAgICAgICAgIGVsZW1lbnQuY2xhc3NMaXN0LmFkZChcImVkaXRlZFwiKTtcbiAgICAgICAgICAgIC8vIE1lYW5zIHRoZSBsYXN0IGNlbGwgb2YgdGhlIGRvY3VtZW50IHdhcyBmaWxsZWQgaW4gc28gd2UgYWRkIGFub3RoZXIgcGxhY2Vob2xkZXIgYWZ0ZXJ3YXJkc1xuICAgICAgICAgICAgaWYgKCF0aGlzLnBlbmRpbmdFZGl0LnByZXZpb3VzVmFsdWUpIHtcbiAgICAgICAgICAgICAgICB2aXJ0dWFsSGV4RG9jdW1lbnQuY3JlYXRlQWRkQ2VsbCgpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgdGhpcy5wZW5kaW5nRWRpdCA9IHVuZGVmaW5lZDtcbiAgICAgICAgfVxuICAgIH1cblxuICAgIC8qKlxuICAgICAqIEBkZXNjcmlwdGlvbiBIYW5kbGVzIHdoZW4gdGhlIHVzZXIgc3RhcnRzIHR5cGluZyBvbiBhbiBhc2NpaSBlbGVtZW50XG4gICAgICogQHBhcmFtIHtIVE1MU3BhbkVsZW1lbnR9IGVsZW1lbnQgVGhlIGVsZW1lbnQgd2hpY2ggdGhlIGtleXN0cm9rZSB3YXMgZmlyZWQgb25cbiAgICAgKiBAcGFyYW0ge3N0cmluZ30ga2V5UHJlc3NlZCBUaGUga2V5IHdoaWNoIHdhcyBwcmVzc2VkXG4gICAgICovXG4gICAgcHVibGljIGFzeW5jIGVkaXRBc2NpaShlbGVtZW50OiBIVE1MU3BhbkVsZW1lbnQsIGtleVByZXNzZWQ6IHN0cmluZyk6IFByb21pc2U8dm9pZD4ge1xuICAgICAgICAvLyBXZSBkb24ndCB3YW50IHRvIGRvIGFueXRoaW5nIGlmIHRoZSB1c2VyIHByZXNzZXMgYSBrZXkgc3VjaCBhcyBob21lIGV0YyB3aGljaCB3aWxsIHJlZ2lzdGVyIGFzIGdyZWF0ZXIgdGhhbiAxIGNoYXJcbiAgICAgICAgaWYgKGtleVByZXNzZWQubGVuZ3RoICE9IDEpIHJldHVybjtcbiAgICAgICAgLy8gTm8gbmVlZCB0byBjYWxsIGl0IGVkaXRlZCBpZiBpdCdzIHRoZSBzYW1lIHZhbHVlXG4gICAgICAgIGlmIChlbGVtZW50LmlubmVyVGV4dCA9PT0ga2V5UHJlc3NlZCkgcmV0dXJuO1xuICAgICAgICBjb25zdCBvZmZzZXQ6IG51bWJlciA9IGdldEVsZW1lbnRzT2Zmc2V0KGVsZW1lbnQpO1xuICAgICAgICBjb25zdCBoZXhFbGVtZW50ID0gZ2V0RWxlbWVudHNXaXRoR2l2ZW5PZmZzZXQob2Zmc2V0KVswXTtcbiAgICAgICAgLy8gV2Ugc3RvcmUgYWxsIHBlbmRpbmcgZWRpdHMgYXMgaGV4IGFzIGFzY2lpIGlzbid0IGFsd2F5cyByZXByZXNlbnRhdGl2ZSBkdWUgdG8gY29udHJvbCBjaGFyYWN0ZXJzXG4gICAgICAgIHRoaXMucGVuZGluZ0VkaXQgPSB7XG4gICAgICAgICAgICBvZmZzZXQ6IG9mZnNldCxcbiAgICAgICAgICAgIHByZXZpb3VzVmFsdWU6IGhleEVsZW1lbnQuaW5uZXJUZXh0ID09PSBcIitcIiA/IHVuZGVmaW5lZCA6IGhleEVsZW1lbnQuaW5uZXJUZXh0LFxuICAgICAgICAgICAgbmV3VmFsdWU6IGtleVByZXNzZWQuY2hhckNvZGVBdCgwKS50b1N0cmluZygxNikudG9VcHBlckNhc2UoKSxcbiAgICAgICAgICAgIGVsZW1lbnQ6IGVsZW1lbnRcbiAgICAgICAgfTtcbiAgICAgICAgZWxlbWVudC5jbGFzc0xpc3QucmVtb3ZlKFwiYWRkLWNlbGxcIik7XG4gICAgICAgIGVsZW1lbnQuY2xhc3NMaXN0LmFkZChcImVkaXRpbmdcIik7XG4gICAgICAgIGVsZW1lbnQuY2xhc3NMaXN0LmFkZChcImVkaXRlZFwiKTtcbiAgICAgICAgdGhpcy51cGRhdGVBc2NpaSh0aGlzLnBlbmRpbmdFZGl0Lm5ld1ZhbHVlLCBvZmZzZXQpO1xuICAgICAgICB0aGlzLnVwZGF0ZUhleChrZXlQcmVzc2VkLCBvZmZzZXQpO1xuICAgICAgICBhd2FpdCB0aGlzLnNlbmRFZGl0VG9FeHRIb3N0KFt0aGlzLnBlbmRpbmdFZGl0XSk7XG4gICAgICAgIC8vIE1lYW5zIHRoZSBsYXN0IGNlbGwgb2YgdGhlIGRvY3VtZW50IHdhcyBmaWxsZWQgaW4gc28gd2UgYWRkIGFub3RoZXIgcGxhY2Vob2xkZXIgYWZ0ZXJ3YXJkc1xuICAgICAgICBpZiAoIXRoaXMucGVuZGluZ0VkaXQucHJldmlvdXNWYWx1ZSkge1xuICAgICAgICAgICAgdmlydHVhbEhleERvY3VtZW50LmNyZWF0ZUFkZENlbGwoKTtcbiAgICAgICAgfVxuICAgICAgICB0aGlzLnBlbmRpbmdFZGl0ID0gdW5kZWZpbmVkO1xuICAgIH1cblxuICAgIC8qKlxuICAgICAqIEBkZXNjcmlwdGlvbiBHaXZlbiBhIGhleCB2YWx1ZSB1cGRhdGVzIHRoZSByZXNwZWN0aXZlIGFzY2lpIHZhbHVlXG4gICAgICogQHBhcmFtIHtzdHJpbmcgfCB1bmRlZmluZWR9IGhleFZhbHVlIFRoZSBoZXggdmFsdWUgdG8gY29udmVydCB0byBhc2NpaVxuICAgICAqIEBwYXJhbSB7bnVtYmVyfSBvZmZzZXQgVGhlIG9mZnNldCBvZiB0aGUgYXNjaWkgdmFsdWUgdG8gdXBkYXRlXG4gICAgICovXG4gICAgcHJpdmF0ZSB1cGRhdGVBc2NpaShoZXhWYWx1ZTogc3RyaW5nIHwgdW5kZWZpbmVkLCBvZmZzZXQ6IG51bWJlcik6IHZvaWQge1xuICAgICAgICAvLyBGb3Igbm93IGlmIGl0J3MgdW5kZWZpbmVkIHdlIHdpbGwganVzdCBpZ25vcmUgaXQsIGJ1dCB0aGlzIHdvdWxkIGJlIHRoZSBkZWxldGUgY2FzZVxuICAgICAgICBpZiAoIWhleFZhbHVlKSByZXR1cm47XG4gICAgICAgIC8vIFRoZSB3YXkgdGhlIERPTSBpcyBjb25zdHJ1Y3RlZCB0aGUgYXNjaWkgZWxlbWVudCB3aWxsIGFsd2F5cyBiZSB0aGUgc2Vjb25kIG9uZVxuICAgICAgICBjb25zdCBhc2NpaSA9IGdldEVsZW1lbnRzV2l0aEdpdmVuT2Zmc2V0KG9mZnNldClbMV07XG4gICAgICAgIGFzY2lpLmNsYXNzTGlzdC5yZW1vdmUoXCJhZGQtY2VsbFwiKTtcbiAgICAgICAgdXBkYXRlQXNjaWlWYWx1ZShuZXcgQnl0ZURhdGEocGFyc2VJbnQoaGV4VmFsdWUsIDE2KSksIGFzY2lpKTtcbiAgICAgICAgYXNjaWkuY2xhc3NMaXN0LmFkZChcImVkaXRlZFwiKTtcbiAgICB9XG5cbiAgICAvKipcbiAgICAgKiBAZGVzY3JpcHRpb24gR2l2ZW4gYW4gYXNjaWkgdmFsdWUgdXBkYXRlcyB0aGUgcmVzcGVjdGl2ZSBoZXggdmFsdWVcbiAgICAgKiBAcGFyYW0ge3N0cmluZ30gYXNjaWlWYWx1ZSBUaGUgYXNjaWkgdmFsdWUgdG8gY29udmVydCB0byBoZXhcbiAgICAgKiBAcGFyYW0ge251bWJlcn0gb2Zmc2V0IFRoZSBvZmZzZXQgb2YgdGhlIGhleCB2YWx1ZSB0byB1cGRhdGVcbiAgICAgKi9cbiAgICBwcml2YXRlIHVwZGF0ZUhleChhc2NpaVZhbHVlOiBzdHJpbmcsIG9mZnNldDogbnVtYmVyKTogdm9pZCB7XG4gICAgICAgIC8vIFRoZSB3YXkgdGhlIERPTSBpcyBjb25zdHJ1Y3RlZCB0aGUgaGV4IGVsZW1lbnQgd2lsbCBhbHdheXMgYmUgdGhlIGZpcnN0IG9uZVxuICAgICAgICBjb25zdCBoZXggPSBnZXRFbGVtZW50c1dpdGhHaXZlbk9mZnNldChvZmZzZXQpWzBdO1xuICAgICAgICBoZXguaW5uZXJUZXh0ID0gYXNjaWlWYWx1ZS5jaGFyQ29kZUF0KDApLnRvU3RyaW5nKDE2KS50b1VwcGVyQ2FzZSgpO1xuICAgICAgICBoZXguY2xhc3NMaXN0LnJlbW92ZShcImFkZC1jZWxsXCIpO1xuICAgICAgICBoZXguY2xhc3NMaXN0LmFkZChcImVkaXRlZFwiKTtcbiAgICB9XG5cbiAgICAvKipcbiAgICAgKiBAZGVzY3JpcHRpb24gQ29tcGxldGVzIHRoZSBjdXJyZW50IGVkaXQsIHRoaXMgaXMgdXNlZCBpZiB0aGUgdXNlciBuYXZpZ2F0ZXMgb2ZmIHRoZSBjZWxsIGFuZCBpdCB3YXNuJ3QgZG9uZSBiZWluZyBlZGl0ZWRcbiAgICAgKi9cbiAgICBwdWJsaWMgYXN5bmMgY29tcGxldGVQZW5kaW5nRWRpdHMoKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgICAgIGlmICh0aGlzLnBlbmRpbmdFZGl0ICYmIHRoaXMucGVuZGluZ0VkaXQuZWxlbWVudCAmJiB0aGlzLnBlbmRpbmdFZGl0Lm5ld1ZhbHVlKSB7XG4gICAgICAgICAgICAvLyBXZSBkb24ndCB3YW50IHRvIHN0b3AgdGhlIGVkaXQgaWYgaXQgaXMgc2VsZWN0ZWQgYXMgdGhhdCBjYW4gbWVhbiB0aGUgdXNlciB3aWxsIGJlIG1ha2luZyBmdXJ0aGVyIGVkaXRzXG4gICAgICAgICAgICBpZiAodGhpcy5wZW5kaW5nRWRpdC5lbGVtZW50LmNsYXNzTGlzdC5jb250YWlucyhcInNlbGVjdGVkXCIpKSByZXR1cm47XG4gICAgICAgICAgICAvLyBFbnN1cmUgdGhlIGhleCB2YWx1ZSBoYXMgMiBjaGFyYWN0ZXJzLCBpZiBub3Qgd2UgYWRkIGEgMCBpbiBmcm9udFxuICAgICAgICAgICAgdGhpcy5wZW5kaW5nRWRpdC5uZXdWYWx1ZSA9IFwiMDBcIiArIHRoaXMucGVuZGluZ0VkaXQubmV3VmFsdWUudHJpbVJpZ2h0KCk7XG4gICAgICAgICAgICB0aGlzLnBlbmRpbmdFZGl0Lm5ld1ZhbHVlID0gdGhpcy5wZW5kaW5nRWRpdC5uZXdWYWx1ZS5zbGljZSh0aGlzLnBlbmRpbmdFZGl0Lm5ld1ZhbHVlLmxlbmd0aCAtIDIpO1xuICAgICAgICAgICAgdGhpcy5wZW5kaW5nRWRpdC5lbGVtZW50LmNsYXNzTGlzdC5yZW1vdmUoXCJlZGl0aW5nXCIpO1xuICAgICAgICAgICAgdGhpcy5wZW5kaW5nRWRpdC5lbGVtZW50LmlubmVyVGV4dCA9IHRoaXMucGVuZGluZ0VkaXQubmV3VmFsdWU7XG4gICAgICAgICAgICAvLyBObyBlZGl0IHJlYWxseSBoYXBwZW5lZCBzbyB3ZSBkb24ndCB3YW50IGl0IHRvIHVwZGF0ZSB0aGUgZXh0IGhvc3RcbiAgICAgICAgICAgIGlmICh0aGlzLnBlbmRpbmdFZGl0Lm5ld1ZhbHVlID09PSB0aGlzLnBlbmRpbmdFZGl0LnByZXZpb3VzVmFsdWUpIHtcbiAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICB0aGlzLnVwZGF0ZUFzY2lpKHRoaXMucGVuZGluZ0VkaXQubmV3VmFsdWUsIHRoaXMucGVuZGluZ0VkaXQub2Zmc2V0KTtcbiAgICAgICAgICAgIHRoaXMucGVuZGluZ0VkaXQuZWxlbWVudC5jbGFzc0xpc3QuYWRkKFwiZWRpdGVkXCIpO1xuICAgICAgICAgICAgdGhpcy5wZW5kaW5nRWRpdC5lbGVtZW50LmNsYXNzTGlzdC5yZW1vdmUoXCJhZGQtY2VsbFwiKTtcbiAgICAgICAgICAgIGF3YWl0IHRoaXMuc2VuZEVkaXRUb0V4dEhvc3QoW3RoaXMucGVuZGluZ0VkaXRdKTtcbiAgICAgICAgICAgIGlmICghdGhpcy5wZW5kaW5nRWRpdC5wcmV2aW91c1ZhbHVlKSB7XG4gICAgICAgICAgICAgICAgdmlydHVhbEhleERvY3VtZW50LmNyZWF0ZUFkZENlbGwoKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIHRoaXMucGVuZGluZ0VkaXQgPSB1bmRlZmluZWQ7XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICAvKipcbiAgICAgKiBAZGVzY3JpcHRpb24gR2l2ZW4gYSBsaXN0IG9mIGVkaXRzIHNlbmRzIGl0IHRvIHRoZSBleHRob3N0IHNvIHRoYXQgdGhlIGV4dCBob3N0IGFuZCB3ZWJ2aWV3IGFyZSBpbiBzeW5jXG4gICAgICogQHBhcmFtIHtEb2N1bWVudEVkaXR9IGVkaXRzIFRoZSBlZGl0cyB0byBzZW5kIHRvIHRoZSBleHRob3N0XG4gICAgICovXG4gICAgcHJpdmF0ZSBhc3luYyBzZW5kRWRpdFRvRXh0SG9zdChlZGl0czogRG9jdW1lbnRFZGl0W10pOiBQcm9taXNlPHZvaWQ+IHtcbiAgICAgICAgY29uc3QgZXh0SG9zdE1lc3NhZ2U6IEVkaXRNZXNzYWdlW10gPSBbXTtcbiAgICAgICAgZm9yIChjb25zdCBlZGl0IG9mIGVkaXRzKSB7XG4gICAgICAgICAgICAvLyBUaGUgZXh0IGhvc3Qgb25seSBhY2NlcHRzIDhiaXQgdW5zaWduZWQgaW50cywgc28gd2UgbXVzdCBjb252ZXJ0IHRoZSBlZGl0cyBiYWNrIGludG8gdGhhdCByZXByZXNlbnRhdGlvblxuICAgICAgICAgICAgY29uc3Qgb2xkVmFsdWUgPSBlZGl0LnByZXZpb3VzVmFsdWUgPyBwYXJzZUludChlZGl0LnByZXZpb3VzVmFsdWUsIDE2KSA6IHVuZGVmaW5lZDtcbiAgICAgICAgICAgIGNvbnN0IG5ld1ZhbHVlID0gZWRpdC5uZXdWYWx1ZSA/IHBhcnNlSW50KGVkaXQubmV3VmFsdWUsIDE2KSA6IHVuZGVmaW5lZDtcbiAgICAgICAgICAgIGNvbnN0IGN1cnJlbnRNZXNzYWdlID0ge1xuICAgICAgICAgICAgICAgIG9mZnNldDogZWRpdC5vZmZzZXQsXG4gICAgICAgICAgICAgICAgb2xkVmFsdWUsXG4gICAgICAgICAgICAgICAgbmV3VmFsdWUsXG4gICAgICAgICAgICAgICAgc2FtZU9uRGlzazogZmFsc2VcbiAgICAgICAgICAgIH07XG4gICAgICAgICAgICBleHRIb3N0TWVzc2FnZS5wdXNoKGN1cnJlbnRNZXNzYWdlKTtcbiAgICAgICAgfVxuICAgICAgICB0cnkge1xuICAgICAgICAgICAgY29uc3Qgc3luY2VkRmlsZVNpemUgPSAoYXdhaXQgbWVzc2FnZUhhbmRsZXIucG9zdE1lc3NhZ2VXaXRoUmVzcG9uc2UoXCJlZGl0XCIsIGV4dEhvc3RNZXNzYWdlKSkuZmlsZVNpemU7XG4gICAgICAgICAgICB2aXJ0dWFsSGV4RG9jdW1lbnQudXBkYXRlRG9jdW1lbnRTaXplKHN5bmNlZEZpbGVTaXplKTtcbiAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgICAvLyBFbXB0eSBjYXRjaCBiZWNhdXNlIHdlIGp1c3QgZG9uJ3QgZG8gYW55dGhpbmcgaWYgZm9yIHNvbWUgcmVhc29uIHRoZSBleHRob3N0IGRvZXNuJ3QgcmVzcG9uZCB3aXRoIHRoZSBuZXcgZmlsZVNpemUsXG4gICAgICAgICAgICAvLyB3ZSBqdXN0IHN5bmMgYXQgdGhlIG5leHQgYXZhaWxhYmxlIG9wcG9ydHVuaXR5XG4gICAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICAvKipcbiAgICAgKiBAZGVzY3JpcHRpb24gR2l2ZW4gYSBsaXN0IG9mIGVkaXRzIHVuZG9lcyB0aGVtIGZyb20gdGhlIGRvY3VtZW50XG4gICAgICogQHBhcmFtIHtFZGl0TWVzc2FnZVtdfSBlZGl0cyBUaGUgbGlzdCBvZiBlZGl0cyB0byB1bmRvXG4gICAgICovXG4gICAgcHVibGljIHVuZG8oZWRpdHM6IEVkaXRNZXNzYWdlW10pOiB2b2lkIHtcbiAgICAgICAgLy8gV2Ugd2FudCB0byBwcm9jZXNzIHRoZSBoaWdoZXN0IG9mZnNldCBmaXJzdCBhcyB3ZSBvbmx5IHN1cHBvcnQgcmVtb3ZpbmcgY2VsbHMgZnJvbSB0aGUgZW5kIG9mIHRoZSBkb2N1bWVudFxuICAgICAgICAvLyBTbyBpZiB3ZSBuZWVkIHRvIHJlbW92ZSAzIGNlbGxzIHdlIGNhbid0IHJlbW92ZSB0aGVtIGluIGFyYml0cmFyeSBvcmRlciBpdCBuZWVkcyB0byBiZSBvdXRlcm1vc3QgY2VsbCBmaXJzdFxuICAgICAgICBpZiAoZWRpdHMubGVuZ3RoID4gMSAmJiBlZGl0c1swXS5vZmZzZXQgPCBlZGl0c1tlZGl0cy5sZW5ndGggLSAxXS5vZmZzZXQpIHtcbiAgICAgICAgICAgIGVkaXRzID0gZWRpdHMucmV2ZXJzZSgpO1xuICAgICAgICB9XG4gICAgICAgIGZvciAoY29uc3QgZWRpdCBvZiBlZGl0cykge1xuICAgICAgICAgICAgLy8gVGhpcyBpcyB0aGUgZGVsZXRlIGNhc2VcbiAgICAgICAgICAgIGlmIChlZGl0Lm9sZFZhbHVlID09PSB1bmRlZmluZWQpIHtcbiAgICAgICAgICAgICAgICB2aXJ0dWFsSGV4RG9jdW1lbnQuZm9jdXNFbGVtZW50V2l0aEdpdmVuT2Zmc2V0KHZpcnR1YWxIZXhEb2N1bWVudC5kb2N1bWVudFNpemUpO1xuICAgICAgICAgICAgICAgIHZpcnR1YWxIZXhEb2N1bWVudC5yZW1vdmVMYXN0Q2VsbCgpO1xuICAgICAgICAgICAgICAgIGNvbnRpbnVlO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgY29uc3QgZWxlbWVudHMgPSBnZXRFbGVtZW50c1dpdGhHaXZlbk9mZnNldChlZGl0Lm9mZnNldCk7XG4gICAgICAgICAgICAvLyBXZSdyZSBleGVjdXRpbmcgYW4gdW5kbyBhbmQgdGhlIGVsZW1lbnRzIGFyZW4ndCBvbiB0aGUgRE9NIHNvIHRoZXJlJ3Mgbm8gcG9pbnQgaW4gZG9pbmcgYW55dGhpbmdcbiAgICAgICAgICAgIGlmIChlbGVtZW50cy5sZW5ndGggIT0gMikgcmV0dXJuO1xuICAgICAgICAgICAgaWYgKGVkaXQuc2FtZU9uRGlzaykge1xuICAgICAgICAgICAgICAgIGVsZW1lbnRzWzBdLmNsYXNzTGlzdC5yZW1vdmUoXCJlZGl0ZWRcIik7XG4gICAgICAgICAgICAgICAgZWxlbWVudHNbMV0uY2xhc3NMaXN0LnJlbW92ZShcImVkaXRlZFwiKTtcbiAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgZWxlbWVudHNbMF0uY2xhc3NMaXN0LmFkZChcImVkaXRlZFwiKTtcbiAgICAgICAgICAgICAgICBlbGVtZW50c1sxXS5jbGFzc0xpc3QuYWRkKFwiZWRpdGVkXCIpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgZWxlbWVudHNbMF0uaW5uZXJUZXh0ID0gZWRpdC5vbGRWYWx1ZS50b1N0cmluZygxNikudG9VcHBlckNhc2UoKTtcbiAgICAgICAgICAgIGVsZW1lbnRzWzBdLmlubmVyVGV4dCA9IGVsZW1lbnRzWzBdLmlubmVyVGV4dC5sZW5ndGggPT0gMiA/IGVsZW1lbnRzWzBdLmlubmVyVGV4dCA6IGAwJHtlbGVtZW50c1swXS5pbm5lclRleHR9YDtcbiAgICAgICAgICAgIHVwZGF0ZUFzY2lpVmFsdWUobmV3IEJ5dGVEYXRhKGVkaXQub2xkVmFsdWUpLCBlbGVtZW50c1sxXSk7XG4gICAgICAgICAgICB2aXJ0dWFsSGV4RG9jdW1lbnQuZm9jdXNFbGVtZW50V2l0aEdpdmVuT2Zmc2V0KGVkaXQub2Zmc2V0KTtcbiAgICAgICAgfVxuICAgIH1cblxuICAgIC8qKlxuICAgICAqIEBkZXNjcmlwdGlvbiBHaXZlbiBhIGxpc3Qgb2YgZWRpdHMgcmVhcHBsaWVzIHRoZW0gdG8gdGhlIGRvY3VtZW50XG4gICAgICogQHBhcmFtIHtFZGl0TWVzc2FnZVtdfSBlZGl0cyBUaGUgbGlzdCBvZiBlZGl0cyB0byByZWRvXG4gICAgICovXG4gICAgcHVibGljIHJlZG8oZWRpdHM6IEVkaXRNZXNzYWdlW10pOiB2b2lkIHtcbiAgICAgICAgZm9yIChjb25zdCBlZGl0IG9mIGVkaXRzKSB7XG4gICAgICAgICAgICBpZiAoZWRpdC5uZXdWYWx1ZSA9PT0gdW5kZWZpbmVkKSBjb250aW51ZTtcbiAgICAgICAgICAgIGNvbnN0IGVsZW1lbnRzID0gZ2V0RWxlbWVudHNXaXRoR2l2ZW5PZmZzZXQoZWRpdC5vZmZzZXQpO1xuICAgICAgICAgICAgLy8gV2UncmUgZXhlY3V0aW5nIGFuIHJlZG8gYW5kIHRoZSBlbGVtZW50cyBhcmVuJ3Qgb24gdGhlIERPTSBzbyB0aGVyZSdzIG5vIHBvaW50IGluIGRvaW5nIGFueXRoaW5nXG4gICAgICAgICAgICBpZiAoZWxlbWVudHMubGVuZ3RoICE9IDIpIGNvbnRpbnVlO1xuICAgICAgICAgICAgZWxlbWVudHNbMF0uY2xhc3NMaXN0LnJlbW92ZShcImFkZC1jZWxsXCIpO1xuICAgICAgICAgICAgZWxlbWVudHNbMV0uY2xhc3NMaXN0LnJlbW92ZShcImFkZC1jZWxsXCIpO1xuICAgICAgICAgICAgaWYgKGVkaXQuc2FtZU9uRGlzaykge1xuICAgICAgICAgICAgICAgIGVsZW1lbnRzWzBdLmNsYXNzTGlzdC5yZW1vdmUoXCJlZGl0ZWRcIik7XG4gICAgICAgICAgICAgICAgZWxlbWVudHNbMV0uY2xhc3NMaXN0LnJlbW92ZShcImVkaXRlZFwiKTtcbiAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgZWxlbWVudHNbMF0uY2xhc3NMaXN0LmFkZChcImVkaXRlZFwiKTtcbiAgICAgICAgICAgICAgICBlbGVtZW50c1sxXS5jbGFzc0xpc3QuYWRkKFwiZWRpdGVkXCIpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgZWxlbWVudHNbMF0uaW5uZXJUZXh0ID0gZWRpdC5uZXdWYWx1ZS50b1N0cmluZygxNikudG9VcHBlckNhc2UoKTtcbiAgICAgICAgICAgIGVsZW1lbnRzWzBdLmlubmVyVGV4dCA9IGVsZW1lbnRzWzBdLmlubmVyVGV4dC5sZW5ndGggPT0gMiA/IGVsZW1lbnRzWzBdLmlubmVyVGV4dCA6IGAwJHtlbGVtZW50c1swXS5pbm5lclRleHR9YDtcbiAgICAgICAgICAgIHVwZGF0ZUFzY2lpVmFsdWUobmV3IEJ5dGVEYXRhKGVkaXQubmV3VmFsdWUpLCBlbGVtZW50c1sxXSk7XG4gICAgICAgICAgICAvLyBJZiBubyBhZGQgY2VsbHMgYXJlIGxlZnQgd2UgbmVlZCB0byBhZGQgbW9yZSBhcyB0aGlzIG1lYW5zIHdlIGp1c3QgcmVwbGFjZWQgdGhlIGVuZFxuICAgICAgICAgICAgaWYgKGRvY3VtZW50LmdldEVsZW1lbnRzQnlDbGFzc05hbWUoXCJhZGQtY2VsbFwiKS5sZW5ndGggPT09IDAgJiYgZWRpdC5vbGRWYWx1ZSA9PT0gdW5kZWZpbmVkKSB7XG4gICAgICAgICAgICAgICAgLy8gV2UgYXJlIGdvaW5nIHRvIGVzdGltYXRlIHRoZSBmaWxlc2l6ZSBhbmQgaXQgd2lsbCBiZSByZXN5bmNlZCBhdCB0aGUgZW5kIGlmIHdyb25nXG4gICAgICAgICAgICAgICAgLy8gVGhpcyBpcyBiZWNhdXNlIHdlIGFkZCAxIGNlbGwgYXQgYSB0aW1lIHRoZXJlZm9yZSBpZiB3ZSBwYXN0ZSB0aGUgZmlsZXNpemUgaXMgbGFyZ2VyIHRoYW4gd2hhdHMgcmVuZGVyZWQgYnJlYWtpbmcgdGhlIHBsdXMgY2VsbCBsb2dpY1xuICAgICAgICAgICAgICAgIC8vIFRoaXMgY2F1c2VzIGlzc3VlcyBzbyB0aGlzIGlzIGEgcXVpY2sgZml4LCBhbm90aGVyIGZpeCB3b3VsZCBiZSB0byBhcHBseSBhbGwgY2VsbHMgYXQgb25jZVxuICAgICAgICAgICAgICAgIHZpcnR1YWxIZXhEb2N1bWVudC51cGRhdGVEb2N1bWVudFNpemUodmlydHVhbEhleERvY3VtZW50LmRvY3VtZW50U2l6ZSArIDEpO1xuICAgICAgICAgICAgICAgIHZpcnR1YWxIZXhEb2N1bWVudC5jcmVhdGVBZGRDZWxsKCk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICB2aXJ0dWFsSGV4RG9jdW1lbnQuZm9jdXNFbGVtZW50V2l0aEdpdmVuT2Zmc2V0KGVkaXQub2Zmc2V0KTtcbiAgICAgICAgfVxuICAgIH1cblxuICAgIC8qKlxuICAgICAqIEBkZXNjcmlwdGlvbiBIYW5kbGVzIHdoZW4gYSB1c2VyIGNvcGllc1xuICAgICAqIEBwYXJhbSB7Q2xpcGJvYXJkRXZlbnR9IGV2ZW50IFRoZSBjbGlicG9hcmQgZXZlbnQgcGFzc2VkIHRvIGEgY29weSBldmVudCBoYW5kbGVyXG4gICAgICovXG4gICAgcHVibGljIGNvcHkoZXZlbnQ6IENsaXBib2FyZEV2ZW50KTogdm9pZCB7XG4gICAgICAgIGV2ZW50LmNsaXBib2FyZERhdGE/LnNldERhdGEoXCJ0ZXh0L2pzb25cIiwgSlNPTi5zdHJpbmdpZnkoU2VsZWN0SGFuZGxlci5nZXRTZWxlY3RlZEhleCgpKSk7XG4gICAgICAgIGV2ZW50LmNsaXBib2FyZERhdGE/LnNldERhdGEoXCJ0ZXh0L3BsYWluXCIsIFNlbGVjdEhhbmRsZXIuZ2V0U2VsZWN0ZWRWYWx1ZSgpKTtcbiAgICAgICAgZXZlbnQucHJldmVudERlZmF1bHQoKTtcbiAgICB9XG5cbiAgICAvKipcbiAgICAgKiBAZGVzY3JpcHRpb24gSGFuZGxlcyB3aGVuIGEgdXNlciBwYXN0ZXNcbiAgICAgKiBAcGFyYW0ge0NsaXBib2FyZEV2ZW50fSBldmVudCBUaGUgY2xpYnBvYXJkIGV2ZW50IHBhc3NlZCB0byBhIHBhc3RlIGV2ZW50IGhhbmRsZXJcbiAgICAgKi9cbiAgICBwdWJsaWMgYXN5bmMgcGFzdGUoZXZlbnQ6IENsaXBib2FyZEV2ZW50KTogUHJvbWlzZTx2b2lkPiB7XG4gICAgICAgIC8vIElmIHdoYXQncyBvbiB0aGUgY2xpcGJvYXJkIGlzbid0IGpzb24gd2Ugd29uJ3QgdHJ5IHRvIHBhc3QgaXQgaW5cbiAgICAgICAgaWYgKCFldmVudC5jbGlwYm9hcmREYXRhIHx8IGV2ZW50LmNsaXBib2FyZERhdGEudHlwZXMuaW5kZXhPZihcInRleHQvanNvblwiKSA8IDApIHJldHVybjtcbiAgICAgICAgY29uc3QgaGV4RGF0YSA9IEpTT04ucGFyc2UoZXZlbnQuY2xpcGJvYXJkRGF0YS5nZXREYXRhKFwidGV4dC9qc29uXCIpKTtcbiAgICAgICAgLy8gV2UgZG8gQXJyYXkuZnJvbSgpIGFzIHRoaXMgbWFrZXMgaXQgc28gdGhlIGFycmF5IG5vIGxvbmdlciBpcyB0aWVkIHRvIHRoZSBkb20gd2hvJ3Mgc2VsZWN0aW9uIG1heSBjaGFuZ2UgZHVyaW5nIHRoaXMgcGFzdGVcbiAgICAgICAgY29uc3Qgc2VsZWN0ZWQgPSBBcnJheS5mcm9tKGRvY3VtZW50LmdldEVsZW1lbnRzQnlDbGFzc05hbWUoXCJzZWxlY3RlZCBoZXhcIikgYXMgSFRNTENvbGxlY3Rpb25PZjxIVE1MU3BhbkVsZW1lbnQ+KTtcbiAgICAgICAgY29uc3QgZWRpdHM6IERvY3VtZW50RWRpdFtdID0gW107XG4gICAgICAgIC8vIFdlIGFwcGx5IGFzIG11Y2ggb2YgdGhlIGhleCBkYXRhIGFzIHdlIGNhbiBiYXNlZCBvbiB0aGUgc2VsZWN0aW9uXG4gICAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgc2VsZWN0ZWQubGVuZ3RoICYmIGkgPCBoZXhEYXRhLmxlbmd0aDsgaSsrKSB7XG4gICAgICAgICAgICBjb25zdCBlbGVtZW50ID0gc2VsZWN0ZWRbaV07XG4gICAgICAgICAgICBjb25zdCBvZmZzZXQ6IG51bWJlciA9IGdldEVsZW1lbnRzT2Zmc2V0KGVsZW1lbnQpO1xuICAgICAgICAgICAgY29uc3QgY3VycmVudEVkaXQ6IERvY3VtZW50RWRpdCA9IHtcbiAgICAgICAgICAgICAgICBvZmZzZXQ6IG9mZnNldCxcbiAgICAgICAgICAgICAgICBwcmV2aW91c1ZhbHVlOiBlbGVtZW50LmlubmVyVGV4dCA9PT0gXCIrXCIgPyB1bmRlZmluZWQgOiBlbGVtZW50LmlubmVyVGV4dCxcbiAgICAgICAgICAgICAgICBuZXdWYWx1ZTogaGV4RGF0YVtpXSxcbiAgICAgICAgICAgICAgICBlbGVtZW50OiBlbGVtZW50XG4gICAgICAgICAgICB9O1xuICAgICAgICAgICAgZWxlbWVudC5jbGFzc0xpc3QucmVtb3ZlKFwiYWRkLWNlbGxcIik7XG4gICAgICAgICAgICAvLyBOb3QgcmVhbGx5IGFuIGVkaXQgaWYgbm90aGluZyBjaGFuZ2VkXG4gICAgICAgICAgICBpZiAoY3VycmVudEVkaXQubmV3VmFsdWUgPT0gY3VycmVudEVkaXQucHJldmlvdXNWYWx1ZSkge1xuICAgICAgICAgICAgICAgIGNvbnRpbnVlO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgZWxlbWVudC5pbm5lclRleHQgPSBoZXhEYXRhW2ldO1xuICAgICAgICAgICAgdGhpcy51cGRhdGVBc2NpaShlbGVtZW50LmlubmVyVGV4dCwgb2Zmc2V0KTtcbiAgICAgICAgICAgIGVsZW1lbnQuY2xhc3NMaXN0LmFkZChcImVkaXRlZFwiKTtcbiAgICAgICAgICAgIC8vIE1lYW5zIHRoZSBsYXN0IGNlbGwgb2YgdGhlIGRvY3VtZW50IHdhcyBmaWxsZWQgaW4gc28gd2UgYWRkIGFub3RoZXIgcGxhY2Vob2xkZXIgYWZ0ZXJ3YXJkc1xuICAgICAgICAgICAgaWYgKGN1cnJlbnRFZGl0LnByZXZpb3VzVmFsdWUgPT09IHVuZGVmaW5lZCkge1xuICAgICAgICAgICAgICAgIC8vIFNpbmNlIHdlIGRvbid0IHNlbmQgYWxsIHRoZSBlZGl0cyB1bnRpbCB0aGUgZW5kIHdlIG5lZWQgdG8gZXN0aW1hdGUgd2hhdCB0aGUgY3VycmVudCBmaWxlIHNpemUgaXMgZHVyaW5nIHRoaXMgb3BlcmF0aW9uIG9yIHRoZSBsYXN0IGNlbGxzIHdvbid0IGJlIGFkZGVkIGNvcnJlY3RseVxuICAgICAgICAgICAgICAgIHZpcnR1YWxIZXhEb2N1bWVudC51cGRhdGVEb2N1bWVudFNpemUodmlydHVhbEhleERvY3VtZW50LmRvY3VtZW50U2l6ZSArIDEpO1xuICAgICAgICAgICAgICAgIHZpcnR1YWxIZXhEb2N1bWVudC5jcmVhdGVBZGRDZWxsKCk7XG4gICAgICAgICAgICAgICAgc2VsZWN0ZWQucHVzaChnZXRFbGVtZW50c1dpdGhHaXZlbk9mZnNldCh2aXJ0dWFsSGV4RG9jdW1lbnQuZG9jdW1lbnRTaXplKVswXSk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBlZGl0cy5wdXNoKGN1cnJlbnRFZGl0KTtcbiAgICAgICAgfVxuICAgICAgICBhd2FpdCB0aGlzLnNlbmRFZGl0VG9FeHRIb3N0KGVkaXRzKTtcbiAgICAgICAgZXZlbnQucHJldmVudERlZmF1bHQoKTtcbiAgICB9XG5cbiAgICAvKipcbiAgICAgKiBAZGVzY3JpcHRpb24gQ2FsbGVkIHdoZW4gdGhlIHVzZXIgZXhlY3V0ZXMgdGhlIHJldmVydCBjb21tYW5kIG9yIHdoZW4gdGhlIGRvY3VtZW50IGNoYW5nZXMgb24gZGlzayBhbmQgdGhlcmUgYXJlIG5vIHVuc2F2ZWQgZWRpdHNcbiAgICAgKi9cbiAgICBwdWJsaWMgcmV2ZXJ0KCk6IHZvaWQge1xuICAgICAgICB2aXJ0dWFsSGV4RG9jdW1lbnQucmVSZXF1ZXN0Q2h1bmtzKCk7XG4gICAgfVxufVxuIiwiLy8gQ29weXJpZ2h0IChjKSBNaWNyb3NvZnQgQ29ycG9yYXRpb24uXG4vLyBMaWNlbnNlZCB1bmRlciB0aGUgTUlUIGxpY2Vuc2UuXG5cbmltcG9ydCB7IGdldEVsZW1lbnRzR2l2ZW5Nb3VzZUV2ZW50IH0gZnJvbSBcIi4vdXRpbFwiO1xuXG4vKipcbiAqIEBkZXNjcmlwdGlvbiBUb2dnbGVzIHRoZSBob3ZlciBvbiBhIGNlbGxcbiAqIEBwYXJhbSB7TW91c2VFdmVudH0gZXZlbnQgVGhlIGV2ZW50IHdoaWNoIGlzIGhhbmRlZCB0byBhIG1vdXNlIGV2ZW50IGxpc3RlbmVyIFxuICovXG5leHBvcnQgZnVuY3Rpb24gdG9nZ2xlSG92ZXIoZXZlbnQ6IE1vdXNlRXZlbnQpOiB2b2lkIHtcbiAgICBjb25zdCBlbGVtZW50cyA9IGdldEVsZW1lbnRzR2l2ZW5Nb3VzZUV2ZW50KGV2ZW50KTtcbiAgICBpZiAoZWxlbWVudHMubGVuZ3RoID09PSAwKSByZXR1cm47XG5cdGVsZW1lbnRzWzBdLmNsYXNzTGlzdC50b2dnbGUoXCJob3ZlclwiKTtcblx0ZWxlbWVudHNbMV0uY2xhc3NMaXN0LnRvZ2dsZShcImhvdmVyXCIpO1xufSIsIi8vIENvcHlyaWdodCAoYykgTWljcm9zb2Z0IENvcnBvcmF0aW9uLlxuLy8gTGljZW5zZWQgdW5kZXIgdGhlIE1JVCBsaWNlbnNlLlxuXG5pbXBvcnQgeyBWaXJ0dWFsRG9jdW1lbnQgfSBmcm9tIFwiLi92aXJ0dWFsRG9jdW1lbnRcIjtcbmltcG9ydCB7IENodW5rSGFuZGxlciB9IGZyb20gXCIuL2NodW5rSGFuZGxlclwiO1xuaW1wb3J0IHsgTWVzc2FnZUhhbmRsZXIgfSBmcm9tIFwiLi9tZXNzYWdlSGFuZGxlclwiO1xuXG5kZWNsYXJlIGNvbnN0IGFjcXVpcmVWc0NvZGVBcGk6IGFueTtcbmV4cG9ydCBjb25zdCB2c2NvZGUgPSBhY3F1aXJlVnNDb2RlQXBpKCk7XG5leHBvcnQgbGV0IHZpcnR1YWxIZXhEb2N1bWVudDogVmlydHVhbERvY3VtZW50O1xuLy8gQ29uc3RydWN0IGEgY2h1bmsgaGFuZGxlciB3aGljaCBob2xkcyBjaHVua3Mgb2YgNTAgcm93cyAoNTAgKiAxNilcbmV4cG9ydCBjb25zdCBjaHVua0hhbmRsZXI6IENodW5rSGFuZGxlciA9IG5ldyBDaHVua0hhbmRsZXIoODAwKTtcbi8vIE1lc3NhZ2UgaGFuZGxlciB3aGljaCB3aWxsIGhhbmRsZSB0aGUgbWVzc2FnZXMgYmV0d2VlbiB0aGUgZXh0aG9zdCBhbmQgdGhlIHdlYnZpZXcgKFdlJ2xsIGFsbG93IGEgbWF4IG9mIDEwIHBlbmRpbmcgcmVxdWVzdHMpXG5leHBvcnQgY29uc3QgbWVzc2FnZUhhbmRsZXI6IE1lc3NhZ2VIYW5kbGVyID0gbmV3IE1lc3NhZ2VIYW5kbGVyKDEwKTtcblxuLyoqXG4gKiBAZGVzY3JpcHRpb24gRmlyZXMgd2hlbiB0aGUgdXNlciBjbGlja3MgdGhlIG9wZW5Bbnl3YXkgbGluayBvbiBsYXJnZSBmaWxlc1xuICovXG5mdW5jdGlvbiBvcGVuQW55d2F5KCk6IHZvaWQge1xuXHRtZXNzYWdlSGFuZGxlci5wb3N0TWVzc2FnZShcIm9wZW4tYW55d2F5c1wiKTtcbn1cblxuXG4vLyBTZWxmIGV4ZWN1dGluZyBhbm9ueW1vdXMgZnVuY3Rpb25cbi8vIFRoaXMgaXMgdGhlIG1haW4gZW50cnkgcG9pbnRcbigoKTogdm9pZD0+IHtcbiAgICAvLyBIYW5kbGUgbWVzc2FnZXMgZnJvbSB0aGUgZXh0ZW5zaW9uXG5cdHdpbmRvdy5hZGRFdmVudExpc3RlbmVyKFwibWVzc2FnZVwiLCBhc3luYyBlID0+IHtcblx0XHRjb25zdCB7IHR5cGUsIGJvZHkgfSA9IGUuZGF0YTtcblx0XHRzd2l0Y2ggKHR5cGUpIHtcblx0XHRcdGNhc2UgXCJpbml0XCI6XG5cdFx0XHRcdC8vIExvYWRzIHRoZSBodG1sIGJvZHkgc2VudCBvdmVyXG5cdFx0XHRcdGlmIChib2R5Lmh0bWwgIT09IHVuZGVmaW5lZCkge1xuXHRcdFx0XHRcdGRvY3VtZW50LmdldEVsZW1lbnRzQnlUYWdOYW1lKFwiYm9keVwiKVswXS5pbm5lckhUTUwgPSBib2R5Lmh0bWw7XG5cdFx0XHRcdFx0dmlydHVhbEhleERvY3VtZW50ID0gbmV3IFZpcnR1YWxEb2N1bWVudChib2R5LmZpbGVTaXplLCBib2R5LmJhc2VBZGRyZXNzKTtcblx0XHRcdFx0XHQvLyBXZSBpbml0aWFsbHkgbG9hZCA0IGNodW5rcyBiZWxvdyB0aGUgdmlld3BvcnQgKG5vcm1hbGx5IHdlIGJ1ZmZlciAyIGFib3ZlIGFzIHdlbGwsIGJ1dCB0aGVyZSBpcyBubyBhYm92ZSBhdCB0aGUgc3RhcnQpXG5cdFx0XHRcdFx0Y2h1bmtIYW5kbGVyLmVuc3VyZUJ1ZmZlcih2aXJ0dWFsSGV4RG9jdW1lbnQudG9wT2Zmc2V0KCksIHtcblx0XHRcdFx0XHRcdHRvcEJ1ZmZlclNpemU6IDAsXG5cdFx0XHRcdFx0XHRib3R0b21CdWZmZXJTaXplOiA1XG5cdFx0XHRcdFx0fSk7XG5cdFx0XHRcdH1cblx0XHRcdFx0aWYgKGJvZHkuZmlsZVNpemUgIT0gMCAmJiBib2R5Lmh0bWwgPT09IHVuZGVmaW5lZCkge1xuXHRcdFx0XHRcdGRvY3VtZW50LmdldEVsZW1lbnRzQnlUYWdOYW1lKFwiYm9keVwiKVswXS5pbm5lckhUTUwgPSBcblx0XHRcdFx0XHRgXG5cdFx0XHRcdFx0XHQ8ZGl2PlxuXHRcdFx0XHRcdFx0PHA+T3BlbmluZyB0aGlzIGxhcmdlIGZpbGUgbWF5IGNhdXNlIGluc3RhYmlsaXR5LiA8YSBpZD1cIm9wZW4tYW55d2F5XCIgaHJlZj1cIiNcIj5PcGVuIGFueXdheXM8L2E+PC9wPlxuXHRcdFx0XHRcdFx0PC9kaXY+XG5cdFx0XHRcdFx0XHRcdFx0XHRcdFx0YDtcblx0XHRcdFx0XHQvLyBXZSBjb25zdHJ1Y3QgdGhlIGVsZW1lbnQgcmlnaHQgYWJvdmUgdGhpcyBzbyBpdCBpcyBkZWZpbml0ZWx5IG5ldmVyIG51bGxcblx0XHRcdFx0XHRkb2N1bWVudC5nZXRFbGVtZW50QnlJZChcIm9wZW4tYW55d2F5XCIpIS5hZGRFdmVudExpc3RlbmVyKFwiY2xpY2tcIiwgb3BlbkFueXdheSk7XG5cdFx0XHRcdFx0cmV0dXJuO1xuXHRcdFx0XHR9XG5cdFx0XHRcdHJldHVybjtcblx0XHRcdGNhc2UgXCJ1cGRhdGVcIjpcblx0XHRcdFx0aWYgKGJvZHkudHlwZSA9PT0gXCJ1bmRvXCIpIHtcblx0XHRcdFx0XHR2aXJ0dWFsSGV4RG9jdW1lbnQudW5kbyhib2R5LmVkaXRzLCBib2R5LmZpbGVTaXplKTtcblx0XHRcdFx0fSBlbHNlIGlmIChib2R5LnR5cGUgPT09IFwicmVkb1wiKSB7XG5cdFx0XHRcdFx0dmlydHVhbEhleERvY3VtZW50LnJlZG8oYm9keS5lZGl0cywgYm9keS5maWxlU2l6ZSk7XG5cdFx0XHRcdH0gZWxzZSB7XG5cdFx0XHRcdFx0dmlydHVhbEhleERvY3VtZW50LnJldmVydChib2R5LmZpbGVTaXplKTtcblx0XHRcdFx0fVxuXHRcdFx0XHRyZXR1cm47XG5cdFx0XHRjYXNlIFwic2F2ZVwiOlxuXHRcdFx0XHRjb25zdCBkaXJ0eUNlbGxzID0gQXJyYXkuZnJvbShkb2N1bWVudC5nZXRFbGVtZW50c0J5Q2xhc3NOYW1lKFwiZWRpdGVkXCIpKTtcblx0XHRcdFx0ZGlydHlDZWxscy5tYXAoY2VsbCA9PiBjZWxsLmNsYXNzTGlzdC5yZW1vdmUoXCJlZGl0ZWRcIikpO1xuXHRcdFx0XHRyZXR1cm47XG5cdFx0XHRjYXNlIFwiZ29Ub09mZnNldFwiOlxuXHRcdFx0XHQvLyBDb252ZXJ0IHRoZSBoZXggb2Zmc2V0IGdpdmVuIHRvIGJhc2UgMTBcblx0XHRcdFx0Y29uc3Qgb2Zmc2V0ID0gcGFyc2VJbnQoYm9keS5vZmZzZXQsIDE2KTtcblx0XHRcdFx0Ly8gU2Nyb2xsIHRvIHRoZSBvZmZzZXQgYW5kIGZvY3VzIHRoZSBjZWxsXG5cdFx0XHRcdHZpcnR1YWxIZXhEb2N1bWVudC5zY3JvbGxEb2N1bWVudFRvT2Zmc2V0KG9mZnNldCkudGhlbigoKSA9PiB7XG5cdFx0XHRcdFx0Ly8gSGF2ZSB0byBoYXZlIGEgMTBtcyBkZWxheSBvciB0aGUgZm9jdXMgYm9yZGVyIGRvZXNuJ3Qgc2V0IGNvcnJlY3RseVxuXHRcdFx0XHRcdC8vIE15IGh5cG90aGVzaXMgaXMgdGhpcyBpcyBjYXVzZWQgYnkgdGhlIGlucHV0IGJveCBjbG9zaW5nIGF0IHRoZSBzYW1lIHRpbWUgYXMgd2Ugc2V0IGZvY3VzXG5cdFx0XHRcdFx0c2V0VGltZW91dCgoKSA9PiB2aXJ0dWFsSGV4RG9jdW1lbnQuZm9jdXNFbGVtZW50V2l0aEdpdmVuT2Zmc2V0KG9mZnNldCksIDEwKTtcblx0XHRcdFx0fSk7XG5cdFx0XHRcdHJldHVybjtcblx0XHRcdGRlZmF1bHQ6XG5cdFx0XHRcdG1lc3NhZ2VIYW5kbGVyLmluY29taW5nTWVzc2FnZUhhbmRsZXIoZS5kYXRhKTtcblx0XHRcdFx0cmV0dXJuO1xuXHRcdH1cblx0fSk7XG5cblx0Ly8gU2lnbmFsIHRvIFZTIENvZGUgdGhhdCB0aGUgd2VidmlldyBpcyBpbml0aWFsaXplZC5cblx0bWVzc2FnZUhhbmRsZXIucG9zdE1lc3NhZ2UoXCJyZWFkeVwiKTtcbn0pKCk7XG4iLCIvLyBDb3B5cmlnaHQgKGMpIE1pY3Jvc29mdCBDb3Jwb3JhdGlvbi5cbi8vIExpY2Vuc2VkIHVuZGVyIHRoZSBNSVQgbGljZW5zZS5cblxuaW1wb3J0IHsgdnNjb2RlIH0gZnJvbSBcIi4vaGV4RWRpdFwiO1xuXG4vKipcbiAqIENsYXNzIHdoaWNoIGhhbmRsZXMgbWVzc2FnZXMgYmV0d2VlbiB0aGUgd2VidmlldyBhbmQgdGhlIGV4dGhvc3RcbiAqL1xuZXhwb3J0IGNsYXNzIE1lc3NhZ2VIYW5kbGVyIHtcbiAgICBwcml2YXRlIG1heFJlcXVlc3RzOiBudW1iZXI7XG4gICAgcHJpdmF0ZSByZXF1ZXN0c01hcDogTWFwPG51bWJlciwge3Jlc29sdmU6ICh2YWx1ZT86IGFueSkgPT4gdm9pZDsgcmVqZWN0OiAocmVhc29uPzogYW55KSA9PiB2b2lkfT47XG4gICAgcHJpdmF0ZSByZXF1ZXN0SWQ6IG51bWJlcjtcbiAgICAvKipcbiAgICAgKiBAZGVzY3JpcHRpb24gQ3JlYXRlcyBhIG5ldyBNZXNzYWdlSGFuZGxlclxuICAgICAqIEBwYXJhbSBtYXhpbXVtUmVxdWVzdHMgVGhlIG1heGltdW0gbnVtYmVyIG9mIHJlcXVlc3RzIFxuICAgICAqL1xuICAgIGNvbnN0cnVjdG9yKG1heGltdW1SZXF1ZXN0czogbnVtYmVyKSB7XG4gICAgICAgIHRoaXMubWF4UmVxdWVzdHMgPSBtYXhpbXVtUmVxdWVzdHM7XG4gICAgICAgIHRoaXMucmVxdWVzdHNNYXAgPSBuZXcgTWFwPG51bWJlciwge3Jlc29sdmU6ICh2YWx1ZT86IGFueSkgPT4gdm9pZDsgcmVqZWN0OiAocmVhc29uPzogYW55KSA9PiB2b2lkfT4oKTtcbiAgICAgICAgdGhpcy5yZXF1ZXN0SWQgPSAwO1xuICAgIH1cbiAgICBcbiAgICAvKipcbiAgICAgKiBAZGVzY3JpcHRpb24gUG9zdHMgdG8gdGhlIGV4dGVuc2lvbiBob3N0IGEgbWVzc2FnZSBhbmQgcmV0dXJucyBhIHByb21pc2Ugd2hpY2ggaWYgc3VjY2Vzc2Z1bCB3aWxsIHJlc29sdmUgdG8gdGhlIHJlc3BvbnNlXG4gICAgICogQHBhcmFtIHtzdHJpbmd9IHR5cGUgQSBzdHJpbmcgZGVmaW5pbmcgdGhlIHR5cGUgb2YgbWVzc2FnZSBzbyBpdCBjYW4gYmUgY29ycmVjdGx5IGhhbmRsZWQgb24gYm90aCBlbmRzXG4gICAgICogQHBhcmFtIHthbnl9IGJvZHkgVGhlIHBheWxvYWRcbiAgICAgKiBAcmV0dXJucyB7UHJvbWlzZTxhbnk+fSBBIHByb21pc2Ugd2hpY2ggcmVzb2x2ZXMgdG8gdGhlIHJlc3BvbnNlIG9yIHJlamVjdHMgaWYgdGhlIHJlcXVlc3QgdGltZXMgb3V0XG4gICAgICovXG4gICAgYXN5bmMgcG9zdE1lc3NhZ2VXaXRoUmVzcG9uc2UodHlwZTogc3RyaW5nLCBib2R5PzogYW55KTogUHJvbWlzZTxhbnk+IHtcbiAgICAgICAgY29uc3QgcHJvbWlzZSA9IG5ldyBQcm9taXNlPGFueT4oKHJlc29sdmUsIHJlamVjdCkgPT4gdGhpcy5yZXF1ZXN0c01hcC5zZXQodGhpcy5yZXF1ZXN0SWQsIHsgcmVzb2x2ZSwgcmVqZWN0IH0pKTtcbiAgICAgICAgLy8gV2UgcmVtb3ZlIHRoZSBvbGRlc3QgcmVxdWVzdCBpZiB0aGUgY3VycmVudCByZXF1ZXN0IHF1ZXVlIGlzIGZ1bGxcbiAgICAgICAgLy8gVGhpcyBkb2Vzbid0IHN0b3AgdGhlIHJlcXVlc3Qgb24gdGhlIEV4dCBob3N0IHNpZGUsIGJ1dCBpdCB3aWxsIGJlIGRyb3BwZWQgd2hlbiBpdCdzIHJlY2VpdmVkLCB3aGljaCBsZXNzZW5zIHRoZSBsb2FkIG9uIHRoZSB3ZWJ2aWV3XG4gICAgICAgIGlmICh0aGlzLnJlcXVlc3RzTWFwLnNpemUgPiB0aGlzLm1heFJlcXVlc3RzKSB7XG4gICAgICAgICAgICBjb25zdCByZW1vdmVkOiBudW1iZXIgPSB0aGlzLnJlcXVlc3RzTWFwLmtleXMoKS5uZXh0KCkudmFsdWU7XG4gICAgICAgICAgICB0aGlzLnJlcXVlc3RzTWFwLmdldChyZW1vdmVkKT8ucmVqZWN0KFwiUmVxdWVzdCBUaW1lZCBvdXRcIik7XG4gICAgICAgICAgICB0aGlzLnJlcXVlc3RzTWFwLmRlbGV0ZShyZW1vdmVkKTtcbiAgICAgICAgfVxuICAgICAgICB2c2NvZGUucG9zdE1lc3NhZ2UoeyByZXF1ZXN0SWQ6IHRoaXMucmVxdWVzdElkKyssIHR5cGUsIGJvZHkgfSk7XG4gICAgICAgIHJldHVybiBwcm9taXNlO1xuICAgIH1cbiAgICBcbiAgICAvKipcbiAgICAgKiBAZGVzY3JpcHRpb24gUG9zdCB0byB0aGUgZXh0ZW5zaW9uIGhvc3QgYXMgYSBtZXNzYWdlIGluIGEgZmlyZSBhbmQgZm9yZ2V0IG1hbm5lciwgbm90IGV4cGVjdGluZyBhIHJlc3BvbnNlXG4gICAgICogQHBhcmFtIHtzdHJpbmd9IHR5cGUgQSBzdHJpbmcgZGVmaW5pbmcgdGhlIHR5cGUgb2YgbWVzc2FnZSBzbyBpdCBjYW4gYmUgY29ycmVjdGx5IGhhbmRsZWQgb24gYm90aCBlbmRzXG4gICAgICogQHBhcmFtIHthbnl9IGJvZHkgVGhlIHBheWxvYWRcbiAgICAgKi9cbiAgICBwb3N0TWVzc2FnZSh0eXBlOiBzdHJpbmcsIGJvZHk/OiBhbnkpOiB2b2lkIHtcbiAgICAgICAgdnNjb2RlLnBvc3RNZXNzYWdlKHsgdHlwZSwgYm9keSB9KTtcbiAgICB9XG4gICAgXG4gICAgLyoqXG4gICAgICogQGRlc2NyaXB0aW9uIEZvciBldmVyeSBpbmNvbWluZyBtZXNzYWdlIHRoYXQgaXNuJ3QgdGhlIGluaXRcbiAgICAgKiBAcGFyYW0gbWVzc2FnZSBUaGUgbWVzc2FnZSByZWNlaXZlZFxuICAgICAqL1xuICAgIGluY29taW5nTWVzc2FnZUhhbmRsZXIobWVzc2FnZTogYW55KTogdm9pZCB7XG4gICAgICAgIGNvbnN0IHJlcXVlc3QgPSB0aGlzLnJlcXVlc3RzTWFwLmdldChtZXNzYWdlLnJlcXVlc3RJZCk7XG4gICAgICAgIC8vIFdlIHNob3VsZCBuZXZlciBnZXQgYSByb2d1ZSByZXNwb25zZSBmcm9tIHRoZSB3ZWJ2aWV3IHVubGVzcyBpdCdzIGFuIGluaXQuXG4gICAgICAgIC8vIFNvIGlmIHRoZSBtZXNzYWdlIGlzbid0IGJlaW5nIHRyYWNrZWQgYnkgdGhlIG1lc3NhZ2UgaGFuZGxlciwgd2UgZHJvcCBpdFxuICAgICAgICBpZiAoIXJlcXVlc3QpIHJldHVybjtcbiAgICAgICAgcmVxdWVzdC5yZXNvbHZlKG1lc3NhZ2UuYm9keSk7XG4gICAgICAgIHRoaXMucmVxdWVzdHNNYXAuZGVsZXRlKG1lc3NhZ2UucmVxdWVzdElkKTtcbiAgICB9XG59IiwiLy8gQ29weXJpZ2h0IChjKSBNaWNyb3NvZnQgQ29ycG9yYXRpb24uXG4vLyBMaWNlbnNlZCB1bmRlciB0aGUgTUlUIGxpY2Vuc2UuXG5cbmltcG9ydCB7IG1lc3NhZ2VIYW5kbGVyLCB2aXJ0dWFsSGV4RG9jdW1lbnQgfSBmcm9tIFwiLi9oZXhFZGl0XCI7XG5pbXBvcnQgeyBTZWxlY3RIYW5kbGVyIH0gZnJvbSBcIi4vc2VsZWN0SGFuZGxlclwiO1xuaW1wb3J0IHsgaGV4UXVlcnlUb0FycmF5IH0gZnJvbSBcIi4vdXRpbFwiO1xuXG5pbnRlcmZhY2UgU2VhcmNoT3B0aW9ucyB7XG4gICAgcmVnZXg6IGJvb2xlYW47XG4gICAgY2FzZVNlbnNpdGl2ZTogYm9vbGVhbjtcbn1cblxuaW50ZXJmYWNlIFNlYXJjaFJlc3VsdHMge1xuICAgIHJlc3VsdDogbnVtYmVyW11bXTtcbiAgICBwYXJ0aWFsOiBib29sZWFuO1xufVxuXG4vLyBBbGwgdGhlIGxvZ2ljIGZvciB0aGUgc2VhcmNoIHdpZGdldFxuLy8gTWF5IHdhbnQgdG8gcmVmYWN0b3IgaW4gdGhlIGZ1dHVyZSB0byBzZXBhcmF0ZSB0aGUgdmlldyBhbmQgdGhlIGRhdGEgbW9kZWxcbmV4cG9ydCBjbGFzcyBTZWFyY2hIYW5kbGVyIHtcbiAgICBwcml2YXRlIHNlYXJjaFJlc3VsdHM6IG51bWJlcltdW107XG4gICAgcHJpdmF0ZSBzZWFyY2hUeXBlOiBcImhleFwiIHwgXCJhc2NpaVwiID0gXCJoZXhcIjtcbiAgICBwcml2YXRlIHNlYXJjaE9wdGlvbnM6IFNlYXJjaE9wdGlvbnM7XG4gICAgcHJpdmF0ZSBzZWFyY2hDb250YWluZXI6IEhUTUxEaXZFbGVtZW50O1xuICAgIHByaXZhdGUgcmVzdWx0SW5kZXggPSAwO1xuICAgIHByaXZhdGUgZmluZFRleHRCb3g6IEhUTUxJbnB1dEVsZW1lbnQ7XG4gICAgcHJpdmF0ZSByZXBsYWNlVGV4dEJveDogSFRNTElucHV0RWxlbWVudDtcbiAgICBwcml2YXRlIHJlcGxhY2VCdXR0b246IEhUTUxTcGFuRWxlbWVudDtcbiAgICBwcml2YXRlIHJlcGxhY2VBbGxCdXR0b246IEhUTUxTcGFuRWxlbWVudDtcbiAgICBwcml2YXRlIHByZXNlcnZlQ2FzZSA9IGZhbHNlO1xuICAgIHByaXZhdGUgZmluZFByZXZpb3VzQnV0dG9uOiBIVE1MU3BhbkVsZW1lbnQ7XG4gICAgcHJpdmF0ZSBmaW5kTmV4dEJ1dHRvbjogSFRNTFNwYW5FbGVtZW50O1xuICAgIHByaXZhdGUgc3RvcFNlYXJjaEJ1dHRvbjogSFRNTFNwYW5FbGVtZW50O1xuICAgIFxuICAgIC8qKlxuICAgICAqIEBkZXNjcmlwdGlvbiBUaGUgSFRNTCBmb3IgdGhlIHNlYXJjaCB3aWRnZXQsIENTUyBpcyB0YWtlbiBmcm9tIGRpc3QvaGV4RWRpdC5jc3NcbiAgICAgKi9cbiAgICBwdWJsaWMgc3RhdGljIGdldFNlYXJjaFdpZGdldEhUTUwoKTogc3RyaW5nIHtcbiAgICAgICAgcmV0dXJuIGBcbiAgICAgICAgPGRpdiBjbGFzcz1cImhlYWRlclwiPlxuICAgICAgICAgICAgU0VBUkNIIElOXG4gICAgICAgICAgICA8c3Bhbj5cbiAgICAgICAgICAgICAgICA8c2VsZWN0IGlkPVwiZGF0YS10eXBlXCIgY2xhc3M9XCJpbmxpbmUtc2VsZWN0XCI+XG4gICAgICAgICAgICAgICAgICAgIDxvcHRpb24gdmFsdWU9XCJoZXhcIj5IZXg8L29wdGlvbj5cbiAgICAgICAgICAgICAgICAgICAgPG9wdGlvbiB2YWx1ZT1cImFzY2lpXCI+VGV4dDwvb3B0aW9uPlxuICAgICAgICAgICAgICAgIDwvc2VsZWN0PlxuICAgICAgICAgICAgPC9zcGFuPlxuICAgICAgICA8L2Rpdj5cbiAgICAgICAgPGRpdiBjbGFzcz1cInNlYXJjaC13aWRnZXRcIj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJiYXIgZmluZC1iYXJcIj5cbiAgICAgICAgICAgICAgICA8c3BhbiBjbGFzcz1cImlucHV0LWdseXBoLWdyb3VwXCI+XG4gICAgICAgICAgICAgICAgICAgIDxpbnB1dCB0eXBlPVwidGV4dFwiIGF1dG9jb21wbGV0ZT1cIm9mZlwiIHNwZWxsY2hlY2s9XCJvZmZcIiBuYW1lPVwiZmluZFwiIGlkPVwiZmluZFwiIHBsYWNlaG9sZGVyPVwiRmluZFwiLz5cbiAgICAgICAgICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJiYXItZ2x5cGhzXCI+XG4gICAgICAgICAgICAgICAgICAgICAgICA8c3BhbiBjbGFzcz1cImNvZGljb24gY29kaWNvbi1jYXNlLXNlbnNpdGl2ZVwiIGlkPVwiY2FzZS1zZW5zaXRpdmVcIiB0aXRsZT1cIk1hdGNoIENhc2VcIj48L3NwYW4+XG4gICAgICAgICAgICAgICAgICAgICAgICA8c3BhbiBjbGFzcz1cImNvZGljb24gY29kaWNvbi1yZWdleFwiIGlkPVwicmVnZXgtaWNvblwiIHRpdGxlPVwiVXNlIFJlZ3VsYXIgRXhwcmVzc2lvblwiPjwvc3Bhbj5cbiAgICAgICAgICAgICAgICAgICAgPC9zcGFuPlxuICAgICAgICAgICAgICAgICAgICA8ZGl2IGlkPVwiZmluZC1tZXNzYWdlLWJveFwiPlxuICAgICAgICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgICAgICA8L3NwYW4+XG4gICAgICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJpY29uLWdyb3VwXCI+XG4gICAgICAgICAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwiY29kaWNvbiBjb2RpY29uLXNlYXJjaC1zdG9wIGRpc2FibGVkXCIgaWQ9XCJzZWFyY2gtc3RvcFwiIHRpdGxlPVwiQ2FuY2VsIFNlYXJjaFwiPjwvc3Bhbj5cbiAgICAgICAgICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJjb2RpY29uIGNvZGljb24tYXJyb3ctdXAgZGlzYWJsZWRcIiBpZD1cImZpbmQtcHJldmlvdXNcIiB0aXRsZT1cIlByZXZpb3VzIE1hdGNoXCI+PC9zcGFuPlxuICAgICAgICAgICAgICAgICAgICA8c3BhbiBjbGFzcz1cImNvZGljb24gY29kaWNvbi1hcnJvdy1kb3duIGRpc2FibGVkXCIgaWQ9XCJmaW5kLW5leHRcIiB0aXRsZT1cIk5leHQgTWF0Y2hcIj48L3NwYW4+XG4gICAgICAgICAgICAgICAgPC9zcGFuPlxuICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwiYmFyIHJlcGxhY2UtYmFyXCI+XG4gICAgICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJpbnB1dC1nbHlwaC1ncm91cFwiPlxuICAgICAgICAgICAgICAgICAgICA8aW5wdXQgdHlwZT1cInRleHRcIiBhdXRvY29tcGxldGU9XCJvZmZcIiBzcGVsbGNoZWNrPVwib2ZmXCIgbmFtZT1cInJlcGxhY2VcIiBpZD1cInJlcGxhY2VcIiBwbGFjZWhvbGRlcj1cIlJlcGxhY2VcIi8+XG4gICAgICAgICAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwiYmFyLWdseXBoc1wiPlxuICAgICAgICAgICAgICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJjb2RpY29uIGNvZGljb24tcHJlc2VydmUtY2FzZVwiIGlkPVwicHJlc2VydmUtY2FzZVwiIHRpdGxlPVwiUHJlc2VydmUgQ2FzZVwiPjwvc3Bhbj5cbiAgICAgICAgICAgICAgICAgICAgPC9zcGFuPlxuICAgICAgICAgICAgICAgICAgICA8ZGl2IGlkPVwicmVwbGFjZS1tZXNzYWdlLWJveFwiPlxuICAgICAgICAgICAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICAgICAgPC9zcGFuPlxuICAgICAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwiaWNvbi1ncm91cFwiPlxuICAgICAgICAgICAgICAgICAgICA8c3BhbiBjbGFzcz1cImNvZGljb24gY29kaWNvbi1yZXBsYWNlIGRpc2FibGVkXCIgaWQ9XCJyZXBsYWNlLWJ0blwiIHRpdGxlPVwiUmVwbGFjZVwiPjwvc3Bhbj5cbiAgICAgICAgICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJjb2RpY29uIGNvZGljb24tcmVwbGFjZS1hbGwgZGlzYWJsZWRcIiBpZD1cInJlcGxhY2UtYWxsXCIgdGl0bGU9XCJSZXBsYWNlIEFsbFwiPjwvc3Bhbj5cbiAgICAgICAgICAgICAgICA8L3NwYW4+XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgPC9kaXY+YDtcbiAgICB9XG5cbiAgICBjb25zdHJ1Y3RvcigpIHtcbiAgICAgICAgdGhpcy5zZWFyY2hDb250YWluZXIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZChcInNlYXJjaC1jb250YWluZXJcIikgYXMgSFRNTERpdkVsZW1lbnQ7XG4gICAgICAgIC8vIFBvcHVsYXRlIHRoZSBjb250aWFuZXIgd2l0aCB0aGUgd2lkZ2V0IGFuZCB0aGVuIGhpZGUgdGhlIHdpZGdldFxuICAgICAgICB0aGlzLnNlYXJjaENvbnRhaW5lci5pbm5lckhUTUwgPSBTZWFyY2hIYW5kbGVyLmdldFNlYXJjaFdpZGdldEhUTUwoKTtcbiAgICAgICAgdGhpcy5zZWFyY2hSZXN1bHRzID0gW107XG4gICAgICAgIHRoaXMuc2VhcmNoT3B0aW9ucyA9IHtcbiAgICAgICAgICAgIHJlZ2V4OiBmYWxzZSxcbiAgICAgICAgICAgIGNhc2VTZW5zaXRpdmU6IGZhbHNlXG4gICAgICAgIH07XG4gICAgICAgIHRoaXMuZmluZFRleHRCb3ggPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZChcImZpbmRcIikgYXMgSFRNTElucHV0RWxlbWVudDtcbiAgICAgICAgdGhpcy5yZXBsYWNlVGV4dEJveCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKFwicmVwbGFjZVwiKSBhcyBIVE1MSW5wdXRFbGVtZW50O1xuICAgICAgICB0aGlzLnJlcGxhY2VCdXR0b24gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZChcInJlcGxhY2UtYnRuXCIpIGFzIEhUTUxTcGFuRWxlbWVudDtcbiAgICAgICAgdGhpcy5yZXBsYWNlQWxsQnV0dG9uID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoXCJyZXBsYWNlLWFsbFwiKSBhcyBIVE1MU3BhbkVsZW1lbnQ7XG4gICAgICAgIHRoaXMuZmluZFByZXZpb3VzQnV0dG9uID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoXCJmaW5kLXByZXZpb3VzXCIpIGFzIEhUTUxTcGFuRWxlbWVudDtcbiAgICAgICAgdGhpcy5maW5kTmV4dEJ1dHRvbiA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKFwiZmluZC1uZXh0XCIpIGFzIEhUTUxTcGFuRWxlbWVudDtcbiAgICAgICAgdGhpcy5zdG9wU2VhcmNoQnV0dG9uID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoXCJzZWFyY2gtc3RvcFwiKSBhcyBIVE1MU3BhbkVsZW1lbnQ7XG4gICAgICAgIHRoaXMuZmluZE5leHRCdXR0b24uYWRkRXZlbnRMaXN0ZW5lcihcImNsaWNrXCIsICgpID0+IHRoaXMuZmluZE5leHQodHJ1ZSkpO1xuICAgICAgICB0aGlzLmZpbmRQcmV2aW91c0J1dHRvbi5hZGRFdmVudExpc3RlbmVyKFwiY2xpY2tcIiwgKCkgPT4gdGhpcy5maW5kUHJldmlvdXModHJ1ZSkpO1xuICAgICAgICB0aGlzLnVwZGF0ZUlucHV0R2x5cGhzKCk7XG4gICAgICAgIC8vIFdoZW5ldmVyIHRoZSB1c2VyIGNoYW5nZXMgdGhlIGRhdGEgdHlwZSB3ZSB1cGRhdGUgdGhlIHR5cGUgd2UncmUgc2VhcmNoaW5nIGZvciBhbmQgdGhlIGdseXBocyBvbiB0aGUgaW5wdXQgYm94XG4gICAgICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKFwiZGF0YS10eXBlXCIpPy5hZGRFdmVudExpc3RlbmVyKFwiY2hhbmdlXCIsIChldmVudDogRXZlbnQpID0+IHtcbiAgICAgICAgICAgIGNvbnN0IHNlbGVjdGVkVmFsdWUgPSAoZXZlbnQudGFyZ2V0IGFzIEhUTUxTZWxlY3RFbGVtZW50KS52YWx1ZSBhcyBcImhleFwiIHwgXCJhc2NpaVwiO1xuICAgICAgICAgICAgdGhpcy5zZWFyY2hUeXBlID0gc2VsZWN0ZWRWYWx1ZTtcbiAgICAgICAgICAgIHRoaXMudXBkYXRlSW5wdXRHbHlwaHMoKTtcbiAgICAgICAgICAgIHRoaXMuc2VhcmNoKCk7XG4gICAgICAgIH0pO1xuXG4gICAgICAgIHRoaXMuc2VhcmNoT3B0aW9uc0hhbmRsZXIoKTtcbiAgICAgICAgdGhpcy5yZXBsYWNlT3B0aW9uc0hhbmRsZXIoKTtcblxuICAgICAgICAvLyBXaGVuIHRoZSB1c2VyIHByZXNzZXMgYSBrZXkgdHJpZ2dlciBhIHNlYXJjaFxuICAgICAgICB0aGlzLmZpbmRUZXh0Qm94LmFkZEV2ZW50TGlzdGVuZXIoXCJrZXl1cFwiLCAoZXZlbnQ6IEtleWJvYXJkRXZlbnQpID0+IHtcbiAgICAgICAgICAgIC8vIFNvbWUgVlMgQ29kZSBrZXliaW5kaW5nIGRlZnVhbHRzIGZvciBmaW5kIG5leHQsIGZpbmQgcHJldmlvdXMsIGFuZCBmb2N1cyByZXN0b3JlXG4gICAgICAgICAgICBpZiAoKGV2ZW50LmtleSA9PT0gXCJFbnRlclwiIHx8IGV2ZW50LmtleSA9PT0gXCJGM1wiKSAmJiBldmVudC5zaGlmdEtleSkge1xuICAgICAgICAgICAgICAgIHRoaXMuZmluZFByZXZpb3VzKGZhbHNlKTtcbiAgICAgICAgICAgIH0gZWxzZSBpZiAoZXZlbnQua2V5ID09PSBcIkVudGVyXCIgfHwgZXZlbnQua2V5ID09PSBcIkYzXCIpIHtcbiAgICAgICAgICAgICAgICB0aGlzLmZpbmROZXh0KGZhbHNlKTtcbiAgICAgICAgICAgIH0gZWxzZSBpZiAoZXZlbnQua2V5ID09PSBcIkVzY2FwZVwiKSB7XG4gICAgICAgICAgICAgICAgdGhpcy5oaWRlV2lkZ2V0KCk7XG4gICAgICAgICAgICAgICAgLy8gUHJlc3NpbmcgZXNjYXBlIHJldHVybnMgZm9jdXMgdG8gdGhlIGVkaXRvclxuICAgICAgICAgICAgICAgIGNvbnN0IHNlbGVjdGVkID0gZG9jdW1lbnQuZ2V0RWxlbWVudHNCeUNsYXNzTmFtZShgc2VsZWN0ZWQgJHt0aGlzLnNlYXJjaFR5cGV9YClbMF0gYXMgSFRNTFNwYW5FbGVtZW50IHwgdW5kZWZpbmVkO1xuICAgICAgICAgICAgICAgIGlmIChzZWxlY3RlZCAhPT0gdW5kZWZpbmVkKSB7XG4gICAgICAgICAgICAgICAgICAgIHNlbGVjdGVkLmZvY3VzKCk7XG4gICAgICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICAgICAgdmlydHVhbEhleERvY3VtZW50LmZvY3VzRWxlbWVudFdpdGhHaXZlbk9mZnNldCh2aXJ0dWFsSGV4RG9jdW1lbnQudG9wT2Zmc2V0KCkpO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH0gZWxzZSBpZiAoZXZlbnQuY3RybEtleSB8fCBuZXcgUmVnRXhwKFwiKF5BcnJvd3xeRW5kfF5Ib21lKVwiLCBcImlcIikudGVzdChldmVudC5rZXkpKSB7XG4gICAgICAgICAgICAgICAgLy8gSWYgaXQncyBhbnkgc29ydCBvZiBuYXZpZ2F0aW9uIGtleSB3ZSBkb24ndCB3YW50IHRvIHRyaWdnZXIgYW5vdGhlciBzZWFyY2ggYXMgbm90aGluZyBoYXMgY2hhbmdlZFxuICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgdGhpcy5zZWFyY2goKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfSk7XG4gICAgICAgIHdpbmRvdy5hZGRFdmVudExpc3RlbmVyKFwia2V5dXBcIiwgKGV2ZW50OiBLZXlib2FyZEV2ZW50KSA9PiB7XG4gICAgICAgICAgICAvLyBGaW4gcHJldmlvdXMgKyBmaW5kIG5leHQgd2hlbiB3aWRnZXQgaXNuJ3QgZm9jdXNlZFxuICAgICAgICAgICAgaWYgKGV2ZW50LmtleSA9PT0gXCJGM1wiICYmIGV2ZW50LnNoaWZ0S2V5ICYmIGRvY3VtZW50LmFjdGl2ZUVsZW1lbnQgIT09IHRoaXMuZmluZFRleHRCb3gpIHtcbiAgICAgICAgICAgICAgICB0aGlzLmZpbmRQcmV2aW91cyh0cnVlKTtcbiAgICAgICAgICAgICAgICBldmVudC5wcmV2ZW50RGVmYXVsdCgpO1xuICAgICAgICAgICAgfSBlbHNlIGlmIChldmVudC5rZXkgPT09IFwiRjNcIiAmJiBkb2N1bWVudC5hY3RpdmVFbGVtZW50ICE9PSB0aGlzLmZpbmRUZXh0Qm94KSB7XG4gICAgICAgICAgICAgICAgdGhpcy5maW5kTmV4dCh0cnVlKTtcbiAgICAgICAgICAgICAgICBldmVudC5wcmV2ZW50RGVmYXVsdCgpO1xuICAgICAgICAgICAgfVxuICAgICAgICB9KTtcblxuICAgICAgICB0aGlzLnJlcGxhY2VUZXh0Qm94LmFkZEV2ZW50TGlzdGVuZXIoXCJrZXl1cFwiLCB0aGlzLnVwZGF0ZVJlcGxhY2VCdXR0b25zLmJpbmQodGhpcykpO1xuICAgICAgICB0aGlzLnJlcGxhY2VCdXR0b24uYWRkRXZlbnRMaXN0ZW5lcihcImNsaWNrXCIsICgpID0+IHRoaXMucmVwbGFjZShmYWxzZSkpO1xuICAgICAgICB0aGlzLnJlcGxhY2VBbGxCdXR0b24uYWRkRXZlbnRMaXN0ZW5lcihcImNsaWNrXCIsICgpID0+IHRoaXMucmVwbGFjZSh0cnVlKSk7XG4gICAgICAgIHRoaXMuc3RvcFNlYXJjaEJ1dHRvbi5hZGRFdmVudExpc3RlbmVyKFwiY2xpY2tcIiwgdGhpcy5jYW5jZWxTZWFyY2guYmluZCh0aGlzKSk7XG4gICAgICAgIC8vIEhpZGUgdGhlIG1lc3NhZ2UgYm94ZXMgZm9yIG5vdyBhcyBhdCBmaXJzdCB3ZSBoYXZlIG5vIG1lc3NhZ2VzIHRvIGRpc3BsYXlcbiAgICAgICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoXCJmaW5kLW1lc3NhZ2UtYm94XCIpIS5oaWRkZW4gPSB0cnVlO1xuICAgICAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZChcInJlcGxhY2UtbWVzc2FnZS1ib3hcIikhLmhpZGRlbiA9IHRydWU7XG5cbiAgICB9XG5cbiAgICAvKipcbiAgICAgKiBAZGVzY3JpcHRpb24gU2VuZHMgYSBzZWFyY2ggcmVxdWVzdCB0byB0aGUgZXh0aG9zdFxuICAgICAqL1xuICAgIHByaXZhdGUgYXN5bmMgc2VhcmNoKCk6IFByb21pc2U8dm9pZD4ge1xuICAgICAgICAvLyBJZiB0aGUgYm94IGlzIGVtcHR5IG5vIG5lZWQgdG8gZGlzcGxheSBhbnkgd2FybmluZ3Mgb3IgZXhlY3V0ZSBhIHNlYXJjaFxuICAgICAgICBpZiAodGhpcy5maW5kVGV4dEJveC52YWx1ZSA9PT0gXCJcIikge1xuICAgICAgICAgICAgdGhpcy5yZW1vdmVJbnB1dE1lc3NhZ2UoXCJmaW5kXCIpO1xuICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG4gICAgICAgIC8vIFRoaXMgZ2V0cyBjYWxsZWQgdG8gY2FuY2VsIGFueSBzZWFyY2hlcyB0aGF0IG1pZ2h0IGJlIGdvaW5nIG9uIG5vd1xuICAgICAgICB0aGlzLmNhbmNlbFNlYXJjaCgpO1xuICAgICAgICB2aXJ0dWFsSGV4RG9jdW1lbnQuc2V0U2VsZWN0aW9uKFtdKTtcbiAgICAgICAgdGhpcy5zZWFyY2hSZXN1bHRzID0gW107XG4gICAgICAgIHRoaXMudXBkYXRlUmVwbGFjZUJ1dHRvbnMoKTtcbiAgICAgICAgdGhpcy5maW5kTmV4dEJ1dHRvbi5jbGFzc0xpc3QuYWRkKFwiZGlzYWJsZWRcIik7XG4gICAgICAgIHRoaXMuZmluZFByZXZpb3VzQnV0dG9uLmNsYXNzTGlzdC5hZGQoXCJkaXNhYmxlZFwiKTtcbiAgICAgICAgbGV0IHF1ZXJ5OiBzdHJpbmcgfCBzdHJpbmdbXSA9IHRoaXMuZmluZFRleHRCb3gudmFsdWU7XG4gICAgICAgIGNvbnN0IGhleFNlYXJjaFJlZ2V4ID0gbmV3IFJlZ0V4cChcIl5bYS1mQS1GMC05PyBdKyRcIik7XG4gICAgICAgIC8vIFdlIGNoZWNrIHRvIHNlZSBpZiB0aGUgaGV4IGlzIGEgdmFsaWQgcXVlcnkgZWxzZSB3ZSBkb24ndCBhbGxvdyBhIHNlYXJjaFxuICAgICAgICBpZiAodGhpcy5zZWFyY2hUeXBlID09PSBcImhleFwiICYmICFoZXhTZWFyY2hSZWdleC50ZXN0KHF1ZXJ5KSkge1xuICAgICAgICAgICAgaWYgKHF1ZXJ5Lmxlbmd0aCA+IDApIHRoaXMuYWRkSW5wdXRNZXNzYWdlKFwiZmluZFwiLCBcIkludmFsaWQgcXVlcnlcIiwgXCJlcnJvclwiKTtcbiAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuICAgICAgICAvLyBUZXN0IGlmIGl0J3MgYSB2YWxpZCByZWdleFxuICAgICAgICBpZiAodGhpcy5zZWFyY2hPcHRpb25zLnJlZ2V4KSB7XG4gICAgICAgICAgICB0cnkge1xuICAgICAgICAgICAgICAgIG5ldyBSZWdFeHAocXVlcnkpO1xuICAgICAgICAgICAgfSBjYXRjaCAoZXJyKSB7XG4gICAgICAgICAgICAgICAgLy8gU3BsaXQgdXAgdGhlIGVycm9yIG1lc3NhZ2UgdG8gZml0IGluIHRoZSBib3guIEluIHRoZSBmdXR1cmUgd2UgbWlnaHQgd2FudCB0aGUgYm94IHRvIGRvIHdvcmQgd3JhcHBpbmdcbiAgICAgICAgICAgICAgICAvLyBTbyB0aGF0IGl0J3Mgbm90IGEgbWFudWFsIGVuZGVhdm9yXG4gICAgICAgICAgICAgICAgY29uc3QgbWVzc2FnZSA9IChlcnIubWVzc2FnZSBhcyBzdHJpbmcpLnN1YnN0cigwLCAyNykgKyBcIlxcblwiICsgKGVyci5tZXNzYWdlIGFzIHN0cmluZykuc3Vic3RyKDI3KTtcbiAgICAgICAgICAgICAgICB0aGlzLmFkZElucHV0TWVzc2FnZShcImZpbmRcIiwgbWVzc2FnZSwgXCJlcnJvclwiKTtcbiAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgICAgcXVlcnkgPSB0aGlzLnNlYXJjaFR5cGUgPT09IFwiaGV4XCIgPyBoZXhRdWVyeVRvQXJyYXkocXVlcnkpIDogcXVlcnk7XG4gICAgICAgIGlmIChxdWVyeS5sZW5ndGggPT09IDApIHtcbiAgICAgICAgICAgIC8vIElmIHRoZSB1c2VyIGRpZG4ndCB0eXBlIGFueXRoaW5nIGFuZCBpdHMganVzdCBhIGJsYW5rIHF1ZXJ5IHdlIGRvbid0IHdhbnQgdG8gZXJyb3Igb24gdGhlbVxuICAgICAgICAgICAgaWYgKHRoaXMuZmluZFRleHRCb3gudmFsdWUubGVuZ3RoID4gMCkgdGhpcy5hZGRJbnB1dE1lc3NhZ2UoXCJmaW5kXCIsIFwiSW52YWxpZCBxdWVyeVwiLCBcImVycm9yXCIpO1xuICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG4gICAgICAgIHRoaXMuc3RvcFNlYXJjaEJ1dHRvbi5jbGFzc0xpc3QucmVtb3ZlKFwiZGlzYWJsZWRcIik7XG4gICAgICAgIGxldCByZXN1bHRzOiBTZWFyY2hSZXN1bHRzO1xuICAgICAgICB0aGlzLnJlbW92ZUlucHV0TWVzc2FnZShcImZpbmRcIik7XG4gICAgICAgIC8vIFRoaXMgaXMgd3JhcHBlZCBpbiBhIHRyeSBjYXRjaCBiZWNhdXNlIGlmIHRoZSBtZXNzYWdlIGhhbmRsZXIgZ2V0cyBiYWNrZWQgdXAgdGhpcyB3aWxsIHJlamVjdFxuICAgICAgICB0cnkge1xuICAgICAgICAgICAgcmVzdWx0cyA9IChhd2FpdCBtZXNzYWdlSGFuZGxlci5wb3N0TWVzc2FnZVdpdGhSZXNwb25zZShcInNlYXJjaFwiLCB7XG4gICAgICAgICAgICAgICAgcXVlcnk6IHF1ZXJ5LFxuICAgICAgICAgICAgICAgIHR5cGU6IHRoaXMuc2VhcmNoVHlwZSxcbiAgICAgICAgICAgICAgICBvcHRpb25zOiB0aGlzLnNlYXJjaE9wdGlvbnNcbiAgICAgICAgICAgIH0pIGFzIHsgcmVzdWx0czogU2VhcmNoUmVzdWx0c30pLnJlc3VsdHM7XG4gICAgICAgIH0gY2F0Y2goZXJyKSB7XG4gICAgICAgICAgICB0aGlzLnN0b3BTZWFyY2hCdXR0b24uY2xhc3NMaXN0LmFkZChcImRpc2FibGVkXCIpO1xuICAgICAgICAgICAgdGhpcy5hZGRJbnB1dE1lc3NhZ2UoXCJmaW5kXCIsIFwiU2VhcmNoIHJldHVybmVkIGFuIGVycm9yIVwiLCBcImVycm9yXCIpO1xuICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG4gICAgICAgIGlmIChyZXN1bHRzLnBhcnRpYWwpIHtcbiAgICAgICAgICAgIHRoaXMuYWRkSW5wdXRNZXNzYWdlKFwiZmluZFwiLCBcIlBhcnRpYWwgcmVzdWx0cyByZXR1cm5lZCwgdHJ5XFxuIG5hcnJvd2luZyB5b3VyIHF1ZXJ5LlwiLCBcIndhcm5pbmdcIik7XG4gICAgICAgIH1cbiAgICAgICAgdGhpcy5zdG9wU2VhcmNoQnV0dG9uLmNsYXNzTGlzdC5hZGQoXCJkaXNhYmxlZFwiKTtcbiAgICAgICAgdGhpcy5yZXN1bHRJbmRleCA9IDA7XG4gICAgICAgIHRoaXMuc2VhcmNoUmVzdWx0cyA9IHJlc3VsdHMucmVzdWx0O1xuICAgICAgICAvLyBJZiB3ZSBnb3QgcmVzdWx0cyB0aGVuIHdlIHNlbGVjdCB0aGUgZmlyc3QgcmVzdWx0IGFuZCB1bmxvY2sgdGhlIGJ1dHRvbnNcbiAgICAgICAgaWYgKHRoaXMuc2VhcmNoUmVzdWx0cy5sZW5ndGggIT09IDApIHtcbiAgICAgICAgICAgIGF3YWl0IHZpcnR1YWxIZXhEb2N1bWVudC5zY3JvbGxEb2N1bWVudFRvT2Zmc2V0KHRoaXMuc2VhcmNoUmVzdWx0c1t0aGlzLnJlc3VsdEluZGV4XVswXSk7XG4gICAgICAgICAgICB2aXJ0dWFsSGV4RG9jdW1lbnQuc2V0U2VsZWN0aW9uKHRoaXMuc2VhcmNoUmVzdWx0c1t0aGlzLnJlc3VsdEluZGV4XSk7XG4gICAgICAgICAgICAvLyBJZiB0aGVyZSdzIG1vcmUgdGhhbiBvbmUgc2VhcmNoIHJlc3VsdCB3ZSB1bmxvY2sgdGhlIGZpbmQgbmV4dCBidXR0b25cbiAgICAgICAgICAgIGlmICh0aGlzLnJlc3VsdEluZGV4ICsgMSA8IHRoaXMuc2VhcmNoUmVzdWx0cy5sZW5ndGgpIHtcbiAgICAgICAgICAgICAgICB0aGlzLmZpbmROZXh0QnV0dG9uLmNsYXNzTGlzdC5yZW1vdmUoXCJkaXNhYmxlZFwiKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIHRoaXMudXBkYXRlUmVwbGFjZUJ1dHRvbnMoKTtcbiAgICAgICAgfVxuICAgIH1cblxuICAgIC8qKlxuICAgICAqIEBkZXNjcmlwdGlvbiBIYW5kbGVzIHdoZW4gdGhlIHVzZXIgY2xpY2tzIHRoZSBmaW5kIG5leHQgaWNvblxuICAgICAqIEBwYXJhbSB7Ym9vbGVhbn0gZm9jdXMgV2hldGhlciBvciBub3QgdG8gZm9jdXMgdGhlIHNlbGVjdGlvblxuICAgICAqL1xuICAgIHByaXZhdGUgYXN5bmMgZmluZE5leHQoZm9jdXM6IGJvb2xlYW4pOiBQcm9taXNlPHZvaWQ+IHtcbiAgICAgICAgLy8gSWYgdGhlIGJ1dHRvbiBpcyBkaXNhYmxlZCB0aGVuIHRoaXMgZnVuY3Rpb24gc2hvdWxkbid0IHdvcmtcbiAgICAgICAgaWYgKHRoaXMuZmluZE5leHRCdXR0b24uY2xhc3NMaXN0LmNvbnRhaW5zKFwiZGlzYWJsZWRcIikpIHJldHVybjtcbiAgICAgICAgYXdhaXQgdmlydHVhbEhleERvY3VtZW50LnNjcm9sbERvY3VtZW50VG9PZmZzZXQodGhpcy5zZWFyY2hSZXN1bHRzWysrdGhpcy5yZXN1bHRJbmRleF1bMF0pO1xuICAgICAgICB2aXJ0dWFsSGV4RG9jdW1lbnQuc2V0U2VsZWN0aW9uKHRoaXMuc2VhcmNoUmVzdWx0c1t0aGlzLnJlc3VsdEluZGV4XSk7XG4gICAgICAgIGlmIChmb2N1cykgU2VsZWN0SGFuZGxlci5mb2N1c1NlbGVjdGlvbih0aGlzLnNlYXJjaFR5cGUpO1xuICAgICAgICAvLyBJZiB0aGVyZSdzIG1vcmUgdGhhbiBvbmUgc2VhcmNoIHJlc3VsdCB3ZSB1bmxvY2sgdGhlIGZpbmQgbmV4dCBidXR0b25cbiAgICAgICAgaWYgKHRoaXMucmVzdWx0SW5kZXggPCB0aGlzLnNlYXJjaFJlc3VsdHMubGVuZ3RoIC0gMSkge1xuICAgICAgICAgICAgdGhpcy5maW5kTmV4dEJ1dHRvbi5jbGFzc0xpc3QucmVtb3ZlKFwiZGlzYWJsZWRcIik7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICB0aGlzLmZpbmROZXh0QnV0dG9uLmNsYXNzTGlzdC5hZGQoXCJkaXNhYmxlZFwiKTtcbiAgICAgICAgfVxuICAgICAgICAvLyBXZSBhbHNvIHVubG9jayB0aGUgZmluZCBwcmV2aW91cyBidXR0b24gaWYgdGhlcmUgaXMgYSBwcmV2aW91c1xuICAgICAgICBpZiAodGhpcy5yZXN1bHRJbmRleCAhPSAwKSB7XG4gICAgICAgICAgICB0aGlzLmZpbmRQcmV2aW91c0J1dHRvbi5jbGFzc0xpc3QucmVtb3ZlKFwiZGlzYWJsZWRcIik7XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICAvKipcbiAgICAgKiBAZGVzY3JpcHRpb24gSGFuZGxlcyB3aGVuIHRoZSB1c2VyIGNsaWNrcyB0aGUgZmluZCBwcmV2aW91cyBpY29uXG4gICAgICogQHBhcmFtIHtib29sZWFufSBmb2N1cyBXaGV0aGVyIG9yIG5vdCB0byBmb2N1cyB0aGUgc2VsZWN0aW9uXG4gICAgICovXG4gICAgcHJpdmF0ZSBhc3luYyBmaW5kUHJldmlvdXMoZm9jdXM6IGJvb2xlYW4pOiBQcm9taXNlPHZvaWQ+IHtcbiAgICAgICAgLy8gSWYgdGhlIGJ1dHRvbiBpcyBkaXNhYmxlZCB0aGVuIHRoaXMgZnVuY3Rpb24gc2hvdWxkbid0IHdvcmtcbiAgICAgICAgaWYgKHRoaXMuZmluZFByZXZpb3VzQnV0dG9uLmNsYXNzTGlzdC5jb250YWlucyhcImRpc2FibGVkXCIpKSByZXR1cm47XG4gICAgICAgIGF3YWl0IHZpcnR1YWxIZXhEb2N1bWVudC5zY3JvbGxEb2N1bWVudFRvT2Zmc2V0KHRoaXMuc2VhcmNoUmVzdWx0c1stLXRoaXMucmVzdWx0SW5kZXhdWzBdKTtcbiAgICAgICAgdmlydHVhbEhleERvY3VtZW50LnNldFNlbGVjdGlvbih0aGlzLnNlYXJjaFJlc3VsdHNbdGhpcy5yZXN1bHRJbmRleF0pO1xuICAgICAgICBpZiAoZm9jdXMpIFNlbGVjdEhhbmRsZXIuZm9jdXNTZWxlY3Rpb24odGhpcy5zZWFyY2hUeXBlKTtcbiAgICAgICAgLy8gSWYgdGhleSBwcmVzc2VkIHByZXZpb3VzLCB0aGV5IGNhbiBhbHdheXMgZ28gbmV4dCB0aGVyZWZvcmUgd2UgYWx3YXlzIHVubG9jayB0aGUgbmV4dCBidXR0b25cbiAgICAgICAgdGhpcy5maW5kTmV4dEJ1dHRvbi5jbGFzc0xpc3QucmVtb3ZlKFwiZGlzYWJsZWRcIik7XG4gICAgICAgIC8vIFdlIGxvY2sgdGhlIGZpbmQgcHJldmlvdXMgaWYgdGhlcmUgaXNuJ3QgYSBwcmV2aW91cyBhbnltb3JlXG4gICAgICAgIGlmICh0aGlzLnJlc3VsdEluZGV4ID09IDApIHtcbiAgICAgICAgICAgIHRoaXMuZmluZFByZXZpb3VzQnV0dG9uLmNsYXNzTGlzdC5hZGQoXCJkaXNhYmxlZFwiKTtcbiAgICAgICAgfVxuICAgIH1cblxuICAgIC8qKlxuICAgICAqIEBkZXNjcmlwdGlvbiBIYW5kbGVzIHdoZW4gdGhlIHVzZXIgdG9nZ2VscyBiZXR3ZWVuIHRleHQgYW5kIGhleCBzaG93aW5nIHRoZSBpbnB1dCBnbHlwaHMgYW5kIGVuc3VyZWluZyBjb3JyZWN0IHBhZGRpbmdcbiAgICAgKi9cbiAgICBwcml2YXRlIHVwZGF0ZUlucHV0R2x5cGhzKCk6IHZvaWQge1xuICAgICAgICAvLyBUaGUgZ2x5cGggaWNvbnMgdGhhdCBzaXQgaW4gdGhlIGZpbmQgYW5kIHJlcGxhY2UgYmFyXG4gICAgICAgIGNvbnN0IGlucHV0R2x5cGhzID0gZG9jdW1lbnQuZ2V0RWxlbWVudHNCeUNsYXNzTmFtZShcImJhci1nbHlwaHNcIikgYXMgSFRNTENvbGxlY3Rpb25PZjxIVE1MU3BhbkVsZW1lbnQ+O1xuICAgICAgICBjb25zdCBpbnB1dEZpZWxkcyA9IGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3JBbGwoXCIuYmFyID4gLmlucHV0LWdseXBoLWdyb3VwID4gaW5wdXRcIikgYXMgTm9kZUxpc3RPZjxIVE1MSW5wdXRFbGVtZW50PjtcbiAgICAgICAgaWYgKHRoaXMuc2VhcmNoVHlwZSA9PSBcImhleFwiKSB7XG4gICAgICAgICAgICBpbnB1dEdseXBoc1swXS5oaWRkZW4gPSB0cnVlO1xuICAgICAgICAgICAgaW5wdXRHbHlwaHNbMV0uaGlkZGVuID0gdHJ1ZTtcbiAgICAgICAgICAgIGRvY3VtZW50LmRvY3VtZW50RWxlbWVudC5zdHlsZS5zZXRQcm9wZXJ0eShcIi0taW5wdXQtZ2x5cGgtcGFkZGluZ1wiLCBcIjBweFwiKTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgaW5wdXRHbHlwaHMubGVuZ3RoOyBpKyspIHtcbiAgICAgICAgICAgICAgICBpbnB1dEdseXBoc1tpXS5oaWRkZW4gPSBmYWxzZTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGNvbnN0IGdseXBoUmVjdCA9IGlucHV0R2x5cGhzWzBdLmdldEJvdW5kaW5nQ2xpZW50UmVjdCgpO1xuICAgICAgICAgICAgY29uc3QgaW5wdXRSZWN0ID0gaW5wdXRGaWVsZHNbMF0uZ2V0Qm91bmRpbmdDbGllbnRSZWN0KCk7XG4gICAgICAgICAgICAvLyBDYWxjdWxhdGVzIGhvdyBtdWNoIHBhZGRpbmcgd2Ugc2hvdWxkIGhhdmUgc28gdGhhdCB0aGUgdGV4dCBkb2Vzbid0IHJ1biBpbnRvIHRoZSBnbHlwaHNcbiAgICAgICAgICAgIGNvbnN0IGlucHV0UGFkZGluZyA9IChpbnB1dFJlY3QueCArIGlucHV0UmVjdC53aWR0aCArIDEpIC0gZ2x5cGhSZWN0Lng7XG4gICAgICAgICAgICBkb2N1bWVudC5kb2N1bWVudEVsZW1lbnQuc3R5bGUuc2V0UHJvcGVydHkoXCItLWlucHV0LWdseXBoLXBhZGRpbmdcIiwgYCR7aW5wdXRQYWRkaW5nfXB4YCk7XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICAvKipcbiAgICAgKiBAZGVzY3JpcHRpb24gSGFuZGxlcyBsaXN0ZW5pbmcgdG8gdGhlIHNlYXJjaCBvcHRpb25zIGFuZCB1cGRhdGluZyB0aGVtXG4gICAgICovXG4gICAgcHJpdmF0ZSBzZWFyY2hPcHRpb25zSGFuZGxlcigpOiB2b2lkIHtcbiAgICAgICAgLy8gVG9nZ2xlIFJlZ2V4XG4gICAgICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKFwicmVnZXgtaWNvblwiKT8uYWRkRXZlbnRMaXN0ZW5lcihcImNsaWNrXCIsIChldmVudDogTW91c2VFdmVudCkgPT4ge1xuICAgICAgICAgICAgY29uc3QgcmVnZXhJY29uID0gZXZlbnQudGFyZ2V0IGFzIEhUTUxTcGFuRWxlbWVudDtcbiAgICAgICAgICAgIGlmIChyZWdleEljb24uY2xhc3NMaXN0LmNvbnRhaW5zKFwidG9nZ2xlZFwiKSkge1xuICAgICAgICAgICAgICAgIHRoaXMuc2VhcmNoT3B0aW9ucy5yZWdleCA9IGZhbHNlO1xuICAgICAgICAgICAgICAgIHJlZ2V4SWNvbi5jbGFzc0xpc3QucmVtb3ZlKFwidG9nZ2xlZFwiKTtcbiAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgdGhpcy5zZWFyY2hPcHRpb25zLnJlZ2V4ID0gdHJ1ZTtcbiAgICAgICAgICAgICAgICByZWdleEljb24uY2xhc3NMaXN0LmFkZChcInRvZ2dsZWRcIik7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICAvLyBUaGUgdXNlciBpcyBjaGFuZ2luZyBhbiBvcHRpb24gc28gd2Ugc2hvdWxkIHRyaWdnZXIgYW5vdGhlciBzZWFyY2hcbiAgICAgICAgICAgIHRoaXMuc2VhcmNoKCk7XG4gICAgICAgIH0pO1xuICAgICAgICAvLyBUb2dnbGUgY2FzZSBzZW5zaXRpdmVcbiAgICAgICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoXCJjYXNlLXNlbnNpdGl2ZVwiKT8uYWRkRXZlbnRMaXN0ZW5lcihcImNsaWNrXCIsIChldmVudDogTW91c2VFdmVudCkgPT4ge1xuICAgICAgICAgICAgY29uc3QgY2FzZVNlbnNpdGl2ZSA9IGV2ZW50LnRhcmdldCBhcyBIVE1MU3BhbkVsZW1lbnQ7XG4gICAgICAgICAgICBpZiAoY2FzZVNlbnNpdGl2ZS5jbGFzc0xpc3QuY29udGFpbnMoXCJ0b2dnbGVkXCIpKSB7XG4gICAgICAgICAgICAgICAgdGhpcy5zZWFyY2hPcHRpb25zLmNhc2VTZW5zaXRpdmUgPSBmYWxzZTtcbiAgICAgICAgICAgICAgICBjYXNlU2Vuc2l0aXZlLmNsYXNzTGlzdC5yZW1vdmUoXCJ0b2dnbGVkXCIpO1xuICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICB0aGlzLnNlYXJjaE9wdGlvbnMuY2FzZVNlbnNpdGl2ZSA9IHRydWU7XG4gICAgICAgICAgICAgICAgY2FzZVNlbnNpdGl2ZS5jbGFzc0xpc3QuYWRkKFwidG9nZ2xlZFwiKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIC8vIFRoZSB1c2VyIGlzIGNoYW5naW5nIGFuIG9wdGlvbiBzbyB3ZSBzaG91bGQgdHJpZ2dlciBhbm90aGVyIHNlYXJjaFxuICAgICAgICAgICAgdGhpcy5zZWFyY2goKTtcbiAgICAgICAgfSk7XG4gICAgfVxuXG4gICAgcHJpdmF0ZSByZXBsYWNlT3B0aW9uc0hhbmRsZXIoKTogdm9pZCB7XG4gICAgICAgIC8vIFRvZ2dsZSBwcmVzZXJ2ZSBjYXNlXG4gICAgICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKFwicHJlc2VydmUtY2FzZVwiKT8uYWRkRXZlbnRMaXN0ZW5lcihcImNsaWNrXCIsIChldmVudDogTW91c2VFdmVudCkgPT4ge1xuICAgICAgICAgICAgY29uc3QgcHJlc2VydmVDYXNlID0gZXZlbnQudGFyZ2V0IGFzIEhUTUxTcGFuRWxlbWVudDtcbiAgICAgICAgICAgIGlmIChwcmVzZXJ2ZUNhc2UuY2xhc3NMaXN0LmNvbnRhaW5zKFwidG9nZ2xlZFwiKSkge1xuICAgICAgICAgICAgICAgIHRoaXMucHJlc2VydmVDYXNlID0gZmFsc2U7XG4gICAgICAgICAgICAgICAgcHJlc2VydmVDYXNlLmNsYXNzTGlzdC5yZW1vdmUoXCJ0b2dnbGVkXCIpO1xuICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICB0aGlzLnByZXNlcnZlQ2FzZSA9IHRydWU7XG4gICAgICAgICAgICAgICAgcHJlc2VydmVDYXNlLmNsYXNzTGlzdC5hZGQoXCJ0b2dnbGVkXCIpO1xuICAgICAgICAgICAgfVxuICAgICAgICB9KTtcbiAgICB9XG5cbiAgICAvKipcbiAgICAgKiBAZGVzY3JpcHRpb24gSGFuZGxlcyB3aGVuIHRoZSB1c2VyIGhpdHMgdGhlIHN0b3Agc2VhcmNoIGJ1dHRvblxuICAgICAqL1xuICAgIHByaXZhdGUgY2FuY2VsU2VhcmNoKCk6IHZvaWQge1xuICAgICAgICBpZiAodGhpcy5zdG9wU2VhcmNoQnV0dG9uLmNsYXNzTGlzdC5jb250YWlucyhcImRpc2FibGVkXCIpKSByZXR1cm47XG4gICAgICAgIC8vIFdlIGRvbid0IHdhbnQgdGhlIHVzZXIgdG8ga2VlcCBleGVjdXRpbmcgdGhpcywgc28gd2UgZGlzYWJsZSB0aGUgYnV0dG9uIGFmdGVyIHRoZSBmaXJzdCBzZWFyY2hcbiAgICAgICAgdGhpcy5zdG9wU2VhcmNoQnV0dG9uLmNsYXNzTGlzdC5hZGQoXCJkaXNhYmxlZFwiKTtcbiAgICAgICAgLy8gV2Ugc2VuZCBhIGNhbmNlbGxhdGlvbiBtZXNzYWdlIHRvIHRoZSBleHRob3N0LCB0aGVyZSdzIG5vIG5lZWQgdG8gIHdhaXQgZm9yIGEgcmVzcG9uc2VcbiAgICAgICAgLy8gQXMgd2UncmUgbm90IGV4cGVjdGluZyBhbnl0aGluZyBiYWNrIGp1c3QgdG8gc3RvcCBwcm9jZXNzaW5nIHRoZSBzZWFyY2hcbiAgICAgICAgbWVzc2FnZUhhbmRsZXIucG9zdE1lc3NhZ2VXaXRoUmVzcG9uc2UoXCJzZWFyY2hcIiwgeyBjYW5jZWw6IHRydWUgfSk7XG4gICAgfVxuXG4gICAgLyoqXG4gICAgICogQGRlc2NyaXB0aW9uIEhlbHBlciBmdW5jdGlvbiB3aGljaCBoYW5kbGVzIGxvY2tpbmcgLyB1bmxvY2tpbmcgdGhlIHJlcGxhY2UgYnV0dG9uc1xuICAgICAqL1xuICAgIHByaXZhdGUgdXBkYXRlUmVwbGFjZUJ1dHRvbnMoKTogdm9pZCB7XG4gICAgICAgIHRoaXMucmVtb3ZlSW5wdXRNZXNzYWdlKFwicmVwbGFjZVwiKTtcbiAgICAgICAgY29uc3QgaGV4UmVwbGFjZVJlZ2V4ID0gbmV3IFJlZ0V4cChcIl5bYS1mQS1GMC05XSskXCIpO1xuICAgICAgICAvLyBJZiBpdCdzIG5vdCBhIHZhbGlkIGhleCBxdWVyeSB3ZSBsb2NrIHRoZSBidXR0b25zLCB3ZSByZW1vdmUgd2hpdGVzcGFjZSBmcm9tIHRoZSBzdHJpbmcgdG8gc2ltcGxpZnkgdGhlIHJlZ2V4XG4gICAgICAgIGNvbnN0IHF1ZXJ5Tm9TcGFjZXMgPSB0aGlzLnJlcGxhY2VUZXh0Qm94LnZhbHVlLnJlcGxhY2UoL1xccy9nLCBcIlwiKTtcbiAgICAgICAgaWYgKHRoaXMuc2VhcmNoVHlwZSA9PT0gXCJoZXhcIiAmJiAhaGV4UmVwbGFjZVJlZ2V4LnRlc3QocXVlcnlOb1NwYWNlcykpIHtcbiAgICAgICAgICAgIHRoaXMucmVwbGFjZUFsbEJ1dHRvbi5jbGFzc0xpc3QuYWRkKFwiZGlzYWJsZWRcIik7XG4gICAgICAgICAgICB0aGlzLnJlcGxhY2VCdXR0b24uY2xhc3NMaXN0LmFkZChcImRpc2FibGVkXCIpO1xuICAgICAgICAgICAgaWYgKHRoaXMucmVwbGFjZVRleHRCb3gudmFsdWUubGVuZ3RoID4gMCkgdGhpcy5hZGRJbnB1dE1lc3NhZ2UoXCJyZXBsYWNlXCIsIFwiSW52YWxpZCByZXBsYWNlbWVudFwiLCBcImVycm9yXCIpO1xuICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG4gICAgICAgIGNvbnN0IHJlcGxhY2VRdWVyeSA9IHRoaXMucmVwbGFjZVRleHRCb3gudmFsdWU7XG4gICAgICAgIGNvbnN0IHJlcGxhY2VBcnJheSA9IHRoaXMuc2VhcmNoVHlwZSA9PT0gXCJoZXhcIiA/IGhleFF1ZXJ5VG9BcnJheShyZXBsYWNlUXVlcnkpIDogQXJyYXkuZnJvbShyZXBsYWNlUXVlcnkpO1xuICAgICAgICBpZiAodGhpcy5zZWFyY2hSZXN1bHRzLmxlbmd0aCAhPT0gMCAmJiByZXBsYWNlQXJyYXkubGVuZ3RoICE9PSAwKSB7XG4gICAgICAgICAgICB0aGlzLnJlcGxhY2VBbGxCdXR0b24uY2xhc3NMaXN0LnJlbW92ZShcImRpc2FibGVkXCIpO1xuICAgICAgICAgICAgdGhpcy5yZXBsYWNlQnV0dG9uLmNsYXNzTGlzdC5yZW1vdmUoXCJkaXNhYmxlZFwiKTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIGlmICh0aGlzLnJlcGxhY2VUZXh0Qm94LnZhbHVlLmxlbmd0aCA+IDAgJiYgcmVwbGFjZUFycmF5Lmxlbmd0aCA9PT0gMCkgdGhpcy5hZGRJbnB1dE1lc3NhZ2UoXCJyZXBsYWNlXCIsIFwiSW52YWxpZCByZXBsYWNlbWVudFwiLCBcImVycm9yXCIpO1xuICAgICAgICAgICAgdGhpcy5yZXBsYWNlQWxsQnV0dG9uLmNsYXNzTGlzdC5hZGQoXCJkaXNhYmxlZFwiKTtcbiAgICAgICAgICAgIHRoaXMucmVwbGFjZUJ1dHRvbi5jbGFzc0xpc3QuYWRkKFwiZGlzYWJsZWRcIik7XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICAvKipcbiAgICAgKiBAZGVzY3JpcHRpb24gSGFuZGxlcyB3aGVuIHRoZSB1c2VyIGNsaWNrcyByZXBsYWNlIG9yIHJlcGxhY2UgYWxsXG4gICAgICogQHBhcmFtIHtib29sZWFufSBhbGwgd2hldGhlciB0aGlzIGlzIGEgbm9ybWFsIHJlcGxhY2Ugb3IgYSByZXBsYWNlIGFsbFxuICAgICAqL1xuICAgIHByaXZhdGUgYXN5bmMgcmVwbGFjZShhbGw6IGJvb2xlYW4pOiBQcm9taXNlPHZvaWQ+IHtcbiAgICAgICAgY29uc3QgcmVwbGFjZVF1ZXJ5ID0gdGhpcy5yZXBsYWNlVGV4dEJveC52YWx1ZTtcbiAgICAgICAgY29uc3QgcmVwbGFjZUFycmF5ID0gdGhpcy5zZWFyY2hUeXBlID09PSBcImhleFwiID8gaGV4UXVlcnlUb0FycmF5KHJlcGxhY2VRdWVyeSkgOiBBcnJheS5mcm9tKHJlcGxhY2VRdWVyeSk7XG4gICAgICAgIGxldCByZXBsYWNlQml0czogbnVtYmVyW10gPSBbXTtcbiAgICAgICAgLy8gU2luY2UgdGhlIGV4dGhvc3Qgb25seSBob2xkcyBkYXRhIGluIDggYml0IHVuc2lnbmVkIGludHMgd2UgbXVzdCBjb252ZXJ0IGl0IGJhY2tcbiAgICAgICAgaWYgKHRoaXMuc2VhcmNoVHlwZSA9PT0gXCJoZXhcIikge1xuICAgICAgICAgICAgcmVwbGFjZUJpdHMgPSByZXBsYWNlQXJyYXkubWFwKHZhbCA9PiBwYXJzZUludCh2YWwsIDE2KSk7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICByZXBsYWNlQml0cyA9IHJlcGxhY2VBcnJheS5tYXAodmFsID0+IHZhbC5jaGFyQ29kZUF0KDApKTtcbiAgICAgICAgfVxuXG4gICAgICAgIGxldCBvZmZzZXRzOiBudW1iZXJbXVtdID0gW107XG4gICAgICAgIGlmIChhbGwpIHtcbiAgICAgICAgICAgIG9mZnNldHMgPSB0aGlzLnNlYXJjaFJlc3VsdHM7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICBvZmZzZXRzID0gW3RoaXMuc2VhcmNoUmVzdWx0c1t0aGlzLnJlc3VsdEluZGV4XV07XG4gICAgICAgIH1cblxuICAgICAgICBjb25zdCBlZGl0cyA9IChhd2FpdCBtZXNzYWdlSGFuZGxlci5wb3N0TWVzc2FnZVdpdGhSZXNwb25zZShcInJlcGxhY2VcIiwge1xuICAgICAgICAgICAgcXVlcnk6IHJlcGxhY2VCaXRzLFxuICAgICAgICAgICAgb2Zmc2V0czogb2Zmc2V0cyxcbiAgICAgICAgICAgIHByZXNlcnZlQ2FzZTogdGhpcy5wcmVzZXJ2ZUNhc2VcbiAgICAgICAgfSkpLmVkaXRzO1xuICAgICAgICAvLyBXZSBjYW4gcGFzcyB0aGUgc2l6ZSBvZiB0aGUgZG9jdW1lbnQgYmFjayBpbiBiZWNhdXNlIHdpdGggdGhlIGN1cnJlbnQgaW1wbGVtZW50YXRpb25cbiAgICAgICAgLy8gVGhlIHNpemUgb2YgdGhlIGRvY3VtZW50IHdpbGwgbmV2ZXIgY2hhbmdlIGFzIHdlIG9ubHkgcmVwbGFjZSBwcmVleGlzdGluZyBjZWxsc1xuICAgICAgICB2aXJ0dWFsSGV4RG9jdW1lbnQucmVkbyhlZGl0cywgdmlydHVhbEhleERvY3VtZW50LmRvY3VtZW50U2l6ZSk7XG4gICAgICAgIHRoaXMuZmluZE5leHQodHJ1ZSk7XG4gICAgfVxuXG4gICAgLyoqXG4gICAgICogQGRlc2NyaXB0aW9uIEZ1bmN0aW9uIHJlc3BvbnNpYmxlIGZvciBoYW5kbGluZyB3aGVuIHRoZSB1c2VyIHByZXNzZXMgY21kIC8gY3RybCArIGYgdXBkYXRpbmcgdGhlIHdpZGdldCBhbmQgZm9jdXNpbmcgaXRcbiAgICAgKi9cbiAgICBwdWJsaWMgc2VhcmNoS2V5YmluZGluZ0hhbmRsZXIoKTogdm9pZCB7XG4gICAgICAgIHRoaXMuc2hvd1dpZGdldCgpO1xuICAgICAgICB0aGlzLnNlYXJjaFR5cGUgPSBkb2N1bWVudC5hY3RpdmVFbGVtZW50Py5jbGFzc0xpc3QuY29udGFpbnMoXCJhc2NpaVwiKSA/IFwiYXNjaWlcIiA6IFwiaGV4XCI7XG4gICAgICAgIGNvbnN0IGRhdGFUeXBlU2VsZWN0ID0gKGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKFwiZGF0YS10eXBlXCIpIGFzIEhUTUxTZWxlY3RFbGVtZW50KTtcbiAgICAgICAgZGF0YVR5cGVTZWxlY3QudmFsdWUgPSB0aGlzLnNlYXJjaFR5cGU7XG4gICAgICAgIC8vIFdlIGhhdmUgdG8gZ2V0IGFuZCB0aGVuIHNldCB0aGUgc3RhdGUgYXMgdGhpcyBkaXNwYXRjaCBldmVudCBhcHBlYXJzIHRvIGNsZWFyIHRoZSB3ZWJ2aWV3IHN0YXRlXG4gICAgICAgIGRhdGFUeXBlU2VsZWN0LmRpc3BhdGNoRXZlbnQobmV3IEV2ZW50KFwiY2hhbmdlXCIpKTtcbiAgICAgICAgdGhpcy5maW5kVGV4dEJveC5mb2N1cygpO1xuICAgIH1cblxuICAgIC8qKlxuICAgICAqIEBkZXNjcmlwdGlvbiBBZGRzIGFuIHdhcm5pbmcgLyBlcnJvciBtZXNzYWdlIHRvIHRoZSBpbnB1dCBib3ggcGFzc2VkIGluXG4gICAgICogQHBhcmFtIHtcImZpbmRcIiB8IFwicmVwbGFjZVwifSBpbnB1dEJveE5hbWUgV2hldGhlciBpdCdzIHRoZSBmaW5kIGlucHV0IGJveCBvciB0aGUgcmVwbGFjZSBpbnB1dCBib3hcbiAgICAgKiBAcGFyYW0ge3N0cmluZ30gbWVzc2FnZSBUaGUgbWVzc2FnZSB0byBkaXNwbGF5XG4gICAgICogQHBhcmFtIHtcImVycm9yXCIgfCBcIndhcm5pbmdcIn0gdHlwZSBXaGV0aGVyIGl0J3MgYW4gZXJyb3IgbWVzc2FnZSBvciBhIHdhcm5pbmcgbWVzc2FnZVxuICAgICAqL1xuICAgIHByaXZhdGUgYWRkSW5wdXRNZXNzYWdlKGlucHV0Qm94TmFtZTogXCJmaW5kXCIgfCBcInJlcGxhY2VcIiwgbWVzc2FnZTogc3RyaW5nLCB0eXBlOiBcImVycm9yXCIgfCBcIndhcm5pbmdcIik6IHZvaWQge1xuICAgICAgICBjb25zdCBpbnB1dEJveDogSFRNTElucHV0RWxlbWVudCA9IGlucHV0Qm94TmFtZSA9PT0gXCJmaW5kXCIgPyB0aGlzLmZpbmRUZXh0Qm94IDogdGhpcy5yZXBsYWNlVGV4dEJveDtcbiAgICAgICAgY29uc3QgbWVzc2FnZUJveCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKGAke2lucHV0Qm94TmFtZX0tbWVzc2FnZS1ib3hgKSBhcyBIVE1MRGl2RWxlbWVudDtcbiAgICAgICAgLy8gV2UgdHJ5IHRvIGRvIHRoZSBsZWFzdCBhbW91bnQgb2YgRE9NIGNoYW5naW5nIGFzIHRvIHJlZHVjZSB0aGUgZmxhc2hpbmcgdGhlIHVzZXIgc2Vlc1xuICAgICAgICBpZiAobWVzc2FnZUJveC5pbm5lclRleHQgPT09IG1lc3NhZ2UgJiYgbWVzc2FnZUJveC5jbGFzc0xpc3QuY29udGFpbnMoYGlucHV0LSR7dHlwZX1gKSkge1xuICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9IGVsc2UgaWYgKG1lc3NhZ2VCb3guY2xhc3NMaXN0LmNvbnRhaW5zKGBpbnB1dC0ke3R5cGV9YCkpIHtcbiAgICAgICAgICAgIG1lc3NhZ2VCb3guaW5uZXJUZXh0ID0gbWVzc2FnZTtcbiAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIHRoaXMucmVtb3ZlSW5wdXRNZXNzYWdlKFwiZmluZFwiLCB0cnVlKTtcbiAgICAgICAgICAgIG1lc3NhZ2VCb3guaW5uZXJUZXh0ID0gbWVzc2FnZTtcbiAgICAgICAgICAgIC8vIEFkZCB0aGUgY2xhc3NlcyBmb3IgcHJvcGVyIHN0eWxpbmcgb2YgdGhlIG1lc3NhZ2VcbiAgICAgICAgICAgIGlucHV0Qm94LmNsYXNzTGlzdC5hZGQoYCR7dHlwZX0tYm9yZGVyYCk7XG4gICAgICAgICAgICBtZXNzYWdlQm94LmNsYXNzTGlzdC5hZGQoYCR7dHlwZX0tYm9yZGVyYCwgYGlucHV0LSR7dHlwZX1gKTtcbiAgICAgICAgICAgIG1lc3NhZ2VCb3guaGlkZGVuID0gZmFsc2U7XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICAvKipcbiAgICAgKiBAZGVzY3JpcHRpb24gUmVtb3ZlcyB0aGUgd2FybmluZyAvIGVycm9yIG1lc3NhZ2VcbiAgICAgKiBAcGFyYW0ge1wiZmluZFwiIHwgXCJyZXBsYWNlXCJ9IGlucHV0Qm94TmFtZSBXaGljaCBpbnB1dCBib3ggdG8gcmVtb3ZlIHRoZSBtZXNzYWdlIGZyb21cbiAgICAgKiBAcGFyYW0ge2Jvb2xlYW4gfCB1bmRlZmluZWR9IHNraXBIaWRpbmcgV2hldGhlciB3ZSB3YW50IHRvIHNraXAgaGlkaW5nIHRoZSBlbXB0eSBtZXNzYWdlIGJveCwgdGhpcyBpcyB1c2VmdWwgZm9yIGNsZWFyaW5nIHRoZSBib3ggdG8gYWRkIG5ldyB0ZXh0XG4gICAgICovXG4gICAgcHJpdmF0ZSByZW1vdmVJbnB1dE1lc3NhZ2UoaW5wdXRCb3hOYW1lOiBcImZpbmRcIiB8IFwicmVwbGFjZVwiLCBza2lwSGlkaW5nPzogYm9vbGVhbik6IHZvaWQge1xuICAgICAgICBjb25zdCBpbnB1dEJveDogSFRNTElucHV0RWxlbWVudCA9IGlucHV0Qm94TmFtZSA9PT0gXCJmaW5kXCIgPyB0aGlzLmZpbmRUZXh0Qm94IDogdGhpcy5yZXBsYWNlVGV4dEJveDtcbiAgICAgICAgY29uc3QgZXJyb3JNZXNzYWdlQm94ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoYCR7aW5wdXRCb3hOYW1lfS1tZXNzYWdlLWJveGApIGFzIEhUTUxEaXZFbGVtZW50O1xuICAgICAgICAvLyBBZGQgdGhlIGNsYXNzZXMgZm9yIHByb3BlciBzdHlsaW5nIG9mIHRoZSBtZXNzYWdlXG4gICAgICAgIGlucHV0Qm94LmNsYXNzTGlzdC5yZW1vdmUoXCJlcnJvci1ib3JkZXJcIiwgXCJ3YXJuaW5nLWJvcmRlclwiKTtcbiAgICAgICAgZXJyb3JNZXNzYWdlQm94LmNsYXNzTGlzdC5yZW1vdmUoXCJlcnJvci1ib3JkZXJcIiwgXCJ3YXJuaW5nLWJvcmRlclwiLCBcImlucHV0LXdhcm5pbmdcIiwgXCJpbnB1dC1lcnJvclwiKTtcbiAgICAgICAgaWYgKHNraXBIaWRpbmcgIT09IHRydWUpIGVycm9yTWVzc2FnZUJveC5oaWRkZW4gPSB0cnVlO1xuICAgIH1cblxuICAgIC8qKlxuICAgICAqIEBkZXNjcmlwdGlvbiBSZXZlYWxzIHRoZSBmaW5kIHdpZGdldCwgc2ltaWxhciB0byBob3cgdGhlIGRlZmF1bHQgZWRpdG9yIGRvZXMgaXRcbiAgICAgKi9cbiAgICBwcml2YXRlIHNob3dXaWRnZXQoKTogdm9pZCB7XG4gICAgICAgIC8vIERvbid0IHRyaWdnZXIgdGhlIHNob3cgYW5pbWF0aW9uIGFnYWluIGlmIGl0J3MgYWxyZWFkeSBzaG93blxuICAgICAgICBpZiAodGhpcy5zZWFyY2hDb250YWluZXIuc3R5bGUuZGlzcGxheSA9PT0gXCJibG9ja1wiKSByZXR1cm47XG4gICAgICAgIHRoaXMuc2VhcmNoQ29udGFpbmVyLnN0eWxlLmRpc3BsYXkgPSBcImJsb2NrXCI7XG4gICAgICAgIGxldCBjdXJyZW50VG9wID0gLTg1O1xuICAgICAgICBjb25zdCBmcmFtZUludGVydmFsID0gc2V0SW50ZXJ2YWwoKCkgPT4ge1xuICAgICAgICAgICAgaWYgKGN1cnJlbnRUb3AgPT09IC00KSB7XG4gICAgICAgICAgICAgICAgY2xlYXJJbnRlcnZhbChmcmFtZUludGVydmFsKTtcbiAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgY3VycmVudFRvcCsrO1xuICAgICAgICAgICAgICAgIHRoaXMuc2VhcmNoQ29udGFpbmVyLnN0eWxlLnRvcCA9IGAke2N1cnJlbnRUb3B9cHhgO1xuICAgICAgICAgICAgfVxuICAgICAgICB9LCAzKTtcbiAgICB9XG5cbiAgICAvKipcbiAgICAgKiBAZGVzY3JpcHRpb24gSGlkZXMgdGhlIGZpbmQgd2lkZ2V0LCBzaW1pbGFyIHRvIGhvdyB0aGUgZGVmYXVsdCBlZGl0b3IgZG9lcyBpdFxuICAgICAqL1xuICAgIHByaXZhdGUgaGlkZVdpZGdldCgpOiB2b2lkIHtcbiAgICAgICAgbGV0IGN1cnJlbnRUb3AgPSAtNDtcbiAgICAgICAgY29uc3QgZnJhbWVJbnRlcnZhbCA9IHNldEludGVydmFsKCgpID0+IHtcbiAgICAgICAgICAgIGlmIChjdXJyZW50VG9wID09PSAtODUpIHtcbiAgICAgICAgICAgICAgICB0aGlzLnNlYXJjaENvbnRhaW5lci5zdHlsZS5kaXNwbGF5ID0gXCJub25lXCI7XG4gICAgICAgICAgICAgICAgY2xlYXJJbnRlcnZhbChmcmFtZUludGVydmFsKTtcbiAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgY3VycmVudFRvcC0tO1xuICAgICAgICAgICAgICAgIHRoaXMuc2VhcmNoQ29udGFpbmVyLnN0eWxlLnRvcCA9IGAke2N1cnJlbnRUb3B9cHhgO1xuICAgICAgICAgICAgfVxuICAgICAgICB9LCAzKTtcbiAgICB9XG59XG4iLCIvLyBDb3B5cmlnaHQgKGMpIE1pY3Jvc29mdCBDb3Jwb3JhdGlvbi5cbi8vIExpY2Vuc2VkIHVuZGVyIHRoZSBNSVQgbGljZW5zZS5cblxuaW1wb3J0IHsgZ2V0RWxlbWVudHNXaXRoR2l2ZW5PZmZzZXQsIHJlbGF0aXZlQ29tcGxlbWVudCwgYmluYXJ5U2VhcmNoLCBkaXNqdW5jdGlvbiB9IGZyb20gXCIuL3V0aWxcIjtcbmltcG9ydCB7IFdlYnZpZXdTdGF0ZU1hbmFnZXIgfSBmcm9tIFwiLi93ZWJ2aWV3U3RhdGVNYW5hZ2VyXCI7XG5cbmV4cG9ydCBjbGFzcyBTZWxlY3RIYW5kbGVyIHtcbiAgICBwcml2YXRlIF9mb2N1czogbnVtYmVyIHwgdW5kZWZpbmVkO1xuICAgIHByaXZhdGUgX3NlbGVjdGlvbjogbnVtYmVyW10gPSBbXTtcbiAgICBwcml2YXRlIF9zZWxlY3Rpb25TdGFydDogbnVtYmVyIHwgdW5kZWZpbmVkO1xuXG4gICAgLyoqXG4gICAgICogQGRlc2NyaXB0aW9uIEdpdmVuIGFuIG9mZnNldCBzZWxlY3RzIHRoZSBlbGVtZW50cy4gVGhpcyBkb2VzIG5vdCBjbGVhciB0aGUgcHJldmlvdXNseSBzZWxlY3RlZCBlbGVtZW50cy5cbiAgICAgKiBAcGFyYW0ge251bWJlcn0gb2Zmc2V0IE9mZnNldCB0byBzZWxlY3RcbiAgICAgKiBAcGFyYW0ge2Jvb2xlYW59IGZvcmNlIElmIGZvcmNlIGlzIG5vdCBnaXZlbiwgdG9nZ2xlcyBzZWxlY3Rpb24uIElmIGZvcmNlIGlzIHRydWUgc2VsZWN0cyB0aGUgZWxlbWVudC5cbiAgICAgKiBJZiBmb3JjZSBpcyBmYWxzZSBkZXNlbGVjdHMgdGhlIGVsZW1lbnQuXG4gICAgICovXG4gICAgcHJpdmF0ZSBzdGF0aWMgdG9nZ2xlU2VsZWN0T2Zmc2V0KG9mZnNldDogbnVtYmVyLCBmb3JjZT86IGJvb2xlYW4pOiB2b2lkIHtcbiAgICAgICAgY29uc3QgZWxlbWVudHMgPSBnZXRFbGVtZW50c1dpdGhHaXZlbk9mZnNldChvZmZzZXQpO1xuICAgICAgICBpZiAoZWxlbWVudHMubGVuZ3RoID09PSAwKSB7XG4gICAgICAgICAgICAvLyBFbGVtZW50IG1heSBub3QgYmUgcGFydCBvZiB0aGUgRE9NXG4gICAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cbiAgICAgICAgZWxlbWVudHNbMF0uY2xhc3NMaXN0LnRvZ2dsZShcInNlbGVjdGVkXCIsIGZvcmNlKTtcbiAgICAgICAgZWxlbWVudHNbMV0uY2xhc3NMaXN0LnRvZ2dsZShcInNlbGVjdGVkXCIsIGZvcmNlKTtcbiAgICB9XG5cbiAgICAvKioqXG4gICAgICogQGRlc2NyaXB0aW9uIFJldHVybnMgdGhlIG9mZnNldCBvZiB0aGUgZWxlbWVudCBjdXJyZW50bHkgZm9jdXNlZC5cbiAgICAgKiBAcmV0dXJucyB7bnVtYmVyfSBUaGUgb2Zmc2V0IG9mIHRoZSBlbGVtZW50IGN1cnJlbnRseSBmb2N1c2VkXG4gICAgICovXG4gICAgcHVibGljIGdldEZvY3VzZWQoKTogbnVtYmVyIHwgdW5kZWZpbmVkIHtcbiAgICAgICAgcmV0dXJuIHRoaXMuX2ZvY3VzO1xuICAgIH1cblxuICAgIC8qKipcbiAgICAgKiBAZGVzY3JpcHRpb24gU2V0IHRoZSBvZmZzZXQgb2YgdGhlIGVsZW1lbnQgY3VycmVudGx5IGZvY3VzZWQuXG4gICAgICogQHBhcmFtIHtudW1iZXJ9IG9mZnNldCBUaGUgb2Zmc2V0IHRoZSBlbGVtZW50IGN1cnJlbnRseSBmb2N1c2VkXG4gICAgICovXG4gICAgcHVibGljIHNldEZvY3VzZWQob2Zmc2V0OiBudW1iZXIgfCB1bmRlZmluZWQpOiB2b2lkIHtcbiAgICAgICAgdGhpcy5fZm9jdXMgPSBvZmZzZXQ7XG4gICAgfVxuXG4gICAgLyoqKlxuICAgICAqIEBkZXNjcmlwdGlvbiBSZXR1cm5zIHRoZSBvZmZzZXQgZnJvbSB3aGljaCB0aGUgc2VsZWN0aW9uIHN0YXJ0cy5cbiAgICAgKiBAcmV0dXJucyB7bnVtYmVyfSBUaGUgb2Zmc2V0IGZyb20gd2hpY2ggdGhlIHNlbGVjdGlvbiBzdGFydHNcbiAgICAgKi9cbiAgICBwdWJsaWMgZ2V0U2VsZWN0aW9uU3RhcnQoKTogbnVtYmVyIHwgdW5kZWZpbmVkIHtcbiAgICAgICAgcmV0dXJuIHRoaXMuX3NlbGVjdGlvblN0YXJ0ID8/IHRoaXMuX2ZvY3VzO1xuICAgIH1cblxuICAgIC8qKipcbiAgICAgKiBAZGVzY3JpcHRpb24gUmV0dXJucyB0aGUgb2Zmc2V0cyBvZiB0aGUgZWxlbWVudHMgY3VycmVudGx5IHNlbGVjdGVkLlxuICAgICAqIEByZXR1cm5zIHtudW1iZXJbXX0gVGhlIG9mZnNldHMgb2YgdGhlIGVsZW1lbnRzIGN1cnJlbnRseSBzZWxlY3RlZFxuICAgICAqL1xuICAgIHB1YmxpYyBnZXRTZWxlY3RlZCgpOiBudW1iZXJbXSB7XG4gICAgICAgIHJldHVybiBXZWJ2aWV3U3RhdGVNYW5hZ2VyLmdldFByb3BlcnR5KFwic2VsZWN0ZWRfb2Zmc2V0c1wiKSA/PyBbXTtcbiAgICB9XG5cbiAgICAvKioqXG4gICAgICogQGRlc2NyaXB0aW9uIEdpdmVuIGFuIGFycmF5IG9mIG9mZnNldHMsIHNlbGVjdHMgdGhlIGNvcnJlc3BvbmRpbmcgZWxlbWVudHMuXG4gICAgICogQHBhcmFtIHtudW1iZXJbXX0gb2Zmc2V0cyBUaGUgb2Zmc2V0cyBvZiB0aGUgZWxlbWVudHMgeW91IHdhbnQgdG8gc2VsZWN0XG4gICAgICogQHBhcmFtIHtudW1iZXJ9IHN0YXJ0IFRoZSBvZmZzZXQgZnJvbSB3aGljaCB0aGUgc2VsZWN0aW9uIHN0YXJ0c1xuICAgICAqIEBwYXJhbSB7Ym9vbGVhbn0gZm9yY2VSZW5kZXIgV2hldGVyIHRvIGZvcmNlIHJlbmRlcmluZyBvZiBhbGwgZWxlbWVudHMgd2hvc2VcbiAgICAgKiBzZWxlY3RlZCBzdGF0ZWQgd2lsbCBjaGFuZ2VcbiAgICAgKi9cbiAgICBwdWJsaWMgc2V0U2VsZWN0ZWQob2Zmc2V0czogbnVtYmVyW10sIGZvcmNlUmVuZGVyID0gZmFsc2UpOiB2b2lkIHtcbiAgICAgICAgY29uc3Qgb2xkU2VsZWN0aW9uID0gdGhpcy5fc2VsZWN0aW9uO1xuXG4gICAgICAgIHRoaXMuX3NlbGVjdGlvbiA9IFsuLi5vZmZzZXRzXS5zb3J0KChhOiBudW1iZXIsIGI6IG51bWJlcikgPT4gYSAtIGIpO1xuICAgICAgICB0aGlzLl9zZWxlY3Rpb25TdGFydCA9IHRoaXMuX3NlbGVjdGlvblswXTtcbiAgICAgICAgV2Vidmlld1N0YXRlTWFuYWdlci5zZXRQcm9wZXJ0eShcInNlbGVjdGVkX29mZnNldHNcIiwgdGhpcy5fc2VsZWN0aW9uKTtcblxuICAgICAgICAvLyBOZWVkIHRvIGNhbGwgcmVuZGVyU2VsZWN0aW9uIHdpdGggdGhlIGxlYXN0IG51bWJlciBvZiBvZmZzZXRzIHRvIGF2b2lkIHF1ZXJ5aW5nIHRoZSBET01cbiAgICAgICAgLy8gYXMgbXVjaCBhcyBwb3NzaWJsZSwgaWYgbm90IHJlbmRlcmluZyBsYXJnZSBzZWxlY3Rpb25zIGJlY29tZXMgbGFnZ3kgYXMgd2UgZG9udCBob2xkIHJlZmVyZW5jZXNcbiAgICAgICAgLy8gdG8gdGhlIERPTSBlbGVtZW50c1xuICAgICAgICBjb25zdCB0b1JlbmRlciA9IGZvcmNlUmVuZGVyID8gZGlzanVuY3Rpb24ob2xkU2VsZWN0aW9uLCB0aGlzLl9zZWxlY3Rpb24pIDogcmVsYXRpdmVDb21wbGVtZW50KG9sZFNlbGVjdGlvbiwgdGhpcy5fc2VsZWN0aW9uKTtcbiAgICAgICAgdGhpcy5yZW5kZXJTZWxlY3Rpb24odG9SZW5kZXIpO1xuICAgIH1cblxuICAgIC8qKipcbiAgICAgKiBAZGVzY3JpcHRpb24gUmVuZGVycyB0aGUgdXBkYXRlZCBzZWxlY3Rpb24gc3RhdGUgb2Ygc2VsZWN0ZWQvdW5zZWxlY3RlZCBlbGVtZW50c1xuICAgICAqIEBwYXJhbSB7bnVtYmVyW119IG9mZnNldHMgVGhlIG9mZnNldHMgb2YgdGhlIGVsZW1lbnRzIHRvIHJlbmRlclxuICAgICAqL1xuICAgIHByaXZhdGUgcmVuZGVyU2VsZWN0aW9uKG9mZnNldHM6IG51bWJlcltdKTogdm9pZCB7XG4gICAgICAgIGNvbnN0IGNvbnRhaW5zID0gKG9mZnNldDogbnVtYmVyKTogYm9vbGVhbiA9PiBiaW5hcnlTZWFyY2godGhpcy5fc2VsZWN0aW9uLCBvZmZzZXQsIChhOiBudW1iZXIsIGI6IG51bWJlcikgPT4gYSAtIGIpID49IDA7XG5cbiAgICAgICAgZm9yIChjb25zdCBvZmZzZXQgb2Ygb2Zmc2V0cykge1xuICAgICAgICAgICAgU2VsZWN0SGFuZGxlci50b2dnbGVTZWxlY3RPZmZzZXQob2Zmc2V0LCBjb250YWlucyhvZmZzZXQpKTtcbiAgICAgICAgfVxuICAgIH1cblxuICAgIC8qKipcbiAgICAgKiBAZGVzY3JpcHRpb24gR3JhYnMgdGhlIGhleCB2YWx1ZXMgb2YgdGhlIHNlbGVjdGVkIGJ5dGVzXG4gICAgICogQHJldHVybnMge3N0cmluZ1tdfSBUaGUgaGV4IHZhbHVlc1xuICAgICAqL1xuICAgIHB1YmxpYyBzdGF0aWMgZ2V0U2VsZWN0ZWRIZXgoKTogc3RyaW5nW10ge1xuICAgICAgICBjb25zdCBoZXg6IHN0cmluZ1tdID0gW107XG4gICAgICAgIGNvbnN0IHNlbGVjdGVkID0gZG9jdW1lbnQuZ2V0RWxlbWVudHNCeUNsYXNzTmFtZShcInNlbGVjdGVkIGhleFwiKSBhcyBIVE1MQ29sbGVjdGlvbk9mPEhUTUxTcGFuRWxlbWVudD47XG4gICAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgc2VsZWN0ZWQubGVuZ3RoOyBpKyspIHtcbiAgICAgICAgICAgIGlmIChzZWxlY3RlZFtpXS5pbm5lclRleHQgPT09IFwiK1wiKSBjb250aW51ZTtcbiAgICAgICAgICAgIGhleC5wdXNoKHNlbGVjdGVkW2ldLmlubmVyVGV4dCk7XG4gICAgICAgIH1cbiAgICAgICAgcmV0dXJuIGhleDtcbiAgICB9XG5cbiAgICAvKipcbiAgICAgKiBAZGVzY3JpcHRpb24gRm9jdXNlcyB0aGUgZmlyc3QgZWxlbWVudCBpbiB0aGUgY3VycmVudCBzZWxlY3Rpb24gYmFzZWQgb24gdGhlIHNlY3Rpb24gcGFzc2VkIGluXG4gICAgICogQHBhcmFtIHNlY3Rpb24ge1wiaGV4XCIgfCBcImFzY2lpXCJ9IFRoZSBzZWN0aW9uIHRvIHBsYWNlIHRoZSBmb2N1c1xuICAgICAqL1xuICAgIHB1YmxpYyBzdGF0aWMgZm9jdXNTZWxlY3Rpb24oc2VjdGlvbjogXCJoZXhcIiB8IFwiYXNjaWlcIik6IHZvaWQge1xuICAgICAgICBjb25zdCBzZWxlY3Rpb24gPSBkb2N1bWVudC5nZXRFbGVtZW50c0J5Q2xhc3NOYW1lKGBzZWxlY3RlZCAke3NlY3Rpb259YCk7XG4gICAgICAgIGlmIChzZWxlY3Rpb24ubGVuZ3RoICE9PSAwKSAoc2VsZWN0aW9uWzBdIGFzIEhUTUxTcGFuRWxlbWVudCkuZm9jdXMoKTtcbiAgICB9XG5cbiAgICAvKipcbiAgICAgKiBAZGVzY3JpcHRpb24gUmV0cmlldmVzIHRoZSBzZWxlY3Rpb24gYXMgYSBzdHJpbmcsIGRlZmF1bHRzIHRvIGhleCBpZiB0aGVyZSBpcyBubyBmb2N1cyBvbiBlaXRoZXIgc2lkZVxuICAgICAqIEByZXR1cm5zIHtzdHJpbmd9IFRoZSBzZWxlY3Rpb24gcmVwcmVzZW50ZWQgYXMgYSBzdHJpbmdcbiAgICAgKi9cbiAgICBwdWJsaWMgc3RhdGljIGdldFNlbGVjdGVkVmFsdWUoKTogc3RyaW5nIHtcbiAgICAgICAgbGV0IHNlbGVjdGVkVmFsdWUgPSBcIlwiO1xuICAgICAgICBsZXQgc2VjdGlvbiA9IFwiaGV4XCI7XG4gICAgICAgIGxldCBzZWxlY3RlZEVsZW1lbnRzOiBIVE1MQ29sbGVjdGlvbk9mPEhUTUxTcGFuRWxlbWVudD47XG4gICAgICAgIGlmIChkb2N1bWVudC5hY3RpdmVFbGVtZW50Py5jbGFzc0xpc3QuY29udGFpbnMoXCJhc2NpaVwiKSkge1xuICAgICAgICAgICAgc2VjdGlvbiA9IFwiYXNjaWlcIjtcbiAgICAgICAgICAgIHNlbGVjdGVkRWxlbWVudHMgPSBkb2N1bWVudC5nZXRFbGVtZW50c0J5Q2xhc3NOYW1lKFwic2VsZWN0ZWQgYXNjaWlcIikgYXMgSFRNTENvbGxlY3Rpb25PZjxIVE1MU3BhbkVsZW1lbnQ+O1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgc2VsZWN0ZWRFbGVtZW50cyA9IGRvY3VtZW50LmdldEVsZW1lbnRzQnlDbGFzc05hbWUoXCJzZWxlY3RlZCBoZXhcIikgYXMgSFRNTENvbGxlY3Rpb25PZjxIVE1MU3BhbkVsZW1lbnQ+O1xuICAgICAgICB9XG4gICAgICAgIGZvciAoY29uc3QgZWxlbWVudCBvZiBzZWxlY3RlZEVsZW1lbnRzKSB7XG4gICAgICAgICAgICBpZiAoZWxlbWVudC5pbm5lclRleHQgPT09IFwiK1wiKSBjb250aW51ZTtcbiAgICAgICAgICAgIHNlbGVjdGVkVmFsdWUgKz0gZWxlbWVudC5pbm5lclRleHQ7XG4gICAgICAgICAgICBpZiAoc2VjdGlvbiA9PT0gXCJoZXhcIikgc2VsZWN0ZWRWYWx1ZSArPSBcIiBcIjtcbiAgICAgICAgfVxuICAgICAgICAvLyBJZiBpdCdzIGhleCB3ZSB3YW50IHRvIHJlbW92ZSB0aGUgbGFzdCBzcGFjZSBhcyBpdCBkb2Vzbid0IG1ha2Ugc2Vuc2VcbiAgICAgICAgLy8gRm9yIGFzY2lpIHRoYXQgc3BhY2UgbWlnaHQgaGF2ZSBtZWFuaW5nXG4gICAgICAgIGlmIChzZWN0aW9uID09PSBcImhleFwiKSBzZWxlY3RlZFZhbHVlID0gc2VsZWN0ZWRWYWx1ZS50cmltUmlnaHQoKTtcbiAgICAgICAgcmV0dXJuIHNlbGVjdGVkVmFsdWU7XG4gICAgfVxufVxuIiwiLy8gQ29weXJpZ2h0IChjKSBNaWNyb3NvZnQgQ29ycG9yYXRpb24uXG4vLyBMaWNlbnNlZCB1bmRlciB0aGUgTUlUIGxpY2Vuc2VcblxuaW1wb3J0IHsgdmlydHVhbEhleERvY3VtZW50IH0gZnJvbSBcIi4vaGV4RWRpdFwiO1xuaW1wb3J0IHsgV2Vidmlld1N0YXRlTWFuYWdlciB9IGZyb20gXCIuL3dlYnZpZXdTdGF0ZU1hbmFnZXJcIjtcblxuZXhwb3J0IGNsYXNzIFNjcm9sbEJhckhhbmRsZXIge1xuICAgIHByaXZhdGUgc2Nyb2xsQmFyOiBIVE1MRGl2RWxlbWVudDtcbiAgICBwcml2YXRlIHNjcm9sbEJhckhlaWdodCE6IG51bWJlcjtcbiAgICBwcml2YXRlIHNjcm9sbFRodW1iOiBIVE1MRGl2RWxlbWVudDtcbiAgICBwcml2YXRlIHNjcm9sbFRodW1iSGVpZ2h0ITogbnVtYmVyO1xuICAgIHByaXZhdGUgc2Nyb2xsSnVtcCE6IG51bWJlcjtcbiAgICBwcml2YXRlIHJvd0hlaWdodDogbnVtYmVyO1xuICAgIHByaXZhdGUgc2Nyb2xsVG9wOiBudW1iZXI7XG4gICAgcHJpdmF0ZSBpc0RyYWdnaW5nOiBib29sZWFuO1xuICAgIC8qKlxuICAgICAqIEdpdmVuIGEgc2Nyb2xsYmFyIGVsZW1lbnQgaW5zdGFudGlhdGVzIGEgaGFuZGxlciB3aGljaCBoYW5kbGVzIHRoZSBzY3JvbGxpbmcgYmVoYXZpb3IgaW4gdGhlIGVkaXRvclxuICAgICAqIEBwYXJhbSB7c3RyaW5nfSBzY3JvbGxCYXJJZCB0aGUgaWQgb2YgdGhlIHNjcm9sbGJhciBlbGVtZW50IG9uIHRoZSBET00gXG4gICAgICogQHBhcmFtIHtudW1iZXJ9IHJvd0hlaWdodCB0aGUgaGVpZ2h0IG9mIGEgcm93IGluIHB4XG4gICAgICovXG4gICAgY29uc3RydWN0b3Ioc2Nyb2xsQmFySWQ6IHN0cmluZywgbnVtUm93czogbnVtYmVyLCByb3dIZWlnaHQ6IG51bWJlcikge1xuICAgICAgICB0aGlzLnNjcm9sbFRvcCA9IDA7XG4gICAgICAgIHRoaXMuaXNEcmFnZ2luZyA9IGZhbHNlO1xuICAgICAgICAvLyBJZiB0aGUgc2Nyb2xsYmFyIGlzbid0IG9uIHRoZSBET00gZm9yIHNvbWUgcmVhc29uIHRoZXJlJ3Mgbm90aGluZyB3ZSBjYW4gZG8gYmVzaWRlcyBjcmVhdGUgYW4gZW1wdHkgaGFuZGxlciBhbmQgdGhyb3cgYW4gZXJyb3JcbiAgICAgICAgaWYgKGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKHNjcm9sbEJhcklkKSkge1xuICAgICAgICAgICAgdGhpcy5zY3JvbGxCYXIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZChzY3JvbGxCYXJJZCkhIGFzIEhUTUxEaXZFbGVtZW50O1xuICAgICAgICAgICAgdGhpcy5zY3JvbGxUaHVtYiA9IHRoaXMuc2Nyb2xsQmFyLmNoaWxkcmVuWzBdIGFzIEhUTUxEaXZFbGVtZW50O1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgdGhpcy5zY3JvbGxCYXIgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwiZGl2XCIpO1xuICAgICAgICAgICAgdGhpcy5zY3JvbGxUaHVtYiA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJkaXZcIik7XG4gICAgICAgICAgICB0aHJvdyBcIkludmFsaWQgc2Nyb2xsYmFyIGlkIVwiO1xuICAgICAgICB9XG4gICAgICAgIHdpbmRvdy5hZGRFdmVudExpc3RlbmVyKFwid2hlZWxcIiwgdGhpcy5vbk1vdXNlV2hlZWwuYmluZCh0aGlzKSk7XG4gICAgICAgIHRoaXMuc2Nyb2xsQmFyLmFkZEV2ZW50TGlzdGVuZXIoXCJtb3VzZWRvd25cIiwgKCkgPT4ge1xuICAgICAgICAgICAgdGhpcy5zY3JvbGxUaHVtYi5jbGFzc0xpc3QuYWRkKFwic2Nyb2xsaW5nXCIpO1xuICAgICAgICAgICAgdGhpcy5pc0RyYWdnaW5nID0gdHJ1ZTtcbiAgICAgICAgfSk7XG4gICAgICAgIHRoaXMuc2Nyb2xsQmFyLmFkZEV2ZW50TGlzdGVuZXIoXCJtb3VzZXVwXCIsICgpID0+IHtcbiAgICAgICAgICAgIHRoaXMuc2Nyb2xsVGh1bWIuY2xhc3NMaXN0LnJlbW92ZShcInNjcm9sbGluZ1wiKTtcbiAgICAgICAgICAgIHRoaXMuaXNEcmFnZ2luZyA9IGZhbHNlO1xuICAgICAgICB9KTtcbiAgICAgICAgd2luZG93LmFkZEV2ZW50TGlzdGVuZXIoXCJtb3VzZW1vdmVcIiwgdGhpcy5zY3JvbGxUaHVtYkRyYWcuYmluZCh0aGlzKSk7XG4gICAgICAgIHRoaXMucm93SGVpZ2h0ID0gcm93SGVpZ2h0O1xuICAgICAgICB0aGlzLnVwZGF0ZVNjcm9sbEJhcihudW1Sb3dzKTtcbiAgICB9XG5cbiAgICAvKipcbiAgICAgKiBAZGVzY3JpcHRpb24gSGFuZGxlcyBlbnN1cmluZyB0aGUgc2Nyb2xsYmFyIGlzIHZhbGlkIGFmdGVyIHdpbmRvdyByZXNpemUgXG4gICAgICogQHBhcmFtIHtudW1iZXJ9IG51bVJvd3MgVGhlIG51bWJlciBvZiByb3dzIGluIHRoZSBmaWxlLCBuZWVkZWQgdG8gbWFwIHNjcm9sbCBiYXIgdG8gcm93IGxvY2F0aW9uc1xuICAgICAqL1xuICAgIHB1YmxpYyB1cGRhdGVTY3JvbGxCYXIobnVtUm93czogbnVtYmVyKTogdm9pZCB7XG4gICAgICAgIC8vIFNvbWUgY2FsY3VsYXRpb25zIHNvIHRoYXQgdGhlIHRodW1iIC8gc2NydWJiZXIgaXMgcmVwcmVzZW50YXRpdmUgb2YgaG93IG11Y2ggY29udGVudCB0aGVyZSBpc1xuICAgICAgICAvLyBDcmVkaXQgdG8gaHR0cHM6Ly9zdGFja292ZXJmbG93LmNvbS9xdWVzdGlvbnMvMTYzNjY3OTUvaG93LXRvLWNhbGN1bGF0ZS10aGUtc2l6ZS1vZi1zY3JvbGwtYmFyLXRodW1iIGZvciB0aGVzZSBjYWxjdWxhdGlvbnNcbiAgICAgICAgY29uc3QgY29udGVudEhlaWdodCA9IChudW1Sb3dzICsgMSkgKiB0aGlzLnJvd0hlaWdodDtcbiAgICAgICAgdGhpcy5zY3JvbGxCYXJIZWlnaHQgPSB0aGlzLnNjcm9sbEJhci5jbGllbnRIZWlnaHQ7XG4gICAgICAgIC8vIFdlIGRvbid0IHdhbnQgdGhlIHNjcm9sbCB0aHVtYiBsYXJnZXIgdGhhbiB0aGUgc2Nyb2xsYmFyXG4gICAgICAgIHRoaXMuc2Nyb2xsVGh1bWJIZWlnaHQgPSBNYXRoLm1pbih0aGlzLnNjcm9sbEJhckhlaWdodCwgTWF0aC5tYXgodGhpcy5zY3JvbGxCYXJIZWlnaHQgKiAodGhpcy5zY3JvbGxCYXJIZWlnaHQgLyBjb250ZW50SGVpZ2h0KSwgMzApKTtcbiAgICAgICAgdGhpcy5zY3JvbGxUaHVtYi5zdHlsZS5oZWlnaHQgPSBgJHt0aGlzLnNjcm9sbFRodW1iSGVpZ2h0fXB4YDtcbiAgICAgICAgLy8gSWYgeW91IG1vdmUgdGhlIHNjcm9sbGJhciAxcHggaG93IG11Y2ggc2hvdWxkIHRoZSBkb2N1bWVudCBtb3ZlXG4gICAgICAgIHRoaXMuc2Nyb2xsSnVtcCA9IE1hdGgubWF4KDAsIChjb250ZW50SGVpZ2h0IC0gdGhpcy5zY3JvbGxCYXJIZWlnaHQpIC8gKHRoaXMuc2Nyb2xsQmFySGVpZ2h0IC0gdGhpcy5zY3JvbGxUaHVtYkhlaWdodCkpO1xuICAgICAgICB0aGlzLnVwZGF0ZVNjcm9sbGVkUG9zaXRpb24oKTtcbiAgICB9XG5cbiAgICAvKipcbiAgICAgKiBAZGVzY3JpcHRpb24gSGFuZGxlcyB3aGVuIHRoZSB1c2VyIGRyYWdzIHRoZSB0aHVtYiBvbiB0aGUgc2Nyb2xsYmFyIGFyb3VuZFxuICAgICAqIEBwYXJhbSB7TW91c2VFdmVudH0gZXZlbnQgVGhlIG1vdXNlIGV2ZW50IHBhc3NlZCB0byB0aGUgZXZlbnQgaGFuZGxlclxuICAgICAqL1xuICAgIHByaXZhdGUgc2Nyb2xsVGh1bWJEcmFnKGV2ZW50OiBNb3VzZUV2ZW50KTogdm9pZCB7XG4gICAgICAgIC8vIGlmIHRoZXNlIGFyZSBlcXVhbCBpdCBtZWFucyB0aGUgZG9jdW1lbnQgaXMgdG9vIHNob3J0IHRvIHNjcm9sbCBhbnl3YXlzXG4gICAgICAgIGlmICh0aGlzLnNjcm9sbEJhckhlaWdodCA9PT0gdGhpcy5zY3JvbGxUaHVtYkhlaWdodCkgcmV0dXJuO1xuICAgICAgICAvLyBUaGlzIGhlbHBzIHRoZSBjYXNlIHdoZXJlIHdlIGxvc2UgdHJhY2sgYXMgdGhlIHVzZXIgcmVsZWFzZXMgdGhlIGJ1dHRvbiBvdXRzaWRlIHRoZSB3ZWJ2aWV3XG4gICAgICAgIGlmICghdGhpcy5pc0RyYWdnaW5nIHx8IGV2ZW50LmJ1dHRvbnMgPT0gMCl7XG4gICAgICAgICAgICB0aGlzLmlzRHJhZ2dpbmcgPSBmYWxzZTtcbiAgICAgICAgICAgIHRoaXMuc2Nyb2xsVGh1bWIuY2xhc3NMaXN0LnJlbW92ZShcInNjcm9sbGluZ1wiKTtcbiAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuICAgICAgICBldmVudC5wcmV2ZW50RGVmYXVsdCgpO1xuICAgICAgICB0aGlzLnVwZGF0ZVZpcnR1YWxTY3JvbGxUb3AoZXZlbnQuY2xpZW50WSAqIHRoaXMuc2Nyb2xsSnVtcCk7XG4gICAgICAgIHRoaXMudXBkYXRlU2Nyb2xsZWRQb3NpdGlvbigpO1xuICAgIH1cblxuICAgIC8qKlxuICAgICAqIEBkZXNjcmlwdGlvbiBVcGRhZXMgdGhlIHBvc2l0aW9uIG9mIHRoZSBkb2N1bWVudCBhbmQgdGhlIHNjcm9sbGJhciB0aHVtYiBiYXNlZCBvbiB0aGUgc2Nyb2xsVG9wXG4gICAgICovXG4gICAgcHJpdmF0ZSBhc3luYyB1cGRhdGVTY3JvbGxlZFBvc2l0aW9uKCk6IFByb21pc2U8dm9pZFtdPiB7XG4gICAgICAgIC8vIFRoZSB2aXJ0dWFsIGRvY3VtZW50IHVwb24gZmlyc3QgbG9hZCBpcyB1bmRlZmluZWQgc28gd2Ugd2FudCB0byBwcmV2ZW50IGFueSBlcnJvcnMgYW5kIGp1c3Qgbm90IGRvIGFueXRoaW5nIGluIHRoYXQgY2FzZVxuICAgICAgICBpZiAoIXZpcnR1YWxIZXhEb2N1bWVudCB8fCAhdmlydHVhbEhleERvY3VtZW50LmRvY3VtZW50SGVpZ2h0KSByZXR1cm4gW107XG4gICAgICAgIHRoaXMuc2Nyb2xsVGh1bWIuc3R5bGUudHJhbnNmb3JtID0gYHRyYW5zbGF0ZVkoJHt0aGlzLnNjcm9sbFRvcCAvIHRoaXMuc2Nyb2xsSnVtcH1weClgO1xuICAgICAgICAvLyBUaGlzIG1ha2VzIHN1cmUgaXQgZG9lc24ndCBzY3JvbGwgcGFzdCB0aGUgYm90dG9tIG9mIHRoZSB2aWV3cG9ydFxuICAgICAgICAoZG9jdW1lbnQuZ2V0RWxlbWVudHNCeUNsYXNzTmFtZShcInJvd3dyYXBwZXJcIilbMF0gYXMgSFRNTEVsZW1lbnQpIS5zdHlsZS50cmFuc2Zvcm0gPSBgdHJhbnNsYXRlWSgtJHt0aGlzLnNjcm9sbFRvcCAlIHZpcnR1YWxIZXhEb2N1bWVudC5kb2N1bWVudEhlaWdodH1weClgO1xuICAgICAgICAoZG9jdW1lbnQuZ2V0RWxlbWVudHNCeUNsYXNzTmFtZShcInJvd3dyYXBwZXJcIilbMV0gYXMgSFRNTEVsZW1lbnQpIS5zdHlsZS50cmFuc2Zvcm0gPSBgdHJhbnNsYXRlWSgtJHt0aGlzLnNjcm9sbFRvcCAlIHZpcnR1YWxIZXhEb2N1bWVudC5kb2N1bWVudEhlaWdodH1weClgO1xuICAgICAgICAoZG9jdW1lbnQuZ2V0RWxlbWVudHNCeUNsYXNzTmFtZShcInJvd3dyYXBwZXJcIilbMl0gYXMgSFRNTEVsZW1lbnQpIS5zdHlsZS50cmFuc2Zvcm0gPSBgdHJhbnNsYXRlWSgtJHt0aGlzLnNjcm9sbFRvcCAlIHZpcnR1YWxIZXhEb2N1bWVudC5kb2N1bWVudEhlaWdodH1weClgO1xuICAgICAgICByZXR1cm4gdmlydHVhbEhleERvY3VtZW50LnNjcm9sbEhhbmRsZXIoKTtcbiAgICB9XG5cbiAgICAvKipcbiAgICAgKiBAZGVzY3JpcHRpb24gSGFuZGxlcyB0aGUgdXNlciBzY3JvbGxpbmcgd2l0aCB0aGVpciBtb3VzZSB3aGVlbFxuICAgICAqIEBwYXJhbSB7TW91c2VXaGVlbEV2ZW50fSBldmVudCBUaGUgZXZlbnQgY29udGFpbmluZyBpbmZvcm1hdGlvbiBhYm91dCB0aGUgc2Nyb2xsIHBhc3NlZCB0byB0aGUgZXZlbnQgaGFuZGxlclxuICAgICAqL1xuICAgIHByaXZhdGUgb25Nb3VzZVdoZWVsKGV2ZW50OiBNb3VzZVdoZWVsRXZlbnQpOiB2b2lkIHtcbiAgICAgICAgLy8gaWYgdGhlc2UgYXJlIGVxdWFsIGl0IG1lYW5zIHRoZSBkb2N1bWVudCBpcyB0b28gc2hvcnQgdG8gc2Nyb2xsIGFueXdheXNcbiAgICAgICAgaWYgKHRoaXMuc2Nyb2xsQmFySGVpZ2h0ID09PSB0aGlzLnNjcm9sbFRodW1iSGVpZ2h0KSByZXR1cm47XG4gICAgICAgIGlmIChNYXRoLmFicyhldmVudC5kZWx0YVgpICE9PSAwIHx8IGV2ZW50LnNoaWZ0S2V5KSByZXR1cm47XG4gICAgICAgIGlmIChldmVudC5kZWx0YVkgPiAwKSB7XG4gICAgICAgICAgICB0aGlzLnVwZGF0ZVZpcnR1YWxTY3JvbGxUb3AodGhpcy5zY3JvbGxUb3AgKyB0aGlzLnJvd0hlaWdodCk7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICB0aGlzLnVwZGF0ZVZpcnR1YWxTY3JvbGxUb3AodGhpcy5zY3JvbGxUb3AgLSB0aGlzLnJvd0hlaWdodCk7XG4gICAgICAgIH1cbiAgICAgICAgXG4gICAgICAgIHRoaXMudXBkYXRlU2Nyb2xsZWRQb3NpdGlvbigpO1xuICAgIH1cbiAgICAvKipcbiAgICAgKiBAZGVzY3JpcHRpb24gQ2FuIGJlIGNhbGxlZCB0byBzY3JvbGwgdGhlIGRvY3VtZW50IHNpbWlsYXIgdG8gd2luZG93LnNjcm9sbEJ5XG4gICAgICogQHBhcmFtIHtudW1iZXJ9IG51bVJvd3MgVGhlIG51bWJlciBvZiByb3dzIHlvdSB3YW50IHRvIHNjcm9sbFxuICAgICAqIEBwYXJhbSB7XCJ1cFwiIHwgXCJkb3duXCJ9IGRpcmVjdGlvbiBUaGUgZGlyZWN0aW9uLCB1cCBvciBkb3duXG4gICAgICovXG4gICAgcHVibGljIGFzeW5jIHNjcm9sbERvY3VtZW50KG51bVJvd3M6IG51bWJlciwgZGlyZWN0aW9uOiBcInVwXCIgfCBcImRvd25cIik6IFByb21pc2U8dm9pZFtdPiB7XG4gICAgICAgIGlmIChkaXJlY3Rpb24gPT09IFwidXBcIikge1xuICAgICAgICAgICAgdGhpcy51cGRhdGVWaXJ0dWFsU2Nyb2xsVG9wKHRoaXMuc2Nyb2xsVG9wIC0gKHRoaXMucm93SGVpZ2h0ICogbnVtUm93cykpO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgdGhpcy51cGRhdGVWaXJ0dWFsU2Nyb2xsVG9wKHRoaXMuc2Nyb2xsVG9wICsgKHRoaXMucm93SGVpZ2h0ICogbnVtUm93cykpO1xuICAgICAgICB9XG4gICAgICAgIHJldHVybiB0aGlzLnVwZGF0ZVNjcm9sbGVkUG9zaXRpb24oKTtcbiAgICB9XG5cbiAgICAvKipcbiAgICAgKiBAZGVzY3JpcHRpb24gU2Nyb2xscyB0byB0aGUgdG9wIG9mIHRoZSBkb2N1bWVudFxuICAgICAqL1xuICAgIHB1YmxpYyBzY3JvbGxUb1RvcCgpOiB2b2lkIHtcbiAgICAgICAgdGhpcy51cGRhdGVWaXJ0dWFsU2Nyb2xsVG9wKDApO1xuICAgICAgICB0aGlzLnVwZGF0ZVNjcm9sbGVkUG9zaXRpb24oKTtcbiAgICB9XG5cbiAgICAvKipcbiAgICAgKiBAZGVzY3JpcHRpb24gU2Nyb2xscyB0byB0aGUgYm90dG9tIG9mIHRoZSBkb2N1bWVudFxuICAgICAqL1xuICAgIHB1YmxpYyBzY3JvbGxUb0JvdHRvbSgpOiB2b2lkIHtcbiAgICAgICAgdGhpcy51cGRhdGVWaXJ0dWFsU2Nyb2xsVG9wKCgodGhpcy5zY3JvbGxCYXJIZWlnaHQgLSB0aGlzLnNjcm9sbFRodW1iSGVpZ2h0KSAqIHRoaXMuc2Nyb2xsSnVtcCkgKyB0aGlzLnJvd0hlaWdodCk7XG4gICAgICAgIHRoaXMudXBkYXRlU2Nyb2xsZWRQb3NpdGlvbigpO1xuICAgIH1cblxuICAgIC8qKlxuICAgICAqIEBkZXNjcmlwdGlvbiBDb250cm9scyBzY3JvbGxpbmcgdXAgYW5kIGRvd24gb25lIHZpZXdwb3J0LiBXaGljaCBvY2N1cnMgd2hlbiB0aGUgdXNlciBwcmVzc2VzIHBhZ2UgdXAgb3IgcGFnZSBkb3duXG4gICAgICogQHBhcmFtIHtudW1iZXJ9IHZpZXdwb3J0SGVpZ2h0IFRoZSBoZWlnaHQgb2YgdGhlIHZpZXdwb3J0IGluIHBpeGVsc1xuICAgICAqIEBwYXJhbSB7c3RyaW5nfSBkaXJlY3Rpb24gV2hldGhlciB5b3Ugd2FudCB0byBwYWdlIHVwIG9yIGRvd25cbiAgICAgKi9cbiAgICBwdWJsaWMgcGFnZSh2aWV3cG9ydEhlaWdodDogbnVtYmVyLCBkaXJlY3Rpb246IFwidXBcIiB8IFwiZG93blwiKTogdm9pZCB7XG4gICAgICAgIGlmIChkaXJlY3Rpb24gPT0gXCJ1cFwiKSB7XG4gICAgICAgICAgICB0aGlzLnVwZGF0ZVZpcnR1YWxTY3JvbGxUb3AodGhpcy5zY3JvbGxUb3AgLSB2aWV3cG9ydEhlaWdodCk7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICB0aGlzLnVwZGF0ZVZpcnR1YWxTY3JvbGxUb3AodGhpcy5zY3JvbGxUb3AgKyB2aWV3cG9ydEhlaWdodCk7XG4gICAgICAgIH1cbiAgICAgICAgdGhpcy51cGRhdGVTY3JvbGxlZFBvc2l0aW9uKCk7XG4gICAgfVxuXG4gICAgLyoqKlxuICAgICAqIEBkZXNjcmlwdGlvbiBTZXRzIHRoZSB2aXJ0dWFsU2Nyb2xsVG9wIGVuc3VyaW5nIGl0IG5ldmVyIGV4Y2VlZHMgdGhlIGRvY3VtZW50IGJvdW5kc1xuICAgICAqIEBwYXJhbSB7bnVtYmVyfSBuZXdTY3JvbGxUb3AgVGhlIG51bWJlciB5b3UncmUgdHJ5aW5nIHRvIHNldCB0aGUgdmlydHVhbCBzY3JvbGwgdG9wIHRvXG4gICAgICovXG4gICAgcHJpdmF0ZSB1cGRhdGVWaXJ0dWFsU2Nyb2xsVG9wKG5ld1Njcm9sbFRvcDogbnVtYmVyKTogdm9pZCB7XG4gICAgICAgIHRoaXMuc2Nyb2xsVG9wID0gTWF0aC5tYXgoMCwgbmV3U2Nyb2xsVG9wKTtcbiAgICAgICAgbmV3U2Nyb2xsVG9wID0gdGhpcy5zY3JvbGxUb3A7XG4gICAgICAgIHRoaXMuc2Nyb2xsVG9wID0gTWF0aC5taW4obmV3U2Nyb2xsVG9wLCAoKHRoaXMuc2Nyb2xsQmFySGVpZ2h0IC0gdGhpcy5zY3JvbGxUaHVtYkhlaWdodCkgKiB0aGlzLnNjcm9sbEp1bXApICsgdGhpcy5yb3dIZWlnaHQpO1xuICAgICAgICBXZWJ2aWV3U3RhdGVNYW5hZ2VyLnNldFByb3BlcnR5KFwic2Nyb2xsX3RvcFwiLCB0aGlzLnNjcm9sbFRvcCk7XG4gICAgfVxuXG4gICAgLyoqXG4gICAgICogQGRlc2NyaXB0aW9uIFJldHJpZXZlcyB0aGUgcGl4ZWwgdmFsdWUgYXQgdGhlIHRvcCBvZiB0aGUgdmlld3BvcnRcbiAgICAgKiBAcmV0dXJucyB7bnVtYmVyfSBUaGUgcGl4ZWwgdmFsdWUgb2YgdGhlIHZpcnR1YWwgdmlld3BvcnQgdG9wXG4gICAgICovXG4gICAgcHVibGljIGdldCB2aXJ0dWFsU2Nyb2xsVG9wKCk6IG51bWJlciB7XG4gICAgICAgIHJldHVybiB0aGlzLnNjcm9sbFRvcDtcbiAgICB9XG5cbiAgICAvKipcbiAgICAgKiBAZGVzY3JpcHRpb24gVXBkYXRlcyB0aGUgc2Nyb2xsIHBvc2l0aW9uIHRvIGJlIHdoYXRldmVyIHdhcyBzYXZlZCBpbiB0aGUgd2VidmlldyBzdGF0ZS4gU2hvdWxkIG9ubHkgYmUgY2FsbGVkIGlmIHRoZSB1c2VyIGhhcyByZWxvYWRlZCB0aGUgd2Vidmlld1xuICAgICAqL1xuICAgIHB1YmxpYyByZXN5bmNTY3JvbGxQb3NpdGlvbigpOiB2b2lkIHtcbiAgICAgICAgLy8gSWYgd2UgaGFkIGEgcHJldmlvdXNseSBzYXZlZCBzdGF0ZSB3aGVuIGNyZWF0aW5nIHRoZSBzY3JvbGxiYXIgd2Ugc2hvdWxkIHJlc3RvcmUgdGhlIHNjcm9sbCBwb3NpdGlvblxuICAgICAgICBpZiAoV2Vidmlld1N0YXRlTWFuYWdlci5nZXRTdGF0ZSgpICYmIFdlYnZpZXdTdGF0ZU1hbmFnZXIuZ2V0U3RhdGUoKS5zY3JvbGxfdG9wKSB7XG4gICAgICAgICAgICB0aGlzLnVwZGF0ZVZpcnR1YWxTY3JvbGxUb3AoV2Vidmlld1N0YXRlTWFuYWdlci5nZXRTdGF0ZSgpLnNjcm9sbF90b3ApO1xuICAgICAgICAgICAgdGhpcy51cGRhdGVTY3JvbGxlZFBvc2l0aW9uKCk7XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICAvKipcbiAgICAgKiBAZGVzY3JpcHRpb24gU2Nyb2xscyB0byB0aGUgZ2l2ZW4gb2Zmc2V0IGlmIGl0J3Mgb3V0c2lkZSB0aGUgdmlld3BvcnRcbiAgICAgKiBAcGFyYW0gb2Zmc2V0IFRoZSBvZmZzZXQgdG8gc2Nyb2xsIHRvIFxuICAgICAqIEBwYXJhbSBmb3JjZSBXaGV0aGVyIG9yIG5vdCB5b3Ugc2hvdWxkIHNjcm9sbCBldmVuIGlmIGl0J3MgaW4gdGhlIHZpZXdwb3J0XG4gICAgICovXG4gICAgcHVibGljIGFzeW5jIHNjcm9sbFRvT2Zmc2V0KG9mZnNldDogbnVtYmVyLCBmb3JjZT86IGJvb2xlYW4pOiBQcm9taXNlPHZvaWRbXT4ge1xuICAgICAgICAvLyBpZiB0aGVzZSBhcmUgZXF1YWwgaXQgbWVhbnMgdGhlIGRvY3VtZW50IGlzIHRvbyBzaG9ydCB0byBzY3JvbGwgYW55d2F5c1xuICAgICAgICBpZiAodGhpcy5zY3JvbGxCYXJIZWlnaHQgPT09IHRoaXMuc2Nyb2xsVGh1bWJIZWlnaHQpIHJldHVybiBbXTtcbiAgICAgICAgY29uc3QgdG9wT2Zmc2V0ID0gdmlydHVhbEhleERvY3VtZW50LnRvcE9mZnNldCgpO1xuICAgICAgICAvLyBEb24ndCBzY3JvbGwgaWYgaW4gdGhlIHZpZXdwb3J0XG4gICAgICAgIGlmICghZm9yY2UgJiYgb2Zmc2V0ID49IHRvcE9mZnNldCAmJiBvZmZzZXQgPD0gdmlydHVhbEhleERvY3VtZW50LmJvdHRvbU9mZnNldCgpKSByZXR1cm4gW107XG4gICAgICAgIGNvbnN0IHJvd0RpZmZlcmVuY2UgPSBNYXRoLmZsb29yKE1hdGguYWJzKG9mZnNldCAtIHRvcE9mZnNldCkgLyAxNik7XG4gICAgICAgIC8vIFRoZSArMy8tMyBpcyBiZWNhdXNlIHRoZXJlIGlzIGJlY2F1c2Ugd2Ugd2FudCB0aGUgcmVzdWx0IHRvIG5vdCBiZSBwcmVzc2VkIGFnYWluc3QgdGhlIHRvcFxuICAgICAgICBpZiAob2Zmc2V0ID4gdG9wT2Zmc2V0KSB7XG4gICAgICAgICAgICByZXR1cm4gdGhpcy5zY3JvbGxEb2N1bWVudChyb3dEaWZmZXJlbmNlIC0gMywgXCJkb3duXCIpO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgcmV0dXJuIHRoaXMuc2Nyb2xsRG9jdW1lbnQocm93RGlmZmVyZW5jZSArIDMsIFwidXBcIik7XG4gICAgICAgIH1cbiAgICB9XG59IiwiLy8gQ29weXJpZ2h0IChjKSBNaWNyb3NvZnQgQ29ycG9yYXRpb24uXG4vLyBMaWNlbnNlZCB1bmRlciB0aGUgTUlUIGxpY2Vuc2UuXG5cbmltcG9ydCB7IEJ5dGVEYXRhIH0gZnJvbSBcIi4vYnl0ZURhdGFcIjtcblxuLy8gQXNzb3J0ZWQgaGVscGVyIGZ1bmN0aW9uc1xuXG4vKipcbiAqIEBkZXNjcmlwdGlvbiBDbGFzcyB3aGljaCByZXByZXNlbnRzIGEgcmFuZ2Ugb2YgbnVtYmVyc1xuICovXG5leHBvcnQgY2xhc3MgUmFuZ2Uge1xuICAgIHB1YmxpYyByZWFkb25seSBzdGFydDogbnVtYmVyO1xuICAgIHB1YmxpYyByZWFkb25seSBlbmQ6IG51bWJlcjtcblxuICAgIC8qKlxuICAgICAqIEBkZXNjcmlwdGlvbiBDb25zdHJ1Y3RzIGEgcmFuZ2Ugb2JqZWN0IHJlcHJlc2VudGluZyBbc3RhcnQsIGVuZF0gaW5jbHVzaXZlIG9mIGJvdGhcbiAgICAgKiBAcGFyYW0ge251bWJlcn0gc3RhcnQgUmVwcmVzZW50cyB0aGUgc3RhcnQgb2YgdGhlIHJhbmdlXG4gICAgICogQHBhcmFtIHtudW1iZXJ9IGVuZCBSZXByZXNlbnRzIHRoZSBlbmQgb2YgdGhlIHJhbmdlXG4gICAgICovXG4gICAgY29uc3RydWN0b3Ioc3RhcnQ6IG51bWJlciwgZW5kOiBudW1iZXIgPSBOdW1iZXIuTUFYX1NBRkVfSU5URUdFUikge1xuICAgICAgICBpZiAoc3RhcnQgPiBlbmQpIHtcbiAgICAgICAgICAgIHRoaXMuc3RhcnQgPSBlbmQ7XG4gICAgICAgICAgICB0aGlzLmVuZCA9IHN0YXJ0O1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgdGhpcy5zdGFydCA9IHN0YXJ0O1xuICAgICAgICAgICAgdGhpcy5lbmQgPSBlbmQ7XG4gICAgICAgIH1cbiAgICB9XG4gICAgLyoqXG4gICAgICogQGRlc2NpcHRpb24gVGVzdHMgaWYgdGhlIGdpdmVuIG51bWJlciBpZiB3aXRoaW4gdGhlIHJhbmdlXG4gICAgICogQHBhcmFtIHtudW1iZXJ9IG51bSBUaGUgbnVtYmVyIHRvIHRlc3RcbiAgICAgKiBAcmV0dXJucyB7Ym9vbGVhbiB9IFRydWUgaWYgdGhlIG51bWJlciBpcyBpbiB0aGUgcmFuZ2UsIGZhbHNlIG90aGVyd2lzZVxuICAgICAqL1xuICAgIGJldHdlZW4obnVtOiBudW1iZXIpOiBib29sZWFuIHtcbiAgICAgICAgaWYgKHRoaXMuZW5kKSB7XG4gICAgICAgICAgICByZXR1cm4gbnVtID49IHRoaXMuc3RhcnQgJiYgbnVtIDw9IHRoaXMuZW5kO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgcmV0dXJuIG51bSA+PSB0aGlzLnN0YXJ0O1xuICAgICAgICB9XG4gICAgfVxufVxuXG4vKipcbiAqIEBkZXNjcmlwdGlvbiBDaGVja3MgaWYgdGhlIGdpdmVuIG51bWJlciBpcyBpbiBhbnkgb2YgdGhlIHJhbmdlc1xuICogQHBhcmFtIHtudW1iZXJ9IG51bSBUaGUgbnVtYmVyIHRvIHVzZSB3aGVuIGNoZWNraW5nIHRoZSByYW5nZXNcbiAqIEBwYXJhbSB7UmFuZ2VbXX0gcmFuZ2VzIFRoZSByYW5nZXMgdG8gY2hlY2sgdGhlIG51bWJlciBhZ2FpbnN0XG4gKiBAcmV0dXJucyB7Ym9vbGVhbn0gVHJ1ZSBpZiB0aGUgbnVtYmVyIGlzIGluIGFueSBvZiB0aGUgcmFuZ2VzLCBmYWxzZSBvdGhlcndpc2VcbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHdpdGhpbkFueVJhbmdlKG51bTogbnVtYmVyLCByYW5nZXM6IFJhbmdlW10pOiBib29sZWFuIHtcbiAgICBmb3IgKGNvbnN0IHJhbmdlIG9mIHJhbmdlcykge1xuICAgICAgICBpZiAocmFuZ2UuYmV0d2VlbihudW0pKSB7XG4gICAgICAgICAgICByZXR1cm4gdHJ1ZTtcbiAgICAgICAgfVxuICAgIH1cbiAgICByZXR1cm4gZmFsc2U7XG59XG5cbi8qKlxuICogQGRlc2NyaXB0aW9uIENyZWF0ZXMgYSBsaXN0IG9mIHJhbmdlcyBjb250YWluaW5nIHRoZSBub24gcmVuZGVyYWJsZSA4IGJpdCBjaGFyIGNvZGVzXG4gKiBAcmV0dXJucyB7UmFuZ2VbXX0gVGhlIHJhbmdlcyB3aGljaCByZXByZXNlbnQgdGhlIG5vbiByZW5kZXJhYmxlIDggYml0IGNoYXIgY29kZXNcbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIGdlbmVyYXRlQ2hhcmFjdGVyUmFuZ2VzKCk6IFJhbmdlW10ge1xuICAgIGNvbnN0IHJhbmdlczogUmFuZ2VbXSA9IFtdO1xuICAgIHJhbmdlcy5wdXNoKG5ldyBSYW5nZSgwLCAzMSkpO1xuICAgIHJhbmdlcy5wdXNoKG5ldyBSYW5nZSgxMjcsIDE2MCkpO1xuICAgIHJhbmdlcy5wdXNoKG5ldyBSYW5nZSgxNzMsIDE3MykpO1xuICAgIHJhbmdlcy5wdXNoKG5ldyBSYW5nZSgyNTYpKTtcbiAgICByZXR1cm4gcmFuZ2VzO1xufVxuXG5cbi8qKlxuICogQGRlc2NyaXB0aW9uIEdpdmVuIGFuIG9mZnNldCBnZXRzIGFsbCBzcGFucyB3aXRoIHRoYXQgb2Zmc2V0XG4gKiBAcGFyYW0ge251bWJlcn0gb2Zmc2V0IFRoZSBvZmZzZXQgdG8gZmluZCBlbGVtZW50cyBvZlxuICogQHJldHVybnMge0hUTUxDb2xsZWN0aW9uT2Y8SFRNTEVsZW1lbnQ+fSByZXR1cm5zIGEgbGlzdCBvZiBIVE1MRWxlbWVudHMgd2hpY2ggaGF2ZSB0aGUgZ2l2ZW4gb2Zmc2V0XG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBnZXRFbGVtZW50c1dpdGhHaXZlbk9mZnNldChvZmZzZXQ6IG51bWJlcik6IEhUTUxDb2xsZWN0aW9uT2Y8SFRNTEVsZW1lbnQ+IHtcbiAgICByZXR1cm4gZG9jdW1lbnQuZ2V0RWxlbWVudHNCeUNsYXNzTmFtZShgY2VsbC1vZmZzZXQtJHtvZmZzZXR9YCkgYXMgSFRNTENvbGxlY3Rpb25PZjxIVE1MRWxlbWVudD47XG59XG5cbi8qKlxuICogQGRlc2NyaXB0aW9uIEdpdmVuIGFuIGVsZW1lbnQgcmV0dXJucyBpdHMgb2Zmc2V0IG9yIE5hTiBpZiBpdCBkb2Vzbid0IGhhdmUgb25lXG4gKiBAcGFyYW0ge0hUTUxFbGVtZW50fSBlbGVtZW50IFRoZSBlbGVtZW50IHRvIGdldCB0aGUgb2Zmc2V0IG9mXG4gKiBAcmV0dXJucyB7bnVtYmVyfSBSZXR1cm5zIHRoZSBvZmZzZXQgb2YgdGhlIGVsZW1lbnQgb3IgTmFOXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBnZXRFbGVtZW50c09mZnNldChlbGVtZW50OiBFbGVtZW50KTogbnVtYmVyIHtcbiAgICBmb3IgKGNvbnN0IGN1cnJlbnRDbGFzcyBvZiBlbGVtZW50LmNsYXNzTGlzdCkge1xuICAgICAgICBpZiAoY3VycmVudENsYXNzLmluZGV4T2YoXCJjZWxsLW9mZnNldFwiKSAhPT0gLTEpIHtcbiAgICAgICAgICAgIGNvbnN0IG9mZnNldCA9IHBhcnNlSW50KGN1cnJlbnRDbGFzcy5yZXBsYWNlKFwiY2VsbC1vZmZzZXQtXCIsIFwiXCIpKTtcbiAgICAgICAgICAgIHJldHVybiBvZmZzZXQ7XG4gICAgICAgIH1cbiAgICB9XG4gICAgcmV0dXJuIE5hTjtcbn1cblxuLyoqXG4gKiBAZGVzY3JpcHRpb24gR2l2ZW4gYW4gZWxlbWVudCB0cnlzIHRvIGRpc2Nlcm4gd2hldGhlciBpdCBiZWxvbmdzIHRvIHRoZSBoZXggb3IgYXNjaWkgY29sdW1uLCBlbHNlIHJldHVybnMgdW5kZWZpbmVkXG4gKiBAcGFyYW0gZWxlbWVudCBUaGUgZWxlbWVudCB3aG8ncyBjb2x1bW4geW91IHdhbnQgdG8ga25vdyBhYm91dFxuICovXG5leHBvcnQgZnVuY3Rpb24gZ2V0RWxlbWVudHNDb2x1bW4oZWxlbWVudDogRWxlbWVudCk6IFwiYXNjaWlcIiB8IFwiaGV4XCIgfCB1bmRlZmluZWQge1xuICAgIGlmIChlbGVtZW50LmNsYXNzTGlzdC5jb250YWlucyhcImhleFwiKSkgcmV0dXJuIFwiaGV4XCI7XG4gICAgaWYgKGVsZW1lbnQuY2xhc3NMaXN0LmNvbnRhaW5zKFwiYXNjaWlcIikpIHJldHVybiBcImFzY2lpXCI7XG4gICAgcmV0dXJuO1xufVxuXG4vKipcbiAqIEBkZXNjcmlwdGlvbiBSZXR1cm5zIHRoZSBlbGVtZW50cyB3aXRoIHRoZSBzYW1lIG9mZnNldCBhcyB0aGUgb25lIGNsaWNrZWRcbiAqIEBwYXJhbSB7TW91c2VFdmVudH0gZXZlbnQgVGhlIGV2ZW50IHdoaWNoIGlzIGhhbmRlZCB0byBhIG1vdXNlIGV2ZW50IGxpc3RlbmVyXG4gKiBAcmV0dXJucyB7SFRNTENvbGxlY3Rpb25PZjxFbGVtZW50PiB8IEFycmF5PEVsZW1lbnQ+fSBUaGUgZWxlbWVudHMgd2l0aCB0aGUgc2FtZSBvZmZzZXQgYXMgdGhlIGNsaWNrZWQgZWxlbWVudCwgb3IgdW5kZWZpbmVkIGlmIG5vbmUgY291bGQgYmUgcmV0cmlldmVkXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBnZXRFbGVtZW50c0dpdmVuTW91c2VFdmVudChldmVudDogTW91c2VFdmVudCk6IEhUTUxDb2xsZWN0aW9uT2Y8RWxlbWVudD4gfCBBcnJheTxFbGVtZW50PiB7XG4gICAgaWYgKCFldmVudCB8fCAhZXZlbnQudGFyZ2V0KSByZXR1cm4gW107XG4gICAgY29uc3QgaG92ZXJlZCA9IGV2ZW50LnRhcmdldCBhcyBFbGVtZW50O1xuICAgIHJldHVybiBnZXRFbGVtZW50c1dpdGhHaXZlbk9mZnNldChnZXRFbGVtZW50c09mZnNldChob3ZlcmVkKSk7XG59XG5cbi8qKlxuICogQGRlc2NyaXB0aW9uIEdpdmVuIGEgYnl0ZWRhdGEgb2JqZWN0IHVwZGF0ZXMgdGhlIGFzY2lpIGVsZW1lbnQgd2l0aCB0aGUgY29ycmVjdCBkZWNvZGVkIHRleHRcbiAqIEBwYXJhbSB7Qnl0ZURhdGF9IGJ5dGVEYXRhIFRoZSBvYmplY3QgY29udGFpbmluZyBpbmZvcm1hdGlvbiBhYm91dCBhIGdpdmVuIGJ5dGVcbiAqIEBwYXJhbSB7SFRNTFNwYW5FbGVtZW50fSBhc2NpaUVsZW1lbnQgVGhlIGRlY29kZWQgdGV4dCBlbGVtZW50IG9uIHRoZSBET01cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHVwZGF0ZUFzY2lpVmFsdWUoYnl0ZURhdGE6IEJ5dGVEYXRhLCBhc2NpaUVsZW1lbnQ6IEhUTUxTcGFuRWxlbWVudCk6IHZvaWQge1xuICAgIGFzY2lpRWxlbWVudC5jbGFzc0xpc3QucmVtb3ZlKFwibm9uZ3JhcGhpY1wiKTtcbiAgICAvLyBJZiBpdCdzIHNvbWUgc29ydCBvZiBjaGFyYWN0ZXIgd2UgY2Fubm90IHJlbmRlciB3ZSBqdXN0IHJlcHJlc2VudCBpdCBhcyBhIHBlcmlvZCB3aXRoIHRoZSBub2dyYXBoaWMgY2xhc3NcbiAgICBpZiAod2l0aGluQW55UmFuZ2UoYnl0ZURhdGEudG84Yml0VUludCgpLCBnZW5lcmF0ZUNoYXJhY3RlclJhbmdlcygpKSkge1xuICAgICAgICBhc2NpaUVsZW1lbnQuY2xhc3NMaXN0LmFkZChcIm5vbmdyYXBoaWNcIik7XG4gICAgICAgIGFzY2lpRWxlbWVudC5pbm5lclRleHQgPSBcIi5cIjtcbiAgICB9IGVsc2Uge1xuICAgICAgICBjb25zdCBhc2NpaV9jaGFyID0gU3RyaW5nLmZyb21DaGFyQ29kZShieXRlRGF0YS50bzhiaXRVSW50KCkpO1xuICAgICAgICBhc2NpaUVsZW1lbnQuaW5uZXJUZXh0ID0gYXNjaWlfY2hhcjtcbiAgICB9XG59XG5cblxuLyoqXG4gKiBAZGVzY3JpcHRpb24gR2l2ZW4gYSBzdHJpbmcgMCBwYWRzIGl0IHVwIHVuaXRsIHRoZSBzdHJpbmcgaXMgb2YgbGVuZ3RoIHdpZHRoXG4gKiBAcGFyYW0ge3N0cmluZ30gbnVtYmVyIFRoZSBudW1iZXIgeW91IHdhbnQgdG8gMCBwYWQgKGl0J3MgYSBzdHJpbmcgYXMgeW91J3JlIDAgcGFkZGluZyBpdCB0byBkaXNwbGF5IGl0LCBub3QgdG8gZG8gYXJpdGhtZXRpYylcbiAqIEBwYXJhbSB7bnVtYmVyfSB3aWR0aCBUaGUgbGVuZ3RoIG9mIHRoZSBmaW5hbCBzdHJpbmcgKGlmIHNtYWxsZXIgdGhhbiB0aGUgc3RyaW5nIHByb3ZpZGVkIG5vdGhpbmcgaGFwcGVucylcbiAqIEByZXR1cm5zIHtzdHJpbmd9IFRoZSBuZXdseSBwYWRkZWQgc3RyaW5nXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBwYWQobnVtYmVyOiBzdHJpbmcsIHdpZHRoOiBudW1iZXIpOiBzdHJpbmcge1xuICAgIG51bWJlciA9IG51bWJlciArIFwiXCI7XG4gICAgcmV0dXJuIG51bWJlci5sZW5ndGggPj0gd2lkdGggPyBudW1iZXIgOiBuZXcgQXJyYXkod2lkdGggLSBudW1iZXIubGVuZ3RoICsgMSkuam9pbihcIjBcIikgKyBudW1iZXI7XG59XG5cblxuLyoqXG4gKiBAZGVzY3JpcHRpb24gR2l2ZW4gdHdvIGVsZW1lbnRzICh0aGUgaGV4IGFuZCBhc2NpaSBlbGVtZW50cyksIHJldHVybnMgYSBCeXRlRGF0YSBvYmplY3QgcmVwcmVzZW50aW5nIGJvdGggb2YgdGhlbVxuICogQHBhcmFtIHtIVE1MQ29sbGVjdGlvbk9mPEVsZW1lbnQ+fSBlbGVtZW50cyBUaGUgZWxlbWVudHMgcmVwcmVzZW50aW5nIHRoZSBoZXggYW5kIGFzc29jaWF0ZWQgYXNjaWkgb24gdGhlIERPTVxuICogQHJldHVybnMge0J5dGVEYXRhIHwgdW5kZWZpbmVkfSBUaGUgQnl0ZURhdGEgb2JqZWN0IG9yIHVuZGVmaW5lZCBpZiBlbGVtZW50cyB3YXMgbWFsZm9ybWVkIG9yIGVtcHR5XG4gKi9cbmV4cG9ydCBmdW5jdGlvbiByZXRyaWV2ZVNlbGVjdGVkQnl0ZU9iamVjdChlbGVtZW50czogSFRNTENvbGxlY3Rpb25PZjxFbGVtZW50Pik6IEJ5dGVEYXRhIHwgdW5kZWZpbmVkIHtcbiAgICBmb3IgKGNvbnN0IGVsZW1lbnQgb2YgQXJyYXkuZnJvbShlbGVtZW50cykpIHtcbiAgICAgICAgaWYgKGVsZW1lbnQucGFyZW50RWxlbWVudCAmJiBlbGVtZW50LmNsYXNzTGlzdC5jb250YWlucyhcImhleFwiKSkge1xuICAgICAgICAgICAgY29uc3QgYnl0ZV9vYmplY3QgPSBuZXcgQnl0ZURhdGEocGFyc2VJbnQoZWxlbWVudC5pbm5lckhUTUwsIDE2KSk7XG4gICAgICAgICAgICBsZXQgY3VycmVudF9lbGVtZW50ID0gZWxlbWVudC5uZXh0RWxlbWVudFNpYmxpbmcgfHwgZWxlbWVudC5wYXJlbnRFbGVtZW50Lm5leHRFbGVtZW50U2libGluZz8uY2hpbGRyZW5bMF07XG4gICAgICAgICAgICBmb3IgKGxldCBpID0gMDsgaSA8IDc7IGkrKykge1xuICAgICAgICAgICAgICAgIGlmICghY3VycmVudF9lbGVtZW50IHx8IGN1cnJlbnRfZWxlbWVudC5pbm5lckhUTUwgPT09IFwiK1wiKSBicmVhaztcbiAgICAgICAgICAgICAgICBieXRlX29iamVjdC5hZGRBZGphY2VudEJ5dGUobmV3IEJ5dGVEYXRhKHBhcnNlSW50KGN1cnJlbnRfZWxlbWVudC5pbm5lckhUTUwsIDE2KSkpO1xuICAgICAgICAgICAgICAgIGN1cnJlbnRfZWxlbWVudCA9IGN1cnJlbnRfZWxlbWVudC5uZXh0RWxlbWVudFNpYmxpbmcgfHwgY3VycmVudF9lbGVtZW50LnBhcmVudEVsZW1lbnQ/Lm5leHRFbGVtZW50U2libGluZz8uY2hpbGRyZW5bMF07XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICByZXR1cm4gYnl0ZV9vYmplY3Q7XG4gICAgICAgIH1cbiAgICB9XG4gICAgcmV0dXJuO1xufVxuLyoqXG4gKiBAZGVzY3JpcHRpb24gR2l2ZW4gYSBzdGFydCBhbmQgZW5kIG9mZnNldCBjcmVhdGVzIGFuIGFycmF5IGNvbnRhaW5pbmcgYWxsIHRoZSBvZmZzZXRzIGluIGJldHdlZW4sIGluY2x1c2l2ZSBvZiBzdGFydCBhbmQgZW5kXG4gKiBAcGFyYW0ge251bWJlcn0gc3RhcnRPZmZzZXQgVGhlIG9mZnNldCB3aGljaCBkZWZpbmVzIHRoZSBzdGFydCBvZiB0aGUgcmFuZ2VcbiAqIEBwYXJhbSB7bnVtYmVyfSBlbmRPZmZzZXQgVGhlIG9mZnNldCB3aGljaCBkZWZpbmVzIHRoZSBlbmQgb2YgdGhlIHJhbmdlXG4gKiBAcmV0dXJucyB7bnVtYmVyW119IFRoZSByYW5nZSBbc3RhcnRPZmZzZXQsIGVuZE9mZnNldF1cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIGNyZWF0ZU9mZnNldFJhbmdlKHN0YXJ0T2Zmc2V0OiBudW1iZXIsIGVuZE9mZnNldDogbnVtYmVyKTogbnVtYmVyW10ge1xuICAgIGNvbnN0IG9mZnNldHNUb1NlbGVjdCA9IFtdO1xuICAgIC8vIFdlIGZsaXAgdGhlbSBzbyB0aGF0IHRoZSBmb3IgbG9vcCBjcmVhdGVzIHRoZSByYW5nZSBjb3JyZWN0bHlcbiAgICBpZiAoZW5kT2Zmc2V0IDwgc3RhcnRPZmZzZXQpIHtcbiAgICAgICAgY29uc3QgdGVtcCA9IGVuZE9mZnNldDtcbiAgICAgICAgZW5kT2Zmc2V0ID0gc3RhcnRPZmZzZXQ7XG4gICAgICAgIHN0YXJ0T2Zmc2V0ID0gdGVtcDtcbiAgICB9XG4gICAgLy8gQ3JlYXRlIGFuIGFycmF5IG9mIG9mZnNldHMgd2l0aCBldmVyeXRoaW5nIGJldHdlZW4gdGhlIGxhc3Qgc2VsZWN0ZWQgZWxlbWVudCBhbmQgd2hhdCB0aGUgdXNlciBoaXQgc2hpZnRcbiAgICBmb3IgKGxldCBpID0gc3RhcnRPZmZzZXQ7IGkgPD0gZW5kT2Zmc2V0OyBpKyspIHtcbiAgICAgICAgb2Zmc2V0c1RvU2VsZWN0LnB1c2goaSk7XG4gICAgfVxuICAgIHJldHVybiBvZmZzZXRzVG9TZWxlY3Q7XG59XG5cbi8qKlxuICogQGRlc2NyaXB0aW9uIENvbnZlcnRzIGEgaGV4IHF1ZXJ5IHRvIGEgc3RyaW5nIGFycmF5IGlnbm9yaW5nIHNwYWNlcywgaWYgbm90IGV2ZW5seSBkaXZpc2libGUgd2UgYXBwZW5kIGEgbGVhZGluZyAwIFxuICogaS5lIEEgLT4gMEFcbiAqIEBwYXJhbSB7c3RyaW5nfSBxdWVyeSBUaGUgcXVlcnkgdG8gY29udmVydCB0byBhbiBhcnJheVxuICovXG5leHBvcnQgZnVuY3Rpb24gaGV4UXVlcnlUb0FycmF5KHF1ZXJ5OiBzdHJpbmcpOiBzdHJpbmdbXSB7XG4gICAgbGV0IGN1cnJlbnRDaGFyYWN0ZXJTZXF1ZW5jZSA9IFwiXCI7XG4gICAgY29uc3QgcXVlcnlBcnJheTogc3RyaW5nW10gPSBbXTtcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IHF1ZXJ5Lmxlbmd0aDsgaSsrKSB7XG4gICAgICAgIGlmIChxdWVyeVtpXSA9PT0gXCIgXCIpIGNvbnRpbnVlO1xuICAgICAgICBjdXJyZW50Q2hhcmFjdGVyU2VxdWVuY2UgKz0gcXVlcnlbaV07XG4gICAgICAgIGlmIChjdXJyZW50Q2hhcmFjdGVyU2VxdWVuY2UubGVuZ3RoID09PSAyKSB7XG4gICAgICAgICAgICBxdWVyeUFycmF5LnB1c2goY3VycmVudENoYXJhY3RlclNlcXVlbmNlKTtcbiAgICAgICAgICAgIGN1cnJlbnRDaGFyYWN0ZXJTZXF1ZW5jZSA9IFwiXCI7XG4gICAgICAgIH1cbiAgICB9XG4gICAgaWYgKGN1cnJlbnRDaGFyYWN0ZXJTZXF1ZW5jZS5sZW5ndGggPiAwKSAge1xuICAgICAgICBxdWVyeUFycmF5LnB1c2goXCIwXCIgKyBjdXJyZW50Q2hhcmFjdGVyU2VxdWVuY2UpO1xuICAgIH1cbiAgICByZXR1cm4gcXVlcnlBcnJheTtcbn1cblxuLyoqXG4gKiBAZGVzY3JpcHRpb24gR2l2ZW4gdHdvIHNvcnRlZCBjb2xsZWN0aW9ucyBvZiBudW1iZXJzLCByZXR1cm5zIHRoZSB1bmlvblxuICogYmV0d2VlbiB0aGVtIChPUikuXG4gKiBAcGFyYW0ge251bWJlcltdfSBvbmUgVGhlIGZpcnN0IHNvcnRlZCBhcnJheSBvZiBudW1iZXJzXG4gKiBAcGFyYW0ge251bWJlcltdfSBvdGhlciBUaGUgb3RoZXIgc29ydGVkIGFycmF5IG9mIG51bWJlcnNcbiAqIEByZXR1cm5zIHtudW1iZXJbXX0gQSBzb3J0ZWQgY29sbGVjdGlvbnMgb2YgbnVtYmVycyByZXByZXNlbnRpbmcgdGhlIHVuaW9uIChPUilcbiAqIGJldHdlZW4gdG8gc29ydGVkIGNvbGxlY3Rpb25zIG9mIG51bWJlcnNcbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIGRpc2p1bmN0aW9uKG9uZTogbnVtYmVyW10sIG90aGVyOiBudW1iZXJbXSk6IG51bWJlcltdIHtcbiAgICBjb25zdCByZXN1bHQ6IG51bWJlcltdID0gW107XG4gICAgbGV0IGkgPSAwLCBqID0gMDtcblxuICAgIHdoaWxlIChpIDwgb25lLmxlbmd0aCB8fCBqIDwgb3RoZXIubGVuZ3RoKSB7XG4gICAgICAgIGlmIChpID49IG9uZS5sZW5ndGgpIHtcbiAgICAgICAgICAgIHJlc3VsdC5wdXNoKG90aGVyW2orK10pO1xuICAgICAgICB9IGVsc2UgaWYgKGogPj0gb3RoZXIubGVuZ3RoKSB7XG4gICAgICAgICAgICByZXN1bHQucHVzaChvbmVbaSsrXSk7XG4gICAgICAgIH0gZWxzZSBpZiAob25lW2ldID09PSBvdGhlcltqXSkge1xuICAgICAgICAgICAgcmVzdWx0LnB1c2gob25lW2ldKTtcbiAgICAgICAgICAgIGkrKztcbiAgICAgICAgICAgIGorKztcbiAgICAgICAgICAgIGNvbnRpbnVlO1xuICAgICAgICB9IGVsc2UgaWYgKG9uZVtpXSA8IG90aGVyW2pdKSB7XG4gICAgICAgICAgICByZXN1bHQucHVzaChvbmVbaSsrXSk7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICByZXN1bHQucHVzaChvdGhlcltqKytdKTtcbiAgICAgICAgfVxuICAgIH1cblxuICAgIHJldHVybiByZXN1bHQ7XG59XG5cbi8qKlxuICogQGRlc2NyaXB0aW9uIEdpdmVuIHR3byBzb3J0ZWQgY29sbGVjdGlvbnMgb2YgbnVtYmVycywgcmV0dXJucyB0aGUgcmVsYXRpdmVcbiAqIGNvbXBsZW1lbnQgYmV0d2VlbiB0aGVtIChYT1IpLlxuICogQHBhcmFtIHtudW1iZXJbXX0gb25lIFRoZSBmaXJzdCBzb3J0ZWQgYXJyYXkgb2YgbnVtYmVyc1xuICogQHBhcmFtIHtudW1iZXJbXX0gb3RoZXIgVGhlIG90aGVyIHNvcnRlZCBhcnJheSBvZiBudW1iZXJzXG4gKiBAcmV0dXJucyB7bnVtYmVyW119IEEgc29ydGVkIGNvbGxlY3Rpb25zIG9mIG51bWJlcnMgcmVwcmVzZW50aW5nIHRoZSBjb21wbGVtZW50IChYT1IpXG4gKiBiZXR3ZWVuIHRvIHNvcnRlZCBjb2xsZWN0aW9ucyBvZiBudW1iZXJzXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiByZWxhdGl2ZUNvbXBsZW1lbnQob25lOiBudW1iZXJbXSwgb3RoZXI6IG51bWJlcltdKTogbnVtYmVyW10ge1xuICAgIGNvbnN0IHJlc3VsdDogbnVtYmVyW10gPSBbXTtcbiAgICBsZXQgaSA9IDAsIGogPSAwO1xuXG4gICAgd2hpbGUgKGkgPCBvbmUubGVuZ3RoIHx8IGogPCBvdGhlci5sZW5ndGgpIHtcbiAgICAgICAgaWYgKGkgPj0gb25lLmxlbmd0aCkge1xuICAgICAgICAgICAgcmVzdWx0LnB1c2gob3RoZXJbaisrXSk7XG4gICAgICAgIH0gZWxzZSBpZiAoaiA+PSBvdGhlci5sZW5ndGgpIHtcbiAgICAgICAgICAgIHJlc3VsdC5wdXNoKG9uZVtpKytdKTtcbiAgICAgICAgfSBlbHNlIGlmIChvbmVbaV0gPT09IG90aGVyW2pdKSB7XG4gICAgICAgICAgICBpKys7XG4gICAgICAgICAgICBqKys7XG4gICAgICAgICAgICBjb250aW51ZTtcbiAgICAgICAgfSBlbHNlIGlmIChvbmVbaV0gPCBvdGhlcltqXSkge1xuICAgICAgICAgICAgcmVzdWx0LnB1c2gob25lW2krK10pO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgcmVzdWx0LnB1c2gob3RoZXJbaisrXSk7XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICByZXR1cm4gcmVzdWx0O1xufVxuXG4vKipcbiAqIEBkZXNjcmlwdGlvbiBTZWFyY2hlcyBhIGtleSBlbGVtZW50IGluc2lkZSBhIHNvcnRlZCBhcnJheS5cbiAqIEB0ZW1wbGF0ZSBUXG4gKiBAcGFyYW0ge1RbXX0gYXJyYXkgVGhlIHNvcnRlZCBhcnJheSB0byBzZWFyY2ggaW5cbiAqIEBwYXJhbSB7VH0ga2V5IFRoZSBrZXkgdG8gc2VhcmNoIGZvciBpbiB0aGUgc29ydGVkIGFycmF5XG4gKiBAcGFyYW0ge2NvbXBhcmF0b3JDYWxsYmFja30gY29tcGFyYXRvciBUaGUgY29tcGFyYXRvciBjYWxsYmFja1xuICogQHJldHVybnMge251bWJlcn0gVGhlIGF0IHdoaWNoIGEgZ2l2ZW4gZWxlbWVudCBjYW4gYmUgZm91bmQgaW4gdGhlIGFycmF5LCBvciBhIG5lZ2F0aXZlIHZhbHVlIGlmIGl0IGlzIG5vdCBwcmVzZW50XG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBiaW5hcnlTZWFyY2g8VD4oYXJyYXk6IFJlYWRvbmx5QXJyYXk8VD4sIGtleTogVCwgY29tcGFyYXRvcjogKG9wMTogVCwgb3AyOiBUKSA9PiBudW1iZXIpOiBudW1iZXIge1xuICAgIGxldCBsb3cgPSAwLFxuICAgICAgICBoaWdoID0gYXJyYXkubGVuZ3RoIC0gMTtcblxuICAgIHdoaWxlIChsb3cgPD0gaGlnaCkge1xuICAgICAgICBjb25zdCBtaWQgPSAoKGxvdyArIGhpZ2gpIC8gMikgfCAwO1xuICAgICAgICBjb25zdCBjb21wID0gY29tcGFyYXRvcihhcnJheVttaWRdLCBrZXkpO1xuICAgICAgICBpZiAoY29tcCA8IDApIHtcbiAgICAgICAgICAgIGxvdyA9IG1pZCArIDE7XG4gICAgICAgIH0gZWxzZSBpZiAoY29tcCA+IDApIHtcbiAgICAgICAgICAgIGhpZ2ggPSBtaWQgLSAxO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgcmV0dXJuIG1pZDtcbiAgICAgICAgfVxuICAgIH1cbiAgICByZXR1cm4gLShsb3cgKyAxKTtcbn1cbiIsIi8vIENvcHlyaWdodCAoYykgTWljcm9zb2Z0IENvcnBvcmF0aW9uLlxuLy8gTGljZW5zZWQgdW5kZXIgdGhlIE1JVCBsaWNlbnNlXG5cbmltcG9ydCB7IEJ5dGVEYXRhIH0gZnJvbSBcIi4vYnl0ZURhdGFcIjtcbmltcG9ydCB7IGdldEVsZW1lbnRzV2l0aEdpdmVuT2Zmc2V0LCB1cGRhdGVBc2NpaVZhbHVlLCBwYWQsIGNyZWF0ZU9mZnNldFJhbmdlLCByZXRyaWV2ZVNlbGVjdGVkQnl0ZU9iamVjdCwgZ2V0RWxlbWVudHNPZmZzZXQsIGdldEVsZW1lbnRzQ29sdW1uIH0gZnJvbSBcIi4vdXRpbFwiO1xuaW1wb3J0IHsgdG9nZ2xlSG92ZXIgfSBmcm9tIFwiLi9ldmVudEhhbmRsZXJzXCI7XG5pbXBvcnQgeyBjaHVua0hhbmRsZXIsIHZpcnR1YWxIZXhEb2N1bWVudCB9IGZyb20gXCIuL2hleEVkaXRcIjtcbmltcG9ydCB7IFNjcm9sbEJhckhhbmRsZXIgfSBmcm9tIFwiLi9zcm9sbEJhckhhbmRsZXJcIjtcbmltcG9ydCB7IEVkaXRIYW5kbGVyLCBFZGl0TWVzc2FnZSB9IGZyb20gXCIuL2VkaXRIYW5kbGVyXCI7XG5pbXBvcnQgeyBXZWJ2aWV3U3RhdGVNYW5hZ2VyIH0gZnJvbSBcIi4vd2Vidmlld1N0YXRlTWFuYWdlclwiO1xuaW1wb3J0IHsgU2VsZWN0SGFuZGxlciB9IGZyb20gXCIuL3NlbGVjdEhhbmRsZXJcIjtcbmltcG9ydCB7IFNlYXJjaEhhbmRsZXIgfSBmcm9tIFwiLi9zZWFyY2hIYW5kbGVyXCI7XG5pbXBvcnQgeyBEYXRhSW5zcGVjdG9ySGFuZGxlciB9IGZyb20gXCIuL2RhdGFJbnNwZWN0b3JIYW5kbGVyXCI7XG5cbmV4cG9ydCBpbnRlcmZhY2UgVmlydHVhbGl6ZWRQYWNrZXQge1xuICAgIG9mZnNldDogbnVtYmVyO1xuICAgIGRhdGE6IEJ5dGVEYXRhO1xufVxuXG4vKipcbiAqIEBkZXNjcmlwdGlvbiBIYW5kbGVzIHRoZSBwcmVzZW50YXRpb24gbGF5ZXIgdmlydHVhbGl6aW5nIHRoZSBoZXggZG9jdW1lbnRcbiAqL1xuZXhwb3J0IGNsYXNzIFZpcnR1YWxEb2N1bWVudCB7XG4gICAgcHJpdmF0ZSBmaWxlU2l6ZTogbnVtYmVyO1xuICAgIHByaXZhdGUgYmFzZUFkZHJlc3M6IG51bWJlcjtcbiAgICBwcml2YXRlIHJvd0hlaWdodDogbnVtYmVyO1xuICAgIHB1YmxpYyByZWFkb25seSBkb2N1bWVudEhlaWdodDogbnVtYmVyO1xuICAgIHByaXZhdGUgdmlld1BvcnRIZWlnaHQhOiBudW1iZXJcbiAgICBwcml2YXRlIHJlYWRvbmx5IHNjcm9sbEJhckhhbmRsZXI6IFNjcm9sbEJhckhhbmRsZXI7XG4gICAgcHJpdmF0ZSByZWFkb25seSBlZGl0SGFuZGxlcjogRWRpdEhhbmRsZXI7XG4gICAgcHJpdmF0ZSByZWFkb25seSBzZWxlY3RIYW5kbGVyOiBTZWxlY3RIYW5kbGVyO1xuICAgIHByaXZhdGUgcmVhZG9ubHkgc2VhcmNoSGFuZGxlcjogU2VhcmNoSGFuZGxlcjtcbiAgICBwcml2YXRlIHJvd3M6IE1hcDxzdHJpbmcsIEhUTUxEaXZFbGVtZW50PltdO1xuICAgIHByaXZhdGUgcmVhZG9ubHkgZWRpdG9yQ29udGFpbmVyOiBIVE1MRWxlbWVudDtcblxuICAgIC8qKlxuICAgICAqIEBkZXNjcmlwdGlvbiBDb25zdHJ1Y3RzIGEgVmlydHVhbERvY3VtZW50IGZvciBhIGZpbGUgb2YgYSBnaXZlbiBzaXplLiBBbHNvIGhhbmRsZXMgdGhlIGluaXRpYWwgRE9NIGxheW91dFxuICAgICAqIEBwYXJhbSB7bnVtYmVyfSBmaWxlU2l6ZSBUaGUgc2l6ZSwgaW4gYnl0ZXMsIG9mIHRoZSBmaWxlIHdoaWNoIGlzIGJlaW5nIGRpc3BsYXllZFxuICAgICAqL1xuICAgIGNvbnN0cnVjdG9yKGZpbGVTaXplOiBudW1iZXIsIGJhc2VBZGRyZXNzID0gMCkge1xuICAgICAgICB0aGlzLmZpbGVTaXplID0gZmlsZVNpemU7XG4gICAgICAgIHRoaXMuYmFzZUFkZHJlc3MgPSBiYXNlQWRkcmVzcztcbiAgICAgICAgdGhpcy5lZGl0SGFuZGxlciA9IG5ldyBFZGl0SGFuZGxlcigpO1xuICAgICAgICB0aGlzLnNlbGVjdEhhbmRsZXIgPSBuZXcgU2VsZWN0SGFuZGxlcigpO1xuICAgICAgICB0aGlzLnNlYXJjaEhhbmRsZXIgPSBuZXcgU2VhcmNoSGFuZGxlcigpO1xuICAgICAgICAvLyBDcmVhdGUgYSByZWZlcmVuY2UgdG8gdGhlIGVkaXRvciBjb250YWluZXIuIFRoaXMgaXMgdXNlZnVsIGZvciBldmVudCBsaXN0ZW5lcnNcbiAgICAgICAgdGhpcy5lZGl0b3JDb250YWluZXIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZChcImVkaXRvci1jb250YWluZXJcIikhO1xuICAgICAgICB0aGlzLnJvd0hlaWdodCA9IDI0O1xuICAgICAgICAoZG9jdW1lbnQuZ2V0RWxlbWVudHNCeUNsYXNzTmFtZShcImhlYWRlclwiKVsyXSBhcyBIVE1MRWxlbWVudCkuc3R5bGUud2lkdGggPSBcIjE2cmVtXCI7XG4gICAgICAgIHRoaXMuZG9jdW1lbnRIZWlnaHQgPSA1MDAwMDA7XG4gICAgICAgIHRoaXMucm93cyA9IFtdO1xuXG4gICAgICAgIC8vIEluaXRpYWwgcm93IGhvbGRlcnMgZm9yIHRoZSB0aHJlZSBjb2x1bW5zXG4gICAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgMzsgaSsrKSB7XG4gICAgICAgICAgICB0aGlzLnJvd3MucHVzaChuZXcgTWFwPHN0cmluZywgSFRNTERpdkVsZW1lbnQ+KCkpO1xuICAgICAgICB9XG5cbiAgICAgICAgLy8gVGhlIGxlZnRtb3N0IGNvbHVtbiBpcyBhIGxpdHRsZSBzcGVjaWFsIHNvIHdlIHNldCBpdCB1cCBhIGxpdHRsZSBkaWZmZXJlbnRseVxuICAgICAgICAvLyBXZSByZW1vdmUgdGhlIHRleHQgZnJvbSB0aGUgaGVhZGVyIHRvIG1ha2UgaXQgbG9vayBsaWtlIGl0J3Mgbm90IHRoZXJlXG4gICAgICAgIGNvbnN0IGhlYWRlckhlaWdodCA9IChkb2N1bWVudC5nZXRFbGVtZW50c0J5Q2xhc3NOYW1lKFwiaGVhZGVyXCIpWzBdIGFzIEhUTUxFbGVtZW50KS5vZmZzZXRIZWlnaHQ7XG4gICAgICAgIChkb2N1bWVudC5nZXRFbGVtZW50c0J5Q2xhc3NOYW1lKFwiaGVhZGVyXCIpWzBdIGFzIEhUTUxFbGVtZW50KS5pbm5lclRleHQgPSBcIlwiO1xuICAgICAgICAoZG9jdW1lbnQuZ2V0RWxlbWVudHNCeUNsYXNzTmFtZShcImhlYWRlclwiKVswXSBhcyBIVE1MRWxlbWVudCkuc3R5bGUud2lkdGggPSBcIjRyZW1cIjtcbiAgICAgICAgLy8gVGhlIHBsdXMgb25lIGlzIHRvIGFjY291bnQgZm9yIGFsbCBvdGhlciBoZWFkZXJzIGhhdmluZyBib3JkZXJzXG4gICAgICAgIChkb2N1bWVudC5nZXRFbGVtZW50c0J5Q2xhc3NOYW1lKFwiaGVhZGVyXCIpWzBdIGFzIEhUTUxFbGVtZW50KS5zdHlsZS5oZWlnaHQgPSBgJHtoZWFkZXJIZWlnaHQgKyAxfXB4YDtcblxuICAgICAgICAvLyBDcmVhdGVzIHRoZSBzY3JvbGxCYXIgSGFuZGxlclxuICAgICAgICB0aGlzLnNjcm9sbEJhckhhbmRsZXIgPSBuZXcgU2Nyb2xsQmFySGFuZGxlcihcInNjcm9sbGJhclwiLCB0aGlzLmZpbGVTaXplIC8gMTYsIHRoaXMucm93SGVpZ2h0KTtcbiAgICAgICAgLy8gSW50aWFsaXplcyBhIGZldyB0aGluZ3Mgc3VjaCBhcyB2aWV3cG9ydCBzaXplIGFuZCB0aGUgc2Nyb2xsYmFyIHBvc2l0aW9uc1xuICAgICAgICB0aGlzLmRvY3VtZW50UmVzaXplKCk7XG4gICAgICAgIHRoaXMuYmluZEV2ZW50TGlzdGVuZXJzKCk7XG4gICAgfVxuXG4gICAgLyoqXG4gICAgICogQGRlc2NyaXB0aW9uIFJlbmRlcnMgdGhlIG5ld2x5IHByb3ZpZGVkIHBhY2tldHMgb250byB0aGUgRE9NXG4gICAgICogQHBhcmFtIHtWaXJ0dWFsaXplZFBhY2tldFtdfSBuZXdQYWNrZXRzIHRoZSBwYWNrZXRzIHdoaWNoIHdpbGwgYmUgcmVuZGVyZWRcbiAgICAgKi9cbiAgICBwdWJsaWMgcmVuZGVyKG5ld1BhY2tldHM6IFZpcnR1YWxpemVkUGFja2V0W10pOiB2b2lkIHtcbiAgICAgICAgbGV0IHJvd0RhdGE6IFZpcnR1YWxpemVkUGFja2V0W10gPSBbXTtcbiAgICAgICAgY29uc3QgYWRkckZyYWdtZW50ID0gZG9jdW1lbnQuY3JlYXRlRG9jdW1lbnRGcmFnbWVudCgpO1xuICAgICAgICBjb25zdCBoZXhGcmFnbWVudCA9IGRvY3VtZW50LmNyZWF0ZURvY3VtZW50RnJhZ21lbnQoKTtcbiAgICAgICAgY29uc3QgYXNjaWlGcmFnbWVudCA9IGRvY3VtZW50LmNyZWF0ZURvY3VtZW50RnJhZ21lbnQoKTtcbiAgICAgICAgLy8gQ29uc3RydWN0IHJvd3Mgb2YgMTYgYW5kIGFkZCB0aGVtIHRvIHRoZSBhc3NvY2lhdGVkIGZyYWdtZW50c1xuICAgICAgICBmb3IgKGxldCBpID0gMDsgaSA8IG5ld1BhY2tldHMubGVuZ3RoOyBpKyspIHtcbiAgICAgICAgICAgIHJvd0RhdGEucHVzaChuZXdQYWNrZXRzW2ldKTtcbiAgICAgICAgICAgIGlmIChpID09PSBuZXdQYWNrZXRzLmxlbmd0aCAtIDEgfHwgcm93RGF0YS5sZW5ndGggPT0gMTYpIHtcbiAgICAgICAgICAgICAgICBpZiAoIXRoaXMucm93c1swXS5nZXQocm93RGF0YVswXS5vZmZzZXQudG9TdHJpbmcoKSkpIHtcbiAgICAgICAgICAgICAgICAgICAgdGhpcy5wb3B1bGF0ZUhleEFkcmVzc2VzKGFkZHJGcmFnbWVudCwgcm93RGF0YSk7XG4gICAgICAgICAgICAgICAgICAgIHRoaXMucG9wdWxhdGVIZXhCb2R5KGhleEZyYWdtZW50LCByb3dEYXRhKTtcbiAgICAgICAgICAgICAgICAgICAgdGhpcy5wb3B1bGF0ZUFzY2lpVGFibGUoYXNjaWlGcmFnbWVudCwgcm93RGF0YSk7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIHJvd0RhdGEgPSBbXTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuXG4gICAgICAgIC8vIFJlbmRlciB0aGUgZnJhZ21lbnRzIHRvIHRoZSBET01cbiAgICAgICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoXCJoZXhhZGRyXCIpPy5hcHBlbmRDaGlsZChhZGRyRnJhZ21lbnQpO1xuICAgICAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZChcImhleGJvZHlcIik/LmFwcGVuZENoaWxkKGhleEZyYWdtZW50KTtcbiAgICAgICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoXCJhc2NpaVwiKT8uYXBwZW5kQ2hpbGQoYXNjaWlGcmFnbWVudCk7XG5cbiAgICAgICAgaWYgKFdlYnZpZXdTdGF0ZU1hbmFnZXIuZ2V0U3RhdGUoKSkge1xuICAgICAgICAgICAgY29uc3Qgc2VsZWN0ZWRPZmZzZXRzID0gdGhpcy5zZWxlY3RIYW5kbGVyLmdldFNlbGVjdGVkKCk7XG4gICAgICAgICAgICBpZiAoc2VsZWN0ZWRPZmZzZXRzLmxlbmd0aCA+IDApIHtcbiAgICAgICAgICAgICAgICB0aGlzLnNlbGVjdEhhbmRsZXIuc2V0U2VsZWN0ZWQoc2VsZWN0ZWRPZmZzZXRzLCB0cnVlKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIC8vIFRoaXMgaXNuJ3QgdGhlIGJlc3QgcGxhY2UgZm9yIHRoaXMsIGJ1dCBpdCBjYW4ndCBnbyBpbiB0aGUgY29uc3RydWN0b3IgZHVlIHRvIHRoZSBkb2N1bWVudCBub3QgYmVpbmcgaW5zdGFudGlhdGVkIHlldFxuICAgICAgICAgICAgLy8gVGhpcyBlbnN1cmVzIHRoYXQgdGhlIHNyb2xsVG9wIGlzIHRoZSBzYW1lIGFzIGluIHRoZSBzdGF0ZSBvYmplY3QsIHNob3VsZCBvbmx5IGJlIG91dCBvZiBzeW5jIG9uIGluaXRpYWwgd2VidmlldyBsb2FkXG4gICAgICAgICAgICBjb25zdCBzYXZlZFNjcm9sbFRvcCA9IFdlYnZpZXdTdGF0ZU1hbmFnZXIuZ2V0U3RhdGUoKS5zY3JvbGxfdG9wO1xuICAgICAgICAgICAgaWYgKHNhdmVkU2Nyb2xsVG9wICYmIHNhdmVkU2Nyb2xsVG9wICE9PSB0aGlzLnNjcm9sbEJhckhhbmRsZXIudmlydHVhbFNjcm9sbFRvcCkge1xuICAgICAgICAgICAgICAgIHRoaXMuc2Nyb2xsQmFySGFuZGxlci5yZXN5bmNTY3JvbGxQb3NpdGlvbigpO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG4gICAgfVxuXG4gICAgLyoqXG4gICAgICogQGRlc2NyaXB0aW9uIEJpbmRzIGFsbCB0aGUgZXZlbnQgbGlzdGVuZXJzIHdoaWNoIGFwcGx5IHRvIHRoZSB2aXJ0dWFsIGRvY3VtZW50XG4gICAgICovXG4gICAgcHJpdmF0ZSBiaW5kRXZlbnRMaXN0ZW5lcnMoKTogdm9pZCB7XG4gICAgICAgIC8vIEJpbmQgdGhlIGV2ZW50IGxpc3RlbmVyc1xuICAgICAgICB0aGlzLmVkaXRvckNvbnRhaW5lci5hZGRFdmVudExpc3RlbmVyKFwia2V5ZG93blwiLCB0aGlzLmVkaXRvcktleUJvYXJkSGFuZGxlci5iaW5kKHRoaXMpKTtcbiAgICAgICAgdGhpcy5lZGl0b3JDb250YWluZXIuYWRkRXZlbnRMaXN0ZW5lcihcIm1vdXNlb3ZlclwiLCB0b2dnbGVIb3Zlcik7XG4gICAgICAgIHRoaXMuZWRpdG9yQ29udGFpbmVyLmFkZEV2ZW50TGlzdGVuZXIoXCJtb3VzZWxlYXZlXCIsIHRvZ2dsZUhvdmVyKTtcblxuICAgICAgICAvLyBFdmVudCBoYW5kbGVzIHRvIGhhbmRsZSB3aGVuIHRoZSB1c2VyIGRyYWdzIHRvIGNyZWF0ZSBhIHNlbGVjdGlvblxuICAgICAgICB0aGlzLmVkaXRvckNvbnRhaW5lci5hZGRFdmVudExpc3RlbmVyKFwiY2xpY2tcIiwgdGhpcy5jbGlja0hhbmRsZXIuYmluZCh0aGlzKSk7XG4gICAgICAgIHRoaXMuZWRpdG9yQ29udGFpbmVyLmFkZEV2ZW50TGlzdGVuZXIoXCJtb3VzZWRvd25cIiwgdGhpcy5tb3VzZURvd25IYW5kbGVyLmJpbmQodGhpcykpO1xuXG4gICAgICAgIHdpbmRvdy5hZGRFdmVudExpc3RlbmVyKFwiY29weVwiLCAoZXZlbnQ6IEV2ZW50KSA9PiB7XG4gICAgICAgICAgICBpZiAoZG9jdW1lbnQuYWN0aXZlRWxlbWVudD8uY2xhc3NMaXN0LmNvbnRhaW5zKFwiaGV4XCIpIHx8IGRvY3VtZW50LmFjdGl2ZUVsZW1lbnQ/LmNsYXNzTGlzdC5jb250YWlucyhcImFzY2lpXCIpKSB7XG4gICAgICAgICAgICAgICAgdGhpcy5lZGl0SGFuZGxlci5jb3B5KGV2ZW50IGFzIENsaXBib2FyZEV2ZW50KTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfSk7XG4gICAgICAgIHdpbmRvdy5hZGRFdmVudExpc3RlbmVyKFwicGFzdGVcIiwgKGV2ZW50OiBFdmVudCkgPT4ge1xuICAgICAgICAgICAgaWYgKGRvY3VtZW50LmFjdGl2ZUVsZW1lbnQ/LmNsYXNzTGlzdC5jb250YWlucyhcImhleFwiKSB8fCBkb2N1bWVudC5hY3RpdmVFbGVtZW50Py5jbGFzc0xpc3QuY29udGFpbnMoXCJhc2NpaVwiKSkge1xuICAgICAgICAgICAgICAgIHRoaXMuZWRpdEhhbmRsZXIucGFzdGUoZXZlbnQgYXMgQ2xpcGJvYXJkRXZlbnQpO1xuICAgICAgICAgICAgfVxuICAgICAgICB9KTtcbiAgICAgICAgd2luZG93LmFkZEV2ZW50TGlzdGVuZXIoXCJyZXNpemVcIiwgdGhpcy5kb2N1bWVudFJlc2l6ZS5iaW5kKHRoaXMpKTtcbiAgICAgICAgd2luZG93LmFkZEV2ZW50TGlzdGVuZXIoXCJrZXlkb3duXCIsIHRoaXMud2luZG93S2V5Ym9hcmRIYW5kbGVyLmJpbmQodGhpcykpO1xuICAgIH1cblxuICAgIC8qKlxuICAgICAqIEBkZXNjcmlwdGlvbiBFdmVudCBoYW5kbGVyIHdoaWNoIGlzIGNhbGxlZCBldmVyeXRpbWUgdGhlIHZpZXdwb3J0IGlzIHJlc2l6ZWRcbiAgICAgKi9cbiAgICBwcml2YXRlIGRvY3VtZW50UmVzaXplKCk6IHZvaWQge1xuICAgICAgICB0aGlzLnZpZXdQb3J0SGVpZ2h0ID0gZG9jdW1lbnQuZG9jdW1lbnRFbGVtZW50LmNsaWVudEhlaWdodDtcbiAgICAgICAgaWYgKHRoaXMuc2Nyb2xsQmFySGFuZGxlcikge1xuICAgICAgICAgICAgdGhpcy5zY3JvbGxCYXJIYW5kbGVyLnVwZGF0ZVNjcm9sbEJhcih0aGlzLmZpbGVTaXplIC8gMTYpO1xuICAgICAgICB9XG4gICAgfVxuXG4gICAgLyoqXG4gICAgICogQGRlc2NyaXB0aW9uIEdldHMgdGhlIG9mZnNldCBvZiB0aGUgcGFja2V0IGF0IHRoZSB0b3Agb2YgdGhlIHZpZXdwb3J0XG4gICAgICogQHJldHVybnMge251bWJlcn0gdGhlIG9mZnNldFxuICAgICAqL1xuICAgIHB1YmxpYyB0b3BPZmZzZXQoKTogbnVtYmVyIHtcbiAgICAgICAgcmV0dXJuIChNYXRoLmZsb29yKHRoaXMuc2Nyb2xsQmFySGFuZGxlci52aXJ0dWFsU2Nyb2xsVG9wIC8gdGhpcy5yb3dIZWlnaHQpICogMTYpO1xuICAgIH1cblxuICAgIC8qKlxuICAgICAqIEBkZXNjcmlwdGlvbiBHZXRzIHRoZSBvZmZzZXQgb2YgdGhlIHBhY2tldCBhdCB0aGUgYm90dG9tIHJpZ2h0IG9mIHRoZSB2aWV3cG9ydFxuICAgICAqIEByZXR1cm5zIHtudW1iZXJ9IHRoZSBvZmZzZXRcbiAgICAgKi9cbiAgICBwdWJsaWMgYm90dG9tT2Zmc2V0KCk6IG51bWJlciB7XG4gICAgICAgIGNvbnN0IGNsaWVudEhlaWdodCA9IGRvY3VtZW50LmdldEVsZW1lbnRzQnlUYWdOYW1lKFwiaHRtbFwiKVswXS5jbGllbnRIZWlnaHQ7XG4gICAgICAgIGNvbnN0IG51bVJvd3NJblZpZXdwb3J0ID0gTWF0aC5mbG9vcihjbGllbnRIZWlnaHQgLyB0aGlzLnJvd0hlaWdodCk7XG4gICAgICAgIC8vIElmIGl0J3MgdGhlIGVuZCBvZiB0aGUgZmlsZSBpdCB3aWxsIGZhbGwgdG8gdGhlIHRoaXMuZmlsZVNpemUgLSAxIGNhc2VcbiAgICAgICAgcmV0dXJuIE1hdGgubWluKCh0aGlzLnRvcE9mZnNldCgpICsgKG51bVJvd3NJblZpZXdwb3J0ICogMTYpKSAtIDEsIHRoaXMuZmlsZVNpemUgLSAxKTtcbiAgICB9ICAgXG5cbiAgICAvKipcbiAgICAgKiBAZGVzY3JpcHRpb24gUmV0cmlldmVzIHRoZSBZIHBvc2l0aW9uIGEgZ2l2ZW4gb2Zmc2V0IGlzIGF0XG4gICAgICogQHBhcmFtIHtudW1iZXJ9IG9mZnNldCBUaGUgb2Zmc2V0IHRvIGNhbGN1bGF0ZSB0aGUgeSBwb3NpdGlvbiBvZlxuICAgICAqIEByZXR1cm5zIHtudW1iZXJ9IFRoZSBZIHBvc2l0aW9uIHRoZSBvZmZzZXQgaXMgYXRcbiAgICAgKi9cbiAgICBwdWJsaWMgb2Zmc2V0WVBvcyhvZmZzZXQ6IG51bWJlcik6IG51bWJlciB7XG4gICAgICAgIHJldHVybiAoTWF0aC5mbG9vcihvZmZzZXQgLyAxNikgKiB0aGlzLnJvd0hlaWdodCkgJSB0aGlzLmRvY3VtZW50SGVpZ2h0O1xuICAgIH1cblxuICAgIC8qKlxuICAgICAqIEBkZXNjcmlwdGlvbiBHZXRzIGV4ZWN1dGVkIGV2ZXJ5dGltZSB0aGUgZG9jdW1lbnQgaXMgc2Nyb2xsZWQsIHRoaXMgdGFsa3MgdG8gdGhlIGRhdGEgbGF5ZXIgdG8gcmVxdWVzdCBtb3JlIHBhY2tldHNcbiAgICAgKi9cbiAgICBwdWJsaWMgYXN5bmMgc2Nyb2xsSGFuZGxlcigpOiBQcm9taXNlPHZvaWRbXT4ge1xuICAgICAgICAvLyBXZSB3YW50IHRvIGVuc3VyZSB0aGVyZSBhcmUgYXQgbGVhc3QgMiBjaHVua3MgYWJvdmUgdXMgYW5kIDQgY2h1bmtzIGJlbG93IHVzXG4gICAgICAgIC8vIFRoZXNlIG51bWJlcnMgd2VyZSBjaG9zZW4gYXJiaXRyYXJpbHkgdW5kZXIgdGhlIGFzc3VtcHRpb24gdGhhdCBzY3JvbGxpbmcgZG93biBpcyBtb3JlIGNvbW1vblxuICAgICAgICBjb25zdCBjaHVua0hhbmRsZXJSZXNwb25zZSA9IGF3YWl0IGNodW5rSGFuZGxlci5lbnN1cmVCdWZmZXIodmlydHVhbEhleERvY3VtZW50LnRvcE9mZnNldCgpLCB7XG4gICAgICAgICAgICB0b3BCdWZmZXJTaXplOiAyLFxuICAgICAgICAgICAgYm90dG9tQnVmZmVyU2l6ZTogNFxuICAgICAgICB9KTtcbiAgICAgICAgY29uc3QgcmVtb3ZlZENodW5rczogbnVtYmVyW10gPSBjaHVua0hhbmRsZXJSZXNwb25zZS5yZW1vdmVkO1xuICAgICAgICAvLyBXZSByZW1vdmUgdGhlIGNodW5rcyBmcm9tIHRoZSBET00gYXMgdGhlIGNodW5rIGhhbmRsZXIgaXMgbm8gbG9uZ2VyIHRyYWNraW5nIHRoZW1cbiAgICAgICAgZm9yIChjb25zdCBjaHVuayBvZiByZW1vdmVkQ2h1bmtzKSB7XG4gICAgICAgICAgICBmb3IgKGxldCBpID0gY2h1bms7IGkgPCBjaHVuayArIGNodW5rSGFuZGxlci5jaHVua1NpemU7IGkgKz0gMTYpIHtcbiAgICAgICAgICAgICAgICB0aGlzLnJvd3NbMF0uZ2V0KGkudG9TdHJpbmcoKSk/LnJlbW92ZSgpO1xuICAgICAgICAgICAgICAgIHRoaXMucm93c1swXS5kZWxldGUoaS50b1N0cmluZygpKTtcbiAgICAgICAgICAgICAgICB0aGlzLnJvd3NbMV0uZ2V0KGkudG9TdHJpbmcoKSk/LnJlbW92ZSgpO1xuICAgICAgICAgICAgICAgIHRoaXMucm93c1sxXS5kZWxldGUoaS50b1N0cmluZygpKTtcbiAgICAgICAgICAgICAgICB0aGlzLnJvd3NbMl0uZ2V0KGkudG9TdHJpbmcoKSk/LnJlbW92ZSgpO1xuICAgICAgICAgICAgICAgIHRoaXMucm93c1syXS5kZWxldGUoaS50b1N0cmluZygpKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgICByZXR1cm4gY2h1bmtIYW5kbGVyUmVzcG9uc2UucmVxdWVzdGVkO1xuICAgIH1cblxuICAgIC8qKlxuICAgICAqIEBkZXNjcmlwdGlvbiBSZW5kZXJzIHRoZSBndXR0ZXIgd2hpY2ggaG9sZHMgdGhlIGhleCBhZGRyZXNzIG1lbW9yeSBvZmZzZXRcbiAgICAgKiBAcGFyYW0ge0RvY3VtZW50RnJhZ21lbnR9IGZyYWdtZW50IFRoZSBmcmFnbWVudCB3aGljaCBlbGVtZW50cyBnZXQgYWRkZWQgdG9cbiAgICAgKiBAcGFyYW0ge1ZpcnR1YWxpemVkUGFja2V0W119IHJvd0RhdGEgQW4gYXJyYXkgb2YgMTYgYnl0ZXMgcmVwcmVzZW50aW5nIG9uZSByb3dcbiAgICAgKi9cbiAgICBwcml2YXRlIHBvcHVsYXRlSGV4QWRyZXNzZXMoZnJhZ21lbnQ6IERvY3VtZW50RnJhZ21lbnQsIHJvd0RhdGE6IFZpcnR1YWxpemVkUGFja2V0W10pOiB2b2lkIHtcbiAgICAgICAgY29uc3Qgb2Zmc2V0ID0gcm93RGF0YVswXS5vZmZzZXQ7XG4gICAgICAgIGNvbnN0IGFkZHIgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwiZGl2XCIpO1xuICAgICAgICBjb25zdCBkaXNwbGF5T2Zmc2V0ID0gb2Zmc2V0ICsgdGhpcy5iYXNlQWRkcmVzcztcbiAgICAgICAgYWRkci5jbGFzc05hbWUgPSBcInJvd1wiO1xuICAgICAgICBhZGRyLnNldEF0dHJpYnV0ZShcImRhdGEtb2Zmc2V0XCIsIG9mZnNldC50b1N0cmluZygpKTtcbiAgICAgICAgYWRkci5pbm5lclRleHQgPSBwYWQoZGlzcGxheU9mZnNldC50b1N0cmluZygxNiksIDgpLnRvVXBwZXJDYXNlKCk7XG4gICAgICAgIGZyYWdtZW50LmFwcGVuZENoaWxkKGFkZHIpO1xuICAgICAgICB0aGlzLnJvd3NbMF0uc2V0KG9mZnNldC50b1N0cmluZygpLCBhZGRyKTtcbiAgICAgICAgdGhpcy50cmFuc2xhdGVSb3coYWRkciwgb2Zmc2V0KTtcbiAgICB9XG5cbiAgICAvKipcbiAgICAgKiBAZGVzY3JpcHRpb24gUmVuZGVycyB0aGUgZGVjb2RlZCB0ZXh0IHNlY3Rpb25cbiAgICAgKiBAcGFyYW0ge0RvY3VtZW50RnJhZ21lbnR9IGZyYWdtZW50IFRoZSBmcmFnbWVudCB3aGljaCBlbGVtZW50cyBnZXQgYWRkZWQgdG9cbiAgICAgKiBAcGFyYW0ge1ZpcnR1YWxpemVkUGFja2V0W119IHJvd0RhdGEgQW4gYXJyYXkgb2YgMTYgYnl0ZXMgcmVwcmVzZW50aW5nIG9uZSByb3dcbiAgICAgKi9cbiAgICBwcml2YXRlIHBvcHVsYXRlQXNjaWlUYWJsZShmcmFnbWVudDogRG9jdW1lbnRGcmFnbWVudCwgcm93RGF0YTogVmlydHVhbGl6ZWRQYWNrZXRbXSk6IHZvaWQge1xuICAgICAgICBjb25zdCByb3cgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwiZGl2XCIpO1xuICAgICAgICByb3cuY2xhc3NOYW1lID0gXCJyb3dcIjtcbiAgICAgICAgY29uc3Qgcm93T2Zmc2V0ID0gcm93RGF0YVswXS5vZmZzZXQudG9TdHJpbmcoKTtcbiAgICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCByb3dEYXRhLmxlbmd0aDsgaSsrKSB7XG4gICAgICAgICAgICBjb25zdCBhc2NpaV9lbGVtZW50ID0gdGhpcy5jcmVhdGVBc2NpaUVsZW1lbnQocm93RGF0YVtpXSk7XG4gICAgICAgICAgICByb3cuYXBwZW5kQ2hpbGQoYXNjaWlfZWxlbWVudCk7XG4gICAgICAgIH1cbiAgICAgICAgZnJhZ21lbnQuYXBwZW5kQ2hpbGQocm93KTtcbiAgICAgICAgdGhpcy5yb3dzWzJdLnNldChyb3dPZmZzZXQsIHJvdyk7XG4gICAgICAgIHRoaXMudHJhbnNsYXRlUm93KHJvdywgcGFyc2VJbnQocm93T2Zmc2V0KSk7XG4gICAgfVxuXG4gICAgLyoqXG4gICAgICogQGRlc2NyaXB0aW9uIFJlbmRlcnMgdGhlIGRlY29kZWQgdGV4dCBzZWN0aW9uXG4gICAgICogQHBhcmFtIHtEb2N1bWVudEZyYWdtZW50fSBmcmFnbWVudCBUaGUgZnJhZ21lbnQgd2hpY2ggZWxlbWVudHMgZ2V0IGFkZGVkIHRvXG4gICAgICogQHBhcmFtIHtWaXJ0dWFsaXplZFBhY2tldFtdfSByb3dEYXRhIEFuIGFycmF5IG9mIDE2IGJ5dGVzIHJlcHJlc2VudGluZyBvbmUgcm93XG4gICAgICovXG4gICAgcHJpdmF0ZSBwb3B1bGF0ZUhleEJvZHkoZnJhZ21lbnQ6IERvY3VtZW50RnJhZ21lbnQsIHJvd0RhdGE6IFZpcnR1YWxpemVkUGFja2V0W10pOiB2b2lkIHtcbiAgICAgICAgY29uc3Qgcm93ID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcImRpdlwiKTtcbiAgICAgICAgcm93LmNsYXNzTmFtZSA9IFwicm93XCI7XG4gICAgICAgIGNvbnN0IHJvd09mZnNldCA9IHJvd0RhdGFbMF0ub2Zmc2V0LnRvU3RyaW5nKCk7XG4gICAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgcm93RGF0YS5sZW5ndGg7IGkrKykge1xuICAgICAgICAgICAgY29uc3QgaGV4X2VsZW1lbnQgPSB0aGlzLmNyZWF0ZUhleEVsZW1lbnQocm93RGF0YVtpXSk7XG4gICAgICAgICAgICByb3cuYXBwZW5kQ2hpbGQoaGV4X2VsZW1lbnQpO1xuICAgICAgICB9XG4gICAgICAgIGZyYWdtZW50LmFwcGVuZENoaWxkKHJvdyk7XG4gICAgICAgIHRoaXMucm93c1sxXS5zZXQocm93T2Zmc2V0LCByb3cpO1xuICAgICAgICB0aGlzLnRyYW5zbGF0ZVJvdyhyb3csIHBhcnNlSW50KHJvd09mZnNldCkpO1xuICAgIH1cblxuICAgIC8qKlxuICAgICAqIEBkZXNjcmlwdGlvbiBDcmVhdGVzIGEgc2luZ2xlIGhleCBzcGFuIGVsZW1lbnQgZnJvbSBhIHBhY2tldFxuICAgICAqIEBwYXJhbSB7VmlydHVhbGl6ZWRQYWNrZXR9IHBhY2tldCBUaGUgVmlydHVhbGl6ZWRQYWNrZXQgaG9sZGluZyB0aGUgZGF0YSBuZWVkZWQgdG8gZ2VuZXJhdGUgdGhlIGVsZW1lbnRcbiAgICAgKiBAcmV0dXJucyB7SFRNTFNwYW5FbGVtZW50fSBUaGUgaHRtbCBzcGFuIGVsZW1lbnQgcmVhZHkgdG8gYmUgYWRkZWQgdG8gdGhlIERPTVxuICAgICAqL1xuICAgIHByaXZhdGUgY3JlYXRlSGV4RWxlbWVudChwYWNrZXQ6IFZpcnR1YWxpemVkUGFja2V0KTogSFRNTFNwYW5FbGVtZW50IHtcbiAgICAgICAgY29uc3QgaGV4X2VsZW1lbnQgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwic3BhblwiKTtcbiAgICAgICAgaGV4X2VsZW1lbnQuY2xhc3NMaXN0LmFkZChcImhleFwiKTtcbiAgICAgICAgaGV4X2VsZW1lbnQuY2xhc3NMaXN0LmFkZChgY2VsbC1vZmZzZXQtJHtwYWNrZXQub2Zmc2V0LnRvU3RyaW5nKCl9YCk7XG4gICAgICAgIC8vIElmIHRoZSBvZmZzZXQgaXMgZ3JlYXRlciB0aGFuIG9yIGVxdWFsIHRvIGZpbGVTaXplIHRoYXQncyBvdXIgcGxhY2Vob2xkZXIgc28gaXQncyBqdXN0IGEgKyBzeW1ib2wgdG8gc2lnbmFsIHlvdSBjYW4gdHlwZSBhbmQgYWRkIGJ5dGVzIHRoZXJlXG4gICAgICAgIGlmIChwYWNrZXQub2Zmc2V0IDwgdGhpcy5maWxlU2l6ZSkge1xuICAgICAgICAgICAgaGV4X2VsZW1lbnQuaW5uZXJUZXh0ID0gcGFkKHBhY2tldC5kYXRhLnRvSGV4KCksIDIpO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgaGV4X2VsZW1lbnQuY2xhc3NMaXN0LmFkZChcImFkZC1jZWxsXCIpO1xuICAgICAgICAgICAgaGV4X2VsZW1lbnQuaW5uZXJUZXh0ID0gXCIrXCI7XG4gICAgICAgIH1cbiAgICAgICAgaGV4X2VsZW1lbnQudGFiSW5kZXggPSAtMTtcbiAgICAgICAgaGV4X2VsZW1lbnQuYWRkRXZlbnRMaXN0ZW5lcihcIm1vdXNlbGVhdmVcIiwgdG9nZ2xlSG92ZXIpO1xuICAgICAgICByZXR1cm4gaGV4X2VsZW1lbnQ7XG4gICAgfVxuXG4gICAgLyoqXG4gICAgICogQGRlc2NyaXB0aW9uIENyZWF0ZXMgYSBzaW5nbGUgYXNjaWkgc3BhbiBlbGVtZW50IGZyb20gYSBwYWNrZXRcbiAgICAgKiBAcGFyYW0ge1ZpcnR1YWxpemVkUGFja2V0fSBwYWNrZXQgVGhlIFZpcnR1YWxpemVkUGFja2V0IGhvbGRpbmcgdGhlIGRhdGEgbmVlZGVkIHRvIGdlbmVyYXRlIHRoZSBlbGVtZW50XG4gICAgICogQHJldHVybnMge0hUTUxTcGFuRWxlbWVudH0gVGhlIGh0bWwgc3BhbiBlbGVtZW50IHJlYWR5IHRvIGJlIGFkZGVkIHRvIHRoZSBET01cbiAgICAgKi9cbiAgICBwcml2YXRlIGNyZWF0ZUFzY2lpRWxlbWVudChwYWNrZXQ6IFZpcnR1YWxpemVkUGFja2V0KTogSFRNTFNwYW5FbGVtZW50IHtcbiAgICAgICAgY29uc3QgYXNjaWlfZWxlbWVudCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJzcGFuXCIpO1xuICAgICAgICBhc2NpaV9lbGVtZW50LmNsYXNzTGlzdC5hZGQoYGNlbGwtb2Zmc2V0LSR7cGFja2V0Lm9mZnNldC50b1N0cmluZygpfWApO1xuICAgICAgICBhc2NpaV9lbGVtZW50LmNsYXNzTGlzdC5hZGQoXCJhc2NpaVwiKTtcbiAgICAgICAgLy8gSWYgdGhlIG9mZnNldCBpcyBncmVhdGVyIHRoYW4gb3IgZXF1YWwgdG8gZmlsZVNpemUgdGhhdCdzIG91ciBwbGFjZWhvbGRlciBzbyBpdCdzIGp1c3QgYSArIHN5bWJvbCB0byBzaWduYWwgeW91IGNhbiB0eXBlIGFuZCBhZGQgYnl0ZXMgdGhlcmVcbiAgICAgICAgaWYgKHBhY2tldC5vZmZzZXQgPCB0aGlzLmZpbGVTaXplKSB7XG4gICAgICAgICAgICB1cGRhdGVBc2NpaVZhbHVlKHBhY2tldC5kYXRhLCBhc2NpaV9lbGVtZW50KTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIGFzY2lpX2VsZW1lbnQuY2xhc3NMaXN0LmFkZChcImFkZC1jZWxsXCIpO1xuICAgICAgICAgICAgYXNjaWlfZWxlbWVudC5pbm5lclRleHQgPSBcIitcIjtcbiAgICAgICAgfVxuICAgICAgICBhc2NpaV9lbGVtZW50LmFkZEV2ZW50TGlzdGVuZXIoXCJtb3VzZWxlYXZlXCIsIHRvZ2dsZUhvdmVyKTtcbiAgICAgICAgYXNjaWlfZWxlbWVudC50YWJJbmRleCA9IC0xO1xuICAgICAgICByZXR1cm4gYXNjaWlfZWxlbWVudDtcbiAgICB9XG5cbiAgICAvKipcbiAgICAgKiBAZGVzY3JpcHRpb24gTW92ZXMgdGhlIHJvd3MgZnJvbSB3aGVyZSB0aGV5IHdlcmUgcGxhY2VkIHRvIHdoZXJlIHRoZXkgYXJlIHN1cHBvc2VkIHRvIGJlICh0aGlzIGlzIGR1ZSB0byBhYnNvbHV0ZSBwb3NpdGlvbmluZylcbiAgICAgKiBAcGFyYW0ge0hUTUxEaXZFbGVtZW50fSByb3cgIFRoZSBEaXZFbGVtZW50IHdoaWNoIG5lZWRzIHRvIGJlIG1vdmVkXG4gICAgICogQHBhcmFtIHtudW1iZXJ9IG9mZnNldCBUaGUgb2Zmc2V0IG9mIHRoZSBlbGVtZW50IGF0IHRoZSBiZWdpbm5pbmcgb2YgdGhlIHJvd1xuICAgICAqL1xuICAgIHByaXZhdGUgdHJhbnNsYXRlUm93KHJvdzogSFRNTERpdkVsZW1lbnQsIG9mZnNldDogbnVtYmVyKTogdm9pZCB7XG4gICAgICAgIC8vIEdldCB0aGUgZXhwZWN0ZWQgWSB2YWx1ZVxuICAgICAgICBjb25zdCBleHBlY3RlZFkgPSB0aGlzLm9mZnNldFlQb3Mob2Zmc2V0KTtcbiAgICAgICAgcm93LnN0eWxlLnRvcCA9IGAke2V4cGVjdGVkWX1weGA7XG4gICAgfVxuXG4gICAgLyoqXG4gICAgICogQGRlc2NyaXB0aW9uIEhhbmRsZXMgdGhlIGNsaWNrIGV2ZW50cyB3aXRoaW4gdGhlIGVkaXRvclxuICAgICAqIEBwYXJhbSB7TW91c2VFdmVudH0gZXZlbnQgVGhlIE1vdXNlRXZlbnQgcGFzc2VkIHRvIHRoZSBldmVudCBoYW5kbGVyLlxuICAgICAqL1xuICAgIHByaXZhdGUgY2xpY2tIYW5kbGVyKGV2ZW50OiBNb3VzZUV2ZW50KTogdm9pZCB7XG4gICAgICAgIGlmIChldmVudC5idXR0b25zID4gMSkgcmV0dXJuO1xuICAgICAgICBjb25zdCB0YXJnZXQgPSBldmVudC50YXJnZXQgYXMgSFRNTEVsZW1lbnQ7XG4gICAgICAgIGlmICghdGFyZ2V0IHx8IGlzTmFOKGdldEVsZW1lbnRzT2Zmc2V0KHRhcmdldCkpKSB7XG4gICAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cblxuICAgICAgICBldmVudC5wcmV2ZW50RGVmYXVsdCgpO1xuICAgICAgICB0aGlzLmVkaXRIYW5kbGVyLmNvbXBsZXRlUGVuZGluZ0VkaXRzKCk7XG4gICAgICAgIGNvbnN0IG9mZnNldCA9IGdldEVsZW1lbnRzT2Zmc2V0KHRhcmdldCk7XG4gICAgICAgIGlmIChldmVudC5zaGlmdEtleSkge1xuICAgICAgICAgICAgY29uc3Qgc3RhcnRTZWxlY3Rpb24gPSB0aGlzLnNlbGVjdEhhbmRsZXIuZ2V0U2VsZWN0aW9uU3RhcnQoKTtcbiAgICAgICAgICAgIGNvbnN0IGN1cnJlbnRTZWxlY3Rpb24gPSB0aGlzLnNlbGVjdEhhbmRsZXIuZ2V0U2VsZWN0ZWQoKTtcbiAgICAgICAgICAgIGlmIChzdGFydFNlbGVjdGlvbiAhPT0gdW5kZWZpbmVkKSB7XG4gICAgICAgICAgICAgICAgdGhpcy5zZWxlY3RIYW5kbGVyLnNldEZvY3VzZWQob2Zmc2V0KTtcbiAgICAgICAgICAgICAgICBjb25zdCBtaW4gPSBNYXRoLm1pbihzdGFydFNlbGVjdGlvbiwgb2Zmc2V0KTtcbiAgICAgICAgICAgICAgICBjb25zdCBtYXggPSBNYXRoLm1heChvZmZzZXQsIGN1cnJlbnRTZWxlY3Rpb25bY3VycmVudFNlbGVjdGlvbi5sZW5ndGggLSAxXSk7XG4gICAgICAgICAgICAgICAgdGhpcy5zZWxlY3RIYW5kbGVyLnNldFNlbGVjdGVkKGNyZWF0ZU9mZnNldFJhbmdlKG1pbiwgbWF4KSk7XG4gICAgICAgICAgICAgICAgdGFyZ2V0LmZvY3VzKHsgcHJldmVudFNjcm9sbDogdHJ1ZSB9KTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIHRoaXMuc2VsZWN0SGFuZGxlci5zZXRGb2N1c2VkKG9mZnNldCk7XG4gICAgICAgICAgICBpZiAoZXZlbnQuY3RybEtleSkge1xuICAgICAgICAgICAgICAgIGNvbnN0IHNlbGVjdGlvbiA9IHRoaXMuc2VsZWN0SGFuZGxlci5nZXRTZWxlY3RlZCgpO1xuICAgICAgICAgICAgICAgIGNvbnN0IG5ld1NlbGVjdGlvbiA9IHNlbGVjdGlvbi5maWx0ZXIoaSA9PiBpICE9PSBvZmZzZXQpO1xuICAgICAgICAgICAgICAgIGlmIChzZWxlY3Rpb24ubGVuZ3RoID09PSBuZXdTZWxlY3Rpb24ubGVuZ3RoKSB7XG4gICAgICAgICAgICAgICAgICAgIHRoaXMuc2VsZWN0SGFuZGxlci5zZXRTZWxlY3RlZChbLi4ubmV3U2VsZWN0aW9uLCBvZmZzZXRdKTtcbiAgICAgICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgICAgICB0aGlzLnNlbGVjdEhhbmRsZXIuc2V0U2VsZWN0ZWQobmV3U2VsZWN0aW9uKTtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgIHRoaXMuc2VsZWN0SGFuZGxlci5zZXRTZWxlY3RlZChbb2Zmc2V0XSk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICB0aGlzLnVwZGF0ZUluc3BlY3RvcigpO1xuICAgICAgICAgICAgdGFyZ2V0LmZvY3VzKHsgcHJldmVudFNjcm9sbDogdHJ1ZSB9KTtcbiAgICAgICAgfVxuICAgIH1cblxuICAgIC8qKlxuICAgICAqIEBkZXNjcmlwdGlvbiBIYW5kbGVzIHRoZSBtb3VzZWRvd24gZXZlbnRzIHdpdGhpbiB0aGUgZWRpdG9yXG4gICAgICogQHBhcmFtIHtNb3VzZUV2ZW50fSBldmVudCBUaGUgTW91c2VFdmVudCBwYXNzZWQgdG8gdGhlIGV2ZW50IGhhbmRsZXIuXG4gICAgICovXG4gICAgcHJpdmF0ZSBtb3VzZURvd25IYW5kbGVyKGV2ZW50OiBNb3VzZUV2ZW50KTogdm9pZCB7XG4gICAgICAgIGlmIChldmVudC5idXR0b25zICE9PSAxKSB7XG4gICAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cblxuICAgICAgICBjb25zdCB0YXJnZXQgPSBldmVudC50YXJnZXQgYXMgSFRNTEVsZW1lbnQ7XG4gICAgICAgIGlmICghdGFyZ2V0IHx8IGlzTmFOKGdldEVsZW1lbnRzT2Zmc2V0KHRhcmdldCkpKSB7XG4gICAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cblxuICAgICAgICBldmVudC5wcmV2ZW50RGVmYXVsdCgpO1xuICAgICAgICB0aGlzLmVkaXRIYW5kbGVyLmNvbXBsZXRlUGVuZGluZ0VkaXRzKCk7XG4gICAgICAgIGNvbnN0IG9mZnNldCA9IGdldEVsZW1lbnRzT2Zmc2V0KHRhcmdldCk7XG4gICAgICAgIGNvbnN0IHN0YXJ0TW91c2VNb3ZlT2Zmc2V0ID0gb2Zmc2V0O1xuICAgICAgICBjb25zdCBzdGFydFNlbGVjdGlvbiA9IGV2ZW50LnNoaWZ0S2V5ID8gdGhpcy5zZWxlY3RIYW5kbGVyLmdldFNlbGVjdGlvblN0YXJ0KCkgOiBvZmZzZXQ7XG5cbiAgICAgICAgY29uc3Qgb25Nb3VzZU1vdmUgPSAoZXZlbnQ6IE1vdXNlRXZlbnQpOiB2b2lkID0+IHtcbiAgICAgICAgICAgIGlmIChldmVudC5idXR0b25zICE9PSAxKSB7XG4gICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICBjb25zdCB0YXJnZXQgPSBldmVudC50YXJnZXQgYXMgSFRNTEVsZW1lbnQ7XG4gICAgICAgICAgICBpZiAoIXRhcmdldCB8fCBpc05hTihnZXRFbGVtZW50c09mZnNldCh0YXJnZXQpKSkge1xuICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgY29uc3Qgb2Zmc2V0ID0gZ2V0RWxlbWVudHNPZmZzZXQodGFyZ2V0KTtcbiAgICAgICAgICAgIGlmIChzdGFydFNlbGVjdGlvbiAhPT0gdW5kZWZpbmVkICYmIG9mZnNldCAhPT0gc3RhcnRNb3VzZU1vdmVPZmZzZXQpIHtcbiAgICAgICAgICAgICAgICB0aGlzLnNlbGVjdEhhbmRsZXIuc2V0Rm9jdXNlZChvZmZzZXQpO1xuICAgICAgICAgICAgICAgIGNvbnN0IG1pbiA9IE1hdGgubWluKHN0YXJ0U2VsZWN0aW9uLCBvZmZzZXQpO1xuICAgICAgICAgICAgICAgIGNvbnN0IG1heCA9IE1hdGgubWF4KHN0YXJ0U2VsZWN0aW9uLCBvZmZzZXQpO1xuICAgICAgICAgICAgICAgIHRoaXMuc2VsZWN0SGFuZGxlci5zZXRTZWxlY3RlZChjcmVhdGVPZmZzZXRSYW5nZShtaW4sIG1heCkpO1xuICAgICAgICAgICAgICAgIHRhcmdldC5mb2N1cyh7IHByZXZlbnRTY3JvbGw6IHRydWUgfSk7XG4gICAgICAgICAgICB9XG4gICAgICAgIH07XG5cbiAgICAgICAgY29uc3Qgb25Nb3VzZVVwID0gKCk6IHZvaWQgPT4ge1xuICAgICAgICAgICAgdGhpcy5lZGl0b3JDb250YWluZXIucmVtb3ZlRXZlbnRMaXN0ZW5lcihcIm1vdXNlbW92ZVwiLCBvbk1vdXNlTW92ZSk7XG4gICAgICAgICAgICB3aW5kb3cucmVtb3ZlRXZlbnRMaXN0ZW5lcihcIm1vdXNldXBcIiwgb25Nb3VzZVVwKTtcbiAgICAgICAgICAgIHRoaXMudXBkYXRlSW5zcGVjdG9yKCk7XG4gICAgICAgIH07XG5cbiAgICAgICAgdGhpcy5lZGl0b3JDb250YWluZXIuYWRkRXZlbnRMaXN0ZW5lcihcIm1vdXNlbW92ZVwiLCBvbk1vdXNlTW92ZSk7XG4gICAgICAgIHdpbmRvdy5hZGRFdmVudExpc3RlbmVyKFwibW91c2V1cFwiLCBvbk1vdXNlVXApO1xuICAgIH1cblxuICAgIC8qKlxuICAgICAqIEBkZXNjcmlwdGlvbiBIYW5kbGVzIGFsbCBrZXlib2FyZCBpbnRlcmFjdGlvbiB3aXRoIHRoZSBtYWluIGVkaXRvciB3aW5kb3dcbiAgICAgKiBAcGFyYW0ge0tleWJvYXJkRXZlbnR9IGV2ZW50IFRoZSBLZXlib2FyZEV2ZW50IHBhc3NlZCB0byB0aGUgZXZlbnQgaGFuZGxlci5cbiAgICAgKi9cbiAgICBwcml2YXRlIGFzeW5jIGVkaXRvcktleUJvYXJkSGFuZGxlcihldmVudDogS2V5Ym9hcmRFdmVudCk6IFByb21pc2U8dm9pZD4ge1xuICAgICAgICBpZiAoIWV2ZW50IHx8ICFldmVudC50YXJnZXQpIHJldHVybjtcbiAgICAgICAgY29uc3QgdGFyZ2V0RWxlbWVudCA9IGV2ZW50LnRhcmdldCBhcyBIVE1MRWxlbWVudDtcbiAgICAgICAgY29uc3QgbW9kaWZpZXJLZXlQcmVzc2VkID0gZXZlbnQubWV0YUtleSB8fCBldmVudC5hbHRLZXkgfHwgZXZlbnQuY3RybEtleTtcbiAgICAgICAgaWYgKGV2ZW50LmtleSA9PT0gXCJUYWJcIikge1xuICAgICAgICAgICAgY29uc3QgY3VycmVudE9mZnNldCA9IGdldEVsZW1lbnRzT2Zmc2V0KHRhcmdldEVsZW1lbnQpO1xuICAgICAgICAgICAgY29uc3QgY29sdW1uVG9Gb2N1cyA9IGdldEVsZW1lbnRzQ29sdW1uKHRhcmdldEVsZW1lbnQpID09PSBcImhleFwiID8gXCJhc2NpaVwiIDogXCJoZXhcIjtcbiAgICAgICAgICAgIHRoaXMuZm9jdXNFbGVtZW50V2l0aEdpdmVuT2Zmc2V0KGN1cnJlbnRPZmZzZXQsIGNvbHVtblRvRm9jdXMpO1xuICAgICAgICAgICAgZXZlbnQucHJldmVudERlZmF1bHQoKTtcbiAgICAgICAgfSBlbHNlIGlmIChuZXcgUmVnRXhwKC9BcnJvd0xlZnR8QXJyb3dSaWdodHxBcnJvd1VwfEFycm93RG93bi9nbSkudGVzdChldmVudC5rZXkpXG4gICAgICAgICAgICB8fCAoKGV2ZW50LmtleSA9PT0gXCJFbmRcIiB8fCBldmVudC5rZXkgPT09IFwiSG9tZVwiKSAmJiAhZXZlbnQuY3RybEtleSkpIHtcbiAgICAgICAgICAgIHRoaXMubmF2aWdhdGVCeUtleShldmVudC5rZXksIHRhcmdldEVsZW1lbnQsIGV2ZW50LnNoaWZ0S2V5KTtcbiAgICAgICAgICAgIGV2ZW50LnByZXZlbnREZWZhdWx0KCk7XG4gICAgICAgIH0gZWxzZSBpZiAoIW1vZGlmaWVyS2V5UHJlc3NlZCAmJiB0YXJnZXRFbGVtZW50LmNsYXNzTGlzdC5jb250YWlucyhcImhleFwiKSkge1xuICAgICAgICAgICAgYXdhaXQgdGhpcy5lZGl0SGFuZGxlci5lZGl0SGV4KHRhcmdldEVsZW1lbnQsIGV2ZW50LmtleSk7XG4gICAgICAgICAgICAvLyBJZiB0aGlzIGNlbGwgaGFzIGJlZW4gZWRpdGVkXG4gICAgICAgICAgICBpZiAodGFyZ2V0RWxlbWVudC5pbm5lclRleHQudHJpbVJpZ2h0KCkubGVuZ3RoID09IDIgJiYgdGFyZ2V0RWxlbWVudC5jbGFzc0xpc3QuY29udGFpbnMoXCJlZGl0aW5nXCIpKSB7XG4gICAgICAgICAgICAgICAgdGFyZ2V0RWxlbWVudC5jbGFzc0xpc3QucmVtb3ZlKFwiZWRpdGluZ1wiKTtcbiAgICAgICAgICAgICAgICB0aGlzLm5hdmlnYXRlQnlLZXkoXCJBcnJvd1JpZ2h0XCIsIHRhcmdldEVsZW1lbnQsIGZhbHNlKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfSBlbHNlIGlmICghbW9kaWZpZXJLZXlQcmVzc2VkICYmIGV2ZW50LmtleS5sZW5ndGggPT09IDEgJiYgdGFyZ2V0RWxlbWVudC5jbGFzc0xpc3QuY29udGFpbnMoXCJhc2NpaVwiKSkge1xuICAgICAgICAgICAgYXdhaXQgdGhpcy5lZGl0SGFuZGxlci5lZGl0QXNjaWkodGFyZ2V0RWxlbWVudCwgZXZlbnQua2V5KTtcbiAgICAgICAgICAgIHRhcmdldEVsZW1lbnQuY2xhc3NMaXN0LnJlbW92ZShcImVkaXRpbmdcIik7XG4gICAgICAgICAgICB0aGlzLm5hdmlnYXRlQnlLZXkoXCJBcnJvd1JpZ2h0XCIsIHRhcmdldEVsZW1lbnQsIGZhbHNlKTtcbiAgICAgICAgfVxuICAgICAgICBhd2FpdCB0aGlzLmVkaXRIYW5kbGVyLmNvbXBsZXRlUGVuZGluZ0VkaXRzKCk7XG4gICAgfVxuXG4gICAgLyoqXG4gICAgICogQGRlc2NyaXB0aW9uIEhhbmRsZXMga2V5Ym9hcmQgaXRlcmF0aW9uIHdpdGggdGhlIHdpbmRvd1xuICAgICAqIEBwYXJhbSB7S2V5Ym9hcmRFdmVudH0gZXZlbnQgVGhlIEtleWJvYXJkRXZlbnQgcGFzc2VkIHRvIHRoZSBldmVudCBoYW5kbGVyLlxuICAgICAqL1xuICAgIHByaXZhdGUgd2luZG93S2V5Ym9hcmRIYW5kbGVyKGV2ZW50OiBLZXlib2FyZEV2ZW50KTogdm9pZCB7XG4gICAgICAgIGlmICghZXZlbnQgfHwgIWV2ZW50LnRhcmdldCkgcmV0dXJuO1xuICAgICAgICBpZiAoKGV2ZW50Lm1ldGFLZXkgfHwgZXZlbnQuY3RybEtleSkgJiYgZXZlbnQua2V5ID09PSBcImZcIikge1xuICAgICAgICAgICAgLy8gSWYgdGhlIHVzZXIgcHJlc3NlcyBjdHJsIC8gY21kICsgZiB3ZSBmb2N1cyB0aGUgc2VhcmNoIGJveCBhbmQgY2hhbmdlIHRoZSBkcm9wZG93blxuICAgICAgICAgICAgdGhpcy5zZWFyY2hIYW5kbGVyLnNlYXJjaEtleWJpbmRpbmdIYW5kbGVyKCk7XG4gICAgICAgIH0gZWxzZSBpZiAoKGV2ZW50LmtleSA9PSBcIkhvbWVcIiB8fCBldmVudC5rZXkgPT0gXCJFbmRcIikgJiYgZXZlbnQuY3RybEtleSkge1xuICAgICAgICAgICAgLy8gSWYgdGhlIHVzZXIgcHJlc3NlZCBDVFJMICsgSG9tZSBvciBDVFJMICsgRW5kIHdlIHNjcm9sbCB0aGUgd2hvbGUgZG9jdW1lbnRcbiAgICAgICAgICAgIGV2ZW50LmtleSA9PSBcIkhvbWVcIiA/IHRoaXMuc2Nyb2xsQmFySGFuZGxlci5zY3JvbGxUb1RvcCgpIDogdGhpcy5zY3JvbGxCYXJIYW5kbGVyLnNjcm9sbFRvQm90dG9tKCk7XG4gICAgICAgIH0gZWxzZSBpZiAoZXZlbnQua2V5ID09IFwiUGFnZVVwXCIpIHtcbiAgICAgICAgICAgIC8vIFBHIFVwXG4gICAgICAgICAgICB0aGlzLnNjcm9sbEJhckhhbmRsZXIucGFnZSh0aGlzLnZpZXdQb3J0SGVpZ2h0LCBcInVwXCIpO1xuICAgICAgICB9IGVsc2UgaWYgKGV2ZW50LmtleSA9PSBcIlBhZ2VEb3duXCIpIHtcbiAgICAgICAgICAgIC8vIFBHIERvd25cbiAgICAgICAgICAgIHRoaXMuc2Nyb2xsQmFySGFuZGxlci5wYWdlKHRoaXMudmlld1BvcnRIZWlnaHQsIFwiZG93blwiKTtcbiAgICAgICAgfVxuICAgIH1cblxuICAgIC8qKlxuICAgICAqIEBkZXNjcmlwdGlvbiBIYW5kbGVzIHdoZW4gdGhlIHVzZXIgdXNlcyB0aGUgYXJyb3cga2V5cywgSG9tZSBvciBFbmQgdG8gbmF2aWdhdGUgdGhlIGVkaXRvclxuICAgICAqIEBwYXJhbSBrZXlOYW1lIHRoZSBuYW1lIG9mIHRoZSBrZXkgYmVpbmcgcHJlc3NlZCAoY29tZXMgZnJvbSAua2V5KVxuICAgICAqIEBwYXJhbSB7SFRNTEVsZW1lbnR9IHRhcmdldEVsZW1lbnQgVGhlIGVsZW1lbnRcbiAgICAgKiBAcGFyYW0ge2Jvb2xlYW59IGlzUmFuZ2VTZWxlY3Rpb24gSWYgd2UgYXJlIHNlbGVjdGluZyBhIHJhbmdlIChzaGlmdCBrZXkgcHJlc3NlZClcbiAgICAgKi9cbiAgICBwcml2YXRlIG5hdmlnYXRlQnlLZXkoa2V5TmFtZTogc3RyaW5nLCB0YXJnZXRFbGVtZW50OiBIVE1MRWxlbWVudCwgaXNSYW5nZVNlbGVjdGlvbjogYm9vbGVhbik6IHZvaWQge1xuICAgICAgICBsZXQgbmV4dDogSFRNTEVsZW1lbnQgfCB1bmRlZmluZWQ7XG4gICAgICAgIHN3aXRjaCAoa2V5TmFtZSkge1xuICAgICAgICAgICAgY2FzZSBcIkVuZFwiOlxuICAgICAgICAgICAgICAgIC8vIElmIHRoZSB1c2VyIHByZXNzZXMgRW5kIHdlIGdvIHRvIHRoZSBlbmQgb2YgdGhlIGxpbmVcbiAgICAgICAgICAgICAgICBjb25zdCBwYXJlbnRDaGlsZHJlbiA9IHRhcmdldEVsZW1lbnQucGFyZW50RWxlbWVudCEuY2hpbGRyZW47XG4gICAgICAgICAgICAgICAgbmV4dCA9IHBhcmVudENoaWxkcmVuW3BhcmVudENoaWxkcmVuLmxlbmd0aCAtIDFdIGFzIEhUTUxFbGVtZW50O1xuICAgICAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgICAgY2FzZSBcIkhvbWVcIjpcbiAgICAgICAgICAgICAgICAvLyBJZiB0aGUgdXNlciBwcmVzc2VzIEhvbWUgd2UgZ28gdG8gdGhlIGZyb250IG9mIHRoZSBsaW5lXG4gICAgICAgICAgICAgICAgbmV4dCA9IHRhcmdldEVsZW1lbnQucGFyZW50RWxlbWVudCEuY2hpbGRyZW5bMF0gYXMgSFRNTEVsZW1lbnQ7XG4gICAgICAgICAgICAgICAgYnJlYWs7XG4gICAgICAgICAgICBjYXNlIFwiQXJyb3dMZWZ0XCI6XG4gICAgICAgICAgICAgICAgLy8gbGVmdFxuICAgICAgICAgICAgICAgIG5leHQgPSAodGFyZ2V0RWxlbWVudC5wcmV2aW91c0VsZW1lbnRTaWJsaW5nIHx8IHRhcmdldEVsZW1lbnQucGFyZW50RWxlbWVudD8ucHJldmlvdXNFbGVtZW50U2libGluZz8uY2hpbGRyZW5bMTVdKSBhcyBIVE1MRWxlbWVudDtcbiAgICAgICAgICAgICAgICBicmVhaztcbiAgICAgICAgICAgIGNhc2UgXCJBcnJvd1VwXCI6XG4gICAgICAgICAgICAgICAgLy8gdXBcbiAgICAgICAgICAgICAgICBjb25zdCBlbGVtZW50c19hYm92ZSA9IGdldEVsZW1lbnRzV2l0aEdpdmVuT2Zmc2V0KGdldEVsZW1lbnRzT2Zmc2V0KHRhcmdldEVsZW1lbnQpIC0gMTYpO1xuICAgICAgICAgICAgICAgIGlmIChlbGVtZW50c19hYm92ZS5sZW5ndGggPT09IDApIGJyZWFrO1xuICAgICAgICAgICAgICAgIG5leHQgPSB0YXJnZXRFbGVtZW50LmNsYXNzTGlzdC5jb250YWlucyhcImhleFwiKSA/IGVsZW1lbnRzX2Fib3ZlWzBdIDogZWxlbWVudHNfYWJvdmVbMV07XG4gICAgICAgICAgICAgICAgYnJlYWs7XG4gICAgICAgICAgICBjYXNlIFwiQXJyb3dSaWdodFwiOlxuICAgICAgICAgICAgICAgIC8vIHJpZ2h0XG4gICAgICAgICAgICAgICAgbmV4dCA9ICh0YXJnZXRFbGVtZW50Lm5leHRFbGVtZW50U2libGluZyB8fCB0YXJnZXRFbGVtZW50LnBhcmVudEVsZW1lbnQ/Lm5leHRFbGVtZW50U2libGluZz8uY2hpbGRyZW5bMF0pIGFzIEhUTUxFbGVtZW50O1xuICAgICAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgICAgY2FzZSBcIkFycm93RG93blwiOlxuICAgICAgICAgICAgICAgIC8vIGRvd25cbiAgICAgICAgICAgICAgICBjb25zdCBlbGVtZW50c19iZWxvdyA9IGdldEVsZW1lbnRzV2l0aEdpdmVuT2Zmc2V0KE1hdGgubWluKGdldEVsZW1lbnRzT2Zmc2V0KHRhcmdldEVsZW1lbnQpICsgMTYsIHRoaXMuZmlsZVNpemUgLSAxKSk7XG4gICAgICAgICAgICAgICAgaWYgKGVsZW1lbnRzX2JlbG93Lmxlbmd0aCA9PT0gMCkgYnJlYWs7XG4gICAgICAgICAgICAgICAgbmV4dCA9IHRhcmdldEVsZW1lbnQuY2xhc3NMaXN0LmNvbnRhaW5zKFwiaGV4XCIpID8gZWxlbWVudHNfYmVsb3dbMF0gOiBlbGVtZW50c19iZWxvd1sxXTtcbiAgICAgICAgICAgICAgICBicmVhaztcbiAgICAgICAgfVxuICAgICAgICBpZiAobmV4dCAmJiBuZXh0LnRhZ05hbWUgPT09IFwiU1BBTlwiKSB7XG4gICAgICAgICAgICBjb25zdCBuZXh0UmVjdCA9IG5leHQuZ2V0Qm91bmRpbmdDbGllbnRSZWN0KCk7XG4gICAgICAgICAgICBpZiAodGhpcy52aWV3UG9ydEhlaWdodCA8PSBuZXh0UmVjdC5ib3R0b20pIHtcbiAgICAgICAgICAgICAgICB0aGlzLnNjcm9sbEJhckhhbmRsZXIuc2Nyb2xsRG9jdW1lbnQoMSwgXCJkb3duXCIpO1xuICAgICAgICAgICAgfSBlbHNlIGlmIChuZXh0UmVjdC50b3AgPD0gMCkge1xuICAgICAgICAgICAgICAgIHRoaXMuc2Nyb2xsQmFySGFuZGxlci5zY3JvbGxEb2N1bWVudCgxLCBcInVwXCIpO1xuICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICBjb25zdCBvZmZzZXQgPSBnZXRFbGVtZW50c09mZnNldChuZXh0KTtcbiAgICAgICAgICAgIHRoaXMuc2VsZWN0SGFuZGxlci5zZXRGb2N1c2VkKG9mZnNldCk7XG4gICAgICAgICAgICBjb25zdCBzdGFydFNlbGVjdGlvbiA9IHRoaXMuc2VsZWN0SGFuZGxlci5nZXRTZWxlY3Rpb25TdGFydCgpO1xuICAgICAgICAgICAgY29uc3QgY3VycmVudFNlbGVjdGlvbiA9IHRoaXMuc2VsZWN0SGFuZGxlci5nZXRTZWxlY3RlZCgpO1xuICAgICAgICAgICAgaWYgKGlzUmFuZ2VTZWxlY3Rpb24gJiYgc3RhcnRTZWxlY3Rpb24gIT09IHVuZGVmaW5lZCkge1xuICAgICAgICAgICAgICAgIGNvbnN0IG1pbiA9IE1hdGgubWluKHN0YXJ0U2VsZWN0aW9uLCBvZmZzZXQpO1xuICAgICAgICAgICAgICAgIGNvbnN0IG1heCA9IE1hdGgubWF4KG9mZnNldCwgY3VycmVudFNlbGVjdGlvbltjdXJyZW50U2VsZWN0aW9uLmxlbmd0aCAtIDFdKTtcbiAgICAgICAgICAgICAgICB0aGlzLnNlbGVjdEhhbmRsZXIuc2V0U2VsZWN0ZWQoY3JlYXRlT2Zmc2V0UmFuZ2UobWluLCBtYXgpKTtcbiAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgdGhpcy5zZWxlY3RIYW5kbGVyLnNldFNlbGVjdGVkKFtvZmZzZXRdKTtcbiAgICAgICAgICAgICAgICB0aGlzLnVwZGF0ZUluc3BlY3RvcigpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgbmV4dC5mb2N1cyh7IHByZXZlbnRTY3JvbGw6IHRydWUgfSk7XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICAvKioqXG4gICAgICogQGRlc2NyaXB0aW9uIFBvcHVsYXRlcyB0aGUgaW5zcGVjdG9yIGRhdGEgd2l0aCB0aGUgY3VycmVudGx5IHNlbGVjdGVkIGVsZW1lbnQuXG4gICAgICovXG4gICAgcHJpdmF0ZSB1cGRhdGVJbnNwZWN0b3IoKTogdm9pZCB7XG4gICAgICAgIGNvbnN0IG9mZnNldCA9IHRoaXMuc2VsZWN0SGFuZGxlci5nZXRTZWxlY3Rpb25TdGFydCgpO1xuICAgICAgICBpZiAob2Zmc2V0ICE9PSB1bmRlZmluZWQpIHtcbiAgICAgICAgICAgIGNvbnN0IGVsZW1lbnRzID0gZ2V0RWxlbWVudHNXaXRoR2l2ZW5PZmZzZXQob2Zmc2V0KTtcbiAgICAgICAgICAgIGNvbnN0IGJ5dGVfb2JqID0gcmV0cmlldmVTZWxlY3RlZEJ5dGVPYmplY3QoZWxlbWVudHMpITtcbiAgICAgICAgICAgIERhdGFJbnNwZWN0b3JIYW5kbGVyLnVwZGF0ZUluc3BlY3RvcihieXRlX29iaik7XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICAvKioqXG4gICAgICogQGRlc2NyaXB0aW9uIEdpdmVuIGFuIGFycmF5IG9mIG9mZnNldHMsIHNlbGVjdHMgdGhlIGNvcnJlc3BvbmRpbmcgZWxlbWVudHMuXG4gICAgICogQHBhcmFtIHtudW1iZXJbXX0gb2Zmc2V0cyBUaGUgb2Zmc2V0cyBvZiB0aGUgZWxlbWVudHMgeW91IHdhbnQgdG8gc2VsZWN0XG4gICAgICovXG4gICAgcHVibGljIHNldFNlbGVjdGlvbihvZmZzZXRzOiBudW1iZXJbXSk6IHZvaWQge1xuICAgICAgICB0aGlzLnNlbGVjdEhhbmRsZXIuc2V0U2VsZWN0ZWQob2Zmc2V0cyk7XG4gICAgfVxuXG4gICAgLyoqKlxuICAgICAqIEBkZXNjcmlwdGlvbiBHaXZlbiBhbiBvZmZzZXQsIHNlbGVjdHMgdGhlIGVsZW1lbnRzIGFuZCBmb2N1c2VzIHRoZSBlbGVtZW50IGluIHRoZSBzYW1lIGNvbHVtbiBhcyBwcmV2aW91cyBmb2N1cy4gRGVmYXVsdHMgdG8gaGV4LlxuICAgICAqIEBwYXJhbSB7bnVtYmVyfSBvZmZzZXQgVGhlIG9mZnNldCBvZiB0aGUgZWxlbWVudHMgeW91IHdhbnQgdG8gc2VsZWN0IGFuZCBmb2N1c1xuICAgICAqIEBwYXJhbSBjb2x1bW4gT3B0aW9uYWwgY29sdW1uIGNhbiBiZSBwcm92aWRlZCB0byBmb3JjZSBmb2N1cyB0byB0aGF0IGNvbHVtblxuICAgICAqL1xuICAgIHB1YmxpYyBmb2N1c0VsZW1lbnRXaXRoR2l2ZW5PZmZzZXQob2Zmc2V0OiBudW1iZXIsIGNvbHVtbj86IFwiaGV4XCIgfCBcImFzY2lpXCIpOiB2b2lkIHtcbiAgICAgICAgY29uc3QgZWxlbWVudHMgPSBnZXRFbGVtZW50c1dpdGhHaXZlbk9mZnNldChvZmZzZXQpO1xuICAgICAgICBpZiAoZWxlbWVudHMubGVuZ3RoICE9IDIpIHJldHVybjtcbiAgICAgICAgdGhpcy5zZWxlY3RIYW5kbGVyLnNldFNlbGVjdGVkKFtvZmZzZXRdKTtcbiAgICAgICAgdGhpcy51cGRhdGVJbnNwZWN0b3IoKTtcbiAgICAgICAgLy8gSWYgYW4gYXNjaWkgZWxlbWVudCBpcyBjdXJyZW50bHkgZm9jdXNlZCB0aGVuIHdlIGZvY3VzIHRoYXQsIGVsc2Ugd2UgZm9jdXMgaGV4XG4gICAgICAgIGlmICgoIWNvbHVtbiAmJiBkb2N1bWVudC5hY3RpdmVFbGVtZW50ICYmIGdldEVsZW1lbnRzQ29sdW1uKGRvY3VtZW50LmFjdGl2ZUVsZW1lbnQpID09PSBcImFzY2lpXCIpIHx8IGNvbHVtbiA9PT0gXCJhc2NpaVwiKSB7XG4gICAgICAgICAgICBlbGVtZW50c1sxXS5mb2N1cygpO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgZWxlbWVudHNbMF0uZm9jdXMoKTtcbiAgICAgICAgfVxuICAgIH1cblxuICAgIC8qKlxuICAgICAqIEBkZXNjcmlwdGlvbiBVbmRvZXMgdGhlIGdpdmVuIGVkaXRzIGZyb20gdGhlIGRvY3VtZW50XG4gICAgICogQHBhcmFtIHtFZGl0TWVzc2FnZVtdfSBlZGl0cyBUaGUgZWRpdHMgdGhhdCB3aWxsIGJlIHVuZG9uZVxuICAgICAqIEBwYXJhbSB7bnVtYmVyfSBmaWxlU2l6ZSBUaGUgc2l6ZSBvZiB0aGUgZmlsZSwgdGhlIGV4dCBob3N0IHRyYWNrcyB0aGlzIGFuZCBwYXNzZXMgaXQgYmFja1xuICAgICAqL1xuICAgIHB1YmxpYyB1bmRvKGVkaXRzOiBFZGl0TWVzc2FnZVtdLCBmaWxlU2l6ZTogbnVtYmVyKTogdm9pZCB7XG4gICAgICAgIHRoaXMuZmlsZVNpemUgPSBmaWxlU2l6ZTtcbiAgICAgICAgdGhpcy5lZGl0SGFuZGxlci51bmRvKGVkaXRzKTtcbiAgICB9XG5cbiAgICAvKipcbiAgICAgKiBAZGVzY3JpcHRpb24gUmVkb2VzIHRoZSBnaXZlbiBlZGl0cyBmcm9tIHRoZSBkb2N1bWVudFxuICAgICAqIEBwYXJhbSB7RWRpdE1lc3NhZ2VbXX0gZWRpdHMgVGhlIGVkaXRzIHRoYXQgd2lsbCBiZSByZWRvbmVcbiAgICAgKiBAcGFyYW0ge251bWJlcn0gZmlsZVNpemUgVGhlIHNpemUgb2YgdGhlIGZpbGUsIHRoZSBleHQgaG9zdCB0cmFja3MgdGhpcyBhbmQgcGFzc2VzIGl0IGJhY2tlZG9uZVxuICAgICAqL1xuICAgIHB1YmxpYyByZWRvKGVkaXRzOiBFZGl0TWVzc2FnZVtdLCBmaWxlU2l6ZTogbnVtYmVyKTogdm9pZCB7XG4gICAgICAgIHRoaXMuZWRpdEhhbmRsZXIucmVkbyhlZGl0cyk7XG4gICAgICAgIHRoaXMuZmlsZVNpemUgPSBmaWxlU2l6ZTtcbiAgICB9XG5cbiAgICAvKipcbiAgICAgKiBAZGVzY3JpcHRpb24gQ2FsbGVkIHdoZW4gdGhlIHVzZXIgZXhlY3V0ZXMgcmV2ZXJ0XG4gICAgICovXG4gICAgcHVibGljIHJldmVydChmaWxlU2l6ZTogbnVtYmVyKTogdm9pZCB7XG4gICAgICAgIHRoaXMuZmlsZVNpemUgPSBmaWxlU2l6ZTtcbiAgICAgICAgdGhpcy5lZGl0SGFuZGxlci5yZXZlcnQoKTtcbiAgICB9XG5cbiAgICAvKipcbiAgICAgKiBAZGVzY3JpcHRpb24gQ3JlYXRlcyBhbiBhZGQgY2VsbCAodGhlIGxpdHRsZSBwbHVzIHBsYWNlaG9sZGVyKSBhbmQgcGxhY2VzIGl0IGF0IHRoZSBlbmQgb2YgdGhlIGRvY3VtZW50XG4gICAgICovXG4gICAgcHVibGljIGNyZWF0ZUFkZENlbGwoKTogdm9pZCB7XG4gICAgICAgIC8vIERvbid0IG1ha2UgbW9yZSBtb3JlIGFkZCBjZWxscyB1bnRpbCB0aGVyZSBhcmUgbm9uZSBsZWZ0IG9uIHRoZSBET01cbiAgICAgICAgaWYgKGRvY3VtZW50LmdldEVsZW1lbnRzQnlDbGFzc05hbWUoXCJhZGQtY2VsbFwiKS5sZW5ndGggIT09IDApIHJldHVybjtcbiAgICAgICAgLy8gVGhpcyB3aWxsIHN0YXJ0IGEgbmV3IHJvd1xuICAgICAgICBjb25zdCBwYWNrZXQ6IFZpcnR1YWxpemVkUGFja2V0ID0ge1xuICAgICAgICAgICAgb2Zmc2V0OiB0aGlzLmZpbGVTaXplLFxuICAgICAgICAgICAgZGF0YTogbmV3IEJ5dGVEYXRhKDApXG4gICAgICAgIH07XG4gICAgICAgIGlmICh0aGlzLmZpbGVTaXplICUgMTYgPT09IDApIHtcbiAgICAgICAgICAgIHRoaXMucmVuZGVyKFtwYWNrZXRdKTtcbiAgICAgICAgICAgIC8vIElmIGl0J3MgYSBuZXcgY2h1bmsgd2Ugd2FudCB0aGUgY2h1bmtoYW5kbGVyIHRvIHRyYWNrIGl0XG4gICAgICAgICAgICBpZiAodGhpcy5maWxlU2l6ZSAlIGNodW5rSGFuZGxlci5jaHVua1NpemUgPT09IDApIHtcbiAgICAgICAgICAgICAgICBjaHVua0hhbmRsZXIuYWRkQ2h1bmsodGhpcy5maWxlU2l6ZSk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICB0aGlzLnNjcm9sbEJhckhhbmRsZXIudXBkYXRlU2Nyb2xsQmFyKHRoaXMuZmlsZVNpemUgLyAxNik7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICBjb25zdCBoZXhfZWxlbWVudCA9IHRoaXMuY3JlYXRlSGV4RWxlbWVudChwYWNrZXQpO1xuICAgICAgICAgICAgY29uc3QgYXNjaWlfZWxlbWVudCA9IHRoaXMuY3JlYXRlQXNjaWlFbGVtZW50KHBhY2tldCk7XG4gICAgICAgICAgICBjb25zdCBlbGVtZW50cyA9IGdldEVsZW1lbnRzV2l0aEdpdmVuT2Zmc2V0KHRoaXMuZmlsZVNpemUgLSAxKTtcbiAgICAgICAgICAgIGVsZW1lbnRzWzBdLnBhcmVudEVsZW1lbnQ/LmFwcGVuZENoaWxkKGhleF9lbGVtZW50KTtcbiAgICAgICAgICAgIGVsZW1lbnRzWzFdLnBhcmVudEVsZW1lbnQ/LmFwcGVuZENoaWxkKGFzY2lpX2VsZW1lbnQpO1xuICAgICAgICB9XG4gICAgfVxuXG4gICAgLyoqXG4gICAgICogQGRlc2NyaXB0aW9uIFJlbW92ZXMgdGhlIGxhc3QgY2VsbCBmcm9tIHRoZSB2aXJ0dWFsIGRvY3VtZW50XG4gICAgICovXG4gICAgcHVibGljIHJlbW92ZUxhc3RDZWxsKCk6IHZvaWQge1xuICAgICAgICAvLyBXZSBjYW4gdXNlIHRoZSBhZGQgY2VsbCBhcyB0aGUgbGFzdCBjZWxsIG9mZnNldCBzaW5jZSBhIHBsdXMgY2VsbCBzaG91bGQgYWx3YXlzIGJlIHRoZSBsYXN0IGNlbGxcbiAgICAgICAgY29uc3QgcGx1c0NlbGxPZmZzZXQgPSBnZXRFbGVtZW50c09mZnNldChkb2N1bWVudC5nZXRFbGVtZW50c0J5Q2xhc3NOYW1lKFwiYWRkLWNlbGxcIilbMF0pO1xuICAgICAgICBpZiAoaXNOYU4ocGx1c0NlbGxPZmZzZXQpKSByZXR1cm47XG4gICAgICAgIGNvbnN0IGxhc3RDZWxscyA9IGdldEVsZW1lbnRzV2l0aEdpdmVuT2Zmc2V0KHBsdXNDZWxsT2Zmc2V0KTtcbiAgICAgICAgY29uc3Qgc2Vjb25kVG9MYXN0Q2VsbHMgPSBnZXRFbGVtZW50c1dpdGhHaXZlbk9mZnNldChwbHVzQ2VsbE9mZnNldCAtIDEpO1xuICAgICAgICAvLyBJZiB0aGUgbGFzdCBjZWxsIHdhcyBvbiBpdHMgb3duIHJvdyB3ZSByZW1vdmUgdGhlIG5ldyByb3dcbiAgICAgICAgaWYgKHBsdXNDZWxsT2Zmc2V0ICUgMTYgPT09IDApIHtcbiAgICAgICAgICAgIHRoaXMucm93c1swXS5nZXQocGx1c0NlbGxPZmZzZXQudG9TdHJpbmcoKSk/LnJlbW92ZSgpO1xuICAgICAgICAgICAgdGhpcy5yb3dzWzBdLmRlbGV0ZShwbHVzQ2VsbE9mZnNldC50b1N0cmluZygpKTtcbiAgICAgICAgICAgIHRoaXMucm93c1sxXS5nZXQocGx1c0NlbGxPZmZzZXQudG9TdHJpbmcoKSk/LnJlbW92ZSgpO1xuICAgICAgICAgICAgdGhpcy5yb3dzWzFdLmRlbGV0ZShwbHVzQ2VsbE9mZnNldC50b1N0cmluZygpKTtcbiAgICAgICAgICAgIHRoaXMucm93c1syXS5nZXQocGx1c0NlbGxPZmZzZXQudG9TdHJpbmcoKSk/LnJlbW92ZSgpO1xuICAgICAgICAgICAgdGhpcy5yb3dzWzJdLmRlbGV0ZShwbHVzQ2VsbE9mZnNldC50b1N0cmluZygpKTtcbiAgICAgICAgICAgIHRoaXMuc2Nyb2xsQmFySGFuZGxlci51cGRhdGVTY3JvbGxCYXIoKHBsdXNDZWxsT2Zmc2V0IC0gMSkgLyAxNik7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAvLyBXZWlyZGx5IGVub3VnaCBhZnRlciB0aGUgZmlyc3QgaXMgcmVtb3ZlZCB0aGUgbmV4dCBvbmUgc2xpZGVzIG92ZXIgc28gd2UganVzdFxuICAgICAgICAgICAgLy8gY2FsbCByZW1vdmUgb24gdGhlIGZpcnN0IGVsZW1lbnQgdHdpY2UgdG8gcmVtb3ZlIGJvdGggcGx1c2VzXG4gICAgICAgICAgICBsYXN0Q2VsbHNbMF0ucmVtb3ZlKCk7XG4gICAgICAgICAgICBsYXN0Q2VsbHNbMF0ucmVtb3ZlKCk7XG4gICAgICAgIH1cbiAgICAgICAgc2Vjb25kVG9MYXN0Q2VsbHNbMF0uaW5uZXJUZXh0ID0gXCIrXCI7XG4gICAgICAgIHNlY29uZFRvTGFzdENlbGxzWzBdLmNsYXNzTGlzdC5hZGQoXCJhZGQtY2VsbFwiKTtcbiAgICAgICAgc2Vjb25kVG9MYXN0Q2VsbHNbMF0uY2xhc3NMaXN0LnJlbW92ZShcIm5vbmdyYXBoaWNcIik7XG4gICAgICAgIHNlY29uZFRvTGFzdENlbGxzWzBdLmNsYXNzTGlzdC5yZW1vdmUoXCJlZGl0ZWRcIik7XG4gICAgICAgIHNlY29uZFRvTGFzdENlbGxzWzFdLmlubmVyVGV4dCA9IFwiK1wiO1xuICAgICAgICBzZWNvbmRUb0xhc3RDZWxsc1sxXS5jbGFzc0xpc3QucmVtb3ZlKFwibm9uZ3JhcGhpY1wiKTtcbiAgICAgICAgc2Vjb25kVG9MYXN0Q2VsbHNbMV0uY2xhc3NMaXN0LmFkZChcImFkZC1jZWxsXCIpO1xuICAgICAgICBzZWNvbmRUb0xhc3RDZWxsc1sxXS5jbGFzc0xpc3QucmVtb3ZlKFwiZWRpdGVkXCIpO1xuICAgIH1cblxuICAgIC8qKlxuICAgICAqIEBkZXNjcmlwdGlvbiBTaW1wbGUgZ2V0dGVyIGZvciB0aGUgZmlsZVNpemVcbiAgICAgKiBAcmV0dXJucyB7bnVtYmVyfSBUaGUgZmlsZVNpemVcbiAgICAgKi9cbiAgICBwdWJsaWMgZ2V0IGRvY3VtZW50U2l6ZSgpOiBudW1iZXIgeyByZXR1cm4gdGhpcy5maWxlU2l6ZTsgfVxuXG4gICAgLyoqXG4gICAgICogQGRlc2NyaXB0aW9uIFVwZGF0ZXMgdGhlIGZpbGUgc2l6ZSBzbyBpdHMgaW4gc3luYyB3aXRoIGV4dCBob3N0XG4gICAgICogQHBhcmFtIHtudW1iZXJ9IG5ld1NpemUgVGhlIG5ldyBmaWxlc2l6ZVxuICAgICAqL1xuICAgIHB1YmxpYyB1cGRhdGVEb2N1bWVudFNpemUobmV3U2l6ZTogbnVtYmVyKTogdm9pZCB7XG4gICAgICAgIHRoaXMuZmlsZVNpemUgPSBuZXdTaXplO1xuICAgIH1cbiAgICAvKipcbiAgICAgKiBAZGVzY3JpcHRpb24gUmUtcmVxdWVzdHMgYWxsIHRoZSBjaHVua3Mgb24gdGhlIERPTSBmb3IgcmVuZGVyaW5nLiBUaGlzIGlzIG5lZWRlZCBmb3IgcmV2ZXJ0XG4gICAgICovXG4gICAgcHVibGljIGFzeW5jIHJlUmVxdWVzdENodW5rcygpOiBQcm9taXNlPHZvaWQ+IHtcbiAgICAgICAgLy8gSWYgd2UgZG9uJ3QgZG8gQXJyYXkuZnJvbSBpdCB3aWxsIHN0aWxsIHJlZmVyZW5jZSB0aGUgb3JpZ2luYWwgc2V0IGNhdXNpbmcgaXQgdG8gaW5maW5pdGVseSByZXF1ZXN0IGFuZCBkZWxldGUgdGhlIGNodW5rc1xuICAgICAgICBjb25zdCBhbGxDaHVua3MgPSBBcnJheS5mcm9tKGNodW5rSGFuZGxlci5hbGxDaHVua3MpO1xuICAgICAgICBmb3IgKGNvbnN0IGNodW5rIG9mIGFsbENodW5rcykge1xuICAgICAgICAgICAgLy8gUmVtb3ZlIGFsbCB0aGUgY2h1bmtzIGZyb20gdGhlIERPTVxuICAgICAgICAgICAgZm9yIChsZXQgaSA9IGNodW5rOyBpIDwgY2h1bmsgKyBjaHVua0hhbmRsZXIuY2h1bmtTaXplOyBpICs9IDE2KSB7XG4gICAgICAgICAgICAgICAgdGhpcy5yb3dzWzBdLmdldChpLnRvU3RyaW5nKCkpPy5yZW1vdmUoKTtcbiAgICAgICAgICAgICAgICB0aGlzLnJvd3NbMF0uZGVsZXRlKGkudG9TdHJpbmcoKSk7XG4gICAgICAgICAgICAgICAgdGhpcy5yb3dzWzFdLmdldChpLnRvU3RyaW5nKCkpPy5yZW1vdmUoKTtcbiAgICAgICAgICAgICAgICB0aGlzLnJvd3NbMV0uZGVsZXRlKGkudG9TdHJpbmcoKSk7XG4gICAgICAgICAgICAgICAgdGhpcy5yb3dzWzJdLmdldChpLnRvU3RyaW5nKCkpPy5yZW1vdmUoKTtcbiAgICAgICAgICAgICAgICB0aGlzLnJvd3NbMl0uZGVsZXRlKGkudG9TdHJpbmcoKSk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBjaHVua0hhbmRsZXIucmVtb3ZlQ2h1bmsoY2h1bmspO1xuICAgICAgICAgICAgYXdhaXQgY2h1bmtIYW5kbGVyLnJlcXVlc3RNb3JlQ2h1bmtzKGNodW5rKTtcbiAgICAgICAgfVxuICAgIH1cblxuICAgIC8qKlxuICAgICAqIEBkZXNjcmlwdGlvbiBTY3JvbGxzIHRvIHRoZSBnaXZlbiBvZmZzZXQgaWYgaXQncyBvdXRzaWRlIHRoZSB2aWV3cG9ydFxuICAgICAqIEBwYXJhbSBvZmZzZXQgVGhlIG9mZnNldCB0byBzY3JvbGwgdG8gXG4gICAgICogQHBhcmFtIGZvcmNlIFdoZXRoZXIgb3Igbm90IHlvdSBzaG91bGQgc2Nyb2xsIGV2ZW4gaWYgaXQncyBpbiB0aGUgdmlld3BvcnRcbiAgICAgKi9cbiAgICBwdWJsaWMgYXN5bmMgc2Nyb2xsRG9jdW1lbnRUb09mZnNldChvZmZzZXQ6IG51bWJlciwgZm9yY2U/OiBib29sZWFuKTogUHJvbWlzZTx2b2lkW10+IHtcbiAgICAgICAgcmV0dXJuIHRoaXMuc2Nyb2xsQmFySGFuZGxlci5zY3JvbGxUb09mZnNldChvZmZzZXQsIGZvcmNlKTtcbiAgICB9XG59XG4iLCIvLyBDb3B5cmlnaHQgKGMpIE1pY3Jvc29mdCBDb3Jwb3JhdGlvbi5cbi8vIExpY2Vuc2VkIHVuZGVyIHRoZSBNSVQgbGljZW5zZS5cblxuaW1wb3J0IHsgdnNjb2RlIH0gZnJvbSBcIi4vaGV4RWRpdFwiO1xuXG4vKipcbiAqIFNpbXBsZSBzdGF0aWMgY2xhc3Mgd2hpY2ggaGFuZGxlcyBzZXR0aW5nIGFuZCBjbGVhcmluZyB0aGUgd2Vidmlld3Mgc3RhdGVcbiAqIFdlIHVzZSB0aGlzIG92ZXIgdGhlIGRlZmF1bHQgLnNldFN0YXRlIGFzIGl0IGltcGxlbWVudHMgYSBzZXRTdGF0ZSB3aGljaCBkb2Vzbid0IG92ZXJyaWRlIHRoZSBlbnRpcmUgb2JqZWN0IGp1c3QgdGhlIGdpdmVuIHByb3BlcnR5XG4gKi9cbmV4cG9ydCBjbGFzcyBXZWJ2aWV3U3RhdGVNYW5hZ2VyIHtcblxuICAgIC8qKlxuICAgICAqIEBkZXNjcmlwdGlvbiBHaXZlbiBhIHByb3BlcnR5IGFuZCBhIHZhbHVlIGVpdGhlciB1cGRhdGVzIG9yIGFkZHMgaXQgdG8gdGhlIHN0YXRlXG4gICAgICogQHBhcmFtIHtzdHJpbmd9IHByb3BlcnR5TmFtZSBUaGUgbmFtZSBvZiB0aGUgcHJvcGVydHlcbiAgICAgKiBAcGFyYW0ge2FueX0gcHJvcGVydHlWYWx1ZSBUaGUgdmFsdWUgdG8gc3RvcmUgZm9yIHRoZSBwcm9wZXJ0eVxuICAgICAqL1xuICAgIHN0YXRpYyBzZXRQcm9wZXJ0eShwcm9wZXJ0eU5hbWU6IHN0cmluZywgcHJvcGVydHlWYWx1ZTogYW55KTogdm9pZCB7XG4gICAgICAgIGxldCBjdXJyZW50U3RhdGUgPSBXZWJ2aWV3U3RhdGVNYW5hZ2VyLmdldFN0YXRlKCk7XG4gICAgICAgIGlmIChjdXJyZW50U3RhdGUgPT09IHVuZGVmaW5lZCkge1xuICAgICAgICAgICAgY3VycmVudFN0YXRlID0geyB9O1xuICAgICAgICB9XG4gICAgICAgIGN1cnJlbnRTdGF0ZVtwcm9wZXJ0eU5hbWVdID0gcHJvcGVydHlWYWx1ZTtcbiAgICAgICAgdnNjb2RlLnNldFN0YXRlKGN1cnJlbnRTdGF0ZSk7XG4gICAgfVxuXG4gICAgLyoqKlxuICAgICAqIEBkZXNjcmlwdGlvbiBDbGVhcnMgdGhlIHN0YXRlIG9iamVjdFxuICAgICAqL1xuICAgIHN0YXRpYyBjbGVhclN0YXRlKCk6IHZvaWQge1xuICAgICAgICB2c2NvZGUuc2V0U3RhdGUoKTtcbiAgICB9XG5cbiAgICAvKipcbiAgICAgKiBAZGVzY3JpcHRpb24gUmV0cmlldmVzIHRoZSBzdGF0ZSBvYmplY3RcbiAgICAgKi9cbiAgICBzdGF0aWMgZ2V0U3RhdGUoKTogYW55IHtcbiAgICAgICAgcmV0dXJuIHR5cGVvZiB2c2NvZGUuZ2V0U3RhdGUoKSA9PT0gXCJzdHJpbmdcIiA/IEpTT04ucGFyc2UodnNjb2RlLmdldFN0YXRlKCkpIDogdnNjb2RlLmdldFN0YXRlKCk7XG4gICAgfVxuXG4gICAgLyoqXG4gICAgICogQGRlc2NyaXB0aW9uIFNldHMgdGhlIHN0YXRlIG9mIHRoZSB3ZWJ2aWV3IHRvIHdoYXRldmVyIG9iamVjdCBpcyBwYXNzZWQgaW4sIGNvbXBsZXRlbHkgb3ZlcnJpZGluZyBpdFxuICAgICAqIEBwYXJhbSBzdGF0ZSBUaGUgc3RhdGUgb2JqZWN0XG4gICAgICovXG4gICAgc3RhdGljIHNldFN0YXRlKHN0YXRlOiBhbnkpOiB2b2lkIHtcbiAgICAgICAgdnNjb2RlLnNldFN0YXRlKHN0YXRlKTtcbiAgICB9XG5cbiAgICAvKipcbiAgICAgKiBAZGVzY3JpcHRpb24gUmV0cmlldmVzIGEgcHJvcGVydHkgb24gdGhlIHN0YXRlIG9iamVjdFxuICAgICAqIEBwYXJhbSB7c3RyaW5nfSBwcm9wZXJ0eU5hbWUgVGhlIG5hbWUgb2YgdGhlIHByb3BlcnR5IHRvIHJldHJpZXZlIHRoZSB2YWx1ZSBvZlxuICAgICAqL1xuICAgIHN0YXRpYyBnZXRQcm9wZXJ0eShwcm9wZXJ0eU5hbWU6IHN0cmluZyk6IGFueSB7XG4gICAgICAgIGNvbnN0IHN0YXRlID0gIFdlYnZpZXdTdGF0ZU1hbmFnZXIuZ2V0U3RhdGUoKTtcbiAgICAgICAgcmV0dXJuIHN0YXRlW3Byb3BlcnR5TmFtZV07XG4gICAgfVxufSJdLCJzb3VyY2VSb290IjoiIn0=