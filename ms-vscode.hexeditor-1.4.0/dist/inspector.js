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
/******/ 	return __webpack_require__(__webpack_require__.s = "./media/data_inspector/inspector.ts");
/******/ })
/************************************************************************/
/******/ ({

/***/ "./media/data_inspector/byteData.ts":
/*!******************************************!*\
  !*** ./media/data_inspector/byteData.ts ***!
  \******************************************/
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
     * @description Constructs a bytedata object from a message sent over by the editor
     * @param message The message from the editor
     */
    static constructFromMessage(message) {
        // The message protocol converts NaN to Null so we convert it back here
        const byteObj = new ByteData(message.decimal ? message.decimal : NaN);
        for (const adjacentBytes of message.adjacentBytes) {
            const current = new ByteData(adjacentBytes.decimal ? adjacentBytes.decimal : NaN);
            byteObj.addAdjacentByte(current);
        }
        return byteObj;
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
     * @description Returns the binary representation of the ByteData object
     * @returns {string} The ByteData represented a binary string
     */
    toBinary() {
        if (isNaN(this.decimal))
            return "End of File";
        return ("00000000" + this.decimal.toString(2)).slice(-8);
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
    /**
     * @description Converts the byte data to a utf-16 character
     * @param {boolean} littleEndian Whether or not it's represented in little endian
     * @returns {string} The utf-16 character
     */
    toUTF16(littleEndian) {
        let uint8Data = [this.to8bitUInt()];
        if (this.adjacentBytes.length === 0)
            return "End of File";
        for (let i = 0; i < 3 && i < this.adjacentBytes.length; i++) {
            uint8Data.push(this.adjacentBytes[i].to8bitUInt());
        }
        if (!littleEndian) {
            uint8Data = uint8Data.reverse();
        }
        const utf16 = new TextDecoder("utf-16").decode(new Uint8Array(uint8Data));
        // We iterate through the string and immediately reutrn the first character
        for (const char of utf16)
            return char;
        return utf16;
    }
    /**
     * @description Handles converting the ByteData object into many of the unsigned and signed integer formats
     * @param {number} numBits The numbers of bits you want represented, must be a multiple of 8 and <= 64
     * @param {boolean} signed Whether you want the returned representation to be signed or unsigned
     * @param {boolean} littleEndian True if you want it represented in little endian, false if big endian
     * @param {boolean} float If you pass in 32 or 64 as numBits do you want them to be float32 or float64, defaults to false
     * @returns {number | bigint} The new representation
     */
    byteConverter(numBits, signed, littleEndian, float = false) {
        if (numBits % 8 != 0) {
            throw new Error("Bits must be a multiple of 8!");
        }
        if (this.adjacentBytes.length < (numBits / 8) - 1)
            return NaN;
        const bytes = [];
        bytes.push(this.to8bitUInt());
        for (let i = 0; i < (numBits / 8) - 1; i++) {
            bytes.push(this.adjacentBytes[i].to8bitUInt());
        }
        const uint8bytes = Uint8Array.from(bytes);
        const dataview = new DataView(uint8bytes.buffer);
        if (numBits == 64 && float) {
            return dataview.getFloat64(0, littleEndian);
        }
        else if (numBits == 64 && signed) {
            return dataview.getBigInt64(0, littleEndian);
        }
        else if (numBits == 64 && !signed) {
            return dataview.getBigUint64(0, littleEndian);
        }
        else if (numBits == 32 && float) {
            return dataview.getFloat32(0, littleEndian);
        }
        else if (numBits == 32 && signed) {
            return dataview.getInt32(0, littleEndian);
        }
        else if (numBits == 32 && !signed) {
            return dataview.getUint32(0, littleEndian);
            // 24 bit isn't supported by default so we must add it
            // It's safe to cast here as the only numbits that produces a big int is 64.
        }
        else if (numBits == 24 && signed) {
            const first8 = this.adjacentBytes[1].byteConverter(8, signed, littleEndian) << 16;
            return first8 | this.byteConverter(16, signed, littleEndian);
        }
        else if (numBits == 24 && !signed) {
            const first8 = this.adjacentBytes[1].byteConverter(8, signed, littleEndian) << 16;
            return first8 | this.byteConverter(16, signed, littleEndian);
        }
        else if (numBits == 16 && signed) {
            return dataview.getInt16(0, littleEndian);
        }
        else if (numBits == 16 && !signed) {
            return dataview.getUint16(0, littleEndian);
        }
        else if (numBits == 8 && signed) {
            return dataview.getInt8(0);
        }
        else if (numBits == 8 && !signed) {
            return this.decimal;
        }
        return NaN;
    }
}
exports.ByteData = ByteData;


/***/ }),

/***/ "./media/data_inspector/dataInspector.ts":
/*!***********************************************!*\
  !*** ./media/data_inspector/dataInspector.ts ***!
  \***********************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";

// Copyright (c) Microsoft Corporation.
// Licensed under the MIT license.
Object.defineProperty(exports, "__esModule", { value: true });
exports.changeEndianness = exports.populateDataInspector = exports.clearDataInspector = void 0;
/**
 * @description Clears the data inspector back to its default state
 */
function clearDataInspector() {
    // This function only gets called when these elements exist so these casts are safe
    document.getElementById("binary8").value = "";
    document.getElementById("binary8").disabled = true;
    for (let i = 0; i < 4; i++) {
        const numBits = (i + 1) * 8;
        document.getElementById(`int${numBits}`).disabled = true;
        document.getElementById(`int${numBits}`).value = "";
        document.getElementById(`uint${numBits}`).disabled = true;
        document.getElementById(`uint${numBits}`).value = "";
    }
    document.getElementById("int64").value = "";
    document.getElementById("int64").disabled = true;
    document.getElementById("uint64").value = "";
    document.getElementById("uint64").disabled = true;
    document.getElementById("utf8").value = "";
    document.getElementById("utf8").disabled = true;
    document.getElementById("utf16").value = "";
    document.getElementById("utf16").disabled = true;
    document.getElementById("float32").value = "";
    document.getElementById("float32").disabled = true;
    document.getElementById("float64").value = "";
    document.getElementById("float64").disabled = true;
}
exports.clearDataInspector = clearDataInspector;
/**
 * @description Giving a ByteData object and what endianness, populates the data inspector
 * @param {ByteData} byte_obj The ByteData object to represent on the data inspector
 * @param {boolean} littleEndian Wether the data inspector is in littleEndian or bigEndian mode
 */
function populateDataInspector(byte_obj, littleEndian) {
    document.getElementById("binary8").value = byte_obj.toBinary();
    document.getElementById("binary8").disabled = false;
    for (let i = 0; i < 4; i++) {
        const numBits = (i + 1) * 8;
        const signed = byte_obj.byteConverter(numBits, true, littleEndian);
        const unsigned = byte_obj.byteConverter(numBits, false, littleEndian);
        document.getElementById(`int${numBits}`).value = isNaN(Number(signed)) ? "End of File" : signed.toString();
        document.getElementById(`int${numBits}`).disabled = false;
        document.getElementById(`uint${numBits}`).value = isNaN(Number(unsigned)) ? "End of File" : unsigned.toString();
        document.getElementById(`uint${numBits}`).disabled = false;
        if (numBits === 32) {
            // The boolean for signed doesn't matter for floats so this could also be 32, false, littleEndian, true
            const float32 = byte_obj.byteConverter(32, true, littleEndian, true);
            document.getElementById("float32").value = isNaN(Number(float32)) ? "End of File" : float32.toString();
            document.getElementById("float32").disabled = false;
        }
    }
    const signed64 = byte_obj.byteConverter(64, true, littleEndian);
    const unsigned64 = byte_obj.byteConverter(64, false, littleEndian);
    document.getElementById("int64").value = isNaN(Number(signed64)) ? "End of File" : signed64.toString();
    document.getElementById("int64").disabled = false;
    document.getElementById("uint64").value = isNaN(Number(unsigned64)) ? "End of File" : unsigned64.toString();
    document.getElementById("uint64").disabled = false;
    document.getElementById("utf8").value = byte_obj.toUTF8(littleEndian);
    document.getElementById("utf8").disabled = false;
    document.getElementById("utf16").value = byte_obj.toUTF16(littleEndian);
    document.getElementById("utf16").disabled = false;
    const float64 = byte_obj.byteConverter(64, true, littleEndian, true);
    document.getElementById("float64").value = isNaN(Number(float64)) ? "End of File" : float64.toString();
    document.getElementById("float64").disabled = false;
}
exports.populateDataInspector = populateDataInspector;
// This is bound to the on change event for the select which decides to render big or little endian
/**
 * @description Handles when the user changes the dropdown for whether they want little or big endianness
 * @param byte_obj The bytedata object representing the selected bytes
 */
function changeEndianness(byte_obj) {
    const littleEndian = document.getElementById("endianness").value === "little";
    populateDataInspector(byte_obj, littleEndian);
}
exports.changeEndianness = changeEndianness;


/***/ }),

/***/ "./media/data_inspector/inspector.ts":
/*!*******************************************!*\
  !*** ./media/data_inspector/inspector.ts ***!
  \*******************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";

// Copyright (c) Microsoft Corporation.
// Licensed under the MIT license.
var _a;
Object.defineProperty(exports, "__esModule", { value: true });
exports.vscode = void 0;
const byteData_1 = __webpack_require__(/*! ./byteData */ "./media/data_inspector/byteData.ts");
const dataInspector_1 = __webpack_require__(/*! ./dataInspector */ "./media/data_inspector/dataInspector.ts");
exports.vscode = acquireVsCodeApi();
let currentByteData;
// Self executing anonymous function
// This is the main entry point
(() => {
    // Handle messages which are sent to the inspector
    window.addEventListener("message", async (e) => {
        switch (e.data.method) {
            case "update":
                if (e.data.byteData)
                    currentByteData = byteData_1.ByteData.constructFromMessage(e.data.byteData);
                dataInspector_1.populateDataInspector(currentByteData, document.getElementById("endianness").value === "little");
                return;
            case "clear":
                dataInspector_1.clearDataInspector();
                return;
        }
    });
    // Signal to VS Code that the webview is initialized.
    // On the inspector side we currently don't do anything with this message
    exports.vscode.postMessage({ type: "ready" });
})();
// Bind an event listener to detect when the user changes the endinaness 
(_a = document.getElementById("endianness")) === null || _a === void 0 ? void 0 : _a.addEventListener("change", () => dataInspector_1.changeEndianness(currentByteData));


/***/ })

/******/ });
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8vd2VicGFjay9ib290c3RyYXAiLCJ3ZWJwYWNrOi8vLy4vbWVkaWEvZGF0YV9pbnNwZWN0b3IvYnl0ZURhdGEudHMiLCJ3ZWJwYWNrOi8vLy4vbWVkaWEvZGF0YV9pbnNwZWN0b3IvZGF0YUluc3BlY3Rvci50cyIsIndlYnBhY2s6Ly8vLi9tZWRpYS9kYXRhX2luc3BlY3Rvci9pbnNwZWN0b3IudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IjtRQUFBO1FBQ0E7O1FBRUE7UUFDQTs7UUFFQTtRQUNBO1FBQ0E7UUFDQTtRQUNBO1FBQ0E7UUFDQTtRQUNBO1FBQ0E7UUFDQTs7UUFFQTtRQUNBOztRQUVBO1FBQ0E7O1FBRUE7UUFDQTtRQUNBOzs7UUFHQTtRQUNBOztRQUVBO1FBQ0E7O1FBRUE7UUFDQTtRQUNBO1FBQ0EsMENBQTBDLGdDQUFnQztRQUMxRTtRQUNBOztRQUVBO1FBQ0E7UUFDQTtRQUNBLHdEQUF3RCxrQkFBa0I7UUFDMUU7UUFDQSxpREFBaUQsY0FBYztRQUMvRDs7UUFFQTtRQUNBO1FBQ0E7UUFDQTtRQUNBO1FBQ0E7UUFDQTtRQUNBO1FBQ0E7UUFDQTtRQUNBO1FBQ0EseUNBQXlDLGlDQUFpQztRQUMxRSxnSEFBZ0gsbUJBQW1CLEVBQUU7UUFDckk7UUFDQTs7UUFFQTtRQUNBO1FBQ0E7UUFDQSwyQkFBMkIsMEJBQTBCLEVBQUU7UUFDdkQsaUNBQWlDLGVBQWU7UUFDaEQ7UUFDQTtRQUNBOztRQUVBO1FBQ0Esc0RBQXNELCtEQUErRDs7UUFFckg7UUFDQTs7O1FBR0E7UUFDQTs7Ozs7Ozs7Ozs7Ozs7QUNsRkEsdUNBQXVDO0FBQ3ZDLGtDQUFrQzs7O0FBT2xDLE1BQWEsUUFBUTtJQW1CcEI7OztPQUdHO0lBQ0gsWUFBWSxRQUFnQjtRQUMzQixJQUFJLENBQUMsT0FBTyxHQUFHLFFBQVEsQ0FBQztRQUN4QixJQUFJLENBQUMsYUFBYSxHQUFHLEVBQUUsQ0FBQztJQUN6QixDQUFDO0lBckJEOzs7T0FHRztJQUNJLE1BQU0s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Y0FBUSxDQUFDLGNBQWMsQ0FBQyxZQUFZLENBQUMsMENBQUUsZ0JBQWdCLENBQUMsUUFBUSxFQUFFLEdBQUcsRUFBRSxDQUFDLGdDQUFnQixDQUFDLGVBQWUsQ0FBQyxFQUFFIiwiZmlsZSI6Imluc3BlY3Rvci5qcyIsInNvdXJjZXNDb250ZW50IjpbIiBcdC8vIFRoZSBtb2R1bGUgY2FjaGVcbiBcdHZhciBpbnN0YWxsZWRNb2R1bGVzID0ge307XG5cbiBcdC8vIFRoZSByZXF1aXJlIGZ1bmN0aW9uXG4gXHRmdW5jdGlvbiBfX3dlYnBhY2tfcmVxdWlyZV9fKG1vZHVsZUlkKSB7XG5cbiBcdFx0Ly8gQ2hlY2sgaWYgbW9kdWxlIGlzIGluIGNhY2hlXG4gXHRcdGlmKGluc3RhbGxlZE1vZHVsZXNbbW9kdWxlSWRdKSB7XG4gXHRcdFx0cmV0dXJuIGluc3RhbGxlZE1vZHVsZXNbbW9kdWxlSWRdLmV4cG9ydHM7XG4gXHRcdH1cbiBcdFx0Ly8gQ3JlYXRlIGEgbmV3IG1vZHVsZSAoYW5kIHB1dCBpdCBpbnRvIHRoZSBjYWNoZSlcbiBcdFx0dmFyIG1vZHVsZSA9IGluc3RhbGxlZE1vZHVsZXNbbW9kdWxlSWRdID0ge1xuIFx0XHRcdGk6IG1vZHVsZUlkLFxuIFx0XHRcdGw6IGZhbHNlLFxuIFx0XHRcdGV4cG9ydHM6IHt9XG4gXHRcdH07XG5cbiBcdFx0Ly8gRXhlY3V0ZSB0aGUgbW9kdWxlIGZ1bmN0aW9uXG4gXHRcdG1vZHVsZXNbbW9kdWxlSWRdLmNhbGwobW9kdWxlLmV4cG9ydHMsIG1vZHVsZSwgbW9kdWxlLmV4cG9ydHMsIF9fd2VicGFja19yZXF1aXJlX18pO1xuXG4gXHRcdC8vIEZsYWcgdGhlIG1vZHVsZSBhcyBsb2FkZWRcbiBcdFx0bW9kdWxlLmwgPSB0cnVlO1xuXG4gXHRcdC8vIFJldHVybiB0aGUgZXhwb3J0cyBvZiB0aGUgbW9kdWxlXG4gXHRcdHJldHVybiBtb2R1bGUuZXhwb3J0cztcbiBcdH1cblxuXG4gXHQvLyBleHBvc2UgdGhlIG1vZHVsZXMgb2JqZWN0IChfX3dlYnBhY2tfbW9kdWxlc19fKVxuIFx0X193ZWJwYWNrX3JlcXVpcmVfXy5tID0gbW9kdWxlcztcblxuIFx0Ly8gZXhwb3NlIHRoZSBtb2R1bGUgY2FjaGVcbiBcdF9fd2VicGFja19yZXF1aXJlX18uYyA9IGluc3RhbGxlZE1vZHVsZXM7XG5cbiBcdC8vIGRlZmluZSBnZXR0ZXIgZnVuY3Rpb24gZm9yIGhhcm1vbnkgZXhwb3J0c1xuIFx0X193ZWJwYWNrX3JlcXVpcmVfXy5kID0gZnVuY3Rpb24oZXhwb3J0cywgbmFtZSwgZ2V0dGVyKSB7XG4gXHRcdGlmKCFfX3dlYnBhY2tfcmVxdWlyZV9fLm8oZXhwb3J0cywgbmFtZSkpIHtcbiBcdFx0XHRPYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgbmFtZSwgeyBlbnVtZXJhYmxlOiB0cnVlLCBnZXQ6IGdldHRlciB9KTtcbiBcdFx0fVxuIFx0fTtcblxuIFx0Ly8gZGVmaW5lIF9fZXNNb2R1bGUgb24gZXhwb3J0c1xuIFx0X193ZWJwYWNrX3JlcXVpcmVfXy5yID0gZnVuY3Rpb24oZXhwb3J0cykge1xuIFx0XHRpZih0eXBlb2YgU3ltYm9sICE9PSAndW5kZWZpbmVkJyAmJiBTeW1ib2wudG9TdHJpbmdUYWcpIHtcbiBcdFx0XHRPYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgU3ltYm9sLnRvU3RyaW5nVGFnLCB7IHZhbHVlOiAnTW9kdWxlJyB9KTtcbiBcdFx0fVxuIFx0XHRPYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgJ19fZXNNb2R1bGUnLCB7IHZhbHVlOiB0cnVlIH0pO1xuIFx0fTtcblxuIFx0Ly8gY3JlYXRlIGEgZmFrZSBuYW1lc3BhY2Ugb2JqZWN0XG4gXHQvLyBtb2RlICYgMTogdmFsdWUgaXMgYSBtb2R1bGUgaWQsIHJlcXVpcmUgaXRcbiBcdC8vIG1vZGUgJiAyOiBtZXJnZSBhbGwgcHJvcGVydGllcyBvZiB2YWx1ZSBpbnRvIHRoZSBuc1xuIFx0Ly8gbW9kZSAmIDQ6IHJldHVybiB2YWx1ZSB3aGVuIGFscmVhZHkgbnMgb2JqZWN0XG4gXHQvLyBtb2RlICYgOHwxOiBiZWhhdmUgbGlrZSByZXF1aXJlXG4gXHRfX3dlYnBhY2tfcmVxdWlyZV9fLnQgPSBmdW5jdGlvbih2YWx1ZSwgbW9kZSkge1xuIFx0XHRpZihtb2RlICYgMSkgdmFsdWUgPSBfX3dlYnBhY2tfcmVxdWlyZV9fKHZhbHVlKTtcbiBcdFx0aWYobW9kZSAmIDgpIHJldHVybiB2YWx1ZTtcbiBcdFx0aWYoKG1vZGUgJiA0KSAmJiB0eXBlb2YgdmFsdWUgPT09ICdvYmplY3QnICYmIHZhbHVlICYmIHZhbHVlLl9fZXNNb2R1bGUpIHJldHVybiB2YWx1ZTtcbiBcdFx0dmFyIG5zID0gT2JqZWN0LmNyZWF0ZShudWxsKTtcbiBcdFx0X193ZWJwYWNrX3JlcXVpcmVfXy5yKG5zKTtcbiBcdFx0T2JqZWN0LmRlZmluZVByb3BlcnR5KG5zLCAnZGVmYXVsdCcsIHsgZW51bWVyYWJsZTogdHJ1ZSwgdmFsdWU6IHZhbHVlIH0pO1xuIFx0XHRpZihtb2RlICYgMiAmJiB0eXBlb2YgdmFsdWUgIT0gJ3N0cmluZycpIGZvcih2YXIga2V5IGluIHZhbHVlKSBfX3dlYnBhY2tfcmVxdWlyZV9fLmQobnMsIGtleSwgZnVuY3Rpb24oa2V5KSB7IHJldHVybiB2YWx1ZVtrZXldOyB9LmJpbmQobnVsbCwga2V5KSk7XG4gXHRcdHJldHVybiBucztcbiBcdH07XG5cbiBcdC8vIGdldERlZmF1bHRFeHBvcnQgZnVuY3Rpb24gZm9yIGNvbXBhdGliaWxpdHkgd2l0aCBub24taGFybW9ueSBtb2R1bGVzXG4gXHRfX3dlYnBhY2tfcmVxdWlyZV9fLm4gPSBmdW5jdGlvbihtb2R1bGUpIHtcbiBcdFx0dmFyIGdldHRlciA9IG1vZHVsZSAmJiBtb2R1bGUuX19lc01vZHVsZSA/XG4gXHRcdFx0ZnVuY3Rpb24gZ2V0RGVmYXVsdCgpIHsgcmV0dXJuIG1vZHVsZVsnZGVmYXVsdCddOyB9IDpcbiBcdFx0XHRmdW5jdGlvbiBnZXRNb2R1bGVFeHBvcnRzKCkgeyByZXR1cm4gbW9kdWxlOyB9O1xuIFx0XHRfX3dlYnBhY2tfcmVxdWlyZV9fLmQoZ2V0dGVyLCAnYScsIGdldHRlcik7XG4gXHRcdHJldHVybiBnZXR0ZXI7XG4gXHR9O1xuXG4gXHQvLyBPYmplY3QucHJvdG90eXBlLmhhc093blByb3BlcnR5LmNhbGxcbiBcdF9fd2VicGFja19yZXF1aXJlX18ubyA9IGZ1bmN0aW9uKG9iamVjdCwgcHJvcGVydHkpIHsgcmV0dXJuIE9iamVjdC5wcm90b3R5cGUuaGFzT3duUHJvcGVydHkuY2FsbChvYmplY3QsIHByb3BlcnR5KTsgfTtcblxuIFx0Ly8gX193ZWJwYWNrX3B1YmxpY19wYXRoX19cbiBcdF9fd2VicGFja19yZXF1aXJlX18ucCA9IFwiXCI7XG5cblxuIFx0Ly8gTG9hZCBlbnRyeSBtb2R1bGUgYW5kIHJldHVybiBleHBvcnRzXG4gXHRyZXR1cm4gX193ZWJwYWNrX3JlcXVpcmVfXyhfX3dlYnBhY2tfcmVxdWlyZV9fLnMgPSBcIi4vbWVkaWEvZGF0YV9pbnNwZWN0b3IvaW5zcGVjdG9yLnRzXCIpO1xuIiwiLy8gQ29weXJpZ2h0IChjKSBNaWNyb3NvZnQgQ29ycG9yYXRpb24uXG4vLyBMaWNlbnNlZCB1bmRlciB0aGUgTUlUIGxpY2Vuc2UuXG5cbmludGVyZmFjZSBCeXRlRGF0YU1lc3NhZ2Uge1xuXHRkZWNpbWFsOiBudW1iZXI7XG5cdGFkamFjZW50Qnl0ZXM6IEJ5dGVEYXRhTWVzc2FnZVtdO1xufVxuXG5leHBvcnQgY2xhc3MgQnl0ZURhdGEge1xuXG4gIHByaXZhdGUgZGVjaW1hbDogbnVtYmVyO1xuICBwcml2YXRlIGFkamFjZW50Qnl0ZXM6IEJ5dGVEYXRhW107XG5cblx0LyoqXG5cdCAqIEBkZXNjcmlwdGlvbiBDb25zdHJ1Y3RzIGEgYnl0ZWRhdGEgb2JqZWN0IGZyb20gYSBtZXNzYWdlIHNlbnQgb3ZlciBieSB0aGUgZWRpdG9yXG5cdCAqIEBwYXJhbSBtZXNzYWdlIFRoZSBtZXNzYWdlIGZyb20gdGhlIGVkaXRvclxuXHQgKi9cblx0cHVibGljIHN0YXRpYyBjb25zdHJ1Y3RGcm9tTWVzc2FnZShtZXNzYWdlOiBCeXRlRGF0YU1lc3NhZ2UpOiBCeXRlRGF0YSB7XG5cdFx0Ly8gVGhlIG1lc3NhZ2UgcHJvdG9jb2wgY29udmVydHMgTmFOIHRvIE51bGwgc28gd2UgY29udmVydCBpdCBiYWNrIGhlcmVcblx0XHRjb25zdCBieXRlT2JqID0gbmV3IEJ5dGVEYXRhKG1lc3NhZ2UuZGVjaW1hbCA/IG1lc3NhZ2UuZGVjaW1hbCA6IE5hTik7XG5cdFx0Zm9yIChjb25zdCBhZGphY2VudEJ5dGVzIG9mIG1lc3NhZ2UuYWRqYWNlbnRCeXRlcykge1xuXHRcdFx0Y29uc3QgY3VycmVudCA9IG5ldyBCeXRlRGF0YShhZGphY2VudEJ5dGVzLmRlY2ltYWwgPyBhZGphY2VudEJ5dGVzLmRlY2ltYWwgOiBOYU4pO1xuXHRcdFx0Ynl0ZU9iai5hZGRBZGphY2VudEJ5dGUoY3VycmVudCk7XG5cdFx0fVxuXHRcdHJldHVybiBieXRlT2JqO1xuXHR9XG5cdFxuXHQvKipcblx0ICogQGRlc2NyaXB0aW9uIENyZWF0ZXMgYSBCeXRlRGF0YSBvYmplY3Qgd2hpY2ggYWN0cyBhcyB0aGUgZGF0YWxheWVyIGZvciBhIHNpbmdsZSBoZXggdmFsdWVcblx0ICogQHBhcmFtIHVpbnQ4bnVtIFRoZSA4Yml0IG51bWJlciBmcm9tIHRoZSBmaWxlIHRvIGJlIHJlcHJlc2VudGVkXG5cdCAqL1xuXHRjb25zdHJ1Y3Rvcih1aW50OG51bTogbnVtYmVyKSB7XG5cdFx0dGhpcy5kZWNpbWFsID0gdWludDhudW07XG5cdFx0dGhpcy5hZGphY2VudEJ5dGVzID0gW107XG5cdH1cblxuXHQvKipcblx0ICogQGRlc2NyaXB0aW9uIEFkZHMgYSBnaXZlbiBCeXRlRGF0YSBvYmplY3QgYXMgYWRqYW5jZW50IHRvIHRoZSBjdXJyZW50IG9uZSAodXRpbGl6ZWQgZm9yIGhpZ2hlciB0aGFuIDhiaXQgY2FsY3VsYXRpb25zKSBcblx0ICogQHBhcmFtIHtCeXRlRGF0YX0gYnl0ZV9vYmogVGhlIEJ5dGVEYXRhIG9idmplY3QgdG8gYWRkIHRvIHRoZSBhcnJheVxuXHQgKi9cblx0YWRkQWRqYWNlbnRCeXRlKGJ5dGVfb2JqOiBCeXRlRGF0YSk6IHZvaWQge1xuXHRcdHRoaXMuYWRqYWNlbnRCeXRlcy5wdXNoKGJ5dGVfb2JqKTtcblx0fVxuXG5cdC8qKlxuXHQgKiBAZGVzY3JpcHRpb24gUmV0dXJucyB0aGUgaGV4IHJlcHJlc2VudGF0aW9uIG9mIHRoZSBCeXRlRGF0YSBvYmplY3Rcblx0ICogQHJldHVybnMge3N0cmluZ30gVGhlIEJ5dGVEYXRhIHJlcHJlc2VudGVkIGFzIGEgaGV4IHN0cmluZ1xuXHQgKi9cblx0dG9IZXgoKTogc3RyaW5nIHtcblx0XHRyZXR1cm4gdGhpcy5kZWNpbWFsLnRvU3RyaW5nKDE2KS50b1VwcGVyQ2FzZSgpO1xuXHR9XG5cblx0LyoqXG5cdCAqIEBkZXNjcmlwdGlvbiBSZXR1cm5zIHRoZSBiaW5hcnkgcmVwcmVzZW50YXRpb24gb2YgdGhlIEJ5dGVEYXRhIG9iamVjdFxuXHQgKiBAcmV0dXJucyB7c3RyaW5nfSBUaGUgQnl0ZURhdGEgcmVwcmVzZW50ZWQgYSBiaW5hcnkgc3RyaW5nXG5cdCAqL1xuXHR0b0JpbmFyeSgpOiBzdHJpbmcge1xuXHRcdGlmIChpc05hTih0aGlzLmRlY2ltYWwpKSByZXR1cm4gXCJFbmQgb2YgRmlsZVwiO1xuXHRcdHJldHVybiAoXCIwMDAwMDAwMFwiKyB0aGlzLmRlY2ltYWwudG9TdHJpbmcoMikpLnNsaWNlKC04KTtcblx0fVxuXG5cdC8qKlxuXHQgKiBAZGVzY3JpcHRpb24gUmV0dXJucyB0aGUgOGJpdCB1bnNpZ25lZCBpbnQgcmVwcmVzZW50YXRpb24gb2YgdGhlIEJ5dGVEYXRhIG9iamVjdFxuXHQgKiBAcmV0dXJucyB7bnVtYmVyfSBUaGUgOCBiaXQgdW5zaWduZWQgaW50XG5cdCAqL1xuXHR0bzhiaXRVSW50KCk6IG51bWJlciB7XG5cdFx0cmV0dXJuIHRoaXMuZGVjaW1hbDtcblx0fVxuXG5cdC8qKlxuXHQgKiBAZGVzY3JpcHRpb24gQ29udmVydHMgdGhlIGJ5dGUgZGF0YSB0byBhIHV0Zi04IGNoYXJhY3RlclxuXHQgKiBAcGFyYW0ge2Jvb2xlYW59IGxpdHRsZUVuZGlhbiBXaGV0aGVyIG9yIG5vdCBpdCdzIHJlcHJlc2VudGVkIGluIGxpdHRsZSBlbmRpYW5cblx0ICogQHJldHVybnMge3N0cmluZ30gVGhlIHV0Zi04IGNoYXJhY3RlclxuXHQgKi9cblx0dG9VVEY4KGxpdHRsZUVuZGlhbjogYm9vbGVhbik6IHN0cmluZyB7XG5cdFx0bGV0IHVpbnQ4RGF0YSA9IFt0aGlzLnRvOGJpdFVJbnQoKV07XG5cdFx0Zm9yIChsZXQgaSA9IDA7IGkgPCAzICYmIGkgPCB0aGlzLmFkamFjZW50Qnl0ZXMubGVuZ3RoOyBpKyspIHtcblx0XHRcdHVpbnQ4RGF0YS5wdXNoKHRoaXMuYWRqYWNlbnRCeXRlc1tpXS50bzhiaXRVSW50KCkpO1xuXHRcdH1cblx0XHRpZiAoIWxpdHRsZUVuZGlhbikge1xuXHRcdFx0dWludDhEYXRhID0gdWludDhEYXRhLnJldmVyc2UoKTtcblx0XHR9XG5cdFx0Y29uc3QgdXRmOCA9IG5ldyBUZXh0RGVjb2RlcihcInV0Zi04XCIpLmRlY29kZShuZXcgVWludDhBcnJheSh1aW50OERhdGEpKTtcblx0XHQvLyBXZSBpdGVyYXRlIHRocm91Z2ggdGhlIHN0cmluZyBhbmQgaW1tZWRpYXRlbHkgcmV1dHJuIHRoZSBmaXJzdCBjaGFyYWN0ZXJcblx0XHRmb3IgKGNvbnN0IGNoYXIgb2YgdXRmOCkgcmV0dXJuIGNoYXI7XG5cdFx0cmV0dXJuIHV0Zjg7XG5cdH1cblxuXHQvKipcblx0ICogQGRlc2NyaXB0aW9uIENvbnZlcnRzIHRoZSBieXRlIGRhdGEgdG8gYSB1dGYtMTYgY2hhcmFjdGVyXG5cdCAqIEBwYXJhbSB7Ym9vbGVhbn0gbGl0dGxlRW5kaWFuIFdoZXRoZXIgb3Igbm90IGl0J3MgcmVwcmVzZW50ZWQgaW4gbGl0dGxlIGVuZGlhblxuXHQgKiBAcmV0dXJucyB7c3RyaW5nfSBUaGUgdXRmLTE2IGNoYXJhY3RlclxuXHQgKi9cblx0dG9VVEYxNihsaXR0bGVFbmRpYW46IGJvb2xlYW4pOiBzdHJpbmcge1xuXHRcdGxldCB1aW50OERhdGEgPSBbdGhpcy50bzhiaXRVSW50KCldO1xuXHRcdGlmICh0aGlzLmFkamFjZW50Qnl0ZXMubGVuZ3RoID09PSAwKSByZXR1cm4gXCJFbmQgb2YgRmlsZVwiO1xuXHRcdGZvciAobGV0IGkgPSAwOyBpIDwgMyAmJiBpIDwgdGhpcy5hZGphY2VudEJ5dGVzLmxlbmd0aDsgaSsrKSB7XG5cdFx0XHR1aW50OERhdGEucHVzaCh0aGlzLmFkamFjZW50Qnl0ZXNbaV0udG84Yml0VUludCgpKTtcblx0XHR9XG5cdFx0aWYgKCFsaXR0bGVFbmRpYW4pIHtcblx0XHRcdHVpbnQ4RGF0YSA9IHVpbnQ4RGF0YS5yZXZlcnNlKCk7XG5cdFx0fVxuXHRcdGNvbnN0IHV0ZjE2ID0gbmV3IFRleHREZWNvZGVyKFwidXRmLTE2XCIpLmRlY29kZShuZXcgVWludDhBcnJheSh1aW50OERhdGEpKTtcblx0XHQvLyBXZSBpdGVyYXRlIHRocm91Z2ggdGhlIHN0cmluZyBhbmQgaW1tZWRpYXRlbHkgcmV1dHJuIHRoZSBmaXJzdCBjaGFyYWN0ZXJcblx0XHRmb3IgKGNvbnN0IGNoYXIgb2YgdXRmMTYpIHJldHVybiBjaGFyO1xuXHRcdHJldHVybiB1dGYxNjtcblx0fVxuXG5cdC8qKlxuXHQgKiBAZGVzY3JpcHRpb24gSGFuZGxlcyBjb252ZXJ0aW5nIHRoZSBCeXRlRGF0YSBvYmplY3QgaW50byBtYW55IG9mIHRoZSB1bnNpZ25lZCBhbmQgc2lnbmVkIGludGVnZXIgZm9ybWF0c1xuXHQgKiBAcGFyYW0ge251bWJlcn0gbnVtQml0cyBUaGUgbnVtYmVycyBvZiBiaXRzIHlvdSB3YW50IHJlcHJlc2VudGVkLCBtdXN0IGJlIGEgbXVsdGlwbGUgb2YgOCBhbmQgPD0gNjRcblx0ICogQHBhcmFtIHtib29sZWFufSBzaWduZWQgV2hldGhlciB5b3Ugd2FudCB0aGUgcmV0dXJuZWQgcmVwcmVzZW50YXRpb24gdG8gYmUgc2lnbmVkIG9yIHVuc2lnbmVkXG5cdCAqIEBwYXJhbSB7Ym9vbGVhbn0gbGl0dGxlRW5kaWFuIFRydWUgaWYgeW91IHdhbnQgaXQgcmVwcmVzZW50ZWQgaW4gbGl0dGxlIGVuZGlhbiwgZmFsc2UgaWYgYmlnIGVuZGlhblxuXHQgKiBAcGFyYW0ge2Jvb2xlYW59IGZsb2F0IElmIHlvdSBwYXNzIGluIDMyIG9yIDY0IGFzIG51bUJpdHMgZG8geW91IHdhbnQgdGhlbSB0byBiZSBmbG9hdDMyIG9yIGZsb2F0NjQsIGRlZmF1bHRzIHRvIGZhbHNlXG5cdCAqIEByZXR1cm5zIHtudW1iZXIgfCBiaWdpbnR9IFRoZSBuZXcgcmVwcmVzZW50YXRpb25cblx0ICovXG5cdGJ5dGVDb252ZXJ0ZXIobnVtQml0czogbnVtYmVyLCBzaWduZWQ6IGJvb2xlYW4sIGxpdHRsZUVuZGlhbjogYm9vbGVhbiwgZmxvYXQgPSBmYWxzZSk6IG51bWJlciB8IGJpZ2ludCB7XG5cdFx0aWYgKG51bUJpdHMgJSA4ICE9IDApIHtcblx0XHRcdHRocm93IG5ldyBFcnJvciAoXCJCaXRzIG11c3QgYmUgYSBtdWx0aXBsZSBvZiA4IVwiKTtcblx0XHR9XG5cdFx0aWYgKHRoaXMuYWRqYWNlbnRCeXRlcy5sZW5ndGggPCAobnVtQml0cyAvIDgpIC0gMSkgcmV0dXJuIE5hTjtcblx0XHRjb25zdCBieXRlcyA9IFtdO1xuXHRcdGJ5dGVzLnB1c2godGhpcy50bzhiaXRVSW50KCkpO1xuXHRcdGZvciAobGV0IGkgPSAwOyBpIDwgKG51bUJpdHMgLyA4KSAtIDE7IGkrKykge1xuXHRcdFx0Ynl0ZXMucHVzaCh0aGlzLmFkamFjZW50Qnl0ZXNbaV0udG84Yml0VUludCgpKTtcblx0XHR9XG5cdFx0Y29uc3QgdWludDhieXRlcyA9IFVpbnQ4QXJyYXkuZnJvbShieXRlcyk7XG5cdFx0Y29uc3QgZGF0YXZpZXcgPSBuZXcgRGF0YVZpZXcodWludDhieXRlcy5idWZmZXIpO1xuXHRcdGlmIChudW1CaXRzID09IDY0ICYmIGZsb2F0KSB7XG5cdFx0XHRyZXR1cm4gZGF0YXZpZXcuZ2V0RmxvYXQ2NCgwLCBsaXR0bGVFbmRpYW4pO1xuXHRcdH0gZWxzZSBpZiAobnVtQml0cyA9PSA2NCAmJiBzaWduZWQpIHtcblx0XHRcdHJldHVybiBkYXRhdmlldy5nZXRCaWdJbnQ2NCgwLCBsaXR0bGVFbmRpYW4pO1xuXHRcdH0gZWxzZSBpZiAobnVtQml0cyA9PSA2NCAmJiAhc2lnbmVkKSB7XG5cdFx0XHRyZXR1cm4gZGF0YXZpZXcuZ2V0QmlnVWludDY0KDAsIGxpdHRsZUVuZGlhbik7XG5cdFx0fSBlbHNlIGlmIChudW1CaXRzID09IDMyICYmIGZsb2F0KSB7XG5cdFx0XHRyZXR1cm4gZGF0YXZpZXcuZ2V0RmxvYXQzMigwLCBsaXR0bGVFbmRpYW4pO1xuXHRcdH0gZWxzZSBpZiAobnVtQml0cyA9PSAzMiAmJiBzaWduZWQpIHtcblx0XHRcdHJldHVybiBkYXRhdmlldy5nZXRJbnQzMigwLCBsaXR0bGVFbmRpYW4pO1xuXHRcdH0gZWxzZSBpZiAobnVtQml0cyA9PSAzMiAmJiAhc2lnbmVkKSB7XG5cdFx0XHRyZXR1cm4gZGF0YXZpZXcuZ2V0VWludDMyKDAsIGxpdHRsZUVuZGlhbik7XG4gICAgICAgIC8vIDI0IGJpdCBpc24ndCBzdXBwb3J0ZWQgYnkgZGVmYXVsdCBzbyB3ZSBtdXN0IGFkZCBpdFxuICAgICAgICAvLyBJdCdzIHNhZmUgdG8gY2FzdCBoZXJlIGFzIHRoZSBvbmx5IG51bWJpdHMgdGhhdCBwcm9kdWNlcyBhIGJpZyBpbnQgaXMgNjQuXG5cdFx0fSBlbHNlIGlmIChudW1CaXRzID09IDI0ICYmIHNpZ25lZCkge1xuXHRcdFx0Y29uc3QgZmlyc3Q4ID0gKHRoaXMuYWRqYWNlbnRCeXRlc1sxXS5ieXRlQ29udmVydGVyKDgsIHNpZ25lZCwgbGl0dGxlRW5kaWFuKSBhcyBudW1iZXIpIDw8IDE2O1xuXHRcdFx0cmV0dXJuIGZpcnN0OCB8IHRoaXMuYnl0ZUNvbnZlcnRlcigxNiwgc2lnbmVkLCBsaXR0bGVFbmRpYW4pIGFzIG51bWJlcjtcblx0XHR9IGVsc2UgaWYgKG51bUJpdHMgPT0gMjQgJiYgIXNpZ25lZCkge1xuXHRcdFx0Y29uc3QgZmlyc3Q4ID0gKHRoaXMuYWRqYWNlbnRCeXRlc1sxXS5ieXRlQ29udmVydGVyKDgsIHNpZ25lZCwgbGl0dGxlRW5kaWFuKSBhcyBudW1iZXIgJiAweEZGKSA8PCAxNjtcblx0XHRcdHJldHVybiBmaXJzdDggfCB0aGlzLmJ5dGVDb252ZXJ0ZXIoMTYsIHNpZ25lZCwgbGl0dGxlRW5kaWFuKSBhcyBudW1iZXI7XG5cdFx0fSBlbHNlIGlmIChudW1CaXRzID09IDE2ICYmIHNpZ25lZCkge1xuXHRcdFx0cmV0dXJuIGRhdGF2aWV3LmdldEludDE2KDAsIGxpdHRsZUVuZGlhbik7XG5cdFx0fSBlbHNlIGlmIChudW1CaXRzID09IDE2ICYmICFzaWduZWQpIHtcblx0XHRcdHJldHVybiBkYXRhdmlldy5nZXRVaW50MTYoMCwgbGl0dGxlRW5kaWFuKTtcblx0XHR9IGVsc2UgaWYgKG51bUJpdHMgPT0gOCAmJiBzaWduZWQpIHtcblx0XHRcdHJldHVybiBkYXRhdmlldy5nZXRJbnQ4KDApO1xuXHRcdH0gZWxzZSBpZiAobnVtQml0cyA9PSA4ICYmICFzaWduZWQpIHtcblx0XHRcdHJldHVybiB0aGlzLmRlY2ltYWw7XG4gICAgICAgIH1cbiAgICAgICAgcmV0dXJuIE5hTjtcblx0fVxufSIsIi8vIENvcHlyaWdodCAoYykgTWljcm9zb2Z0IENvcnBvcmF0aW9uLlxuLy8gTGljZW5zZWQgdW5kZXIgdGhlIE1JVCBsaWNlbnNlLlxuXG5pbXBvcnQgeyBCeXRlRGF0YSB9IGZyb20gXCIuL2J5dGVEYXRhXCI7XG5cbi8qKlxuICogQGRlc2NyaXB0aW9uIENsZWFycyB0aGUgZGF0YSBpbnNwZWN0b3IgYmFjayB0byBpdHMgZGVmYXVsdCBzdGF0ZVxuICovXG5leHBvcnQgZnVuY3Rpb24gY2xlYXJEYXRhSW5zcGVjdG9yKCk6IHZvaWQge1xuICAgIC8vIFRoaXMgZnVuY3Rpb24gb25seSBnZXRzIGNhbGxlZCB3aGVuIHRoZXNlIGVsZW1lbnRzIGV4aXN0IHNvIHRoZXNlIGNhc3RzIGFyZSBzYWZlXG5cdChkb2N1bWVudC5nZXRFbGVtZW50QnlJZChcImJpbmFyeThcIikgYXMgSFRNTElucHV0RWxlbWVudCkudmFsdWUgPSBcIlwiO1xuXHQoZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoXCJiaW5hcnk4XCIpIGFzIEhUTUxJbnB1dEVsZW1lbnQpLmRpc2FibGVkID0gdHJ1ZTtcblx0Zm9yIChsZXQgaSA9IDA7IGkgPCA0OyBpKyspIHtcblx0XHRjb25zdCBudW1CaXRzID0gKGkgKyAxKSAqIDg7XG5cdFx0KGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKGBpbnQke251bUJpdHN9YCkgYXMgSFRNTElucHV0RWxlbWVudCkuZGlzYWJsZWQgPSB0cnVlO1xuXHRcdChkb2N1bWVudC5nZXRFbGVtZW50QnlJZChgaW50JHtudW1CaXRzfWApIGFzIEhUTUxJbnB1dEVsZW1lbnQpLnZhbHVlID0gXCJcIjtcblx0XHRcblx0XHQoZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoYHVpbnQke251bUJpdHN9YCkgYXMgSFRNTElucHV0RWxlbWVudCkuZGlzYWJsZWQgPSB0cnVlO1xuXHRcdChkb2N1bWVudC5nZXRFbGVtZW50QnlJZChgdWludCR7bnVtQml0c31gKSBhcyBIVE1MSW5wdXRFbGVtZW50KS52YWx1ZSA9IFwiXCI7XG5cdH1cblx0KGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKFwiaW50NjRcIikgYXMgSFRNTElucHV0RWxlbWVudCkudmFsdWUgPSBcIlwiO1xuXHQoZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoXCJpbnQ2NFwiKSBhcyBIVE1MSW5wdXRFbGVtZW50KS5kaXNhYmxlZCA9IHRydWU7XG5cdChkb2N1bWVudC5nZXRFbGVtZW50QnlJZChcInVpbnQ2NFwiKSBhcyBIVE1MSW5wdXRFbGVtZW50KS52YWx1ZSA9IFwiXCI7XG5cdChkb2N1bWVudC5nZXRFbGVtZW50QnlJZChcInVpbnQ2NFwiKSBhcyBIVE1MSW5wdXRFbGVtZW50KS5kaXNhYmxlZCA9IHRydWU7XG5cdChkb2N1bWVudC5nZXRFbGVtZW50QnlJZChcInV0ZjhcIikgYXMgSFRNTElucHV0RWxlbWVudCkudmFsdWUgPSBcIlwiO1xuXHQoZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoXCJ1dGY4XCIpIGFzIEhUTUxJbnB1dEVsZW1lbnQpLmRpc2FibGVkID0gdHJ1ZTtcblx0KGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKFwidXRmMTZcIikgYXMgSFRNTElucHV0RWxlbWVudCkudmFsdWUgPSBcIlwiO1xuXHQoZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoXCJ1dGYxNlwiKSBhcyBIVE1MSW5wdXRFbGVtZW50KS5kaXNhYmxlZCA9IHRydWU7XG5cdChkb2N1bWVudC5nZXRFbGVtZW50QnlJZChcImZsb2F0MzJcIikgYXMgSFRNTElucHV0RWxlbWVudCkudmFsdWUgPSBcIlwiO1xuXHQoZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoXCJmbG9hdDMyXCIpIGFzIEhUTUxJbnB1dEVsZW1lbnQpLmRpc2FibGVkID0gdHJ1ZTtcblx0KGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKFwiZmxvYXQ2NFwiKSBhcyBIVE1MSW5wdXRFbGVtZW50KS52YWx1ZSA9IFwiXCI7XG5cdChkb2N1bWVudC5nZXRFbGVtZW50QnlJZChcImZsb2F0NjRcIikgYXMgSFRNTElucHV0RWxlbWVudCkuZGlzYWJsZWQgPSB0cnVlO1xufVxuXG4vKipcbiAqIEBkZXNjcmlwdGlvbiBHaXZpbmcgYSBCeXRlRGF0YSBvYmplY3QgYW5kIHdoYXQgZW5kaWFubmVzcywgcG9wdWxhdGVzIHRoZSBkYXRhIGluc3BlY3RvclxuICogQHBhcmFtIHtCeXRlRGF0YX0gYnl0ZV9vYmogVGhlIEJ5dGVEYXRhIG9iamVjdCB0byByZXByZXNlbnQgb24gdGhlIGRhdGEgaW5zcGVjdG9yXG4gKiBAcGFyYW0ge2Jvb2xlYW59IGxpdHRsZUVuZGlhbiBXZXRoZXIgdGhlIGRhdGEgaW5zcGVjdG9yIGlzIGluIGxpdHRsZUVuZGlhbiBvciBiaWdFbmRpYW4gbW9kZVxuICovXG5leHBvcnQgZnVuY3Rpb24gcG9wdWxhdGVEYXRhSW5zcGVjdG9yKGJ5dGVfb2JqOiBCeXRlRGF0YSwgbGl0dGxlRW5kaWFuOiBib29sZWFuKTogdm9pZCB7XG5cdChkb2N1bWVudC5nZXRFbGVtZW50QnlJZChcImJpbmFyeThcIikgYXMgSFRNTElucHV0RWxlbWVudCkudmFsdWUgPSBieXRlX29iai50b0JpbmFyeSgpO1xuXHQoZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoXCJiaW5hcnk4XCIpIGFzIEhUTUxJbnB1dEVsZW1lbnQpLmRpc2FibGVkID0gZmFsc2U7XG5cdGZvciAobGV0IGkgPSAwOyBpIDwgNDsgaSsrKSB7XG5cdFx0Y29uc3QgbnVtQml0cyA9IChpICsgMSkgKiA4O1xuXHRcdGNvbnN0IHNpZ25lZCA9IGJ5dGVfb2JqLmJ5dGVDb252ZXJ0ZXIobnVtQml0cywgdHJ1ZSwgbGl0dGxlRW5kaWFuKTtcblx0XHRjb25zdCB1bnNpZ25lZCA9IGJ5dGVfb2JqLmJ5dGVDb252ZXJ0ZXIobnVtQml0cywgZmFsc2UsIGxpdHRsZUVuZGlhbik7XG5cdFxuXHRcdChkb2N1bWVudC5nZXRFbGVtZW50QnlJZChgaW50JHtudW1CaXRzfWApIGFzIEhUTUxJbnB1dEVsZW1lbnQpLnZhbHVlID0gaXNOYU4oTnVtYmVyKHNpZ25lZCkpID8gXCJFbmQgb2YgRmlsZVwiIDogc2lnbmVkLnRvU3RyaW5nKCk7XG5cdFx0KGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKGBpbnQke251bUJpdHN9YCkgYXMgSFRNTElucHV0RWxlbWVudCkuZGlzYWJsZWQgPSBmYWxzZTtcblx0XHQoZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoYHVpbnQke251bUJpdHN9YCkgYXMgSFRNTElucHV0RWxlbWVudCkudmFsdWUgPSBpc05hTihOdW1iZXIodW5zaWduZWQpKSA/IFwiRW5kIG9mIEZpbGVcIiA6IHVuc2lnbmVkLnRvU3RyaW5nKCk7XG5cdFx0KGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKGB1aW50JHtudW1CaXRzfWApIGFzIEhUTUxJbnB1dEVsZW1lbnQpLmRpc2FibGVkID0gZmFsc2U7XG5cdFx0aWYgKG51bUJpdHMgPT09IDMyKSB7XG5cdFx0XHQvLyBUaGUgYm9vbGVhbiBmb3Igc2lnbmVkIGRvZXNuJ3QgbWF0dGVyIGZvciBmbG9hdHMgc28gdGhpcyBjb3VsZCBhbHNvIGJlIDMyLCBmYWxzZSwgbGl0dGxlRW5kaWFuLCB0cnVlXG5cdFx0XHRjb25zdCBmbG9hdDMyID0gYnl0ZV9vYmouYnl0ZUNvbnZlcnRlcigzMiwgdHJ1ZSwgbGl0dGxlRW5kaWFuLCB0cnVlKTtcblx0XHRcdChkb2N1bWVudC5nZXRFbGVtZW50QnlJZChcImZsb2F0MzJcIikgYXMgSFRNTElucHV0RWxlbWVudCkudmFsdWUgPSBpc05hTihOdW1iZXIoZmxvYXQzMikpID8gXCJFbmQgb2YgRmlsZVwiIDogZmxvYXQzMi50b1N0cmluZygpO1xuXHRcdFx0KGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKFwiZmxvYXQzMlwiKSBhcyBIVE1MSW5wdXRFbGVtZW50KS5kaXNhYmxlZCA9IGZhbHNlO1xuXHRcdH1cblx0fVxuXHRjb25zdCBzaWduZWQ2NCA9IGJ5dGVfb2JqLmJ5dGVDb252ZXJ0ZXIoNjQsIHRydWUsIGxpdHRsZUVuZGlhbik7XG5cdGNvbnN0IHVuc2lnbmVkNjQgPSBieXRlX29iai5ieXRlQ29udmVydGVyKDY0LCBmYWxzZSwgbGl0dGxlRW5kaWFuKTtcblx0KGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKFwiaW50NjRcIikgYXMgSFRNTElucHV0RWxlbWVudCkudmFsdWUgPSBpc05hTihOdW1iZXIoc2lnbmVkNjQpKSA/IFwiRW5kIG9mIEZpbGVcIiA6IHNpZ25lZDY0LnRvU3RyaW5nKCk7XG5cdChkb2N1bWVudC5nZXRFbGVtZW50QnlJZChcImludDY0XCIpIGFzIEhUTUxJbnB1dEVsZW1lbnQpLmRpc2FibGVkID0gZmFsc2U7XG5cdChkb2N1bWVudC5nZXRFbGVtZW50QnlJZChcInVpbnQ2NFwiKSBhcyBIVE1MSW5wdXRFbGVtZW50KS52YWx1ZSA9IGlzTmFOKE51bWJlcih1bnNpZ25lZDY0KSkgPyBcIkVuZCBvZiBGaWxlXCIgOiB1bnNpZ25lZDY0LnRvU3RyaW5nKCk7XG5cdChkb2N1bWVudC5nZXRFbGVtZW50QnlJZChcInVpbnQ2NFwiKSBhcyBIVE1MSW5wdXRFbGVtZW50KS5kaXNhYmxlZCA9IGZhbHNlO1xuXHQoZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoXCJ1dGY4XCIpIGFzIEhUTUxJbnB1dEVsZW1lbnQpLnZhbHVlID0gYnl0ZV9vYmoudG9VVEY4KGxpdHRsZUVuZGlhbik7XG5cdChkb2N1bWVudC5nZXRFbGVtZW50QnlJZChcInV0ZjhcIikgYXMgSFRNTElucHV0RWxlbWVudCkuZGlzYWJsZWQgPSBmYWxzZTtcblx0KGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKFwidXRmMTZcIikgYXMgSFRNTElucHV0RWxlbWVudCkudmFsdWUgPSBieXRlX29iai50b1VURjE2KGxpdHRsZUVuZGlhbik7XG5cdChkb2N1bWVudC5nZXRFbGVtZW50QnlJZChcInV0ZjE2XCIpIGFzIEhUTUxJbnB1dEVsZW1lbnQpLmRpc2FibGVkID0gZmFsc2U7XG5cdGNvbnN0IGZsb2F0NjQgPSBieXRlX29iai5ieXRlQ29udmVydGVyKDY0LCB0cnVlLCBsaXR0bGVFbmRpYW4sIHRydWUpO1xuXHQoZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoXCJmbG9hdDY0XCIpIGFzIEhUTUxJbnB1dEVsZW1lbnQpLnZhbHVlID0gaXNOYU4oTnVtYmVyKGZsb2F0NjQpKSA/IFwiRW5kIG9mIEZpbGVcIiA6IGZsb2F0NjQudG9TdHJpbmcoKTtcblx0KGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKFwiZmxvYXQ2NFwiKSBhcyBIVE1MSW5wdXRFbGVtZW50KS5kaXNhYmxlZCA9IGZhbHNlO1xufVxuXG4vLyBUaGlzIGlzIGJvdW5kIHRvIHRoZSBvbiBjaGFuZ2UgZXZlbnQgZm9yIHRoZSBzZWxlY3Qgd2hpY2ggZGVjaWRlcyB0byByZW5kZXIgYmlnIG9yIGxpdHRsZSBlbmRpYW5cbi8qKlxuICogQGRlc2NyaXB0aW9uIEhhbmRsZXMgd2hlbiB0aGUgdXNlciBjaGFuZ2VzIHRoZSBkcm9wZG93biBmb3Igd2hldGhlciB0aGV5IHdhbnQgbGl0dGxlIG9yIGJpZyBlbmRpYW5uZXNzIFxuICogQHBhcmFtIGJ5dGVfb2JqIFRoZSBieXRlZGF0YSBvYmplY3QgcmVwcmVzZW50aW5nIHRoZSBzZWxlY3RlZCBieXRlc1xuICovXG5leHBvcnQgZnVuY3Rpb24gY2hhbmdlRW5kaWFubmVzcyhieXRlX29iajogQnl0ZURhdGEpOiB2b2lkIHtcblx0Y29uc3QgbGl0dGxlRW5kaWFuID0gKGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKFwiZW5kaWFubmVzc1wiKSBhcyBIVE1MSW5wdXRFbGVtZW50KS52YWx1ZSA9PT0gXCJsaXR0bGVcIjtcblx0cG9wdWxhdGVEYXRhSW5zcGVjdG9yKGJ5dGVfb2JqLCBsaXR0bGVFbmRpYW4pO1xufSIsIi8vIENvcHlyaWdodCAoYykgTWljcm9zb2Z0IENvcnBvcmF0aW9uLlxuLy8gTGljZW5zZWQgdW5kZXIgdGhlIE1JVCBsaWNlbnNlLlxuXG5pbXBvcnQgeyBCeXRlRGF0YSB9IGZyb20gXCIuL2J5dGVEYXRhXCI7XG5pbXBvcnQgeyBjaGFuZ2VFbmRpYW5uZXNzLCBjbGVhckRhdGFJbnNwZWN0b3IsIHBvcHVsYXRlRGF0YUluc3BlY3RvciB9IGZyb20gXCIuL2RhdGFJbnNwZWN0b3JcIjtcblxuZGVjbGFyZSBjb25zdCBhY3F1aXJlVnNDb2RlQXBpOiBhbnk7XG5leHBvcnQgY29uc3QgdnNjb2RlID0gYWNxdWlyZVZzQ29kZUFwaSgpO1xubGV0IGN1cnJlbnRCeXRlRGF0YTogQnl0ZURhdGE7XG5cblxuXG4vLyBTZWxmIGV4ZWN1dGluZyBhbm9ueW1vdXMgZnVuY3Rpb25cbi8vIFRoaXMgaXMgdGhlIG1haW4gZW50cnkgcG9pbnRcbigoKTogdm9pZD0+IHtcblxuICAvLyBIYW5kbGUgbWVzc2FnZXMgd2hpY2ggYXJlIHNlbnQgdG8gdGhlIGluc3BlY3RvclxuXHR3aW5kb3cuYWRkRXZlbnRMaXN0ZW5lcihcIm1lc3NhZ2VcIiwgYXN5bmMgZSA9PiB7XG5cdFx0c3dpdGNoIChlLmRhdGEubWV0aG9kKSB7XG5cdFx0XHRjYXNlIFwidXBkYXRlXCI6XG5cdFx0XHRcdGlmIChlLmRhdGEuYnl0ZURhdGEpXG5cdFx0XHRcdFx0Y3VycmVudEJ5dGVEYXRhID0gQnl0ZURhdGEuY29uc3RydWN0RnJvbU1lc3NhZ2UoZS5kYXRhLmJ5dGVEYXRhKTtcblx0XHRcdFx0XHRwb3B1bGF0ZURhdGFJbnNwZWN0b3IoY3VycmVudEJ5dGVEYXRhLCAoZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoXCJlbmRpYW5uZXNzXCIpIGFzIEhUTUxTZWxlY3RFbGVtZW50KS52YWx1ZSA9PT0gXCJsaXR0bGVcIik7XG5cdFx0XHRcdHJldHVybjtcblx0XHRcdGNhc2UgXCJjbGVhclwiOlxuXHRcdFx0XHRjbGVhckRhdGFJbnNwZWN0b3IoKTtcblx0XHRcdFx0cmV0dXJuO1xuXHRcdH1cblx0fSk7XG5cblx0Ly8gU2lnbmFsIHRvIFZTIENvZGUgdGhhdCB0aGUgd2VidmlldyBpcyBpbml0aWFsaXplZC5cblx0Ly8gT24gdGhlIGluc3BlY3RvciBzaWRlIHdlIGN1cnJlbnRseSBkb24ndCBkbyBhbnl0aGluZyB3aXRoIHRoaXMgbWVzc2FnZVxuXHR2c2NvZGUucG9zdE1lc3NhZ2UoeyB0eXBlOiBcInJlYWR5XCIgfSk7XG59KSgpO1xuXG4vLyBCaW5kIGFuIGV2ZW50IGxpc3RlbmVyIHRvIGRldGVjdCB3aGVuIHRoZSB1c2VyIGNoYW5nZXMgdGhlIGVuZGluYW5lc3MgXG5kb2N1bWVudC5nZXRFbGVtZW50QnlJZChcImVuZGlhbm5lc3NcIik/LmFkZEV2ZW50TGlzdGVuZXIoXCJjaGFuZ2VcIiwgKCkgPT4gY2hhbmdlRW5kaWFubmVzcyhjdXJyZW50Qnl0ZURhdGEpKTtcblxuIl0sInNvdXJjZVJvb3QiOiIifQ==